# Localhost Preview for CSS Iteration

An optional workflow for previewing CSS changes locally instead of deploying to KnowledgeOwl after every edit.

---

## When to Use This

Use localhost preview when a session involves significant CSS iteration — e.g., adjusting layout, spacing, colors, or typography across multiple rounds of feedback. It turns a 3-5 minute deploy-and-verify cycle into a 5-second copy-and-refresh cycle.

**Skip it** for quick fixes (one-line CSS changes, typo corrections) or work where the speed advantage is minimal. HTML changes *can* be previewed locally by editing the snapshot file directly, but there's no clean override mechanism like there is for CSS — so the time savings are smaller.

---

## Prerequisites

- **Python 3** — pre-installed on macOS. Verify with `python3 --version` in Terminal.
- **An HTML snapshot** — you should already have at least one `full-html-snapshot-*.html` file in the current version or current-state folder (captured during project setup).

---

## How It Works

The HTML snapshots (each page's rendered `outerHTML`, captured by Claude from the built-in browser or by hand from Chrome DevTools) contain the full rendered page:

- Embedded `<style>` blocks with the KnowledgeOwl theme CSS and your custom CSS
- `<link>` tags pointing to external CDN assets (Bootstrap, Font Awesome, fonts)
- Image `src` attributes pointing to KnowledgeOwl's image CDN

Since all external assets use **absolute URLs**, a browser loading the snapshot from localhost fetches them from the CDN exactly like the live site. Pure CSS and static HTML render identically — the browser doesn't care whether content comes from localhost or a production server. The things that *won't* work locally are features that depend on KnowledgeOwl's backend: template variables, search, reader sessions, and JavaScript that calls KO APIs.

### The CSS Override Mechanism

The snapshot's `<style>` block contains the custom CSS embedded inline. To override it with a local file:

1. Copy the snapshot to a `preview/` folder
2. Insert `<link rel="stylesheet" href="custom-css.css">` immediately before `</head>`

Because the local file repeats the same selectors at the same specificity, CSS cascade rules apply: **same specificity + later source order = local file wins**. The local `custom-css.css` overrides the embedded version without modifying the snapshot.

### What About HTML Changes?

HTML changes can also be previewed locally by editing the snapshot file directly — the browser renders local HTML the same way it would from a remote server. However, there's no clean override mechanism like the CSS link tag approach. You'd need to find and modify the relevant sections of the snapshot, which is more manual and error-prone. This workflow is optimized for CSS because that's where the override mechanism provides the biggest speed advantage.

### Reproducing a Deployed Page to Diagnose It

The same snapshot mechanism doubles as a **diagnostic tool** when a deployed change looks wrong and you'd rather not diagnose it against the live KB — e.g. the KB sits behind a reader login, or you want to test a fix before deploying it. (You can also sign into the KB in Claude's built-in browser and inspect the live page directly — see "Browser Tooling" in `CLAUDE-RULES.md`. Local reproduction still wins when you want to iterate on a change that isn't deployed yet.) Reproduce the deployed state locally and inspect it:

1. Copy a **fresh** HTML snapshot (captured after the change) to `preview/`.
2. Inject the *full* current code, not just a CSS `<link>`: insert the version folder's `custom-head.html` contents **and** the complete `custom-css.css` (wrapped in `<style>`) immediately before `</head>`, so the local copy matches what's actually deployed. For HTML/template changes, also swap the relevant DOM region of the snapshot for your resolved markup — resolve KO merge codes (e.g. `[template("large-search")]`, `[homepage("title")]`) to the HTML they render, which you can copy straight out of the snapshot itself.
3. Serve it (`python3 -m http.server`) and open it with Claude's browser tooling to inspect **computed styles** — run `getComputedStyle` on the suspect elements. This is how you find the real cause fast: *which* wrapper is actually painting white, whether an element is `visibility:hidden`, what its real width/height is, etc.

Because the snapshot loads KnowledgeOwl's real CDN CSS, the computed styles match production. This needs only the snapshot + a browser — **no KO codebase required, so it works for any teammate.**

Caveats: (a) the snapshot's embedded Style-Settings `<style>` reflects the KB's colors *when it was captured* — if you changed Style Settings since, that block may be stale, though most layout/visibility bugs aren't Style-Settings-driven. (b) Inspect computed styles on a **freshly loaded** page; don't trust readings taken after you've injected many ad-hoc test styles into the same tab (accumulated overrides and JS/layout races make the numbers noisy). If computed-style inspection stays inconclusive, confirm against KO's source CSS where available (see `CLAUDE-RULES.md`, "KnowledgeOwl Source CSS Lookup").

**Reach for a measurement early on size/computed-value questions.** When a mismatch comes down to a computed value — a font-size, a resolved `em`, which rule actually wins — don't try to hand-compute the cascade across Bootstrap + Flat UI + `ko-css` + generated Style-Settings + Custom CSS. It's error-prone, and the generated per-KB rules aren't in the source codebase at all, so source-reading won't give you the number. Serve the snapshot and run `getComputedStyle` on the two elements (the one that's wrong and the one it should match) — a single reading usually settles it. **If you can't reproduce locally and must read the live KB**, have the user sign in inside Claude's built-in browser and read it there. Only when that's genuinely not possible — e.g. corporate SSO with device-trust or managed-browser policies that won't authenticate a separate profile — fall back to asking the user to paste the output of a one-liner run in their already-authed tab, e.g.:

```js
['.target','.reference'].map(s=>{const c=getComputedStyle(document.querySelector(s));return `${s}: ${c.fontSize} / ${c.lineHeight} / ${c.fontFamily.split(',')[0]} / ${c.color}`}).join('\n')
```

(Real example: an "Effective date" body line looked "slightly too small" vs the header metadata; hand-analysis said they should match, but one `getComputedStyle` reading showed 12px vs 13.5px — the header/body base difference in `knowledgeowl-css-quirks.md` §30 — and resolved it immediately after two guessed rounds.)

---

### Previewing a Build BEFORE Anything Is Deployed (snapshot + a simulated Style-Settings block)

The setup below assumes you're iterating on CSS against a KB you can reach. There's a cheaper variant that needs **no dev server and no KB access at all**, and it's the one to reach for on a first build — especially an **auth-walled** KB. It takes ~15 minutes to wire up and it catches deploy-blockers that no amount of reading the CSS will. On one build it caught four real defects before a single line was deployed to KnowledgeOwl: a `:root` split that had silently dropped seven stock rules, a paragraph/list spacing blow-up, mobile category tiles stuck one-per-row, and a logo that vanished against the nav.

The whole trick is that you **generate the Style-Settings block yourself** instead of hoping the snapshot's is current:

1. Start from the `no-changes` folder's `full-html-snapshot-*.html`.
2. Build the Style-Settings CSS from your **proposed** swatches, using KO's selector map (`knowledgeowl-css-defaults.md` → "Theme Builder Color Mapping"). This is the piece a snapshot can't give you — its embedded block reflects the KB's colors *when it was captured*.
3. Prepend that block to your new Custom CSS, and put the result inside the snapshot's **inline `<style>` that holds the Style Settings rules** (the one containing `.cke_editable h1`, which is not always the first), so it sits in the same position, and the same order, as on the real page.
4. Hide the author bar so it doesn't skew layout. It is `div.author-bar.visible-lg.visible-md` (plus the fixed `#ko-ai-chatbot` and `#ko-ai-chatbot-btn` widgets on a KB with the chatbot), and an inline `style="display:none"` loses to Bootstrap's `.visible-lg { display: block !important }`, so put `.author-bar, #ko-ai-chatbot, #ko-ai-chatbot-btn { display: none !important }` in the injected CSS instead.

Everything else loads for free: the snapshot's stylesheet `<link>`s are **absolute CDN URLs**, so KO's real platform CSS arrives exactly as it does in production.

> **Why the fidelity holds:** KO ships its entire reader stylesheet as **one compiled CDN bundle** (`min/css/ko-*.css`, ~287 KB — flat-ui bootstrap + flat-ui + `ko-css` + the theme, concatenated) loaded **before** Custom CSS. So a local page that links that exact bundle, then your custom `<head>` tokens, then your Custom CSS, reproduces KO's defaults byte-for-byte. If you want to confirm the bundle really has everything before trusting a result, `grep` it for a few representative selectors (`form-control`, `bs-callout`, `pager-pop-articles`).

**Two capture gotchas that will otherwise read as real bugs:**

- **A `position: fixed` navbar mis-composites in a scrolled screenshot** — the captured image shows it in the wrong place. Temporarily set it to `position: static` before capturing, or capture unscrolled.
- **KO pins `.documentation-article` to `min-height: calc(100vh - 60px)`**, so on a short page the footer sits below the fold and a screenshot looks like the footer is missing. It isn't.

> **Never reuse a post-JS capture as the INPUT for verifying a theme script.** An `outerHTML` capture is the **already-transformed** DOM. If a theme script rewrites article bodies, the capture shows its *output* — enhanced-flags, moved nodes, injected UI — so feeding it back in makes the script correctly skip or mis-parse, and the test silently tests nothing while looking like it passed. Instead extract only the page **skeleton** from the capture (body classes plus the wrapper chain — e.g. `.hg-article` > tags-span + `.hg-article-header` + `.hg-article-body` > root), drop the **raw** article body inside it, then inject the new custom code. For author-only UI, stub a `.ko-app-edit` element (quirks §32); for a merge-code bridge, hand-write the *rendered* span rather than the merge code.

**Dry-running a script that rewrites KO's own markup, with no server at all.** When a theme script restructures markup KO generates (a reader-signup modal, a login form, a native list), you can test it against the real thing in about two minutes:

1. `fetch` the page with `credentials: 'omit'` so you get the logged-out markup.
2. Parse the response with `DOMParser` into a detached document.
3. Run the script's function against that document.
4. Serialize the resulting form with `new FormData(form)` and confirm the new controls still post under the **original field names**.

Step 4 is the one that earns its keep: rewriting a KO form is exactly where a renamed or dropped input passes visual inspection and then fails on submit. This is the counterpart to the warning above, not a contradiction of it. The rule there is about not feeding an already-transformed capture back into a script; here the input is a **fresh fetch of KO's untransformed output**, which is what makes it a valid test. It caught nothing on the build that produced this note, and it still removed a deploy-and-see round trip.

*(Mapping which selectors to override on KO's secondary reader pages used to be its own research task; that map is now documented directly in `knowledgeowl-css-quirks.md` §39.)*

### The same idea for the article EDITOR

The Froala editor is the other context you can't just look at — and the **Editor Readability Guard is mandatory in every build** (CLAUDE-RULES has one exception, for a returning project's older theme, and it still runs this check), so it needs verifying every time. It's reproducible for exactly the same reason: its cascade is fully specified (canonical spec: quirks §28).

A ready-made harness ships in the toolkit: **[`editor-simulation/`](editor-simulation/)**. Copy `editor-simulation.html` into `preview/`, give it the KB's `ko-*.css` bundle URL, the KB's generated Style-Settings rules (lifted from the snapshot's inline `<style>` that contains `.cke_editable h1`, which is not always the first one) and the version's compiled `custom-css.css`, and open it — it prints a measured PASS / FAIL / STOCK table per element instead of leaving you to judge by eye. Full instructions and how to read the result are in that folder's README.

This runs **before** deploying, which is the main win: the guard's failure mode used to surface only after a customer's author opened an article.

## Step-by-Step Setup

### 1. Create the preview folder

```
mkdir -p preview
```

### 2. Prepare preview HTML files

For each `full-html-snapshot-*.html` in the current version folder:

1. Copy it to `preview/` with a short name:
   - `full-html-snapshot-homepage.html` → `preview/homepage.html`
   - `full-html-snapshot-article.html` → `preview/article.html`

2. Insert the CSS link tag before `</head>` in each copy. This can be done with a `sed` command or by having Claude do a targeted text replacement — replace `</head>` with `<link rel="stylesheet" href="custom-css.css"></head>`.

### 3. Copy the current CSS

```
cp [version-folder]/custom-css.css preview/custom-css.css
```

### 4. Start the server

**Option A — Claude's built-in preview server (preferred when available):**

The project template includes `.claude/launch.json` with a preview server configuration. Claude starts the server from that config by its name, `"preview"`, which also lets Claude screenshot and inspect the page for automated visual verification.

> **Re-point the served directory first.** `.claude/launch.json`'s preview config points at a **specific directory** (often a per-session scratchpad path), which goes stale between sessions — if it's left pointing at a previous session's now-empty or old folder, the server silently serves the wrong thing. Before starting it, update the config's directory arg to **this** session's `preview/` folder (use an absolute path), then start the server.
>
> **If the preview tool reports no `launch.json`,** the session was opened in a different folder: the tool reads `.claude/launch.json` from the folder the session was *opened* in, even after the session has moved into the project folder (the `ko-kb-toolkit-build` skill does that mid-session). Copy the project's `.claude/launch.json` into that original folder's `.claude/`, with the directory arg set to an absolute path, and remove it at teardown.

**Option B — Manual:**

From the project root:

```
python3 -m http.server 8080 -d preview
```

Leave this running in a terminal tab.

### 5. Open in your browser

- Homepage: `http://localhost:8080/homepage.html`
- Article: `http://localhost:8080/article.html`

---

## During a Session

Every time Claude edits `custom-css.css` in the version folder, Claude also copies it to the preview folder:

```
cp [version-folder]/custom-css.css preview/custom-css.css
```

Then either:
- **You** refresh the browser to see changes
- **Claude** screenshots and inspects the page with its browser tooling to verify visually and share results

Claude should mention when the preview has been synced. The final version still goes to KnowledgeOwl through the normal deploy (`05-BROWSER_CAPTURE_AND_DEPLOY.md`), with its yes-request.

### Cache-bust every reload, or you'll debug stale code

The preview server serves **static files**, and browsers cache them across edits. Navigating to the same URL after an edit can silently re-run the **old** code while the tool result looks completely authoritative. This has produced two near-false conclusions in a single session: a half-rendered page read as "the script only parsed 2 of 5 steps," and an already-applied fix read as "not working."

Both were wrong, and neither announced itself. So after every edit, either:

- **Cache-bust the URL** — append `?r=2`, `?r=3`, … on each reload (local preview only: on the live KB, `/help/<slug>?v=1` returns KO's 404 page, so reload there instead, or open another page and come back with a hash like `#r2`, since adding a hash to the page already open does not reload it); or
- **Assert the new code is actually present** before trusting anything — check for a marker string from the edit (e.g. look for it among `document.querySelectorAll('script')`, or read back the served CSS).

Cheap, and it converts a silent false negative into a visible one. The same discipline applies to injected probe styles: re-assert from a **clean reload** and include a control that proves the injection took, before drawing a conclusion from a measurement.

### Kill transitions before measuring a state change

A preview pane frequently reports **`document.hidden === true`**, and browsers **do not advance CSS transitions in a hidden document**. So if you toggle a class that animates and then measure, you read back the **pre-transition** value — a correct `transform: translateX(280px)` measures as `matrix(1, 0, 0, 1, 0, 0)`, and a width mid-change measures as unchanged. Waiting longer and reloading don't help, because time isn't passing for the animation. This has burned ~5 diagnostic rounds chasing a cascade bug that didn't exist.

```js
document.hidden      // true? every in-flight animated value you measure is meaningless
```

Before measuring, neutralise animation so the end state applies synchronously:

```js
const s = document.createElement('style');
s.textContent = '*{transition:none !important;animation:none !important}';
document.head.appendChild(s);
```

Then toggle the class and measure. Same idea as the cache-bust above: make sure what you're measuring is actually the thing you changed. (Also in `knowledgeowl-css-quirks.md` §47, next to the rule-enumeration diagnostic.)

**`requestAnimationFrame` never fires in a hidden document either.** A theme script that toggles its open/close class inside a `requestAnimationFrame` callback (the usual way to let an animation start from the closed state) never runs that callback in a background pane, so a test reads "nothing happened" and the drawer or overlay stays shut on the live site too whenever the tab is hidden. Force a reflow instead: insert the element, read `void el.offsetWidth`, then toggle the class. It works in hidden and visible tabs alike.

### Verify layout with measurements, not screenshots

**A wide emulated viewport comes back as a small screenshot.** The built-in browser scales an emulated size larger than its pane down to fit, so a 1440px page arrives at about a third of its size. For a full-size check, screenshot from headless Chrome against the preview server (`--headless=new --screenshot=out.png --window-size=1440,H <url>`) and stop it once the PNG appears, since it can hang. Headless Chrome's window won't go narrower than about 500px, so check phone widths in the pane, or with the DevTools protocol's device emulation for pages the pane can't show (06 §4 step 2).

For **geometry** — widths, positions, overlaps, whether something is centered — trust the DOM over the screenshot. A screenshot doesn't always render at the same viewport the browser reports via `window.innerWidth`, so it can look "off-center" or "too narrow" when the real layout is fine (and send you chasing non-bugs). Read element rects and computed styles by evaluating JavaScript in the page instead — e.g. `document.querySelector(sel).getBoundingClientRect()` and `getComputedStyle(el)`. Use the screenshot for **look** (color, spacing, polish), not precise dimensions.

**The converse also holds: measurements can't tell you a layout looks right.** They answer "is this element the width I intended," never "do these elements read as a coherent column." A per-element `max-width` is the classic case — cap the paragraphs at `88ch` while the `h1` and dividers stay full-width, and every measured number is correct while the page reads as ragged, with a large empty gutter. Rule of thumb: a per-element cap only looks right when **most siblings share it**. Measure for geometry, then **screenshot at the target viewport before handing the change over** (also in `CLAUDE-RULES.md` → Deployment Instructions).

To find which element paints a hover/active style, hover it with the browser tool's hover action (an event sent from JavaScript doesn't trigger `:hover`) and inspect the hover chain: `[...document.querySelectorAll(':hover')].map(e => [e.className, getComputedStyle(e).backgroundColor])`. That's how you pin down, e.g., whether a TOC highlight lives on the link or the `<li>` (see `knowledgeowl-css-quirks.md` #24).

> **Clicks may be in SCREENSHOT-pixel space, not CSS pixels.** A preview screenshot (say 800×450) is a *scaled* view of the CSS viewport (say 1280×720), so passing a CSS coordinate from `getBoundingClientRect()` straight to a click misses the target **with no error** — two false-negative clicks were burned before this was diagnosed. Three ways out, best first:
> - **Click by element reference** rather than by coordinate, if the tooling can target an element directly. No arithmetic, nothing to get wrong.
> - **Hit-test in JavaScript instead of clicking** — `document.elementFromPoint(cssX, cssY)` works in CSS pixels and answers "is the right element at this point?" without a real click. Reserve actual clicks for end-to-end proof.
> - **Convert** if you must compute: `scale = window.innerWidth / screenshotWidth`, then click at `(cssX / scale, cssY / scale)`.

---

## Teardown

When the session is done (or when you're ready to stop iterating and deploy):

```
rm -rf preview
```

The preview folder is ephemeral — it's never versioned, never preserved, and never deployed.

---

## Troubleshooting

### Port already in use

If port 8080 is occupied, use a different port:

```
python3 -m http.server 9090 -d preview
```

Or update `.claude/launch.json` to use the new port.

### Fonts or images not loading

External assets require an internet connection. If fonts or images don't load:
- Verify you're connected to the internet
- Check the browser console for CORS errors (rare with CDN-hosted assets)

### Preview doesn't match the live KB

The preview is only as current as the HTML snapshot. If changes were made directly in KnowledgeOwl since the snapshot was captured, re-capture the snapshot and rebuild the preview file.

### CSS changes not appearing

- Make sure Claude copied the updated CSS to `preview/custom-css.css` (not just the version folder)
- Hard-refresh the browser: **Cmd + Shift + R** (Mac) or **Ctrl + Shift + R** (Windows)

---

## Limitations

- **Optimized for CSS.** The override mechanism (linking a local CSS file) makes CSS iteration fast and clean. HTML changes require editing the snapshot directly, which works but is more manual — see "What About HTML Changes?" above.
- **No server-dependent features.** Anything that relies on KnowledgeOwl's backend won't work locally. This includes KO template variables, search, reader group logic, login/authentication, and JavaScript that calls KO APIs.
- **No KnowledgeOwl admin bar.** The snapshot may include the admin bar (if captured while logged in as an author), but it won't be functional.

---

## Claude Code's Built-in Preview

Claude Code has its own in-app browser and preview server that can start a local server, take screenshots, inspect elements, and check console output — all without you opening a browser. Claude sometimes uses this automatically when it detects CSS changes that would benefit from visual verification. You can also ask Claude to use it at any time (e.g., "preview the homepage and show me a screenshot").

This is the same toolset referenced as "Option A" in Step-by-Step Setup above. The key difference from the manual workflow is that Claude handles the entire loop — starting the server, syncing CSS, taking screenshots, and inspecting styles — so you don't need a browser tab open or need to refresh manually.

---

## What This Does NOT Replace

Localhost preview is a **development-time tool** for faster iteration. It does not replace:

- **Final verification in KnowledgeOwl.** Always deploy to the KB and verify in the real environment before considering a change complete.
- **HTML snapshots for context.** Snapshots are still needed for Claude to understand the page structure.
- **The deploy-and-verify workflow.** When you're not doing heavy CSS iteration, the normal workflow (edit → deploy → verify) is simpler and perfectly fine.
