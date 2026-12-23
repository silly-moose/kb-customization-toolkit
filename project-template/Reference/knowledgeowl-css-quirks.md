# KnowledgeOwl CSS Quirks & Idiosyncrasies

Reference for anyone writing or editing CSS/HTML in a KnowledgeOwl knowledge base.

For full documentation, see: https://support.knowledgeowl.com/help/look-and-feel

---

## Index — find it by symptom

**"My override isn't taking / the rule seems to do nothing"**
[§1](#1-heavy-important-usage) `!important` everywhere ·
[§2](#2-theme-namespaced-selectors) theme-namespaced selectors ·
[§3](#3-competing-link-selectors) competing link selectors ·
[§15](#15-page-type-body-classes) page-type body classes (**and the same-element compound-selector trap**) ·
[§18](#18-deep-selector-nesting-for-theme-overrides) deep nesting ·
[§26](#26-homepage-icon-cats-tiles-left-align-with-fewer-categories-than-columns) icon-cats grid (**two-selector specificity trap**) ·
[§47](#47-content-level-style-blocks-load-after-custom-css-and-can-outrank-the-theme) **content-level `<style>` beats the theme** ·
[§48](#48-ko-css-prefixes-some-rules-with-a-bare-html-selector-purely-to-win-specificity) bare `html` specificity prefix ·
[§8](#8-theme-builder-can-overwrite-custom-css) Theme Builder can overwrite Custom CSS

**Editor / PDF (the two contexts you can't just look at)**
[§14](#14-pdf-specific-css-rules) PDF CSS stack + engines ·
[§28](#28-froala-article-editor-is-an-iframe-editor-only-overrides-behave-differently) **editor is an iframe — canonical spec + the Readability Guard** ·
[§29](#29-distinguishing-live-vs-pdf-vs-editor-when-scoping-hg-article-body) scoping live vs PDF vs editor ·
[§33](#33-kb-search-never-indexes-script-content) search never indexes `<script>` ·
[§35](#35-a-marker-class-applied-by-a-head-script-is-absent-in-pdf-and-the-editor) JS-applied classes absent in both ·
[§45](#45-copying-a-block-in-the-froala-editor-duplicates-its-id) Froala copy duplicates `id`

**Dark themes**
[§20](#20-article-panels-default-to-white-dark-theme-trap) article panels default white ·
[§23](#23-reader-login-page-light-panels--two-flash-mechanisms-dark-theme-trap) login page + two flash mechanisms ·
[§38](#38-native-form-controls-ignore-a-dark-background-color--and-computed-style-lies) native form controls ignore dark bg (**computed style lies**) ·
[§39](#39-dark-theming-kos-secondary-reader-pages) secondary reader pages (component map) ·
[§66](#66-a-reader-lightdark-toggle-that-keeps-the-editor-pdfs-and-print-light) reader light/dark toggle (**never `prefers-color-scheme` in Custom CSS**)

**Layout & structure**
[§5](#5-toc-slideout-layout-coupling) TOC slideout coupling ·
[§6](#6-anchor-link-offset-for-fixed-navigation) anchor offset under fixed nav ·
[§9](#9-responsive-breakpoints) breakpoints ·
[§16](#16-z-index-layering-gaps) z-index gaps (**and the article panel is a stacking context**) ·
[§19](#19-full-bleed-footer-and-other-edge-to-edge-bands) full-bleed bands ·
[§22](#22-homepage-article-panel-has-a-fixed-viewport-derived-height) viewport-derived panel height ·
[§25](#25-flexbox-on-ko-homepage-top-collapses-the-homepage-search) flex collapses homepage search ·
[§31](#31-hiding-article-chrome-on-full-bleed-custom-pages--use-descendant-selectors) hiding article chrome ·
[§41](#41-category-landing-pages-native-markup-and-the-double-body-class) category landing markup + double body class ·
[§49](#49-vertically-centring-things-in-the-minimalist-top-bar--min-height-on-the-brand-and-leave-the-toggle-alone) centring in the top bar (**`min-height`, not `height`**) ·
[§50](#50-homepage-widget-lists-list-action-is-hard-coded-to-width-40) homepage widget `.list-action` is `width: 40%` ·
[§53](#53-login-restricted-access-and-404-each-swap-a-different-part-of-the-layout) **login / restricted-access / 404 layout matrix** ·
[§54](#54-custom-content-and-topic-categories-render-through-the-article-template-with-an-empty-body) custom-content categories render EMPTY ·
[§57](#57-a-z-index-on-the-login-card-traps-the-reset-password-window-under-its-backdrop) **no `z-index` on the login card** (traps Reset Password) ·
[§61](#61-a-category-with-no-icon-gets-one-of-four-fallback-icons) **four** fallback category icons, on category pages too ·
[§63](#63-overflow-hidden-on-the-homepage-hero-clips-the-search-suggestions) `overflow: hidden` hero clips the search suggestions ·
[§64](#64-hg-site-login-has-a-min-width-400px) `.hg-site-login` has `min-width: 400px` ·
[§65](#65-a-padded-category-icon-tile-pushes-wide-glyphs-out) a padded category icon tile pushes wide glyphs out ·
[§68](#68-the-top-navigation-template-has-a-second-hidden-search-bar) a second, hidden top-bar search bar (`.nav-left-searchbar`) ·
[§70](#70-a-frosted-top-bar-put-the-blur-on-before-with-display-block) frosted top bar: the blur goes on `::before`, with `display: block`

**Typography, lists & content elements**
[§4](#4-froala-image-classes-and-no-border) Froala image classes ·
[§7](#7-alert-box-pseudo-elements) alert pseudo-elements ·
[§11](#11-image-caption-selectors-fr-img-caption) image captions ·
[§12](#12-nested-ordered-list-numbering) nested list numbering ·
[§13](#13-search-bar-border-pattern) search bar and form-field borders ·
[§21](#21-href-less-a-are-hidden-as-anchor-jump-targets) href-less `<a>` hidden ·
[§30](#30-article-header-and-body-sit-on-different-font-size-bases-em-doesnt-transfer) header vs body font base (`em` doesn't transfer) ·
[§42](#42-every-h2-inside-faq-nav-content-is-hidden--by-a-descendant-selector) `<h2>` hidden in `.faq-nav-content` ·
[§43](#43-breadcrumbs-are-ancestors-only--and-they-already-render-separators) breadcrumbs: ancestors-only + real separators ·
[§44](#44-hg-project-name-is-display-none--replacing-custom-css-can-erase-the-kbs-name) `.hg-project-name` hidden by default ·
[§52](#52-rem-is-10px-not-16px) **`rem` is 10px, not 16px** ·
[§59](#59-hg-article-body-text-rules-skip-paragraphs-and-reach-the-homepage-lists) `.hg-article-body` size skips paragraphs; list rules reach the homepage lists

**Merge codes, templates & content hooks**
[§34](#34-siterenderer-executes-merge-codes-everywhere--including-inside-css-comments) merge codes execute **inside CSS comments** ·
[§36](#36-ko-has-no-article-custom-fields--tags-are-the-per-article-metadata-hook) no article custom fields — tags are the hook ·
[§37](#37-templateicon-catsmaxn-silently-drops-categories-past-the-nth) `icon-cats,max=N` silently drops categories ·
[§40](#40-the-sidebar-toc-contains-the-full-article-tree-a-no-auth-all-articles-source) sidebar TOC holds the full article tree (**conditional: verify per KB**) ·
[§51](#51-recent-articles-from-category-x-on-the-homepage-no-merge-code-exists-and-the-simplest-fix-is-a-same-origin-fetch) recent articles from a category on the homepage (**no merge code; same-origin fetch**) ·
[§54](#54-custom-content-and-topic-categories-render-through-the-article-template-with-an-empty-body) category Thumbnail / Banner fields write to the backing ARTICLE ·
[§55](#55-ko_api-merge-codes-need-a-read-only-key-render-single-use-urls-and-fail-with-http-200) **`[ko_api(...)]`: read-only key, snippets only, single-use URLs, errors are HTTP 200** ·
[§58](#58-the-seeded-backtotop-snippet-can-be-empty) seeded `backToTop` snippet can be **empty** (no arrow) ·
[§62](#62-a-toggle-subcategory-has-no-address-in-the-table-of-contents) a Toggle category's TOC link is `javascript:void(0);`

**Theme-level & client-side**
[§10](#10-custom-utility-classes-to-know) utility classes ·
[§17](#17-colors-are-css-variables-theme-dependent) colors are CSS variables ·
[§24](#24-toc-hoveractive-highlight-is-generated-and-paints-on-multiple-elements) TOC highlight is generated ·
[§27](#27-centering-an-icon-in-a-nav-toggle-button--use-flex-not-line-height) centring a nav toggle icon ·
[§32](#32-detecting-a-logged-in-author-client-side-ko-app-edit) detecting a logged-in author (**incl. Preview vs live**) ·
[§46](#46-sessionstorage-survives-a-hard-refresh) `sessionStorage` survives a hard refresh ·
[§56](#56-under-google-tag-manager-send-events-with-datalayerpush-not-gtagevent) Google Tag Manager wants `dataLayer.push`, not `gtag('event')` ·
[§60](#60-image--file-security-rewrites-file-links-everywhere-including-the-theme) **Image / file security rewrites the theme's file links** (and breaks PDF previews) ·
[§67](#67-theme-scripts-run-while-the-page-is-still-loading) theme scripts run on a half-parsed page ·
[§69](#69-a-custom-search-form-must-send-js_check1-or-its-searches-go-unreported) **a custom search form's searches are missing from the reports** (`js_check=1`)

---

## 1. Heavy `!important` Usage

Source: https://support.knowledgeowl.com/help/default-custom-css

KnowledgeOwl's default styles use `!important` regularly. On a current Minimalist KB the loaded CSS carries ~150 instances (Bootstrap 3.2.0: 63, Flat UI 2.2.2: 63, `ko-css.css` 21, seeded Custom CSS 6, `github.css` and `pdf.css` 0; counts re-verified 2026-12-10) — primarily on display/visibility utilities (`display: block !important`, `display: none !important`), float utilities, responsive table rules, and print styles. (The legacy `publicview*.css` bundles add ~153 each, but those don't load on Minimalist KBs.) Custom CSS overrides often need `!important` too, or very high specificity selectors, to take effect.

## 2. Theme-Namespaced Selectors

Source: https://support.knowledgeowl.com/help/default-custom-css

Most default selectors are scoped under a theme class like `.hg-minimalist-theme`. Writing `.some-element { color: red; }` likely won't work — you typically need:

```css
.hg-minimalist-theme .some-element { color: red; }
```

**Note:** `.hg-minimalist-theme` is the selector for the Minimalist theme, which most new customers are locked into. Older customers may be on other themes — the body class is `hg-{theme_name}-theme` with `theme_name` one of `classic` (also the fallback), `modern`, `minimalist`, or `clayton` — so the CSS you need can vary significantly between KBs. Always check the existing selector specificity before writing overrides.

## 3. Competing Link Selectors

Source: https://support.knowledgeowl.com/help/default-custom-css

Rules like `a:not(.btn)` appear multiple times, from **two different sources** that split base vs. hover:

- **Base link color** comes from the seeded Custom CSS: `.hg-minimalist-theme a:not(.btn), a:not(.btn) { color: var(--text-links-color) }` (default `#3C80BA`). A *generated* Style-Settings rule also sets a base `a:not(.btn)` color (a dark accent shade), but the Custom CSS rule wins the cascade.
- **Hover/focus color** comes from a *generated* rule (`.hg-minimalist-theme a:not(.btn):hover … { color: <accent shade> }`) — changing `--text-links-color` does **not** change hover; that follows the "Highlights & accents" Style Setting.
- Specific contexts override again in the seeded Custom CSS with `--primary-color` / `--secondary-color` (e.g. the search results pager).

Link styling can be tricky — make sure your selector targets the right context, and remember base and hover are controlled by different mechanisms.

## 4. Froala Image Classes and `.no-border`

Source: https://support.knowledgeowl.com/help/default-custom-css

Images inserted via the Froala editor can have classes applied (all in `ko-css.css`): `.fr-shadow`, `.fr-bordered`, and `.fr-rounded`. These are opt-in per image, not blanket defaults — but they appear frequently because the editor applies them.

**The values depend on whether the image is captioned**, because `ko-css.css` defines each class twice. KO's own rules near line 2522 are `img.fr-rounded, .fr-img-caption.fr-rounded img { border-radius: 10px }` and `img.fr-bordered, .fr-img-caption.fr-bordered img { border: solid 5px #CCC }` at specificity (0,1,1). But the file's last line (2714) is Froala's stock content stylesheet, minified, with `.documentation-article img.fr-rounded { border-radius: 100% }` and `.documentation-article img.fr-bordered { border: solid 10px #CCC; box-sizing: content-box }` at (0,2,1). Inside an article the later, more specific Froala rules win, so:

| Image | `.fr-bordered` | `.fr-rounded` |
|---|---|---|
| Plain `<img>` in the article body | **10px** `#CCC` border | **circle** (`border-radius: 100%`) |
| Captioned (`span.fr-img-caption.fr-bordered > … img`) | 5px `#CCC` border | 10px radius |

`.fr-shadow` is consistent: `box-shadow: 0 1px 3px rgba(0,0,0,.12), 0 1px 1px 1px rgba(0,0,0,.16)` for both. Override at (0,2,1) or higher (`.hg-minimalist-theme .documentation-article img.fr-bordered`) or the Froala block silently keeps winning.

The `.no-border` class KnowledgeOwl's docs reference is **not** in any public bundle or the seeded Custom CSS template (the only `.no-border` in the codebase is `.page-header.no-border` in the admin app's `application.css`) — if a KB relies on it, the rule was added to that KB's own Custom CSS (define it yourself if you want it).

## 5. TOC Slideout Layout Coupling

Source: https://support.knowledgeowl.com/help/default-custom-css

The table of contents couples one width across three rules in two files:

```css
/* ko-css.css — the TOC panel itself */
.slideout-menu { width: 360px; }

/* seeded Custom CSS — closed position + the article panel's open-state shift */
.hg-minimalist-theme.hg-2column-layout .slideout-menu { left: -360px; }
.hg-minimalist-theme #ko-article-cntr.slideout-panel.open {
  transform: translateX(360px);
  width: calc(100% - 360px);
}
```

Changing one without the others breaks the layout. If you modify the TOC width, update all of them. (At ≤991px the seeded Custom CSS resets the open panel to `width: 100%`.)

When the TOC is set to stay open (`toc-always-open`), `ko-css.css` also shifts `.hg-header` and `.ko-site-footer` with `transform: translateX(360px)` at 992px and wider (`transform: none` on the header with `top-nav-full-width`). A transform makes the element the containing block for its `position: fixed` descendants, so a fixed sidebar placed in the Top Navigation HTML stays inside the bar. Before fixing anything to the viewport from inside the bar, check the bar's computed `transform` (one build found an identity matrix there) and reset it, or put the element in the Body HTML.

### First establish WHICH branch the KB runs — it decides whether CSS can fix it at all

`help/partials/slideout-left.phtml` forks on the very first line:

```js
if ($('.slideout-new').length > 0 && $('.hg-minimalist-theme').length > 0)
```

| Branch | Mechanism | What controls the shift |
|---|---|---|
| **`.slideout-new` + Minimalist** (the modern path) | A **pure class toggle** — `$("html").toggleClass('slideout-open')`, plus `.open` on the menu and panel. **Slideout.js never initializes**, and the hidden `.slideout-width` input is **never read**. | **CSS, entirely.** The rules above are the whole story. |
| **`else`** (legacy) | Runs `new Slideout({...})` with `slideWidth = $('.slideout-width').val()` (default **360**). Slideout.js writes **inline** `transform` / `width` onto the elements. | **Inline styles**, which beat any stylesheet rule — including `!important` in Custom CSS at equal specificity. |

Why it matters: diagnosing a "the panel won't move" bug in the wrong branch sends you either to change the `.slideout-width` setting on a KB that never reads it, or to fight an inline style you can't find in the CSS. **Check for `.slideout-new` on the page first.** On the legacy branch, CSS alone won't win — adjust the width input, or override after Slideout.js has written its inline values.

## 6. Anchor Link Offset for Fixed Navigation

Source: https://support.knowledgeowl.com/help/fix-anchor-links-hidden-by-top-navigation

Anchor links scroll behind the fixed top navigation bar. KnowledgeOwl compensates with invisible `.toc-anchor` elements (rule lives in the seeded Custom CSS, scoped `.hg-minimalist-theme .toc-anchor`):

```css
.toc-anchor {
    display: block;
    height: 140px;
    margin-top: -140px;
    visibility: hidden;
}
```

Any custom anchor approach needs to account for the fixed nav height.

KO's newer **Header anchors** feature (a per-KB setting; `header-anchors.phtml`) uses a different mechanism: it adds `.ko-header-anchor` to `.hg-article-body h1`–`h6` on article pages and `ko-css.css` gives that class `scroll-margin-top: 100px`. The two offsets (140px vs 100px) are independent, so a theme that changes the nav height has to update both.

## 7. Alert Box Pseudo-Elements

Source: https://support.knowledgeowl.com/help/change-alert-div-icon

Alert/callout boxes use `::before` pseudo-elements for icons — a `65px × 60px` **floated** block holding a 48px Font Awesome 6 Pro glyph (weight 900), from the seeded Custom CSS. Because the icon is a float:

- **Paragraphs** get no margin — the text simply wraps around the float (the four typed alerts get `min-height: 90px` so short ones don't collapse below the icon, and `p` inside `.alert-info` / `.alert-success` / `.alert-warning` get `margin-top: 0`; **`.alert-danger p` is left out of that rule**, so danger alerts keep the 20px paragraph top margin and sit lower than the others).
- **Lists** don't wrap cleanly, so the seeded CSS offsets them explicitly: `.alert ul, .alert ol { margin-left: 75px }`.

Other block elements you place inside alerts may need the same `margin-left` treatment to avoid overlapping the icon. Per-type icons/colors: `.alert.alert-danger/-info/-success/-warning` each set a background, border, and a `content: "\fXXX"` glyph.

The Restricted Access template's alert is `.alert-danger` with its own `<i class="fa fa-exclamation-triangle">` in the `<h4>`, so both the seeded `#f8918b` glyph and that icon render: two warning icons. `.hg-site-login .alert::before { display: none; }` removes the seeded one.

## 8. Theme Builder Can Overwrite Custom CSS

Source: https://support.knowledgeowl.com/help/theme-colors

Theme color settings are rendered as generated CSS rules injected into the page just *before* the Custom CSS (see the defaults doc's "Theme Builder Color Mapping"). They don't rewrite your Custom CSS text, but changing them after a customization can silently fight it: a new generated color re-paints any element your CSS didn't explicitly pin, and computed derivatives (TOC hover, borders, button hovers) shift with them. After theme-builder changes, re-verify the customized pages.

## 9. Responsive Breakpoints

Source: https://support.knowledgeowl.com/help/default-custom-css

KnowledgeOwl uses Bootstrap 3 breakpoints plus custom ones (the custom ones live in the seeded Custom CSS). The most important breakpoints for custom CSS:

| Breakpoint | Direction | Typical Use |
|------------|-----------|-------------|
| 576px      | `min-width` | Seeded homepage "category list 2-up" rules. **Dead code**: they are written `.hg-minimalist-theme .hg-home-page …` with a space, and both classes are on `<body>` (see §15), so they never match |
| 767px      | `max-width` | `ko-css.css`: all `icon-cats` tile grids collapse to `repeat(auto-fit, minmax(190px, 1fr))`; nav items stack |
| 768px      | `min-width` | Tablet (Bootstrap `sm`) |
| 991px / 992px | `max` / `min` | Small desktop / landscape tablet (Bootstrap `md`); ≤991px also disables the TOC-open article squeeze and switches `col5`/`col6` tiles to auto-fit; **≥992px is the only range where `.toc-always-open` and `.is-author` layout rules exist** |
| 1200px     | `min-width` | Large desktop (Bootstrap `lg`) |
| 1473px     | **`max-width`** | Three-column squeeze: below this, content narrows to 700px and the right column widens (KO-specific, seeded) |

**Note:** watch the directions — 1473px is a `max-width` query (it applies to screens *narrower* than 1474px), not a `min-width` one. `ko-css.css` also has a `min-width: 1400px` rule for wide screens. The stock homepage tiles have **no** breakpoint between 768px and 991px: a `col=4` grid stays four across down to 992px, then jumps to auto-fit at 767px.

## 10. Custom Utility Classes to Know

Source: https://support.knowledgeowl.com/help/default-custom-css

| Class | Purpose |
|-------|---------|
| `.no-border` | Referenced in KO docs for removing image borders/shadows, but **not defined** in the platform CSS or the seeded template — add your own rule (see quirk #4) |
| `.check-list` | Styled bullet list with FontAwesome checkmarks (`ul.check-list`, seeded Custom CSS lines ~565–579). (**Note:** This is a Support KB-specific artifact that was never supposed to be in the default custom CSS. It's flagged for removal, but documenting here since it currently exists in the seeded template and can cause unexpected styling.) |
| `.toc-anchor` | Invisible anchor offset for fixed nav (seeded Custom CSS; see quirk #6) |
| `.margin-top-20` | Spacing utility (seeded Custom CSS, scoped `.hg-minimalist-theme .margin-top-20` — no sibling sizes exist) |
| `.hg-minimalist-theme` | Primary theme wrapper (used for selector scoping) |
| `.hg-2column-layout` | Two-column layout variant |
| `.hg-3column-layout` | Three-column layout variant |
| `.slideout-menu` | TOC sidebar container — the class that carries the panel CSS (`width: 360px`, fixed position) |
| `.slideout-new` | Marker class on `.hg-site-body` for the newer slideout system. It appears in HTML markup but has **no CSS definition** — it's a JavaScript hook; the panel styling is all on `.slideout-menu` / `.slideout-panel`. |

## 11. Image Caption Selectors (`fr-img-caption`)

Source: https://support.knowledgeowl.com/help/style-image-captions

Captioned and non-captioned images use different selectors. Captioned images are wrapped in `span.fr-img-caption`, which gets its own border and layout styles. The styling is layered: `ko-css.css` sets a hardcoded base (caption background `#656565`, wrapper border `2px solid #bdc3c7`, Minimalist override to `#1d284f`), then the **seeded Custom CSS** re-styles it with variables — background `var(--primary-color)` (default `#1d284f`), border removed, caption links `var(--image-caption-link-color)` (default `#F6A267`, hover `var(--secondary-color)`). Since the final layer uses the KB's Custom CSS variables, actual values vary per KB. Be aware of this split when writing image-related CSS — you may need separate rules for captioned vs. non-captioned images.

## 12. Nested Ordered List Numbering

Source: https://support.knowledgeowl.com/help/customize-nested-numbered-list-styles

The default CSS enforces a three-tier numbering hierarchy for ordered lists inside articles:

- Level 1: `decimal` (1, 2, 3)
- Level 2: `lower-alpha` (a, b, c)
- Level 3: `lower-roman` (i, ii, iii)

These are set on `.hg-article-body ol` with child combinators, in the seeded Custom CSS (which also adds `.hg-article-body ol li { padding: 10px 0 }`). Custom list styling needs to match or override these specific selectors.

**Note:** This numbering hierarchy was originally Support KB-specific and shouldn't have been hard-coded into the default theme, but it was. It's flagged for removal from the default theme.

**Custom `<ol>` shrink-wrap gotcha:** if a *custom* ordered-list component renders shrink-wrapped to ~content width instead of filling its column, check the KB's **own** Custom CSS for an inherited `li { display: table }` (or `ol li { display: table }`). This is **not** a KO default — no current or legacy KO bundle sets it (the platform's `display: table` rules are all Bootstrap clearfixes like `.documentation-body::after`) — but individual KBs sometimes carry it, and `display: table` on a list item shrinks it to its content. Override on the component with `display: block !important; width: auto`. (This one hides from computed-style spot-checks — colors/fonts all pass; it only shows up as a width problem in a visual preview.)

## 13. Search Bar Border Pattern

Source: https://support.knowledgeowl.com/help/default-custom-css

Individual search input elements have their borders removed (`.hg-search-bar input.form-control`, `.input-group-btn .btn` → `border: none`). The visible border is on the outer `.input-group` wrapper instead (`1px solid var(--input-border-color)` + a soft box-shadow). Focus state is handled via `.hg-search-bar .input-group:focus-within:not(:focus-visible)`, which adds a `box-shadow: 0 0 0 2px var(--input-focus-color)` ring. All of this lives in the seeded Custom CSS. Styling the search bar requires targeting the wrapper, not the input.

**The same token colors the search button's text.** The seeded `.hg-minimalist-theme span.input-group-btn .btn-default { color: var(--input-border-color) }` makes the "Search" button's label the border gray, so a gray chosen to give the border 3:1 fails the label's 4.5:1. Give the button its own color.

**Other form fields** (login, contact, modals) keep Flat UI's screen border, `.form-control { border: 2px solid #bdc3c7 }`, turquoise `#1abc9c` on focus. The seeded Custom CSS narrows the contact form's fields with `.hg-minimalist-theme .hg-contact-form-container .form-control { border: 1px solid #bdc3c7 }` (0,3,0), and modal fields to 1px, so a theme border color there needs that specificity, not `!important`. Flat UI's `.form-control { border: 2px solid #ddd !important }` is inside `@media print`, so it does not apply on screen.

**Seeded focus-ring list has a missing comma.** The long `:focus-visible` selector list near the end of the template omits the comma after `.hg-minimalist-theme .ko-large-search input.form-control:focus-visible`, so that selector and the next one (`button.btn.btn-success:focus-visible`) fuse into one descendant selector that never matches. It happens to be harmless today because both elements are also caught by the generic `.form-control:focus-visible` and `.btn-success:focus-visible` entries in the same list, but if you copy that block into a theme and trim it, keep the comma in mind: the two specific entries are not doing anything.

## 14. PDF-Specific CSS Rules

Source: https://support.knowledgeowl.com/help/default-custom-css

Some elements are hidden on screen but visible in PDFs. For example, `.pdf-header` uses `display: none` by default but switches to `display: block` in PDF context. When writing CSS for elements that appear in both web and PDF views, check whether PDF-specific rules already exist.

To apply styles only in PDFs, begin your selector with `.hg-pdf`:

```css
.hg-pdf .some-element { font-size: 14px; }
```

See: https://support.knowledgeowl.com/help/pdfs#styling-pdfs

**PDF DOM is minimal — and `.hg-pdf` is NOT under the theme class.** The exported PDF's DOM is just `.hg-pdf > .documentation-article > [your article body HTML]` (`PdfGenerator.php`):

```html
<body class="hg-site hg-minimalist-theme">
  <div class="hg-pdf">
    <div class="documentation-article">…article body…</div>
  </div>
</body>
```

Two traps follow:

1. **`hg-minimalist-theme` sits on `<body>` — an ANCESTOR of `.hg-pdf`, not a descendant** — so a `.hg-pdf .hg-minimalist-theme …` fence never matches in a PDF (this silently killed an alert-icon hide for a whole version). The correct PDF prefix is **`.hg-pdf .documentation-article …`**.
2. **The page-type class (`.hg-article-page`, etc., see §15) and all page chrome are absent** — no breadcrumbs, related, ratings, comments, or reading-panel wrappers exist in the PDF. Don't rely on them in PDF selectors.

**What the PDF `<head>` actually contains** (`PdfGenerator::createPDF`, in order): the KB's Custom `<head>` with its `<script>` tags stripped; the theme's font links **including the Font Awesome bundle** (`KbRenderer::font($linkOnly=false, $includeFontAwesome=true)`); one `<style>` of raw CSS from `ResourceLoader::loadRawPdfCss()` (Bootstrap + Flat UI + `ko-css.css` + `public/css/pdf.css` for current themes, or the legacy `publicview` bundle + `pdf.css` for older custom-HTML themes); then `KbRenderer::css()`, which is the **same** inline block the live page gets, so both the generated Style-Settings rules (heading colors, the 16px body pin) **and** the Custom CSS with its `:root` tokens are present. `pdf.css` itself only caps `.hg-article-body img` at `max-width: 100%`, zeroes `.hg-article` padding/border, and hides `.ko-article-actions`, `.hg-article-pdf` and `.hg-article-footer`; it sets no colors.

Common gotcha: Font Awesome alert icons (`.alert.alert-{type}::before { content:"\fXXX" }`, from KO's default template) render as tofu (□). The FA stylesheet *is* linked, but the old WebKit inside wkhtmltopdf does not reliably load the Pro 6 webfonts before capture, so treat the glyphs as unavailable and hide them:

```css
.hg-pdf .documentation-article .alert::before { content: none !important; display: none !important; }
```

**One weak rendering engine, plus an assembler — never depend on JS or advanced layout.** Every PDF type renders article HTML through **wkhtmltopdf** (Knp\Snappy) and then hands the pages to **mpdf** only for assembly (importing the wkhtmltopdf pages, header/footer HTML, watermark, password, and for Full PDFs the cover page and table of contents; `FullPdf.php` still carries the old `$mpdf->WriteHTML(... hg-pdf ...)` article path, commented out). `ArticleVersionPdf.php` just calls `PdfGenerator::createPDF()`. So the layout engine is the same everywhere, and it is an old QtWebKit build:

- **JavaScript runs, with a fixed 1000ms `javascript-delay`**, and is unreliable: on large or Word-pasted articles scripts frequently don't finish before capture, so a script that works on the live page silently no-ops in the PDF. `<iframe>`s are stripped before rendering. If the first render throws, KO retries with YouTube/Vimeo embeds hidden, and a third attempt runs with `disable-javascript`, `disable-external-links` and `no-images`, so a PDF can legitimately come back with no images and no JS at all.
- **No CSS Grid and only old-syntax flexbox**, so grids collapse to one column and flex-positioned `::before` counters drift (numbered-step digits float outside their circles, etc.).

Practical rule: anything that must render in a PDF should be **CSS-only and simple-layout** (block/table, not flex/grid) and must not rely on JS. Give decorative `::before` counters a plain inline fallback for the PDF context. (This is why the Approved-By / metadata patterns moved to CSS-only — see the customer project notes.)

**Dark component panels vs. the white-page text fence.** If a component keeps a dark background in the PDF, the usual "make PDF text dark on white paper" fence — e.g. `.hg-pdf .documentation-article p, .hg-pdf .documentation-article li { color: #212121 }` (a rule you add; KO's `pdf.css` has none) — turns the text *inside* the dark panel unreadable (dark-on-dark). Re-lighten per panel with a **more specific** selector — an `#id` in the chain outranks the class-only fence:

```css
.hg-pdf .documentation-article #my-dark-panel p,
.hg-pdf .documentation-article #my-dark-panel li { color: #fff; }
```

Specificity trap: a `.hg-pdf …` override that merely **ties** the screen rule's specificity **loses**, because the screen rule usually sits later in the file. Add an extra wrapper class (or an `#id`) to the PDF override so it actually wins.

## 15. Page-Type Body Classes

Different page types get different high-level classes applied to the `body` element. These selectors are important for writing page-specific custom styles:

| Body Class | Applied To |
|------------|------------|
| `.hg-article-page` | All article and category pages |
| `.hg-category-page` | Category pages (always paired with `.hg-article-page`) |
| `.hg-blog-page` | Blog-style category pages (paired with both above) |
| `.hg-home-page` | Homepage |
| `.hg-search-page` | Search results page |
| `.hg-contact-page` | Contact form pages |
| `.hg-login-page` | Reader login pages |
| `.hg-widget-page` | **All three** article-list pages — new / updated / popular share one class |
| `.hg-glossary-page` | Glossary |
| `.ko-error-page` | 404. Note the **`ko-`** prefix, not `hg-`. The Top Navigation HTML **does** render here; see §53 |
| `.ko-manage-subscriptions-page` | Manage reader subscriptions — also **`ko-`** prefixed |
| *(none)* | **Restricted-access ("no access") page has NO distinct page class.** It renders via the login body path, so scope it with `.hg-site-login` or `.login-container`; full matrix in §53 |

The body class is assembled as `hg-site [theme] [page-name] [layout] [toc]` (`site-wrapper.phtml`), with `page-name` coming from `HelpController::__pageName`. **The prefix is inconsistent** — most pages are `hg-`, but 404 and manage-subscriptions are `ko-`, and the restricted-access page gets none at all. Don't guess a class from the page's name; check this table.

**The contact form's three steps share `hg-contact-page`** (`HelpController`). `contact-us` is a one-field form that posts to `contact-feedback`; only `contact-feedback` has `form#ko-contact-form`, holding `.recommended-container` (suggested articles: `li > h4 > a.suggested-article` plus `.hg-date`) and `.hg-contact-form-container`; `contact-successful` follows. `.hg-contact-page:has(#ko-contact-form)` scopes a rule to the second step. On a Zendesk KB with the Priority field on, that field is a Bootstrap `.form-group.col-lg-4` (floated, a third wide from 1200px) followed by a `<div style="clear:both;">`, which takes a cell of its own if the container becomes a grid (`contact-feedback.phtml`).

```css
/* Target only article pages (exclude categories) */
body.hg-article-page:not(.hg-category-page) .some-element { ... }

/* Target only category pages */
body.hg-category-page .some-element { ... }

/* Target only homepage */
body.hg-home-page .some-element { ... }
```

**Gotcha:** Category pages have *both* `.hg-article-page` and `.hg-category-page`. The source CSS uses `.hg-article-page:not(.hg-category-page)` to target articles only — if you use just `.hg-article-page`, your styles will also hit category pages.

**Gotcha — the theme class and the page class are on the SAME element:** `.hg-minimalist-theme` (the theme class) and the page-type classes (`.hg-home-page`, `.hg-category-page`, etc.) are all applied to the same `<body>`. So a *descendant* selector with a space between them (`.hg-minimalist-theme .hg-home-page …`) does **not** match — there's no ancestor/descendant relationship. Use a **compound** selector with no space: `.hg-minimalist-theme.hg-home-page …`. This fails silently — the rule simply never applies, with no error — so homepage/category-scoped overrides written with a space appear to "do nothing."

**KO's own seeded template makes this mistake five times**, which is a useful warning about copying its patterns. In `custom-css.css` the rules at lines 99 (`.hg-minimalist-theme .hg-category-page .hg-article-body`), 226 (`.hg-minimalist-theme .hg-category-page .category-list .col-md-6.col-lg-4`), 358 (`.hg-minimalist-theme .hg-home-page .category-header`), and the 576px / 992px media-query rules at 878 and 895 (`.hg-minimalist-theme .hg-home-page .category-list > div`) are all written with the space, and no page class ever appears on anything but `<body>` (verified against every reader template). They have never applied on any KB. The correct compound form does appear elsewhere in the same file (`.hg-minimalist-theme.hg-3column-layout:not(.hg-home-page) .ko-content-cntr`), so the template is not a reliable model for this.

**Same trap, `body` edition: `.hg-minimalist-theme body { … }` never matches either.** The theme class is *on* `<body>` (`site-wrapper.phtml`), so the descendant form has no element left to select and the rule is dead. This one is easy to write without thinking, because "set the theme's body color" reads naturally as `.hg-minimalist-theme body`. Use the compound `body.hg-minimalist-theme { … }`, or just `.hg-minimalist-theme`. A shipped v10 carried a brand body color written the dead way for two months while the text stayed on KO's stock `#34495e`.

## 16. Z-Index Layering Gaps

The default CSS uses z-index values with large gaps between layers. If you create positioned elements (sticky headers, floating buttons, overlays), be aware of the existing layers (from `ko-css.css` unless noted):

| Z-Index | Used By |
|---------|---------|
| 0 / 1 | `.slideout-menu` (closed TOC panel) / `.slideout-panel` (article panel) |
| 2 | Slideout toggles, the **open** Minimalist TOC (`.documentation-categories.slideout-menu.open`), right column |
| 3 / 5 | Loading spinner / article preview bar |
| 20 | Search type-ahead menu (`.ui-menu`, the class KO's autocomplete library still emits) |
| 100 | `.back-to-top` snippet (seeded Custom CSS) |
| 1030 | Fixed navbar (Bootstrap `.navbar-fixed-top`) |
| 1031 | Minimalist `toc-always-open` TOC sidebar at ≥992px (sits just above the navbar) |
| 1040 / 1050 | Bootstrap modal backdrop / modal dialogs (`ko-css.css` repeats 1050 on `.modal-dialog`) |

Custom positioned elements should avoid 1030+ unless you intend to overlay the header, TOC, or modals.

**The article panel is a stacking context, so a fixed element inside it cannot reach the navbar's layer.** `ko-css.css` gives `.slideout-panel` (the `#ko-article-cntr` wrapper around every article) `position: relative; z-index: 1`, which makes it a stacking context. Every descendant, `.hg-article-body` included, is layered inside z-index 1, so a `position: fixed` drawer or overlay placed in the article markup paints under the fixed top bar (1030) and the author bar (1032) however high its own z-index, and `!important` changes nothing. Re-parent such elements to `<body>` when the script initialises (`document.body.appendChild(el)`) and they layer normally.

## 17. Colors Are CSS Variables (Theme-Dependent)

Many colors in the *seeded Custom CSS* use CSS custom properties (`var(--primary-color)`, `var(--text-links-color)`, etc.) rather than hardcoded hex values. The variables are defined in the KB's own Custom CSS — the theme builder does **not** set or override them (it generates separate selector-level rules; see quirk #8). This means:

- The template defaults (e.g., `--primary-color: #1d284f`) may not match what a specific customer's KB uses — anyone can have edited the KB's Custom CSS
- Always check the customer's HTML snapshot or live KB to see the actual computed values
- When overriding colors, you can either set a new value on the variable (`--primary-color: #ff0000`) to change everything that *references the variable*, or override the specific property on the specific selector — but remember theme-builder-generated colors (heading colors, TOC hover, button colors) don't go through these variables at all

## 18. Deep Selector Nesting for Theme Overrides

Theme-specific styles often use deeply nested selectors (5–7 levels), for example:

```css
.hg-minimalist-theme .documentation-article .fr-img-caption .fr-img-wrap a > span { ... }
```

This creates high specificity that's difficult to override without equally deep selectors or `!important`. When your override isn't taking effect, check whether the default rule uses deep nesting — you may need to match or exceed its specificity.

## 19. Full-Bleed Footer (and other edge-to-edge bands)

The footer (`.ko-site-footer`) — and similar bands — are Bootstrap `.row` elements nested inside a padded, max-width content container. A plain `background` on one therefore stops short of the viewport edges (you get white gutters on the left and right). To stretch a band edge-to-edge regardless of how deeply it's nested, pull it out with symmetric negative side margins:

```css
.hg-minimalist-theme .ko-site-footer {
  margin-left: calc(50% - 50vw);
  margin-right: calc(50% - 50vw);
  /* width stays auto and fills out to the viewport edges */
}
```

This works when the container is horizontally centered (the usual case). The `50vw` references the viewport *including* the scrollbar, so after applying it, verify there's no unwanted horizontal scrollbar (fine in practice on KO, but check).

## 20. Article Panels Default to White (Dark-Theme Trap)

When converting to a dark theme, it's easy to transparentize the obvious content wrappers (`.documentation-body`, `.ko-content-cntr`, `.ko-homepage-top`) and still be left with a **white content column** — because `ko-css.css` sets white on two *inner* article panels that are easy to miss:

```css
.documentation-article { background-color: #fff; box-shadow: 5px 0 5px -2px #888; }
.hg-article            { background: #fff; }
```

Override **both** (transparent, or your dark fill), and kill the `.documentation-article` box-shadow:

```css
.hg-minimalist-theme .documentation-article,
.hg-minimalist-theme .hg-article { background: transparent !important; }
.hg-minimalist-theme .documentation-article { box-shadow: none !important; }
```

These are plain single-class rules (low specificity), so a scoped override wins easily — the trap is simply *forgetting* they exist, since the outer wrappers are the ones you think of first.

Two footnotes from the source. On Minimalist the box-shadow is already gone (`.hg-minimalist-theme .hg-site-body .documentation-article { box-shadow: none }` in `ko-css.css`), so the `box-shadow: none` line above is insurance for other themes rather than a fix you will see. And the outer wrappers are not transparent by default either: `ko-css.css` paints `.hg-site` grey (`#eee`) and the seeded Custom CSS repaints `.hg-site` and `.hg-minimalist-theme .documentation-body` with `var(--white)`, so a dark theme that only re-tokens `--white` will also turn those two surfaces, which is sometimes what you want and sometimes not.

## 21. Href-less `<a>` Are Hidden as Anchor Jump-Targets

`ko-css.css` treats any anchor **without an `href`** as an in-page jump target and hides it:

```css
.hg-minimalist-theme a:not([href]):not(.ko-anchor-icon) {
  display: block; height: 100px; margin-top: -100px; visibility: hidden;
}
```

**Gotcha:** if you build clickable-looking cards/tiles as `<a>` with no `href` (e.g. placeholder links before real routes exist), KnowledgeOwl renders them **invisible** — they sit in the DOM at full size but are `visibility:hidden`, so they never paint. This is easy to misdiagnose as the markup being *stripped* (it isn't — inspect and you'll find the elements present with `visibility:hidden`).

Fixes: use `<div>` for dormant/placeholder cards (switch to `<a href>` once wired to real routes), or give them a real `href`. Distinct from the `.toc-anchor` offset in §6, though it's the same underlying "href-less anchor = jump target" behavior.

## 22. Homepage Article Panel Has a Fixed (Viewport-Derived) Height

For the TOC slideout mechanism, KO pins the homepage article container's height to its ancestors — `ko-css.css` sets `.hg-article { height: 100% }` (and `.hg-site-body .documentation-article { min-height: calc(100vh - 60px) }`, which Minimalist tightens to `calc(100vh - 110px)`, or `- 160px` under an editor bar), so the panel chain (`#ko-article-cntr` / `.ko-content-cntr` / `.hg-article`) resolves to roughly the viewport height, *not* to the content. Stock homepages are short enough to fit, but a **taller custom homepage overflows it**: the content spills out visually (overflow is visible, so you still see it) and the footer — positioned after the pinned-height panel — rides **up over** the content.

Fix by letting the homepage containers grow to their content:

```css
.hg-minimalist-theme.hg-home-page #ko-article-cntr,
.hg-minimalist-theme.hg-home-page .ko-content-cntr,
.hg-minimalist-theme.hg-home-page .ko-content-cntr .hg-article,
.hg-minimalist-theme.hg-home-page .ko-content-cntr .hg-article-body {
  height: auto !important;
}
```

Scope the homepage fix to `.hg-home-page` so it stays independent of other pages. Related to the slideout coupling in §5.

**Article pages carry the same pin.** The article slideout panel gets the same viewport-derived fixed height, so a long article — or one with a reading panel — can clip its body and let the footer ride up over the content, exactly as on the homepage. Release it the same way, scoped to the article context:

```css
.hg-minimalist-theme #ko-article-cntr,
.hg-minimalist-theme .ko-content-cntr,
.hg-minimalist-theme .ko-content-cntr .hg-article,
.hg-minimalist-theme .ko-content-cntr .hg-article-body {
  height: auto !important;
}
```

Also give the article wrapper `display: flow-root` so it contains KO's floated comment form — otherwise the float escapes the panel and overlaps the footer:

```css
.hg-minimalist-theme .hg-article { display: flow-root; }
```

## 23. Reader-Login Page: Light Panels + TWO Flash Mechanisms (Dark-Theme Trap)

The reader-login page (`/help/readerlogin`, body class `hg-login-page`) is **not** dark "for free" — it renders in flat-ui/Bootstrap **light** panels. Under a dark theme its light label/link text lands on white → invisible ("Username", "Password", "Don't have a login?"). Darken everything, scoped to the space-less compound `.hg-minimalist-theme.hg-login-page` (see §15):

- the login `.panel.panel-default` (+ `.panel-heading` / `.panel-title`)
- `.form-control` inputs + `.control-label` labels
- the "Don't have a login?" `.alert.alert-default`
- the signup / reset modals (`#hg-reader-signup` / `#hg-password-reset`): `.modal-content`, `-header` / `-footer` / `-title`, labels, `.btn-danger` (Cancel), and the close `×`

**The bigger trap: the login page shows flash messages via TWO *different* class families** — fixing only one silently misses the other:

- **`.alert.*`** (`alert-warning` / `-info` / `-success` / `-danger` / `-default`) → signup errors + password-reset confirmations.
- **`.bs-callout.*`** (`bs-callout-warning` / `-danger` / `-info` / `-success`) → **login errors**, e.g. `<div class="bs-callout bs-callout-warning">Incorrect Username or Password.</div>`. This is a `bs-callout`, **not** an `.alert`, so an `.alert`-only fix leaves login errors light-on-light.

Both families carry light default fills — the `.alert.*` backgrounds come from the seeded Custom CSS (`#F4E2E2`, `#F0F7FD`, …) and the `.bs-callout-*` fills from `ko-css.css` (`#fcf2f2`, `#fefbed`, …). None of them are `!important` in the source, but they sit at various cascade positions relative to where your override lands, so the safe pattern is higher specificity **plus** `!important`, targeting **both** families:

```css
/* dark fill + light text for panels AND both flash mechanisms (example colours) */
.hg-minimalist-theme.hg-login-page .panel.panel-default,
.hg-minimalist-theme.hg-login-page .alert,
.hg-minimalist-theme.hg-login-page .bs-callout,
.hg-minimalist-theme.hg-login-page .modal-content {
  background: #180048 !important;                 /* your dark panel colour */
  border: 1px solid rgba(255,255,255,0.08) !important;
  color: #F0FFFF !important;                       /* your light text colour */
}
/* accent left-border per flash type — cover BOTH families */
.hg-minimalist-theme.hg-login-page .alert.alert-warning,
.hg-minimalist-theme.hg-login-page .bs-callout-warning { border-left: 3px solid #FFD84F !important; }
.hg-minimalist-theme.hg-login-page .alert.alert-danger,
.hg-minimalist-theme.hg-login-page .bs-callout-danger  { border-left: 3px solid #ff8b8b !important; }
/* …repeat for -info (cyan) and -success (green) */
```

**A light card on a dark page: set the text color on the card, not `body`.** The card, both message families and the sign-up and Reset Password windows sit inside `.login-container` (§57) and inherit its color, so a near-white `body` color turns them near-white on white. The card is KO's `.hg-site-login .panel`; the stock Login HTML only wraps `[template("login-page")]` in `.container.login-container`, so styling that wrapper as a card too nests a second card around KO's.

**Finding the flash markup:** these states only appear after a form POST, so they're not in a static login-page snapshot. The login page is **public**, so the fastest way to capture the real DOM is to drive it in a browser (submit the form to trigger the message) and inspect — that's how the `.bs-callout` login-error mechanism surfaced after an `.alert`-only fix had missed it. Same dark-theme-trap family as §20 (white article panels) and §22 (fixed panel height).

## 24. TOC Hover/Active Highlight Is GENERATED, and Paints on Multiple Elements

The Minimalist theme's TOC hover/active background is a **generated Style-Settings rule**, not static CSS. `KbRenderer` computes it from the "Table of contents / Column background" color — **darkened by 10/255 per RGB channel** (stock `#F8F4F1` → `rgb(238,234,231)` = `#EEEAE7`, the familiar warm peach) — and paints it across a dozen selectors at once (`$minimalistTocClasses`): container-level (`.category-link-container:hover/.active`, `.article-container:hover/.active`, `li.active`) *and* link-level (`.documentation-categories li a:hover`, `.article-link:hover/.active`).

What you *see* is whichever painted element is innermost, and that differs per type:

- **Categories:** the link — `a.documentation-category` (matched by `li a:hover`) paints over its `.category-link-container` wrapper.
- **Articles:** the list item — `.article-container:hover` / `.article-container.active`.

Consequences for a restyle:

1. A single `<li>`-level override kills the beige for articles but leaves it on categories — a "looks fixed until you hover a category" bug. You must override **both container-level and link-level** selectors.
2. The color isn't in any stylesheet — changing the TOC background Style Setting silently changes the hover color too.
3. `ko-css.css` also has static `#ddd` fallbacks on the same elements (`.article-container:hover`, `.category-link-container:hover`, `li a:hover`), so killing only the generated rule can reveal gray. And there is a **second generated hover color** underneath: for every theme `KbRenderer` emits the TOC background **lightened** by 20/255 per channel on the unscoped `.article-container:hover`, `.category-link-container:hover`, `.documentation-categories li a:hover`, `.category-link-container.active`, `li.active` (`$effectMap['hover']`). On Minimalist the darker `.hg-minimalist-theme …` set wins by specificity, so removing only that set reveals the lighter tint, not the gray.

To find where a hover paints, hover the element and read the `:hover` chain: `[...document.querySelectorAll(':hover')].map(e => [e.className, getComputedStyle(e).backgroundColor])` (see `03-LOCALHOST_PREVIEW.md`). For a clean full-row highlight, kill the default on the painting elements and apply one tint to the row (the `<li>` for articles, the `.category-link-container` for categories), leaving the link plain. (The seeded Custom CSS also ships commented-out hover overrides wired to `--toc-category-hover-color` / `--toc-article-hover-color` — a customer may have uncommented those.)

## 25. Flexbox on `.ko-homepage-top` Collapses the Homepage Search

Making the homepage hero (`.ko-homepage-top`) a `display: flex; flex-direction: column` container — a tempting way to vertically center the title + large search — **shrinks the `[template("large-search")]` input to its content width** (the search becomes a flex item and stops filling the row). Space/center the hero with vertical **padding** instead; or, if you need flex, give the search wrapper an explicit width. (`.ko-homepage-top` is also full-bleed — it carries negative side margins — so it already spans edge-to-edge without flex.)

## 26. Homepage `icon-cats` Tiles Left-Align With Fewer Categories Than Columns

The homepage category tiles (`[template("icon-cats,col=N")]`, see `knowledgeowl-css-defaults.md`) render in an **N-track CSS grid** — `ko-css.css` sets `.cat-icons-cntr .category-list.colN { display: grid; grid-template-columns: repeat(N, 1fr) }`. The grid always reserves N tracks, so when the KB has **fewer categories than N** (e.g. 3 categories in a `col=4` grid), the tiles left-align and leave an empty trailing track instead of centering. Center them by switching the row to flex:

```css
.hg-minimalist-theme.hg-home-page .category-list {
  display: flex !important; flex-wrap: wrap; justify-content: center; gap: 22px;
}
.hg-minimalist-theme.hg-home-page .category-list > .cat-icon-panel {
  flex: 0 0 240px !important; max-width: 240px; float: none !important; margin: 0 !important;
}
```

The tiles are direct `<a class="cat-icon-panel">` children of `.category-list` (no wrapping `<div>`), so target `.category-list > .cat-icon-panel` — `> div` won't match.

> **Specificity trap — any later override of these properties must repeat BOTH selectors.** The base rule above is a two-selector list: `.hg-minimalist-theme.hg-home-page .cat-icons-cntr .category-list` is **(0,4,0)** while `.hg-minimalist-theme.hg-home-page .category-list` is **(0,3,0)**, and CSS resolves a rule at its **highest**-specificity selector. So the natural mobile override — written with just the short form inside a media query — loses at (0,3,0): the `gap` keeps its desktop value and the tiles stay one-per-row, **with no error**. Write the media query with both selectors:
>
> ```css
> @media (max-width: 767px) {
>   .hg-minimalist-theme.hg-home-page .cat-icons-cntr .category-list,
>   .hg-minimalist-theme.hg-home-page .category-list {
>     gap: 12px;
>   }
>   .hg-minimalist-theme.hg-home-page .category-list > .cat-icon-panel {
>     flex: 0 0 calc(50% - 6px) !important; max-width: calc(50% - 6px);
>   }
> }
> ```
>
> This cost a full debug cycle once — 2-up mobile tiles that appeared "not to apply" until the computed `gap` gave it away. If a responsive override of the tile grid seems inert, check which selector the browser resolved the rule at before touching anything else.

## 27. Centering an Icon in a Nav Toggle Button — Use Flex, Not `line-height`

KO's slideout toggles are `<button>`s holding a single Font Awesome glyph — e.g. the left TOC toggle `.ko-slideout-left-toggle` wraps `<i class="fa fa-bars fa-2x">`. To vertically center that icon in a taller nav bar, set the button to **`display: flex; align-items: center;` with a fixed `height`** — the same technique `.navbar-brand` uses. Do **not** reach for `line-height`: on an inline icon it only aligns the glyph to the text **baseline** (which sits below the visual center), so the icon rides high with a gap beneath it.

```css
.hg-minimalist-theme .ko-slideout-left-toggle {
  display: flex;
  align-items: center;
  height: var(--nav-height);   /* match the logo / .navbar-brand box height */
  padding-top: 0;              /* KO's default is padding-top: 11px with no bottom — that top-offsets the icon */
  padding-bottom: 0;
}
```

Leave KO's `float`, `width`, and `padding-right` in place so only the vertical alignment changes (the toggle's default box is documented in `knowledgeowl-css-defaults.md` → Navigation & Header).

## 28. Froala Article Editor Is an IFRAME (Editor-Only Overrides Behave Differently)

The article editor renders inside an **iframe**, which changes how "editor-only" CSS must be written. What loads in that iframe (current Svelte editor: `app-svelte/src/lib/FroalaEditor.svelte` builds `cssFiles`, `app-svelte/src/lib/froala/config.ts` passes them as `iframeStyleFiles`; the values come from `kb/article-svelte.phtml`):

1. Froala's own editor CSS.
2. The **`koFroalaEditor` bundle**: Bootstrap + Flat UI + `ko-css.css` + `github.css` + `public/css/app/article-content-editor.css` (editor-only tweaks such as the 930px canvas cap).
3. The KB's **compiled theme stylesheet**, `{projectID}_css.css` (`Model_Theme::cssFile`). `KbController` writes this file from `KbRenderer::css()` and regenerates it when the theme is saved, so it is the **same inline block the live page gets**: the generated Style-Settings rules **and** the Custom CSS, `:root` tokens included. (The file body still starts with the literal `<style type="text/css">` tag, which corrupts the first generated rule, the header background; nothing else is affected.)
4. The theme's font links, including the Font Awesome bundle.

So the differences from the live page are structural, not "which CSS loaded":

- **`.fr-box` lives in the PARENT document**, not the iframe — so `.fr-box .fr-element h1` (a common "style headings only in the editor" override) **never matches** the headings inside the editor.
- The iframe `<body>` carries `documentation-article hg-article-body fr-editor-svelte` (`editorBodyClass`, `config.ts:34`; Froala adds `fr-view`) — **crucially NOT `hg-minimalist-theme`**, no page-type class, no layout class — so every theme-scoped rule (`.hg-minimalist-theme …`) is dead inside the editor, while unscoped and `.documentation-article`-scoped rules apply.
- **Custom `<head>` is not loaded**, so any `<style>`, font `<link>` or script a theme puts there is absent. Tokens defined in Custom CSS's `:root` **are** present; tokens defined in Custom `<head>` are not.
- Because the seeded `.hg-minimalist-theme .documentation-article h1 { color: var(--primary-color) }` cannot match, the editor's H1 shows the **Header tags Style-Settings color** (the generated `.documentation-article h1, .cke_editable h1` rule) rather than `--primary-color`. That is stock KO behavior, not a theme bug.

This bites **two** text elements in practice: **headings** (a theme's `.documentation-article h1{…}`-style rule matches the editor body) and **links** (KO's seeded base-link rule from §3 — `.hg-minimalist-theme a:not(.btn), a:not(.btn){color:var(--text-links-color)}` — reaches the editor through its **second, unscoped** `a:not(.btn)` selector, so a re-tokened light link color renders unreadable on the white canvas).

### Editor Readability Guard (the canonical fix — paste whole into every build's Custom CSS)

This is **mandatory in every build** (see `CLAUDE-RULES.md` → "Editor Readability Guard", which has one exception, for a returning project's older theme). It's editor-only and provably safe — `fr-view` / `fr-editor-svelte` / `cke_editable` exist **only** inside the editor iframe, never on public pages or in PDF — so it cannot touch the live site. Literal hex on purpose: the guard's job is to be readable no matter what a theme has done to the `:root` tokens, and it must not depend on anything in Custom `<head>`, which the iframe never loads. Only change the hexes if a KB's editor canvas is intentionally not the default white.

```css
/* ── EDITOR READABILITY GUARD — keep readable text on the white Froala canvas ──
   The editor iframe loads the ko bundle + the compiled theme CSS (Style-Settings
   rules + Custom CSS) but its <body> has no theme class and Custom <head> is not
   loaded, so unscoped / .documentation-article-scoped theme text colors leak in
   while theme-scoped fixes do not. These editor-only selectors restore KO's stock
   readable colors. */
.fr-view, .fr-editor-svelte, .cke_editable { --text-links-color: #3C80BA; }
.fr-view h1, .fr-view h2, .fr-view h3, .fr-view h4, .fr-view h5, .fr-view h6,
.fr-editor-svelte h1, .fr-editor-svelte h2, .fr-editor-svelte h3, .fr-editor-svelte h4, .fr-editor-svelte h5, .fr-editor-svelte h6,
.cke_editable h1, .cke_editable h2, .cke_editable h3, .cke_editable h4, .cke_editable h5, .cke_editable h6 {
  color: #212121 !important;
}
.fr-view a:not(.btn), .fr-editor-svelte a:not(.btn), .cke_editable a:not(.btn) {
  color: #3C80BA !important;
}
```

Notes:
- The first line **re-points `--text-links-color`** inside the editor, which generically neutralizes *any* unscoped ko.css rule that consumes that token (belt-and-suspenders beyond the explicit link rule below it).
- Guard **headings and links only** — do **not** blanket-reset body `p`/`li` text: a blanket `!important` there would also override an author's own toolbar text colors (they'd look default-black while editing, then publish colored). If a specific build's authors color headings and you want those preserved in the editor, exclude them with `:not([style*="color"])` on the heading selector.
- (Source: current editor `FroalaEditor.svelte:50-55` builds `[froalaCss, koFroalaEditor bundle, …customCss, …fontFiles]`, `config.ts:29` applies it as `iframeStyleFiles`, `config.ts:34` sets `editorBodyClass`; the legacy `public/js/app/wysiwyg.js` (category, snippet and home-page editors) does the same at `:46-50`, `:901`/`:1086` and `:906`/`:1089`. `customCss` is `Model_Theme::cssFile`, written by `KbController` from `KbRenderer::css()`. The on-page heading rule `.documentation-article h1, .cke_editable h1{color:…}` from `KbRenderer.php` has **no** `!important`, so the guard wins.)

## 29. Distinguishing Live vs PDF vs Editor When Scoping `.hg-article-body`

`.hg-article-body` is the article-body wrapper in **three** contexts, and a rule scoped to it applies in all three — which bites when the rule is only meant for the rendered article:

- **Live article:** `<div class="hg-article-body">` inside `.hg-article`, with a real `.hg-article-header` sibling above it.
- **PDF export:** `.hg-pdf > .documentation-article > … > .hg-article-body` — here `documentation-article` is an **ancestor** (see §14).
- **WYSIWYG editor:** the editable body *itself* is `class="documentation-article hg-article-body"` — both classes on the **same element** (`wysiwyg.js:906` `editorBodyClass`; `:1089` `CKEDITOR.config.bodyClass`).

So a hack that assumes the live layout — e.g. a negative `margin-top` that pulls a body line up under the article header — **misfires in the editor**, where there's no header above it: the line gets dragged off the top of the editable area and vanishes (looks like the class "broke" the editor).

The disambiguator: the editor is the only context where `documentation-article` and `hg-article-body` sit on the **same element**, so `:not(.documentation-article)` excludes the editor while keeping live + PDF (where the body element itself isn't `.documentation-article`):

```css
/* size/look everywhere, incl. the editor preview */
.hg-article-body p.my-meta { font-size: 13.5px; }
/* header-relative pull-up ONLY where a header exists (live + PDF), NOT the editor */
.hg-article-body:not(.documentation-article) p.my-meta { margin-top: -28px; }
/* PDF-specific tweak (documentation-article is an ancestor here, so this still matches) */
.hg-pdf .hg-article-body p.my-meta { margin-top: -20px; }
```

Rule of thumb: put font/color/size on the plain `.hg-article-body …` selector (so the editor previews it correctly), and put any header-relative spacing behind `:not(.documentation-article)`.

## 30. Article Header and Body Sit on Different Font-Size Bases (`em` Doesn't Transfer)

The article **header** and **body** compute `em` against different base font-sizes, so the *same* `em` value renders at different pixel sizes in each:

- **`.hg-article-body`** is pinned to **16px** by the generated **Body font** Style-Settings rule (`.hg-article-body, .hg-article-body p { font-size: 16px }` — see `knowledgeowl-css-defaults.md` → Typography Defaults).
- **`.hg-article-header`** is *not* covered by that rule, so it inherits the page base — Flat UI's `body { font-size: 18px }`.

Consequence: a header metadata element at `font-size: 0.75em` computes to **13.5px** (0.75 × 18), while the *same* `0.75em` on a body element computes to **12px** (0.75 × 16). So a custom body line meant to match a header metadata row (e.g. an "Effective date" line matching "Last Approved Date") comes out visibly **smaller** — matching by copying the header's `em` value silently fails.

Two more wrinkles:

1. **PDF can still differ.** The PDF `<head>` does include `KbRenderer::css()`, so the generated 16px body pin is present there too (see §14). But the PDF has no `.hg-article-header` (only the article body is rendered) and wkhtmltopdf's old WebKit computes some cascades differently, so the same `em` rule can look correct in the PDF yet wrong in the live KB (or vice-versa) — verify both contexts.
2. **Don't hand-compute the cascade** across Bootstrap + Flat UI + `ko-css` + generated + Custom CSS to guess the px — it's error-prone. Measure the target's computed `font-size` (reproduce the snapshot locally + `getComputedStyle`, or have the user paste one from the live page — see `03-LOCALHOST_PREVIEW.md`), then set that px explicitly for the context that's wrong.

Related specificity note (also in `knowledgeowl-css-defaults.md`): the generated `.hg-article-body p` rule is specificity **(0,1,1)**, so a bare custom class **(0,1,0)** loses to it — scope custom body-paragraph styling as `.hg-article-body p.my-class` **(0,2,1)**.

## 31. Hiding Article Chrome on Full-Bleed Custom Pages — Use Descendant Selectors

When a custom, full-bleed article page needs KO's stock article chrome (related articles, ratings, comments) hidden, note those blocks are **not direct children of `.ko-content-cntr`** — they live inside `.hg-article-footer`, which is inside `.hg-article`:

```
.ko-content-cntr > .hg-article > .hg-article-footer > { .ko-related-articles, .hg-ratings, comment blocks }
```

So a `:has()`/child-combinator fence written with `>` (e.g. `.ko-content-cntr:has(.my-wrapper) > .ko-related-articles`) silently **misses** them, and the footer chrome still shows under your custom page. Use **descendant** selectors and include `.hg-article-footer` itself:

```css
.ko-content-cntr:has(.my-wrapper) .hg-article-footer,
.ko-content-cntr:has(.my-wrapper) .ko-related-articles,
.ko-content-cntr:has(.my-wrapper) .hg-ratings { display: none; }
```

Related: when the KB's **Header anchors** setting is on (`project.header_anchors`, rendered by `help/partials/header-anchors.phtml`), KO's front-end JS **appends** `#`-anchor icons (`.ko-anchor-icon`) to every `.hg-article-body h1`–`h6` at runtime, on `.hg-article-page` bodies only, and adds `.ko-header-anchor` to the heading itself. So a custom landing-page component built from headings needs a scoped `.ko-anchor-icon { display: none }` too — the icons aren't in the static snapshot; they appear after load. (Same "href-less anchor" family as §21; the icons are excluded from that rule via `:not(.ko-anchor-icon)`.)

## 32. Detecting a Logged-In Author Client-Side (`.ko-app-edit`)

For UI that should show only to logged-in authors (e.g. an author-only validation banner readers must never see), the reliable client-side signal is the admin toolbar's **Edit** link: `<li class="ko-app-edit">…Edit…</li>` (`editor-bar.phtml:315`). It renders into the editor bar for authenticated authors and carries a `hide` class when the viewer lacks edit access — so `.ko-app-edit:not(.hide)` present in the DOM ≈ "the viewer is a logged-in author who can edit this article." Readers get no editor bar at all.

```css
/* author-only element, hidden for everyone by default */
.my-author-note { display: none; }
body:has(.ko-app-edit:not(.hide)) .my-author-note { display: block; }
```

> **Article PREVIEW and the LIVE site use DIFFERENT author flags — so `.ko-app-edit` alone makes author-only UI invisible in Preview, i.e. exactly where authors check their work.** Verified in source: `editorBar()` (which emits the admin bar including `<li class="ko-app-edit">`, `editor-bar.phtml`) is gated on `viewVars['isEditor']`, set **only** by `HelpController` — the live site. `previewBar()` (which emits `<div class="article-preview-bar">`, `SiteRenderer.php` / `KbRenderer.php`) is gated on `viewVars['preview']`, set by `KbController` for `article-preview` / `home-page-preview`. **`KbController` never sets `isEditor` at all**, and `site.phtml` maps the two flags separately. Net effect: an author-only panel gated on `.ko-app-edit` had never once rendered in Preview.
>
> **Gate author-only UI on both:** `.ko-app-edit, .article-preview-bar`. Both are author-only — a logged-out reader has neither.
>
> ```css
> body:has(.ko-app-edit:not(.hide)) .my-author-note,
> body:has(.article-preview-bar) .my-author-note { display: block; }
> ```

## 33. KB Search Never Indexes `<script>` Content

KnowledgeOwl strips `<script>` blocks out of the article body *before* indexing it (`Indexer.php:265`: `preg_replace('/<script.*?<\/script>/is', ' ', $cleanBody)`). So any article whose content is **rendered by JavaScript** (a config-object-plus-engine pattern, a script that builds the DOM on load, etc.) is **invisible to KB search** — the words never enter the index.

The same JS-rendered content also (a) is unreliable in PDF exports, where wkhtmltopdf gives scripts one second and KO's fallback renders disable JS entirely (§14), and (b) shows as **raw code** in the WYSIWYG editor. So for interactive article content, prefer **plain markup in the article body** enhanced by a theme-level (Custom `<head>`) progressive-enhancement script, rather than generating the body from JS inside the article itself.

## 34. SiteRenderer Executes Merge Codes EVERYWHERE — Including Inside CSS Comments

KO's SiteRenderer replaces merge codes across the whole assembled page, and it does **not** skip comments. A merge code written purely as documentation inside a `/* … */` block in Custom CSS — `[template("icon-cats,col=4")]`, `[[hg-id:…]]`, `[translation(…)]` — is **executed on every page render**, and its rendered HTML is embedded invisibly into the compiled `<style>` block. Confirmed live: a `[template("icon-cats,…")]` written in an explanatory comment rendered the current category's entire icon-panel markup into the stylesheet.

Two costs: it's wasteful (a server-side render plus page bloat on every single load), and it's **fragile** — if the rendered output ever contains `*/`, it closes the CSS comment early and silently breaks every rule after it.

**When documenting a merge code in a comment, omit the square brackets.** Write `template("icon-cats,col=4")`, not `[template("icon-cats,col=4")]`. Applies to Custom `<head>` and Custom HTML comments too.

## 35. A Marker Class Applied by a `<head>` SCRIPT Is Absent in PDF and the Editor

KO has two no-JS contexts, and a theme's own scripts run in neither:

- **PDF export** cannot be trusted to run JavaScript — `PdfGenerator` builds `.hg-pdf > .documentation-article > [body HTML]`, strips scripts from the Custom `<head>`, gives what remains one second, and falls back to `disable-javascript` renders on error (§14).
- **The Froala editor iframe** doesn't run the theme's `<head>` scripts either (§28).

So if you move a styling hook from **static article HTML** to a **JS-applied class**, it vanishes in both. Two distinct failure modes:

1. Styling that depends on the class simply doesn't render there.
2. Worse — a PDF-specific rule that was *correct while the class was static* becomes wrong once it isn't. A rule that re-lightens text "because this panel is dark" turns into white-on-white when the panel is no longer being darkened.

**Key PDF/editor-relevant rules on a selector that exists in every context** — an element `#id`, or a native KO class — never on the JS-applied one. And re-test a real PDF export after any such move; this is not a change you can verify on screen.

## 36. KO Has NO Article Custom Fields — Tags Are the Per-Article Metadata Hook

An article's editable fields are Internal title, Short title, Custom title tag, **Tags**, and Search phrases. There is **no article custom-fields UI**, and no `[article("customfield:…")]` merge code. Confirmed in source: `help/article.phtml`'s `meta_data` loop renders `<input class="{field}" value="{value}">`, but `meta_data` for articles is populated only via **API/import**, never the editor. (The Support KB documents custom fields for contact forms, reader signup, and SAML — never articles.)

**So to drive a body class or content-type coding per article, use a TAG:**

```html
<!-- in Custom HTML > Article -->
<span class="my-article-tags" hidden>[template("article-tag-names")]</span>
```

`[template("article-tag-names")]` (`KbRenderer::articleTagNames`) outputs the article's tag names **comma-separated**; `[template("article-tags")]` gives tag *HTML* instead. A theme `<head>` script reads that element, matches a known tag, and adds a class to `<body>` — so the author flow is just "tag the article."

**Where the `meta_data` route DOES apply** (API/import-populated fields only), the value surfaces three ways, which is worth knowing when auditing an imported KB:

1. `<input class="{field}" value="{value}">` inside the article content (`help/article.phtml:26-33`) — rendered as a sibling **before** `.hg-article`, *not* inside `.hg-article-body`. Resolve the body via the shared `.ko-content-cntr`, not `input.closest('.hg-article-body')`.
2. `data-{field}="{value}"` on each TOC `<li class="article-container" data-id>` (`KbRenderer::renderArticleTocHtml`).
3. **Not** on a category-landing `.article-block` — `faq-navigation.phtml` doesn't loop `meta_data` there. To badge a landing list by field value, cross-reference the TOC `<li>` by `data-id`.

**Caveat on the tag route:** tags drive the article **page** class only. A category-landing list exposes no per-article tag in its DOM, so landing-list badges still need route 2's `data-` attribute — which tags don't produce.

## 37. `[template("icon-cats,max=N")]` SILENTLY Drops Categories Past the Nth

`help/icon-category.phtml` sets `$maxCategories` only when `max` is passed and `> 0`, then stops emitting panels once the count exceeds it (lines ~9/11/64). With no `max`, the default is `false` = render **all** top-level categories.

So `icon-cats,max=5` hard-caps the homepage doors at five: add a sixth top-level category and it just **doesn't appear**, with no error. This reads convincingly like a KO bug ("only 5 doors show").

**Omit `max` and curate what's top-level instead of capping the render.** Since the tiles are homogeneous, assign per-door accents with `:nth-child`, cycling as `5n+1`, `5n+2`, … so any category count stays styled.

## 38. Native Form Controls Ignore a Dark `background-color` — and Computed Style LIES

On reader pages, `<input type="search">` and `<select>` render with **OS-native** (light) appearance and ignore a dark `background-color` until you disable that appearance. The trap is that `getComputedStyle` reports your dark value while the control paints white.

```css
.hg-contact-page .form-control[type="search"],
.hg-search-page select.form-control {
  -webkit-appearance: none; -moz-appearance: none; appearance: none;
}
```

For `<select>` you must **also** supply a chevron — the native arrow disappears with `appearance: none`. An inline `data:image/svg+xml` down-caret as `background-image` works.

**Scope note:** a `type="search"` input already inside a wrapper that carries the color (KO's `.hg-search-bar` / `.ko-large-search` pill) renders fine. **Standalone** search inputs and all `<select>`s do not.

> **Process corollary — this class of bug is invisible in local preview.** `getComputedStyle` reported the dark value and a small screenshot read as "dark enough"; it only showed on a live, logged-in pass. For form-heavy KO pages, judge the **rendered pixel**, not the computed style. A source-plus-preview build is high-confidence for structure and scoping, but it can miss native-control rendering entirely.

## 39. Dark-Theming KO's SECONDARY Reader Pages

For search / article-lists / glossary / 404 / restricted / manage-subscriptions / contact, the dark page canvas, text, and links come **free** from a global `body.hg-site` rule. The actual work is darkening the **light flat-ui / ko-css components** on each page — and because KO's per-page body classes are inconsistent (§15), fence every override to its page class so nothing leaks into article bodies or the editor.

Components that are light by default:

| Component | Note |
|---|---|
| `.well` | Search/list empty-states, plus `.pager.pager-pop-articles` |
| `.ko-search-pager`, `.pager` links | KO's kept minimalist default sends these to navy `--primary-color` |
| `.form-control` inputs/selects | Contact form + search sort — see §38, they need `appearance: none` |
| `.ko-tag` | Tag chips |
| `.badge-new`, `.badge-updated`, `.badge-pdf` | flat-ui gives these `opacity: .5` → murky on dark; de-opacify and darken the text |
| `.glossary-*`, `.ko-glossary-popover` | White |
| `.ko-subbed-cat*` | Subscription rows |
| `.hg-contact-form-container` | White form panel |
| `.hg-contact-us-form` | The contact page's own wrapper, `background: #ffffff` in `ko-css.css` |
| `#ko-ai-chatbot-btn` | The chatbot launcher. KO's launcher CSS gives it `background-color: #fff` but no text color, so its label takes the page's light text color; the bubble icon's path is `fill="black"` (set `fill: currentColor`). Colors set in the chatbot's branding are inline and win (06 §3) |
| `#ko-rgroup-assume` | The author's "View as a reader" window: the exception, keep it light. KO forces its text to `#333 !important` (`editor-bar.phtml`), so a dark `.modal-content` rule makes it unreadable; give its `.modal-content` a white background and its `a.link` a dark color |

Search suggestions mark every row whose title matches as `.highlighted`; the keyboard selection is only `.ui-state-active` (§63), so a dark style on `.highlighted` paints most of the list. Keep pseudo-elements out of `:is()`: an entry like `.navbar-toggle:before` is invalid there and silently drops from the list (the phone search icon stayed dark blue on one build).

**Two "light notice" surfaces** mirror the login page's two flash mechanisms (§23): **restricted-access** uses `.alert.alert-danger` (KO's kept default paints it pink `#F4E2E2`), **manage-subscriptions** uses `.bs-callout-warning` / `.bs-callout-info`. Reader signup and reset modals live on the login page, so the §23 fix already covers them.

## 40. The Sidebar TOC Contains the FULL Article Tree (a No-Auth "All Articles" Source)

KO renders the article tree into every help page's sidebar TOC server-side (`ul.documentation-outter-list`; the current renderer is `KbRenderer::toc()` and its `render*Toc*` helpers, with `help/tableofcontents.phtml` as the older twin). Collapsed branches are `style="display:none"` — **not** absent, and not lazy-loaded for the help site.

**But "the full tree" is conditional, and one KB shipped with ZERO article links in its TOC.** On one prospect's KB both the homepage and an article page carried 10 category links and no `.article-link` at all, which would have sunk a homepage feature built on this section. The source explains exactly when articles are omitted rather than hidden:

- **"Hide subcategories and articles in TOC"** on a category (`toc_hide_children`, offered for Default, Topic and Basic categories) makes the renderer skip the whole branch: `if(!$hideChildren)` wraps the `renderInnerCategories` / `renderOutterArticles` calls, the category renders as a leaf link (`alt-icon` chevron, direct `href`), and its `ul.documentation-articles` is emitted **empty** with class `hide`.
- **Blog categories** always behave that way (`$hideChildren = true` for `type == 'blog'`).
- Articles with **"Hide from TOC"** (`hide_from_toc`) are excluded from the article map entirely, and categories with no visible content are skipped for readers (editors still see them).
- `toc()` serves from a cache; if another worker holds the rebuild lock and there is no stale copy, it returns an **empty string** for that request, so a snapshot taken at the wrong moment can show no TOC at all.

So verify before designing against it, on the live KB or a snapshot: `document.querySelectorAll('.article-link').length` and, per branch, whether the `ul.documentation-articles` under a category has the `hide` class (omitted) or only `display:none` (present, collapsed). Where the TOC does carry the tree it is a client-side source for "every article" — useful for an A–Z index or any theme feature needing the full list:

- Articles: `li.article-container[data-id] > a.article-link[href]` (title = link text).
- Category path: walk up ancestor `li.category-container > a.documentation-category`.
- Reader-group permissions apply for free — the TOC only contains what the current viewer can access.

> **Do NOT call the KO API from theme JS to get this.** A theme runs in the reader's browser, so an embedded API key is visible in view-source, and anyone who reads it gets every knowledge base and permission the key was given. Reading the TOC DOM avoids the problem entirely.

## 41. Category Landing Pages: Native Markup and the Double Body Class

A "Default" category with **Subcategory Display = Icon panels** renders a landing whose `<body>` carries **both** `hg-article-page` **and** `hg-category-page` — so article-page-scoped rules leak onto it. Outrank them with the compound `.hg-article-page.hg-category-page` **(0,4,0)**.

Markup (`help/faq-navigation.phtml` + `icon-category.phtml`, `faq_display='icons'`):

```
.ko-content-cntr
├── ul.hg-breadcrumbs
└── .faq-nav-wrapper
    ├── h1.faq-header
    ├── .faq-top-description
    └── .faq-nav-content
        ├── .cat-icons-wrapper > .cat-icons-cntr > .category-list.panels.colN
        │   └── a.cat-icon-panel  (.category-icon > img.cat-icon-img, h3.category-header, .faq-description)
        ├── h2  "Articles"   (optional)
        └── .article-block[data-id]  rows, every article (no paging)
```

The Icon-panels sub-cards reuse the **same** `.cat-icon-panel` markup as the homepage `icon-cats` doors, so one CSS recipe styles both levels (and both inherit §26's specificity trap).

On Icon panels, `icon-category.phtml` escapes each subcategory's `.faq-description` with `htmlentities`, so HTML typed into a description (a `<p>`) shows as literal tags on the card; the Default and Panels layouts (`faq-navigation.phtml`) print it as HTML. CSS can't hide the tags: keep those descriptions plain text, or strip the tags with a script.

## 42. Every `<h2>` Inside `.faq-nav-content` Is Hidden — by a DESCENDANT Selector

KO's **seeded Custom CSS** (line 222 of the template, so it lives in the KB's own editable Custom CSS, not in a platform bundle) carries `.hg-minimalist-theme .faq-nav-content h2 { display: none }`. Its purpose is hiding the native `<h2>Articles</h2>` that `help/faq-navigation.phtml` emits above the article rows (§41) — but because it's a **descendant** selector rather than `> h2`, it also swallows any `<h2>` you inject anywhere inside `.faq-nav-content`, including a section head or prompt of your own.

Fix either way: give your injected heading `display: block !important`, inject it **outside** `.faq-nav-content` (e.g. into `.faq-nav-wrapper`), or, since the rule is in Custom CSS you control, tighten it to `.faq-nav-content > h2` in the theme.

## 43. Breadcrumbs Are Ancestors-Only — and They Already Render Separators

Two independent traps in `help/partials/breadcrumb.phtml`:

**It never includes the current page.** The partial walks **up** from the current category's parent, so a top-level category page shows just "Home." To render a full `Home » … » Current` trail, append the current name (from `h1.faq-header`'s text) as a final `<li>` with a small theme script. Don't try to style "the current page" with `:last-child` — on a bare KO crumb trail that's the *parent*, not the current page.

**It emits real separator elements.** Between crumbs, whenever the page has parents, KO renders `<li><i class="fa fa-angle-double-right"></i></li>`. So a theme rule like `.hg-breadcrumbs li:not(:first-child)::before { content: "›" }` **doubles** every separator on any nested article or category page.

This one ships unnoticed with dispiriting reliability: if the only test content is top-level, the breadcrumb is just "Home" — one `<li>`, no separators — so the bug stays dormant and invisible. **Dim KO's native chevrons rather than inventing `::before` separators**, or gate the `::before` with `content: none` on pages that have real ones.

## 44. `.hg-project-name` Is `display: none` — Replacing Custom CSS Can Erase the KB's Name

`ko-css.css:1876` sets `.hg-minimalist-theme .hg-project-name { display: none }` — the Minimalist theme **hides the knowledge base name in the header by default**. KBs that show their name are doing it with an override in their own Custom CSS, often a lone `display: inline-block` rule.

That makes it easy to destroy without noticing: replacing the whole Custom CSS field is the normal way to apply a theme, and the loss shows up as an **absence** rather than something visibly wrong.

**Before replacing Custom CSS wholesale, grep the baseline for `display` overrides on stock-hidden elements.** `.hg-project-name` is the known one. More generally, this is why a version should be checked for *dropped* baseline selectors, not just added ones.

## 45. Copying a Block in the Froala Editor Duplicates Its `id`

Copy-pasting a block in the WYSIWYG brings its `id` along, producing duplicate ids the author cannot see, edit, or reason about — ids are invisible in the editor.

This reproduces a whole bug class for any theme convention keyed off an **attribute** rather than visible text. If an engine resolves navigation or state via `id`, a duplicated block silently collapses two distinct items onto one.

Two corollaries:

1. **Resolve to an index at parse time** and never re-derive position from a string or id later.
2. **Prefer conventions keyed off VISIBLE text** — a heading, a list, a `Keyword:` line — over attributes the author can't see.

A starter template that ships explicit ids hands every author a loaded gun the moment they copy a block.

## 46. `sessionStorage` Survives a Hard Refresh

A hard refresh does **not** clear `sessionStorage`. So any author-facing cache keyed on article content goes stale the moment an author edits, and the author's instinct — reload harder — won't fix it.

Either bypass the cache for authors (gate on the author signals in §32) or key it on something that actually changes with the edit.

## 47. Content-Level `<style>` Blocks Load AFTER Custom CSS and Can Outrank the Theme

**A theme can be entirely correct and still lose.** KO KBs can carry `<style>` blocks inside **page content** — a Library snippet, or hand-written HTML in an article body. Content renders *after* Custom CSS, so a rule there wins at **equal** specificity, and nothing in Style Settings or any deployed field reveals it.

Worked example: article headings rendered teal after a clean deploy. Style Settings was correct, Custom CSS was correct (`--primary-color` / the brand token both resolved to the intended dark green), yet a third rule won:

```css
/* found in a snippet's <style> block — NOT in any Custom CSS field */
.hg-minimalist-theme .documentation-article h1, .cke_editable h1 { color: rgb(28,158,163) }
```

Same **(0,2,1)** specificity as the stock rule, but later in the cascade. The tell that it was hand-written content CSS: that selector is emitted **nowhere in the KO codebase** — KO's own Style Settings output uses the *unprefixed* `.documentation-article h1, .cke_editable h1` (`KbRenderer.php`).

**Three implications:**

1. **"The Custom CSS is stock" does NOT mean the KB has no custom styling.** A snippet with 39 article references is invisible to the documented field-by-field capture. Check Library > Snippets for `<style>` / `<script>` when capturing a baseline.
2. **The fix belongs in the content, not the theme.** These markers are usually *semantic* (flagging a class of content), so a blanket heading override from the theme would flatten the distinction everywhere it's used. Edit the snippet.
3. **The Editor Readability Guard (§28) will suppress a content-level heading color inside the editor** — `.cke_editable h1` gets the guard's dark hex `!important`. That's expected behavior, not a bug: the guard exists precisely so brand colors can't render unreadably on the editor's white canvas.

### The diagnostic: enumerate every matching rule in cascade order

Don't reason about specificity by hand — ask the browser which rules actually match, in order. **The naïve version of this snippet is actively misleading**, so use this one:

```js
// Which rules set `color` on this element, in cascade order?
const el = document.querySelector('.documentation-article h1');
const PROP = 'color';

// 1) Report unreadable sheets FIRST. KO serves its bundles from a CDN, so
//    `cssRules` throws SecurityError on them — a bare catch{} hides that and the
//    enumeration comes back "only your own rule matches." That is a FALSE result.
const blocked = [];
for (const s of document.styleSheets) {
  try { s.cssRules; } catch { blocked.push(s.href || '(inline)'); }
}
if (blocked.length) console.warn('UNREADABLE (cross-origin) — curl + grep these:', blocked);

// 2) Walk readable sheets. Check each rule's OWN declarations, THEN recurse into any
//    children it has. Do NOT branch on `if (r.cssRules)` — see trap 3 below.
const hits = [];
const walk = (rules, sheet) => {
  for (const r of rules) {
    if (r.style && r.style[PROP] && r.selectorText) {
      let m = false;
      try { m = el.matches(r.selectorText); } catch { m = false; }  // e.g. ::pseudo
      if (m) hits.push([sheet, r.selectorText, r.style[PROP]]);
    }
    // Recurse on LENGTH, not truthiness: covers @media / @supports / @layer and
    // genuinely nested rules (which have declarations AND children).
    if (r.cssRules && r.cssRules.length) walk(r.cssRules, sheet);
  }
};
for (const s of document.styleSheets) {
  let rules; try { rules = s.cssRules; } catch { continue; }
  walk(rules, s.href || '(inline)');
}
console.table(hits);
```

**Three failure modes this guards against**, all of which have produced wrong conclusions:

- **Cross-origin sheets are silently skipped.** KO's `ko-*.css`, `koFontawesome*.css` and the self-hosted font CSS are CDN-served, so `cssRules` throws and a bare `catch(e){}` swallows it. The unguarded snippet then reports that only *your* rule matches — which once led to a code comment blaming a nonexistent `!important` in `ko-css`. When a sheet is listed as blocked, `curl` the bundle and `grep` it instead; that is what actually finds the rule.
- **Rules inside `@media` are missed** unless you recurse into grouping rules.
- **`if (r.cssRules)` skips EVERY plain style rule.** Since CSS Nesting shipped, `CSSStyleRule` exposes a `cssRules` property that is a **truthy empty `CSSRuleList`** — so the idiomatic "is this a grouping rule?" test is true for *ordinary* rules too, and a `continue` after it walks past all of them. Verified in Chrome 148: that form returns **zero matches** on a sheet that provably matches, i.e. the same false "nothing else matches" this section exists to warn about, from a third cause. Hence the structure above: check declarations *and* recurse on `.cssRules.length`. (Branching on `r instanceof CSSMediaRule` also works, but the length check additionally handles `@supports`, `@layer`, and nested rules that carry both declarations and children.)

> **Before measuring any state change, kill transitions and check `document.hidden`.** A preview pane or background tab commonly reports `document.hidden === true`, and browsers **do not advance CSS transitions** in a hidden document. So toggling a class that animates and then measuring reads back the **pre-transition** value: a correct `transform: translateX(280px)` reads as `matrix(1, 0, 0, 1, 0, 0)`, and a width that is changing reads as unchanged — across repeated waits and reloads, because time isn't passing for the animation. That has cost ~5 diagnostic rounds chasing a cascade problem that didn't exist.
>
> ```js
> document.hidden            // true? transitions are frozen — measurements of any
>                            // in-flight state change are meaningless
> // Neutralise animation before measuring:
> const s = document.createElement('style');
> s.textContent = '*{transition:none !important;animation:none !important}';
> document.head.appendChild(s);
> ```
>
> With transitions off, the end state applies synchronously and the measurement is real. Same discipline as the stale-cache guard in `03-LOCALHOST_PREVIEW.md`: prove the thing you're measuring is actually the thing you changed.

Used correctly this named the culprit in a single paste, after ~20 minutes of source-grepping had failed to.

## 48. `ko-css` Prefixes Some Rules with a Bare `html` Selector Purely to Win Specificity

Some platform rules carry a leading `html ` that does nothing semantically and exists only to add a element-selector's worth of specificity. Theme overrides written at the obvious level then lose **even though Custom CSS loads later** — with no error; the declaration simply doesn't take.

Worked example — the Minimalist footer on any `.toc-always-open` page:

```css
/* ko-css: (0,3,1) — note the leading `html ` */
html .hg-minimalist-theme.toc-always-open .ko-site-footer { width: calc(100% - 360px) }

/* the natural override: (0,3,0) — LOSES */
.hg-minimalist-theme.toc-always-open .ko-site-footer { width: 100% }

/* match the prefix instead of reaching for !important: (0,3,1), later in cascade → wins */
html .hg-minimalist-theme.toc-always-open .ko-site-footer { width: 100% }
```

**Match the `html ` prefix rather than escalating to `!important`** — you keep a sane cascade and stay overridable later.

The whole `toc-always-open` block in `ko-css.css` (the `html`-prefixed footer, header and `#ko-article-cntr` shifts, the `z-index: 1031` TOC) sits inside `@media (min-width: 992px)`, so put the override inside the same query, or accept that it also applies below 992px where KO's rule does not.

Because these rules live in cross-origin bundles, §47's diagnostic can't see them: when it reports a blocked sheet, `curl` the bundle and grep for the selector.

> **Known KO bug worth reporting upstream:** that `calc(100% - 360px)` resolves against the **padded 1410px container** rather than the viewport, so KO's own footer leaves a ~30px white sliver at the right edge on every Minimalist `toc-always-open` KB — independent of any customization.

## 49. Vertically Centring Things in the Minimalist Top Bar — `min-height` on the Brand, and Leave the Toggle Alone

Two elements in the top bar look like the same problem and aren't.

**The logo / `.navbar-brand` — flex-centring alone does nothing useful.** KO floats it as a **35px** box at the **top** of a **55px** bar: `.hg-minimalist-theme .navbar-brand { height: 35px; padding: 10px 15px 10px 0 }`. So `display: flex; align-items: center` centres the image inside the *short* box — which looks correct, reads correct, and still leaves the logo riding high (measured on one build: logo centre 49.5 vs bar centre 59.5, and the customer spotted it).

**The fix is `min-height`, and `height` provably does not work:**

```css
.hg-minimalist-theme .navbar-brand {
  display: flex;
  align-items: center;
  min-height: var(--nav-height);   /* NOT height — see below */
}
```

A `height` override on this element does not take from Custom CSS — not appended last, not with `!important` (all four combinations verified live) — while `min-height` applies every time. No rule in `ko-css` explains it, so treat this as the working declaration rather than a mechanism to reason from: **use `min-height`.**

**The nav toggle needs none of this.** `.ko-slideout-left-toggle` centres correctly with the flex recipe in §27 — chasing it alongside the brand is the natural wrong move. Fix the brand, leave the toggle.

> When measuring any of this in a browser, re-assert from a **clean reload** and include a control that proves your probe actually took effect. Two measurements on this exact bug came back wrong because a probe stylesheet from an earlier call was still in the page and one probe's own control had silently failed. See `03-LOCALHOST_PREVIEW.md` → "Cache-bust every reload".

## 50. Homepage Widget Lists: `.list-action` Is Hard-Coded to `width: 40%`

The stock homepage content lists (`[template("new-articles")]`, `pop-articles`, `up-articles`, rendered inside `.homepage-widgets` as `ul.stat-list` plus a "View more…" row) carry this in `ko-css.css`:

```css
.list-action { width: 40%; border-top: 1px solid #cecece; font-style: italic; }
```

40% is fine at the stock three-up `col-md-4`. Move the lists to four columns (`col-lg-3`, roughly 231px each) and the "View more…" row becomes about 80px wide, narrow enough to wrap the link one word per line, which reads as a broken column rather than a styling nit. Any change to the number of homepage widget columns should trigger a look at `.list-action`: set `width: auto` (and restyle it as a small button if the design wants one).

The rest of the stock widget defaults, for the same restyle: `.homepage-widgets { padding: 1em 0; margin: 2em 0 }` (the seeded Custom CSS changes it to `margin: 2em -15px`), `.homepage-widgets h3 { margin-top: 0 }`, `.stat-list { font-size: 18px; line-height: 22px }` (seeded: `14px`, `line-height: 1.3`, `li { padding: 4px 0 }`), and the `.badge-new` / `.badge-updated` chips at `opacity: .5` (§39).

## 51. "Recent Articles From Category X on the Homepage": No Merge Code Exists, and the Simplest Fix Is a Same-Origin Fetch

A common customer ask with a non-obvious answer. Every natural assumption fails, and each one costs a lookup:

- `KbRenderer`'s template map has only `pop-articles`, `new-articles` and `up-articles`, all **KB-wide**; there is no per-category variant.
- `content-list` and `panel-list` return an empty string unless the current page **is** a category (`$this->article->category_view`), so they do nothing on the homepage.
- Merge-code arguments (`[template("x,a=1")]`) are parsed into `mergeCodeParams`, but **only `icon-cats` reads them** (`max`, `col`, `desc`; see §37). Arguments on any other code are silently ignored.
- KO's own support KB does it with `[ko_api(article|{…filter…})]` inside a Library snippet, which `resolveApiMacros()` rewrites to a `/help/ko-api/…` URL for the browser to fetch. That macro is expanded **only** on the `{{snippet.…}}` path (it cannot go straight into Custom HTML) and needs a read-only **API key on the account** (§55). So that route always implies KO Admin work, not just theme work.

**The simplest thing that works needs none of that.** The category's own page is already a same-origin HTML listing of its articles, so ~40 lines of vanilla JS in Custom HTML can fetch it and lift the links, with zero admin involvement. Three implementation notes that cost real debugging:

1. **Listings live in different containers per category layout**, so use a fallback chain, not one selector: `.blog-article-cntr` (Blog), `.category-list` / `.article-block` (Default), `.article-container`, `.faq-content-list-container`, `.topic-toc-item` (Topic quick links).
2. **In Default-layout categories the whole tile is one `<a>` wrapping heading and description**, so raw `textContent` yields `"Categories Categories are like folders…"`. Read an inner heading (`h3`, `.category-header`) or the link's `title` attribute instead.
3. **`fetch(url, { credentials: 'same-origin' })` makes reader permissions work for free**: the reader only receives what they may see. That is a genuine advantage over an API key, which returns whatever the key covers regardless of who is looking, unless the call's filter uses `%cur_reader_groups%`.

Verified live across Blog and Default layouts and a 404 (where the column degrades to its heading and "View more…" button). Two graceful-degradation facts if you do go the snippet route: KO replaces a missing `{{snippet.x}}` with an **empty string**, so a column can ship as heading + button today and light up once the snippet exists; and a snippet's `<style>`/`<script>` loads after Custom CSS (§47).

The process lesson lives in `01-KB_CUSTOMIZATION_PROJECT_SETUP.md` §4 ("Ask what the simplest thing that could work is"): the heavier reference implementation was recommended first because it was *KO's* implementation, and only re-examined when the customer pushed back.

## 52. `rem` Is 10px, Not 16px

Bootstrap 3 sets `html { font-size: 10px }` (`public/flatui/dist/css/vendor/bootstrap.min.css`, first in the `ko` bundle's concatenation order) and nothing later in the stack restores the browser default. Flat UI and `ko-css.css` both set `body` font sizes, which does not touch the root. So on every KO reader page **`1rem` computes to 10px**.

Every `rem` you write in Custom CSS therefore lands at 62.5% of what it looks like:

| You write | You get |
|---|---|
| `1rem` | 10px |
| `1.08rem` | 10.8px |
| `clamp(1.05rem, 1.6vw, 1.25rem)` | caps at 12.5px |

It fails quietly. The text still renders, it is just far too small, so a tile label at `1.08rem` reads as a design miss rather than a unit bug. A v10 build shipped that way.

**Write px.** If you want `rem` anyway (say, for a customer who will scale type later), multiply the 16px-based number by 1.6: a 17px target is `1.7rem`, not `1.0625rem`. `em` is unaffected, since it resolves against the element's own inherited font-size; the separate 16px-body / 18px-header split is §30.

**One-line check, worth running once per KB** during localhost preview or on the live page, because this comes from a platform bundle and a future Bootstrap upgrade would change it:

```js
getComputedStyle(document.documentElement).fontSize   // "10px" on a KO reader page
```

## 53. Login, Restricted Access and 404 Each Swap a Different Part of the Layout

All three render inside the normal `site-wrapper.phtml` shell, so each gets the `<head>`, the theme class and the footer JS. What differs is which of the 12 fields supplies the body, whether the Top Navigation HTML renders at all, and what page class lands on `<body>`. `KbRenderer::userBody()`, `navContents()` and `renderSite()` are the authority; all three branch on the same `login` / `errorPage` / `readerSubscriptions` flags.

| Page | URL | Body comes from | Top Navigation HTML | `<body>` page class |
|---|---|---|---|---|
| Reader login | `/<root>/readerlogin` | **Login HTML** (field 6) | suppressed (empty string) | `hg-login-page` |
| Manage reader subscriptions | `/<root>/manage-subscriptions` | **Manage Reader Subs HTML** (field 7) | suppressed (`renderSite()` removes `[template("nav-head")]`) | `ko-manage-subscriptions-page` |
| Restricted access | `/<root>/noaccess` | **Login HTML** (field 6), with the **Restricted Access HTML** (field 9) printed into it by `[template("login-page")]` | suppressed | **none** |
| 404 | any bad URL | fixed `error-body` themer template, with the **404 HTML** (field 8) printed into it by `[template("login-page")]` | **renders** | `ko-error-page` |

Three consequences, each of which has cost a deploy:

1. **The Restricted Access page gets no page class at all.** `HelpController::noaccessAction()` never assigns `__pageName`. So any rule scoped `body.hg-login-page …` misses it, and a freshly restyled login page leaves this one looking stock even though it is sitting inside the very `.container.login-container` your Login HTML defines. Either scope to `.login-container` / `.hg-site-login` (the stock Restricted Access template supplies the latter), or add the class yourself with a one-line script in the Restricted Access HTML. The other way round, content meant for the sign-in page alone (a landing section around the form) also shows on Restricted Access and the set-new-password page, which shares `hg-login-page`; scope it to `body.hg-login-page:has(form[action*="readerlogin-auth"])`, the sign-in form (`readerlogin.phtml`; the password update posts to `readerupdate-save`).
2. **The 404 page does show the Top Navigation HTML.** The support article says Body and Top Navigation HTML do not display there. Body is right, nav is not: `navContents()` returns an empty string only when `login && !errorPage && !readerSubscriptions`, and the 404 route sets `errorPage`. Expect the nav to be present and style it. There is no footer and no TOC.
3. **`/<root>/noaccess` renders for anyone, logged in or not.** That makes it the cheapest way to test restricted-access styling; you do not need a reader account that lacks permissions. Add it to the post-deploy pass whenever the login page is restyled, since the two share a body field and diverge on everything else. **Not on a trial KB that isn't allowed to be public:** since 2026-11-18, signed-out visitors there get KnowledgeOwl's own login, Restricted Access and 404 pages, with no Custom HTML, Custom `<head>` or Custom CSS (`KbRenderer::hidesTrialCustomizations()`; read from KO's code, not yet seen on a live trial KB). Check those pages signed in as an author; if the login page sends you to the homepage, add `?hg_themer=true` to its address.

## 54. Custom-Content and Topic Categories Render Through the ARTICLE Template, With an Empty Body

A category's **type** decides which template renders its landing page, and two of the types emit no list of the category's articles at all.

`HelpController` routes on `$category->type`: `blog` forwards to `blog-category`, `topic` to the topic templates (or the ghost-article path), anything that is **not** `content` forwards to `faq-navigation` (the §41 markup), and `content` falls through to the **article** render path with the category's backing article in scope.

So on a **Custom content** category:

- the page renders the **Article HTML** template (field 3), not a category template;
- `.hg-article-body` holds whatever the author typed into the category's content box, which on a new category is **nothing**;
- no article list is emitted anywhere in the main column. The category's articles appear only in the left TOC.

The failure mode is a theme that gives categories a banner or hero through the Article template: every category landing comes out as a correct-looking banner sitting over an empty page. Nothing in the theme is wrong, and nothing in the theme can fix it, because the category type is the cause. Check the types before promising category landings.

Three ways out, cheapest first:

1. **Change the category type** to Default (or Blog / Topic) and get KO's native article list.
2. **Put a list merge code inside the category's custom content**, which keeps the type and fills the body.
3. **Render a list from the theme**, e.g. the same-origin fetch in §51, when the layout has to be bespoke.

**Related, and useful:** Custom content and Topic are exactly the two types whose editor exposes **Thumbnail** and **Banner** fields (`kb/partials/category-editor.phtml` gates both on `type == 'content' || type == 'topic'`). Both write to the category's backing **article** (`art-thumbnail-url` / `art-banner-url`), which is why `[article("banner")]` in the Article template really does print a category's banner on its landing page. On a Default category the fields are not offered and the merge code prints nothing.

## 55. `[ko_api(...)]` Merge Codes Need a Read-Only Key, Render Single-Use URLs, and Fail With HTTP 200

`[ko_api(...)]` lets a snippet call KO's own API with no key in the page: `KbRenderer` renders each call as a one-time URL that the page then fetches. The syntax and the variables are in the support article "API calls in snippets" (https://support.knowledgeowl.com/help/api-calls-in-snippets).

- **The account needs a read-only API key that covers the exact object the call reads** (Article, Tag, and so on). KO picks it per call. If the account has a legacy key with GET-only permission, KO uses that one for every call and ignores scoped keys; otherwise it uses the first scoped key with Read on that object in the KB the filter's `project_id` names (`%cur_kb_id%` works). A key with any write permission does not count. With no match, the rendered URL answers 200 with `{"error":"No available API key"}` (`KbRenderer::snippetApiKeys()`). Creating the key is an account-level change on the customer's account, so plan it into the deploy steps and tell the customer it exists (read-only, used only by the theme).
- **Each rendered URL is single-use.** A second GET returns `{"error":"Invalid call"}` (`HelpController.php`). To debug, `fetch()` the page HTML for a fresh render and call each URL once; never re-use a URL the page has already consumed. An unused URL lasts an hour, but one that holds an error lasts 60 seconds and then also says `Invalid call`, so read the error right after the render.
- **Errors come back as HTTP 200**, so a status check passes and jQuery's `.fail()`, which the support article's examples use, never runs. A snippet must treat any response without `valid: true` as a failure: a problem with the merge code or the key returns only an `error` key, while an error from the API itself returns `valid: false` with the message in `data`, as KO's REST API does.

Known to work: the merge code inside a snippet embedded from a Custom HTML template (`{{snippet.x}}` at the end of the Article template, or in the Body template, which also reaches Default category pages), and `%cur_cat_id%` resolving on custom-content (§54) and Default category pages. KO expands the merge code only in a snippet's own text (`resolveApiMacros()` has no other caller), so `[ko_api(...)]` written directly in Custom HTML or an article stays on the page as plain text.

## 56. Under Google Tag Manager, Send Events With `dataLayer.push`, Not `gtag('event')`

A customer's KB may carry Google Tag Manager rather than a direct gtag.js install, and the two take events differently. Under GTM, `gtag` is defined only after `gtm.js` has loaded (after `DOMContentLoaded`), so a theme script's `typeof gtag === 'function'` guard silently drops every event fired during init, and GTM never forwards page-level `gtag('event', ...)` calls to GA4 anyway.

Detect GTM with `document.querySelector('script[src*="googletagmanager.com/gtm.js"]')` and push plain objects:

```js
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({ event: 'ko_theme_toc_open', article_id: id });
```

Keep `gtag('event', ...)` as the fallback for direct gtag.js installs. The customer then owes a Custom Event trigger, a GA4 Event tag and any custom dimensions in their GTM container; list that in the CHANGES file's manual steps, since nothing in the theme can do it for them.

## 57. A `z-index` on the Login Card Traps the Reset Password Window Under Its Backdrop

The Reset Password window (and the sign-up window, when reader sign-ups are on) is a Bootstrap modal whose markup comes from `[template("login-page")]`, so it sits **inside** whatever wraps that merge code in your Login HTML. Bootstrap appends the dark backdrop to `<body>` at `z-index: 1040` and gives the modal `z-index: 1050`. That only works while no ancestor of the modal is a stacking context.

Give the login card `position: relative; z-index: 1` (a natural move when the page has decorative shapes behind the card) and the card becomes a stacking context. The modal's 1050 now only counts inside the card, the whole card paints at level 1, and the backdrop at 1040 covers the modal. The window looks dimmed, and every click lands on the backdrop, so readers can't type their email or press Reset. Nothing errors, and the login form itself still works, so it survives review.

Fix: leave the card at `z-index: auto` and push the decoration behind it instead, for example `body::before, body::after { z-index: -1; }` (a negative z-index on a body pseudo-element paints above the page background as long as `<html>` has no background of its own). Check after any login-card change: open the window, then `document.elementFromPoint()` at the email field should return the `input`, not `.modal-backdrop`. The same trap applies to any template whose merge code renders a Bootstrap modal.

## 58. The Seeded `backToTop` Snippet Can Be Empty

KnowledgeOwl seeds every new-from-scratch KB with a Back To Top snippet: `{{snippet.backToTop}}` in the Body template and the `.back-to-top` CSS in the seeded Custom CSS. The snippet itself can arrive empty. One KB created 2026-09-08 had the merge code and the CSS, but the snippet's `current_version` was null, so the arrow never appeared and nothing on the page says why. Both KB-creation paths (`KbController.php`, `SignupController.php`) copy `name`, `description`, `mergecode`, `content_type` and `current_version` from a template snippet in KnowledgeOwl's own account, and not `languages` or `pdf_hide`. An empty copy is possibly a KnowledgeOwl seeding bug, worth reporting when found.

Check it during the baseline: the snippet audit (CLAUDE-RULES first-session step 2) already reads every snippet's body, and an empty `backToTop` body is this. Fill it in a version's deploy steps, with the user's yes, using KnowledgeOwl's documented code (Support article "Display a back to top icon when scrolling") plus `aria-label="Back to top"` on the link, since the documented link holds only an `aria-hidden` icon and has no accessible name:

```html
<a href="#" class="back-to-top" aria-label="Back to top"><i class="fas fa-angle-up" aria-hidden="true"></i></a>
<script>
//back to top
$(function(){
  var offset = 250;
  $(window).scroll(function() {
    if ($(this).scrollTop() > offset && $('.back-to-top.visible').length < 1) {
      $('.back-to-top').addClass('visible');
    } else if($(this).scrollTop() <= offset && $('.back-to-top.visible').length > 0) {
      $('.back-to-top').removeClass('visible');
    }
  });
  $('.back-to-top').click(function(event) {
    event.preventDefault();
    $('html, body').animate({scrollTop: 0}, 300);
    return false;
  });
});
</script>
```

With an API key for the KB on hand, `PUT /snippet/{id}.json` with `current_version: {"en": "<code>"}`, `languages: ["en"]` and `pdf_hide: true` sets it, and a GET returns it unchanged (tested on an English KB). Without one, the user pastes the code into Library > Snippets > Back To Top in the Code Editor, with Hide from PDFs ticked.

## 59. `.hg-article-body` Text Rules Skip Paragraphs and Reach the Homepage Lists

Two traps when restyling article text through `.hg-article-body`:

1. **A font size or line height set on `.hg-article-body` reaches list items but not paragraphs.** Paragraphs have rules of their own at (0,1,1): the generated Body font rule `.hg-article-body, .hg-article-body p { font-size }` (`KbRenderer.php`) and `ko-css.css`'s `.hg-article-body p { margin: 20px 0; line-height: 1.5 }`. List items have neither, so they take the new values while paragraphs keep the Style Settings size. One KB ran for weeks with lists at 17px / 1.75 and paragraphs at 16px / 24px. Set paragraphs explicitly: `.hg-minimalist-theme .hg-article-body p` (0,2,1). §30 has the related `em` trap.
2. **The homepage's Popular, New and Updated lists sit inside `.hg-article-body`.** The stock homepage template wraps `.homepage-widgets` in `.hg-article > .hg-article-body`, and each list is `ul.list-unstyled.stat-list`, so an article list rule (spacing on `.hg-article-body ul li`, say) spaces them out too, and so does any article-content rule (new-tab links, say). Exclude them: `.hg-article-body ul:not(.list-unstyled) li`. On the KB where this came up, the category, search and glossary pages had no `.hg-article-body`; topic-based category pages do have one (`topic-based-category.phtml`).

## 60. Image / File Security Rewrites File Links Everywhere, Including the Theme

Turning on **Image / file security** ("Require login to view files/images", in the KB's Security settings) queues a migration (`Migrate/KbFileLibrary.php`) that rewrites every File Library link to `/files/<account id>/<file id>/<name>`: in articles, categories, snippets, the logo, the homepage, and the theme's Custom HTML and Custom CSS. No Style save is involved, so the theme changes without anyone touching it. Turning it off offers "Make all files and images public?" and runs the same migration back.

What changes for readers:

- **A `/files/` link needs a signed-in reader.** Signed out, it redirects to the KB's login (reader login, SAML, single password and so on; a plain 401 with none). Signed in, it redirects to a signed CloudFront link that expires in 60 seconds (`FilesController.php`). So a private KB's login page loses a File Library logo or backdrop unless they are embedded as data URIs in the Login template, and reader emails can't use File Library images.
- **The old public links stop working.** `/app/image/...` returns 401 once uncached, but CloudFront keeps serving cached copies for up to 10 days (`s-maxage=864000`), so a check right after the switch can pass and fail later.
- **Links to files in another KB or account broke**, even for signed-in readers, in testing: files owned by another KB, and a Body `<img>` of KnowledgeOwl's own "built with KnowledgeOwl" mark, which 404ed. This matters for sandbox builds that link the live KB's files (CLAUDE-RULES "Logo & Brand Assets").
- **An SVG logo stopped rendering** for signed-in authors after the switch on one KB, while PNGs on the same route loaded. A PNG copy of the logo fixed it.
- **PDFs can't display in an iframe preview.** The signed link served PDFs as downloads in the browsers tested, while a secured image in the same kind of iframe loaded; `?inline=1`, `?response-content-disposition=inline` and `<object>` made no difference, and KO's code sets no Content-Disposition for them. One KB with 243 PDF previews switched the setting off again.
- **The AI chatbot's avatar and launcher icon** are saved as URLs in the chatbot's branding, which the migration doesn't touch, so they can break after a switch. Re-upload them in Edit branding.

For a build:

- After anyone switches the setting, run the drift check and capture a `current-state` folder before building the next version, even within a day. A version built from a folder captured before the switch puts back the public links, which then return 401. `kb_io.py plan` warns when a version links `/app/image/` addresses and the live theme uses `/files/`.
- Then check on a reader page, signed in and signed out: the header logo, every theme `<img>`, every CSS image URL, and one PDF preview in a real browser. Nothing else flags a broken logo.
- `read()` resolves the logo's File Library name from either address form, so `unpack --expect` works after the switch.
- A rule that works around a link the migration missed (the chatbot launcher icon) should match the old address, `img[src*="cloudfront.net/app/image/"]`, not a file id, which a re-upload changes, and swap in an embedded copy (§66's `object-position` swap). Keep it in every version, security on or off: it shows the same picture while security is off and stops matching once KO stores a `/files/` address.

## 61. A Category With No Icon Gets One of Four Fallback Icons

A category with no icon chosen renders a fallback, and KnowledgeOwl rotates four of them (`help/icon-category.phtml`), all `fa-duotone`: `fa-aperture` `#69B2F0`, `fa-solar-system` `#E6ADA9`, `fa-grid-2` `#BDDCBC` and `fa-chart-simple` `#FBD9A4`. The counter advances only for categories without an icon, so the fifth icon-less category gets the aperture again. Category pages show fallbacks for their subcategories too: one KB looked finished on the homepage while all 25 subcategories on its category pages showed generic glyphs. Check category pages, not just the homepage.

A theme can give each one a topic icon without touching category settings, because Font Awesome 6.5.1 sets each glyph as `content` (`.fa-aperture:before{content:"\e2df"}`; the duotone `:after` is the codepoint twice):

```css
.cat-icons-cntr .cat-icon-panel[href$="/sessions"] .category-icon i:is(.fa-aperture, .fa-solar-system, .fa-grid-2, .fa-chart-simple)::before { content: "\f073"; }
.cat-icons-cntr .cat-icon-panel[href$="/sessions"] .category-icon i:is(.fa-aperture, .fa-solar-system, .fa-grid-2, .fa-chart-simple)::after { content: "\f073\f073"; }
```

The `:is()` limits it to fallbacks, so an icon chosen later in the category's settings wins.

## 62. A Toggle Subcategory Has No Address in the Table of Contents

A category's **Table of contents behavior** is Toggle (the default) or Navigate. In the table of contents, a Navigate category links to `/<root>/<slug>`, and a Toggle category links to `javascript:void(0);` (`KbRenderer.php`), unless it is a content category, which keeps its real URL. A theme script that copies TOC links, such as a topic page listing its subtopics, copies dead links: skip `javascript:` hrefs, and list a Toggle category's own TOC children instead.

On one KB, API writes (a category setting, an article's `url_hash`) did not refresh the reader site's cached table of contents and category pages. A theme save, or saving the category unchanged in the app, did.

## 63. `overflow: hidden` on the Homepage Hero Clips the Search Suggestions

The large homepage search's suggestion list (`ul.ui-autocomplete`) is absolutely positioned inside the search form and drops below `.ko-homepage-top`. A hero that clips its overflow, usually to contain decorative shapes, cuts the list off at its bottom edge. A snapshot has no live suggestions, so the preview won't show it. Draw decorative shapes as `radial-gradient` backgrounds instead, and on the deployed homepage type in the large search and check that the last suggestion is on top (`document.elementFromPoint` at its center returns the row).

Restyling the list: KO's search bar script sets inline `top`, `left` and `width` each time it opens (the input's width, not the input group's), so overrides need `!important`. The rows inherit the hero's `text-align: center`. And `li.highlighted` means the search matched the title, not that the row is selected; the selected row is `.ui-state-active` (`aria-selected="true"`). Since 2026-06 autoComplete.js draws the list, not jQuery UI (`public/js/public/ko-searchbar.js`): each row is `li.ui-menu-item` holding the title itself, with no inner `a` or `.ui-menu-item-wrapper`, so rules aimed at those never paint the selected row. The rows come from `/<root>/search-article-names?term=<text>&current=<article id>`, which a theme's own search box can call too.

## 64. `.hg-site-login` Has a `min-width: 400px`

`ko-css.css` gives the login card `margin: 100px auto; width: 50%; min-width: 400px`. A theme that wants a narrower card must set `min-width: 0` on it: `width: auto !important` alone does nothing, and the card's content overflows its padding (seen on a card about 470px wide). The same min-width makes the login and Restricted Access pages scroll sideways on a phone (WCAG 1.4.10); the accessibility layer's `a11y.css` resets it below 480px.

## 65. A Padded Category Icon Tile Pushes Wide Glyphs Out

`ko-css.css` sets `.category-icon i.fa-fw { width: 1.5em }`, and Bootstrap's `box-sizing: border-box` puts padding inside that width. An icon shrunk onto a tinted tile (`font-size: 35px; padding: 10px`) keeps 32.5px for the glyph, so wider glyphs (cloud, gears, truck, users and laptop are about 1.25em) spill out on the right. Size the tile from the font size and center the glyph; 20px is twice the padding:

```css
.hg-minimalist-theme .category-icon i {
  display: inline-flex; align-items: center; justify-content: center;
  box-sizing: border-box; width: calc(1em + 20px); height: calc(1em + 20px); line-height: 1;
}
```

The prefix ties `.category-icon i.fa-fw` at (0,2,1) and Custom CSS loads later, so it wins. Zero the stock margin too (defaults doc, Homepage Category Icons).

## 66. A Reader Light/Dark Toggle That Keeps the Editor, PDFs and Print Light

Custom CSS also loads in the article editor (§28), so `@media (prefers-color-scheme: dark)` there turns the editor dark for an author whose device is dark. Key dark styles to an attribute set by a Custom `<head>` script instead: the editor and PDFs never run those scripts (§14, §35).

**The toolkit's light/dark layer, `process-docs/light-dark-mode/`, does everything below** (attribute `data-kb-theme`); adopt it rather than writing these again. The notes stay here for builds that predate it.

- **The script**, in Custom `<head>` so it runs before first paint, sets `data-<prefix>-theme` to `light` or `dark` on `<html>`: the saved choice in `localStorage`, else `prefers-color-scheme`, and always light in a frame (`window.top !== window`). It handles a `button[aria-pressed]` toggle by delegation, and listens for the device's `matchMedia` change event and for `storage`, so other tabs switch too.
- **The CSS:** every dark rule is `html[data-<prefix>-theme="dark"] …` inside `@media screen`, so printouts stay light. Re-pointing single-purpose tokens (link, text, tint, line) does most of it; shared tokens such as `--white` and `--primary-color` need per-selector overrides. §39 lists the components that stay light.
- **The logo:** `img.documentation-logo-image { object-position: -10000px 0; background: url(<light logo>) center / contain no-repeat }` under the dark attribute swaps the picture and keeps its size, link and alt text. `content: url()` on an `img` is not reliable in Firefox.
- **The AI chatbot window** is a same-origin iframe (`#ko-ai-chatbot iframe`) colored by variables on `.ko-chatbot-sv` (06 §3), so its dark styles are variable re-points in the chatbot's own Custom CSS (Edit branding, saved in that window). It can't see the page's attribute, so the script copies it onto the iframe's `<html>` on each change and on the iframe's `load`, listening in the capture phase because `load` does not bubble. Fixed icon fills need their own rules: `fill="black"`, `fill="#8B8D98"`, and paths with no `fill`, which render black (`svg:not([fill]) { fill: currentColor }`).
- **Testing:** the built-in browser's color-scheme emulation fires no `matchMedia` change event, so check "follows the device" by reloading under each scheme.

## 67. Theme Scripts Run While the Page Is Still Loading

A MutationObserver started from Custom `<head>` fires as the parser adds nodes, so a one-shot function that snapshots a list (the homepage rows, the TOC) can run on a half-parsed page and keep a partial list on a slow connection. Return while `document.readyState === 'loading'` and let a `DOMContentLoaded` run do it. To reproduce on a fast network: `fetch()` the page's HTML, `document.open()`, write it in two chunks with a pause after the first few rows, then `document.close()`.

`translationsForJs`, KO's reader wording for scripts (such as `translationsForJs.search['autocomplete-call-to-action']`), is set by a `<script>` near the end of `<body>` (`site-wrapper.phtml`), after Custom `<head>` has run. Read it when the wording is used, not when the head script starts: until then it is undefined.

## 68. The Top Navigation Template Has a Second, Hidden Search Bar

The stock Top Navigation template puts `[template("searchbar")]` in two places: `.nav-left-searchbar` beside the logo, which `ko-css.css` sets to `display: none` on every theme but Clayton's two- and three-column layouts, and an item in `.navbar-right`, which Minimalist hides on the homepage (the large search is there). A nav template without the right-side one leaves readers with no top-bar search. To show the left one, set `display: block` from 768px (`hidden-xs` hides it below) and position it in `.navbar` after the logo; check that it clears the logo and the right-side links at every width from 768px (about `max-width: calc(100% - 520px)` was measured on one build).

## 69. A Custom Search Form Must Send `js_check=1`, or Its Searches Go Unreported

KO leaves a search out of the search reports unless the request carries `js_check=1`, its filter for bots that don't run JavaScript (`HelpController`, the search action). `ko-searchbar.js` adds that hidden field only to `.hg-search-bar`, so a theme's own form without the class returns results as usual while none of its searches are reported (one build ran that way for two versions). Add the field from the theme's script, as KO does, so the bot filter keeps working: `form.insertAdjacentHTML('beforeend', '<input type="hidden" name="js_check" value="1">')`. A script that opens the results page itself needs `&js_check=1` in the address.

## 70. A Frosted Top Bar: Put the Blur on `::before`, With `display: block`

A `transform` or a `backdrop-filter` on the fixed top navigation makes it the containing block for `position: fixed` elements inside it, so a full-height side panel in the nav template shrinks to the bar's height. Bootstrap already puts `transform: translate3d(0, 0, 0)` on `.navbar-fixed-top`, so such a panel needs `transform: none` on the bar as well as the background and the blur on the bar's `::before`. Bootstrap's clearfix already gives that pseudo-element `display: table`, and an absolutely positioned table with `inset: 0` shrinks to 0 by 0, so the layer never paints until you set `display: block`:

```css
.hg-minimalist-theme .hg-header.navbar { background: transparent; transform: none; }
.hg-minimalist-theme .hg-header.navbar::before {
  display: block; position: absolute; inset: 0; z-index: -1;
  background: rgba(255, 255, 255, .8); backdrop-filter: blur(12px);
}
```

`.container`, `.row`, `.nav` and `.clearfix` carry the same clearfix, on `::after` too.
