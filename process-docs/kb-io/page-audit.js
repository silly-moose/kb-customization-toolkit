/*
 * page-audit.js: the off-brand scan behind 06-PAGE_COVERAGE.md.
 *
 * Inject this whole file with javascript_tool on a reader page of the KB (any page;
 * signed in through the admin's "View knowledge base" link if the KB is restricted),
 * then call:
 *
 *   await koAudit.run(['/help/search?phrase=a', '/help/glossary', ...], {
 *     fonts: ['Open Sans'],                       // the theme's font families
 *     text: ['#222222', '#0055AA', '#FFFFFF'],    // colors allowed for text
 *     palette: ['#222222', '#0055AA', '#F2F2F2'], // every brand color (backgrounds, borders)
 *     css: '',                                    // optional: candidate CSS to preview on each page
 *     width: 360, reader: true,                   // optional: phone width, and the reader layout
 *     contrast: true,                             // optional: text below WCAG AA on its backdrop
 *     dark: true                                  // optional: dark mode, with the light/dark layer
 *   })
 *
 * Each path loads in a hidden same-origin iframe, 1280px wide unless `width` says otherwise;
 * `reader: true` removes `is-author` from its body so a signed-in session gets the reader
 * layout. CSS transitions are off in every iframe, so a color set by `css` or `dark` reads as
 * its final value. `dark: true` is for a KB with the light/dark layer, which keeps framed pages
 * light: it chooses Dark for the page you run it from (saved, like the switch), then turns each
 * iframe dark through that layer's KBTheme.set. Every result has `overflow` (null, or the
 * page's scrollWidth and up to three elements that stick out past the right edge) and
 * `squashed` (article images shown at a different aspect ratio from the file's). For every
 * visible element
 * the scan reports text in a font outside `fonts`, text in a color outside `text`, and
 * backgrounds and borders outside `palette`, with up to three examples each. With
 * `contrast`, `contrast` lists text under 4.5:1 (3:1 for large text) against the
 * background colors of the element and its ancestors, composited; text over a
 * background image or gradient is skipped, and so is anything placed over text that
 * is not its ancestor. Results
 * are leads, not verdicts: icon glyphs drawn with ::before are not scanned, and an
 * accent the design uses on purpose (aqua text on a purple hero) shows up too.
 * koAudit.scan(window) scans the current page; run it from headless Chrome to check
 * signed-out pages such as the reader login. simulateLoginMessages(), simulateReaderUpdate()
 * and printView() rebuild states that are hard to reach (see 06-PAGE_COVERAGE.md section 4).
 */
(() => {
  const hex = h => { const n = parseInt(h.replace('#', ''), 16); return `rgb(${n >> 16}, ${(n >> 8) & 255}, ${n & 255})`; };
  const base = c => c.replace(/rgba\((\d+), (\d+), (\d+), [\d.]+\)/, 'rgb($1, $2, $3)');
  const SKIP = '[class*="admin-bar"], [class*="editor-bar"], .author-bar, .osano-cm-window, .osano-cm-widget, script, style, noscript';
  // Computed colors read as rgb() unless the CSS uses color-mix(), oklch() and the like; one canvas pixel converts those.
  const px = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  const other = {};
  const convert = c => {
    if (c in other) return other[c];
    if (!px || !CSS.supports('color', c)) return (other[c] = null);
    px.clearRect(0, 0, 1, 1); px.fillStyle = c; px.fillRect(0, 0, 1, 1);
    const d = px.getImageData(0, 0, 1, 1).data;
    return (other[c] = [d[0], d[1], d[2], d[3] / 255]);
  };
  const rgba = c => { const m = /^rgba?\(([^)]+)\)/.exec(c); if (!m) return convert(c); const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
  const over = (top, under) => [0, 1, 2].map(i => top[i] * top[3] + under[i] * (1 - top[3])).concat(1);
  const lum = c => c.slice(0, 3).map(v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  const css3 = c => `rgb(${c.slice(0, 3).map(Math.round).join(', ')})`;

  function scan(win, opts = {}) {
    const doc = win.document, cs = e => win.getComputedStyle(e);
    const fonts = new RegExp((opts.fonts || ['Open Sans']).map(f => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'i');
    const icons = /awesome|icon|glyph/i;
    const textOk = new Set((opts.text || []).map(hex));
    const palette = new Set([...(opts.palette || []), '#FFFFFF', '#000000'].map(hex));
    const label = e => {
      const t = (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28);
      const c = typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '';
      return `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${c} "${t}"`;
    };
    const visible = e => { const r = e.getBoundingClientRect(), s = cs(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity !== 0; };
    const out = { fonts: {}, textColors: {}, backgrounds: {}, borders: {} };
    if (opts.contrast) out.contrast = {};
    // The color text sits on: the element's and its ancestors' background colors, composited over white.
    // null when one of them paints an image or a gradient, which this can't read.
    const backdrop = e => {
      const layers = [];
      for (let n = e; n && n.nodeType === 1; n = n.parentElement) {
        const s = cs(n);
        if (s.backgroundImage !== 'none') return null;
        const c = rgba(s.backgroundColor);
        if (c && c[3] > 0) { layers.push(c); if (c[3] >= 1) break; }
      }
      return layers.reduceRight((bg, c) => over(c, bg), [255, 255, 255, 1]);
    };
    const add = (bucket, key, e) => { (bucket[key] = bucket[key] || []).length < 3 && bucket[key].push(label(e)); };
    const vw = win.innerWidth, sw = doc.documentElement.scrollWidth, wide = [];
    if (sw > vw) for (const e of doc.body.querySelectorAll('*')) {
      if (wide.length < 3 && !e.closest(SKIP) && e.getBoundingClientRect().right > vw + 1 && e.parentElement.getBoundingClientRect().right <= vw + 1) wide.push(`${label(e)} ${Math.round(e.getBoundingClientRect().width)}px`);
    }
    out.overflow = sw > vw ? { scrollWidth: sw, width: vw, wide } : null;
    out.squashed = [...doc.querySelectorAll('.hg-article-body img')]
      .filter(i => i.naturalWidth && i.width && i.height && Math.abs((i.width / i.height) / (i.naturalWidth / i.naturalHeight) - 1) > 0.03)
      .slice(0, 5).map(i => `${label(i)} shown ${i.width}x${i.height}, file ${i.naturalWidth}x${i.naturalHeight}`);
    for (const e of doc.body.querySelectorAll('*')) {
      if (e.closest(SKIP) || !visible(e)) continue;
      const s = cs(e);
      const hasText = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) || /^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName);
      if (hasText) {
        const f = s.fontFamily.split(',')[0].replace(/["']/g, '').trim();
        if (!fonts.test(f) && !icons.test(f)) add(out.fonts, f, e);
        if (textOk.size && !textOk.has(base(s.color))) add(out.textColors, s.color, e);
        const fg = opts.contrast && rgba(s.color), bg = fg && fg[3] > 0 && backdrop(e);
        if (bg) {
          const size = parseFloat(s.fontSize), large = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700);
          const r = ratio(over(fg, bg), bg);
          if (r < (large ? 3 : 4.5)) add(out.contrast, `${css3(fg)} on ${css3(bg)} ${r.toFixed(2)}:1`, e);
        }
      }
      if (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && !palette.has(base(s.backgroundColor))) add(out.backgrounds, s.backgroundColor, e);
      if (parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none' && !palette.has(base(s.borderTopColor)) && !s.borderTopColor.startsWith('rgba(0, 0, 0')) add(out.borders, s.borderTopColor, e);
    }
    return { url: win.location.pathname + win.location.search, body: doc.body.className.replace(/\s+/g, ' ').trim(), title: doc.title, ...out };
  }

  async function run(paths, opts = {}) {
    const results = [];
    if (opts.dark) {
      if (!window.KBTheme) throw new Error('dark: this page has no light/dark layer (window.KBTheme)');
      window.KBTheme.set('dark');   // saved first, so no iframe changes the saved choice under another
    }
    for (const p of paths) {
      const f = document.createElement('iframe');
      const w = opts.width || 1280;
      f.style.cssText = `position:fixed;left:-${w + 120}px;top:0;width:${w}px;height:900px;border:0`;
      document.body.appendChild(f);
      await new Promise(r => { f.onload = r; f.src = p; setTimeout(r, 15000); });
      try {
        if (opts.reader) f.contentDocument.body.classList.remove('is-author');
        const addCss = css => { const st = f.contentDocument.createElement('style'); st.textContent = css; f.contentDocument.head.appendChild(st); };
        addCss('*, *::before, *::after { transition: none !important; }');
        if (opts.css) addCss(opts.css);
        if (opts.dark) {
          const t = f.contentWindow.KBTheme;
          if (!t) throw new Error('dark: no light/dark layer on this page');
          t.set('dark');
        }
        await new Promise(r => setTimeout(r, 1500));
        await f.contentDocument.fonts.ready;
        results.push({ asked: p, ...scan(f.contentWindow, opts) });
      } catch (e) {
        results.push({ asked: p, error: String(e) });
      }
      f.remove();
    }
    return results;
  }

  // States that can't be reached without signing in or sending mail, rebuilt from KO's templates
  // (service/views/scripts/help/readerlogin.phtml, readerupdate.phtml). Run on the signed-out
  // /<root>/readerlogin page, then koAudit.scan(window, opts) and take a screenshot.
  function simulateLoginMessages() {
    document.querySelector('.hg-site-login').insertAdjacentHTML('afterbegin',
      '<div class="bs-callout bs-callout-warning"><i class="fa fa-exclamation-triangle"></i> Invalid username or password.</div>' +
      '<div class="bs-callout bs-callout-info">We have received your password reset request. If you provided a valid email address, you will receive an email shortly.</div>');
  }
  function simulateReaderUpdate() {
    document.querySelector('.hg-site-login').innerHTML =
      '<div class="alert alert-warning"><h5><i class="fa fa-exclamation-triangle"></i> Your password must be at least 8 characters.</h5></div>' +
      '<div class="panel panel-default"><div class="panel-heading update"><h3 class="panel-title">Update Required</h3></div><div class="panel-body"><form>' +
      '<div class="form-group"><label class="control-label">Email address:</label><input type="email" class="form-control"></div>' +
      '<div class="form-group"><div class="password-requirements"><div>At least 8 characters.</div></div></div>' +
      '<div class="form-group"><label class="control-label">New Password:</label><input type="password" class="form-control"></div>' +
      '<div class="text-right"><button type="button" class="btn btn-primary">Submit</button></div></form></div></div>';
  }
  // The article print view, built the way public/js/public/ko-misc.js builds it, without print().
  // Run on an article page; it replaces the page, so scan or screenshot afterwards.
  function printView() {
    const art = document.querySelector('.documentation-article').cloneNode(true);
    art.querySelectorAll('.hg-article-footer, script, [id^="survey-wrapper"], .hg-article-controls').forEach(e => e.remove());
    const head = document.head.cloneNode(true);
    head.querySelectorAll('script').forEach(e => e.remove());
    const html = "<!DOCTYPE HTML PUBLIC '-//W3C//DTD HTML 4.01 Transitional//EN' 'http://www.w3.org/TR/html4/loose.dtd'>\n<html>\n<head>" +
      head.innerHTML + "\n</head>\n<body style='padding:2em'>\n<div class='documentation-article' style='box-shadow:none;'>" + art.innerHTML + "\n</div>\n</body>\n</html>";
    document.open(); document.write(html); document.close();
  }

  window.koAudit = { scan, run, simulateLoginMessages, simulateReaderUpdate, printView };
  return 'koAudit ready: koAudit.run(paths, {fonts, text, palette, css, width, reader, contrast, dark})';
})();
