# Page Coverage: Brand Every Page a Reader Can Reach

A theme is usually built and reviewed on the homepage, a category and an article. Readers also land on search results, the login and Restricted Access pages, the 404 page, article lists, the contact form, and on surfaces Custom CSS never reaches: the help widget, the AI chatbot and article PDFs. This doc lists all of them, says what styles each one, and gives the check that finds the gaps.

**When:** the "Page coverage" mandatory check in `CLAUDE-RULES.md`. Run it before the first version of a build is called done, and again after any version that changes fonts, colors, layout, images or the login card. State the outcome in the conversation and in the CHANGES file, including the surfaces you skipped and why (feature off, not reachable).

## 1. Find out which features are on

Several page types only exist when a feature is enabled. Read the settings once and record them under `# Baseline` in `.claude/rules/project.md`, so later sessions don't re-check:

| Feature | Where (KB settings) | Adds |
|---|---|---|
| Contact form | Contact form | `/<root>/contact-us` |
| Glossary | Glossary | `/<root>/glossary`, definitions at the top of search |
| Ratings | Ratings | rating block on articles |
| Comments | Comments | comment thread on articles |
| Favorites | Favorites | star on articles, `/<root>/favorite-articles` |
| Subscriptions | Subscriptions | subscribe modal, Manage Subscriptions page, digest email |
| Required reading | Required reading | `/<root>/required-reading`, acknowledgement on articles |
| AI chatbot | AI chatbot | launcher button on full pages, chat window |
| Widget | Widget | the in-app help panel (a separate app) |
| Reader login | Security settings > Readers | login page, Reset Password and sign-up windows |

## 2. The pages

`<root>` is `/help`, `/docs` or `/home`. "Loads" means which Customize > Style fields reach the page: Custom CSS (C), Custom `<head>` (H), Body (B), Top Navigation (N). Every page gets C and H.

| Page | Path | `<body>` page class | Loads | Markup from | Reach it by |
|---|---|---|---|---|---|
| Homepage | `/<root>` | `hg-home-page` | C H B N | Homepage | always |
| Article | `/<root>/<slug>` | `hg-article-page` | C H B N | Article, Right Column | always |
| Category (content, basic, FAQ, topic) | `/<root>/<category>` | `hg-article-page hg-category-page` | C H B N | Article, or none | a category of that type |
| Blog category | `/<root>/<category>` | adds `hg-blog-page` | C H B N | none | a blog category |
| Search results, and "No results" | `/<root>/search?phrase=x` | `hg-search-page` | C H B N | none | always; a nonsense phrase for no results |
| Glossary | `/<root>/glossary` | `hg-glossary-page` | C H B N | none | always routable |
| New, Updated, Popular lists | `/<root>/new-articles`, `updated-articles`, `popular-articles` | `hg-widget-page` | C H B N | none | always |
| Required reading | `/<root>/required-reading` | `hg-widget-page` | C H B N | none | feature on, signed-in reader |
| Favorites | `/<root>/favorite-articles` | **none** | C H B N | none | feature on, at least one favorite |
| Contact form, all three steps | `/<root>/contact-us`, then `contact-feedback?subject=x` (suggested articles and the form), then `contact-successful` | `hg-contact-page` | C H B N | none | feature on; open each URL, never submit |
| Reader login, Reset Password and sign-up windows | `/<root>/readerlogin` | `hg-login-page` | C H | Login | signed out (headless Chrome, section 4) |
| Login page messages (failed sign-in, reset requested) | `/<root>/readerlogin` after a failed sign-in or a reset request | `hg-login-page` | C H | Login | simulate: insert `.bs-callout.bs-callout-warning` and `.bs-callout-info` into `.hg-site-login` (section 4) |
| Set a new password | `/<root>/readerupdate?t=<token>` | `hg-login-page` | C H | Login | reached after signing in with a temporary password; simulate from `readerupdate.phtml` (section 4) |
| Restricted Access | `/<root>/noaccess` | **none** | C H | Login, wrapping Restricted Access | open the URL; renders for anyone |
| Shared-password login | `/<root>/singlelogin` | none | C H | Login | KB password set |
| 404 | any bad slug | `ko-error-page` | C H N, fixed body | 404 Page | `/<root>/no-such-page` |
| Manage Subscriptions | `/<root>/manage-subscriptions/sid/<id>` | `ko-manage-subscriptions-page` | C H | Manage Reader Subscriptions | feature on, link in a digest email |
| Article in an iframe (widget, contact suggestions) | `/<root>/fetch-article/hash/<slug>?widget=true&w2=true` | `hg-iframe` | C H | Article | open the URL |
| Widget "session expired" page | `/<root>/noaccess?ko_if=true` | `hg-iframe`, no page class | C H | Login, wrapping Restricted Access | open the URL at about 360px wide |
| Print view | print icon on an article | **no class at all**; `.documentation-article` is the body's only child | C H, scripts stripped | none | rebuild it the way `ko-misc.js` does (section 4) |
| Phone width | every page below 768px | as the page | as the page | as the page | open the table of contents (left button) and the top-bar menu (right button) |

Notes that have cost a deploy (details in `Reference/knowledgeowl-css-quirks.md` §53 and §57):

- **Restricted Access and favorites have no page class.** A rule scoped to `body.hg-login-page` misses Restricted Access even though it sits inside your Login template. Scope with `.login-container`, or `body:has(.login-container)` for the page background.
- **Login-template copy shows on Restricted Access too.** A "Sign in to continue." line in the Login template appears to a signed-in reader who lacks access. Hide it with `.login-container:has(.alert)`.
- **Never put a `z-index` on the login card.** It traps the Reset Password window under its own backdrop, so readers can't click into it (quirks §57).
- **The print view has no theme class.** KO's print icon copies the `<head>` and the article into a new page whose `<body>` has no class, so every `.hg-minimalist-theme` rule misses it: body text falls back to stock slate blue and the title, headings, breadcrumbs and action icons stay stock. Style it with `body:not([class]) > .documentation-article ...`; the editor canvas body always has classes, so these rules can't leak into the editor.
- **The login card hides headings other pages need.** A theme that hides `.hg-site-login .panel-heading` on the login page also hides "Update Required" on the set-new-password page. Bring it back with `.panel-heading.update`, and hide "Sign in to continue." there with `.login-container:has(.panel-heading.update)`.
- **Bootstrap's leftovers survive a theme.** Expect stock colors in form fields (Lato, `#34495e`), the in-page search button (colored like the border, nearly invisible), the search sort menu, the "No results" box, `.badge`, the list-page pager, the search results pager (`.ko-search-pager`, stock hover is aqua-ish on white), the login page messages (`.bs-callout`), glossary pop-ups (`.popover.ko-glossary-popover`), and alerts outside article bodies.
- **Search suggestions appear in three places.** The homepage search, the top-bar search on every other page, and the in-page search on search results and 404. KO sizes each list to its input, and the top-bar input is narrow, so a list styled only for the homepage leaves the other two stock and squeezed. Give `.navbar .hg-search-bar .ui-autocomplete` a `min-width`. A homepage hero with `overflow: hidden` clips the homepage list (quirks §63): type in the large search on the deployed page and check the last suggestion is on top.
- **Categories with no icon chosen show fallback glyphs on category pages too,** not just the homepage (quirks §61). Category pages also show their subcategories with the homepage's tile markup (`.cat-icon-panel`, quirks §41), so tile rules scoped to `.hg-home-page` leave them stock: compare a category page that has subcategories with the homepage.
- **The contact form's Back button is a `.btn-danger`.** On `contact-feedback`, when KO suggests articles, the form and its Back button (`button.results-show`) stay hidden until the reader clicks the button that goes on to the form (`.results-nope`), so opening the URL never shows them. Style Settings paint every `.btn-danger` with Highlights & Accents behind Top navigation text, which can be unreadable (dark text on a dark accent). Click through to the form and check Back; one site-wide `.btn-danger` rule fixes it (`contact-feedback.phtml`, `KbRenderer.php`).
- **Phone-width breaks a look at a few pages misses.** KO's reader CSS caps no article image on screen, so an image with no Froala class renders at its file's width and the page scrolls sideways (fix in the defaults doc, "Article Images Are Not Capped"). The glossary's A-Z row (`.glossary-jump-to`) is letters with no spaces between them, so it can't wrap and makes the Glossary page wider than a phone; `.glossary-jump-to { word-break: break-all; }` wraps it (`glossary.phtml`). KO shows the author bar only at 992px and wider (`.author-bar.visible-lg.visible-md`), so a theme's `body.is-author` offset for a fixed header belongs in `@media (min-width: 992px)`, or signed-in authors see an empty strip on phones.
- **Article content brings its own components.** Scan every article, not a sample: tables with header cells in `<tbody>` (a `thead > tr > th` rule misses them), `img.img-bordered`, code blocks (`pre` with a `code` inside, which inherits inline-code padding), and expandable sections (`.ko-details-block`). Leave code syntax colors alone; they are for readability.

## 3. Surfaces Custom CSS doesn't reach

| Surface | Styled from | What to know |
|---|---|---|
| **Help widget (Widget 2.0)** | Settings > Widget: Custom Widget Styles, Button Background Color, Button Text Color | The panel is its own app (Nunito Sans, hard-coded colors, no CSS variables; `public/widget-app/assets/css/style.css` has the selectors). `@import` works there. Articles open as `fetch-article` pages, so they use the KB theme. The launcher's shape comes from CSS KO loads on the customer's own site; only its two colors are settings. No logo setting. Keep the file in the version folder as `widget-custom-css.css`. |
| **AI chatbot** | Settings > AI chatbot > Edit branding: launcher button colors and icon, avatar, footer, Custom CSS | The launcher sits in the KB page but gets its colors as inline styles, so set them in branding. With no text color set there, the launcher's text inherits the page's `color` (its own stylesheet sets only a white background), so a light text color on a dark page leaves it unreadable, while its icon keeps fixed colors (the default bubble is black, quirks §39); Custom CSS would need `!important`, and wouldn't reach the chatbot when it is embedded on the customer's site). The chat window is an iframe whose security policy allows fonts only from the KB's own domain, and a save containing `@import` wipes the whole Custom CSS, so web fonts can't load there (KO also empties every `url()` that isn't `https://`, so `data:` and `/files/` images are lost; after an Image / file security switch, re-upload the avatar and launcher icon, quirks §60): give it the brand font first and a close system font after. KO defines its variables (`--fontFamily`, `--fontColor`, `--link`, `--bgChat`, `--borderSubtle`, `--accentColor`) and rules on `.ko-chatbot-sv`, so scope every override to it. The chat window can follow a reader dark mode (quirks §66). Keep the file as `chatbot-custom-css.css`. |
| **Article PDFs** | Custom CSS, Style Settings, Custom `<head>`; header and footer HTML in Customize > PDF | Each PDF is generated once and stored. A theme deploy doesn't regenerate them: they change only when an article is re-saved with a text change, or when KnowledgeOwl support regenerates them all. After the final version, ask support to regenerate the KB's PDFs, and say so in the CHANGES file. |
| **Reader emails** | Reader settings (welcome, password reset: subject and text); subscription digest uses a fixed template | Plain content, nothing to theme beyond wording. |
| **System pages** | not themeable | Suspended or trial-restricted KB, unknown domain, 500 errors, basic-auth prompt. KnowledgeOwl-branded by design; don't report them as gaps. |

### Previewing the widget and the chatbot without saving

- **Widget:** on a reader page of the KB, load the widget with its embed code (`_ko19.__pc` and `base_url` from Settings > Widget, then `/widget/load`) and call `_ko19.open()`. The panel iframe is same-origin with the KB page, so a `<style>` with the candidate CSS can be appended to `document.getElementById('ko-widget-iframe').contentDocument`. Articles show only where the reader session reaches, which on a restricted KB means the KB's own domain. A localhost test page loads the widget but can't show restricted articles.
- **Chatbot:** click `#ko-ai-chatbot-btn` on a reader page; the chat iframe (`/chatbot-app/main`) is same-origin, so inject the candidate CSS the same way. Don't send test questions on a customer KB: they land in the customer's chatbot reporting.
- **The built-in browser blocks some cross-site requests** (web fonts inside an iframe on another site, `localhost` from a KB page), so a font that falls back there may load fine in real Chrome. Check in headless Chrome before reporting it.

## 4. Run the check

1. **List every page, then scan all of them.** Get every category and article from the widget's table of contents: `fetch('/widget/toc?__pc=<value>')` on a reader page, where `<value>` is `_ko19.__pc` in Settings > Widget > Widget Embed Code. Each category has a `type` (`basic`, `content`, `faq`, `topic`, `blog`), which tells you which category layouts the KB has; each has `articles`. Add the pages in section 2 to that list. Inject `kb-io/page-audit.js` on a reader page and run `koAudit.run([...paths], {fonts, text, palette})` with the brand's fonts and colors (add a monospace font to `fonts` so code blocks aren't flagged). A few hundred pages take a few minutes: run four `koAudit.run` calls on quarters of the list without awaiting them, store the results on `window`, and read them back. It loads each path in a hidden iframe and lists text in other fonts, text and background colors outside the palette, and off-palette borders. Pass `css` to preview a fix on every page before deploying. For a dark or tinted content panel, including a reader dark mode, add `contrast: true` and scan every article (for the toolkit's light/dark layer also pass `dark: true`, because that layer keeps framed pages light; for any other dark mode, choose Dark with its switch first and check that a framed page follows): authors' inline colors from a light theme or pasted text (dark text, white fills, highlights) fail only in content, and axe (step 6) checks one page per type. One dark build found 840 such articles this way. Treat results as leads: icon glyphs aren't scanned, and intended accents show up too.
2. **Check signed-out pages and rare states in headless Chrome.** The reader login, Reset Password and sign-up windows only render signed out. (A trial KB that isn't allowed to be public shows signed-out visitors KnowledgeOwl's own login, Restricted Access and 404 pages, without the theme: check those signed in as an author, quirks §53.) Load them with Chrome's DevTools protocol, run `koAudit.scan(window, opts)`, open each window, and confirm it takes clicks (`document.elementFromPoint` at the email field should return the input, not `.modal-backdrop`). Check them at 360px too: the window won't go below about 500px, so set the width with `Emulation.setDeviceMetricsOverride` (`width: 360`, `mobile: false`) and compare `document.documentElement.scrollWidth` with 360. States you can't trigger without signing in or sending mail (login messages, set a new password) are simulated: on the live login page, insert the markup from `service/views/scripts/help/readerlogin.phtml` and `readerupdate.phtml` into `.hg-site-login`, then scan and screenshot.
3. **Rebuild the print view.** On an article, run the print handler's own steps from `public/js/public/ko-misc.js` (clone `.documentation-article`, drop the footer and controls, clone `<head>` without scripts, `document.write` it into a page whose body has no class) without calling `print()`, then scan.
4. **Check phone width.** Run `koAudit.run` over the same list with `{width: 360, reader: true}` (`reader` drops the author layout from a signed-in session). Each result's `overflow` names what sticks out past the right edge, and `squashed` lists article images shown at a different aspect ratio from the file's. A whole KB takes a few minutes; run it again after any version that changes layout or images. Then, at 360px, open the table of contents and the top-bar menu on the homepage and an article.
5. **Look at each page once.** The scan finds stock colors; only a screenshot finds layout problems (an oversized alert, a card on a white page).
6. **Run axe-core on one page of each type.** On a reader page in the built-in browser, append `<script src="https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.2/axe.min.js">`, then `await axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']}})` returns each violation with its elements. Ignore the `region` items from `.author-bar`, which readers never see. Its color-contrast rule covers a recolored theme; for a reader dark mode, switch to it and run again. With the toolkit's accessibility layer in place (`process-docs/accessibility/`), only content findings should remain; its README lists them. If the pane refuses to append the script, don't look for another way to run it: say axe didn't run, and offer the user the `autoMode` block in 05 ("If the Save click is refused"), which allows it.
7. **Check the separate surfaces** in section 3 that are turned on.
8. **Record the outcome**: in the conversation, then in the CHANGES file's "Not covered by this version" list for anything left (feature off, PDFs waiting on regeneration).
