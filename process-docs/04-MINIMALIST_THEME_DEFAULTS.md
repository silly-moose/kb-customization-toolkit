# Minimalist Theme — Default Code Baseline

KnowledgeOwl's default theme is **Minimalist**. This doc documents the stock, out-of-the-box code for a fresh Minimalist KB — the Custom CSS, all 10 Custom HTML sections, and the Custom `<head>` — and explains how to drop it into a project as a baseline starting point so you don't have to copy each field out of the live KB by hand.

The canonical code lives as **raw files** in the [`minimalist-theme-defaults/`](minimalist-theme-defaults/) folder next to this doc — one file per editable section, named exactly like the files in a project's `no-changes` folder. They're stored as real files (not pasted inline here) so Claude can copy them **byte-for-byte** into a project — the same mechanism the toolkit already uses to fetch `CLAUDE-RULES.md` and the Reference CSS docs from GitHub. A markdown doc that re-typed 900 lines of CSS could silently drop or mangle a rule; a raw file copy can't.

---

## When to use this

**Claude's browser capture already uses these files.** When Claude reads a KB (`05-BROWSER_CAPTURE_AND_DEPLOY.md`), `kb_io.py` compares every live field with them, and a field that matches is copied from here byte-exact and marked `stock default`. So on a stock KB the normal capture produces this baseline without anyone copying anything. The one difference to know about: this folder's `custom-css.css` is KO's stock Custom CSS **plus the Editor Readability Guard** appended at the end, and the comparison strips the guard before matching.

Ask for the defaults directly (the one-line ask below) when the KB is **still on (or close to) the stock Minimalist theme** and Claude can't read it yet (no built-in browser, or no access), or when the user chooses to discard a throwaway theme (below). Because these files are the code a fresh Minimalist KB ships with, the result matches a capture of a stock KB, apart from the guard.

**Do not use it to overwrite custom code that's worth keeping.** The whole point of the `no-changes` folder is to capture the customer's *existing* code as the permanent rollback baseline. If the KB has real customizations, capture those the normal way (Claude's capture, or [`01-KB_CUSTOMIZATION_PROJECT_SETUP.md`](01-KB_CUSTOMIZATION_PROJECT_SETUP.md) §2 on the manual path). The master `project-template/TEMPLATE-no-changes/` placeholders stay empty by design — this doc never changes them.

**But "has custom code" isn't automatically "worth keeping."** A sandbox often carries a trial-era or pre-sales first-pass theme that the build is explicitly meant to replace — nobody wants that as a rollback point. Read the rule above as protecting the customer's *real work*, not as a blanket prohibition. See "Deliberately discarding a throwaway theme" below for the three options, and "Fresh or Stock-Minimalist Builds" in `CLAUDE-RULES.md` for the Style-Settings consequence: once the defaults are your baseline, `style-settings-colors.md` no longer describes the live KB, so read the live Style Settings before deploying the first version or the Color-Change Checkpoint has nothing real to compare against.

---

## What's in the baseline

The 12 editable code sections of a stock Minimalist KB. Each row maps the raw file to its KnowledgeOwl location and notes what's there by default.

| File | KnowledgeOwl section | Default content | Lines |
|------|----------------------|-----------------|-------|
| `custom-css.css` | Custom CSS | KO's **default Custom CSS** — the template KO seeds into every new Minimalist KB's Custom CSS field: `:root` color variables plus layout, typography, TOC, search, homepage, and component tweaks, followed by the toolkit's Editor Readability Guard (the one addition to KO's stock). Deployable into Custom CSS as-is. (The bulk of the theme's styling lives in KO's compiled platform bundle, not here — see "CSS Architecture" in `project-template/Reference/knowledgeowl-css-defaults.md`.) | ~925 |
| `custom-head.html` | Custom `<head>` | **Empty by default** — a fresh Minimalist KB ships with no Custom `<head>` code. The file is empty (0 bytes), as a field Claude captures empty is. | 0 |
| `custom-html-1-body.html` | Custom HTML > Body | Site body wrapper (`[template("layout")]`) + back-to-top + the default copyright / "Made with KnowledgeOwl" footer (the copyright line uses `[template("current-year")]` and `[template("account-name")]`) | 8 |
| `custom-html-2-top-navigation.html` | Custom HTML > Top Navigation | Navbar: logo/brand, project name, search bar, TOC + nav toggles, and the right-side search / contact / login items | 29 |
| `custom-html-3-article.html` | Custom HTML > Article | Article header (title + action icons + last-modified), body, and footer (related articles, rating, comments) | 21 |
| `custom-html-4-article-version.html` | Custom HTML > Article Version | Article view with the full version-metadata block (version number, author, created/activated/deactivated dates) | 22 |
| `custom-html-5-homepage.html` | Custom HTML > Homepage | Homepage title + large search, body, the `icon-cats` category tiles, and popular / new / updated article widgets | 14 |
| `custom-html-6-login.html` | Custom HTML > Login | Login page container (`[template("login-page")]`) | 2 |
| `custom-html-7-manage-reader-subs.html` | Custom HTML > Manage Reader Subscriptions | Reader-subscriptions container (`[template("readersubscriptions-page")]`) | 2 |
| `custom-html-8-404-page.html` | Custom HTML > 404 Page | "Uh oh!" 404 message, search, and popular / updated / new article widgets | 25 |
| `custom-html-9-restricted-access-page.html` | Custom HTML > Restricted Access Page | "You do not have access to view this content" alert | 4 |
| `custom-html-10-right-column.html` | Custom HTML > Right Column | "About this Article" panel (created / last updated / action icons) | 9 |

**These files contain KnowledgeOwl merge codes** — the square-bracket tokens like `[template("layout")]`, `[article("title")]`, and `[translation("…")]`. That's expected: it's exactly what KnowledgeOwl stores in these fields. They render correctly when pasted back into a KB. Don't "fix" them into literal HTML.

---

## How to copy the defaults into a project

### The one-line ask

In a session opened in the **KB's project folder**, paste:

```
This KB is a stock Minimalist theme with no existing custom code. Copy the documented
Minimalist defaults from the toolkit into my no-changes folder as the baseline
(process-docs/04-MINIMALIST_THEME_DEFAULTS.md).
```

### What Claude does

Claude fetches each raw file from GitHub straight into the project's dated `no-changes` folder (e.g. `2026.06.24-no-changes/`), overwriting the empty placeholders. A `curl` of each raw file is byte-exact — it never round-trips through the model:

```bash
BASE="https://raw.githubusercontent.com/silly-moose/kb-customization-toolkit/main/process-docs/minimalist-theme-defaults"
DEST="/path/to/CustomerName/2026.06.24-no-changes"   # the project's dated no-changes folder

for f in custom-css.css custom-head.html \
  custom-html-1-body.html custom-html-2-top-navigation.html \
  custom-html-3-article.html custom-html-4-article-version.html \
  custom-html-5-homepage.html custom-html-6-login.html \
  custom-html-7-manage-reader-subs.html custom-html-8-404-page.html \
  custom-html-9-restricted-access-page.html custom-html-10-right-column.html; do
  curl -fsSL "$BASE/$f" -o "$DEST/$f"
done
```

**Timing note:** do this during initial setup, *before* the `no-changes` folder is locked read-only (`chmod -R a-w`). A folder locked while it still held the template placeholders was locked by mistake: unlock it (`chmod -R u+w <folder>`), copy, then re-lock. A baseline that was actually captured is never unlocked and edited (`CLAUDE-RULES.md`, "Never Modify"). See [`01-KB_CUSTOMIZATION_PROJECT_SETUP.md`](01-KB_CUSTOMIZATION_PROJECT_SETUP.md) §5 for the locking step.

**What this does and doesn't touch:** it populates the 12 code files only. The HTML snapshots (`full-html-snapshot-*.html`), `style-settings-colors.md` and `CHANGES_FROM_no-changes.md` are still captured the normal way once the KB can be read (until then `style-settings-colors.md` holds the defaults), though on a fresh build they can be scaled down; see "Fresh or Stock-Minimalist Builds" in `CLAUDE-RULES.md`.

**If the live KB still holds a throwaway theme** when the defaults are the baseline, `plan` refuses to overwrite those fields on the first deploy, because their live content matches no local file. The same goes for Style Settings colors and fonts that no local folder records. Once the user confirms that replacing the old theme is the point, rerun `plan` with `--overwrite` for each field and setting it names (`--overwrite settings` covers every setting).

The legacy `homepage-custom-content.html` field is empty on a **brand-new** KB, so empty its file there (delete the placeholder comment). On an *older* KB that merely looks stock, confirm it rather than assuming: **Customize > Homepage > Homepage content > Custom content** lives outside the Style editor entirely, so someone can have put content there without ever touching Custom CSS/HTML. Either way, record the answer under `# Baseline` in `.claude/rules/project.md`; every drift read checks the field again, since the answer can go stale.

**Fidelity notes** — these files reproduce KO's stock code exactly, including KO's own oddities:

- `custom-css.css` line ~817 is missing a trailing comma in the long `:focus-visible` selector list (verified present in KO's source too), which silently merges two selectors into one descendant selector that can never match: `.hg-minimalist-theme .ko-large-search input.form-control:focus-visible button.btn.btn-success:focus-visible` (a `button` can't descend from an `input`).

  **There is NO live focus-outline regression, though** — a claim to the contrary was corrected on 2026.08.06. The merged line sits in one 62-selector rule spanning lines **767–832**, and both orphaned elements are still matched by more general selectors *in that same rule*: `.form-control:focus-visible` (line 777) covers the large-search input, and `.btn-success:focus-visible` (line 830) covers the success button. So the practical effect today is one dead selector, not a missing outline.

  **Leave it as-is *here*.** Apart from the appended guard, this folder is a byte-for-byte mirror of what a stock KB ships, and its whole value is that a live stock KB matches it exactly; "fixing" it would break that.

  - **It's worth reporting upstream** so new KBs stop inheriting it.
- The footer in `custom-html-1-body.html` reads `Copyright © [template("current-year")] [template("account-name")]. All rights reserved.` (KO's current stock, refreshed 2026-10-03 from `default-body.phtml`). So a live footer that already shows the customer's name and this year is stock, not a customer edit. KBs created before KO switched to the merge codes hold the older `Copyright © 2025 Your Company, LLC.` line instead; `unpack` reports that body as `NEW` (05, "Older KBs can hold older stock code"), and the fix is to compare it with this file rather than treat it as custom code.

---

## Scaling the rest of the capture on a fresh build

The defaults cover the 12 code files. On a genuinely fresh KB the *rest* of the setup capture is largely moot too, so scale it to what exists instead of asking for the full inventory:

- **Style Settings colors** — Claude's capture reads them with the code fields, so there's nothing extra to do. On the manual path: on a **brand-new** KB the values *are* the Minimalist defaults already listed at the bottom of `style-settings-colors.md`, so copy them into the `## Values` table rather than clicking through every swatch. A KB from the trial signup may differ in the top bar color and the logo (05, "Style Settings and the logo"), so check those two. On an **older KB that merely looks stock, confirm each swatch instead** — Style Settings live in their own UI, so the colors can have been changed without Custom CSS/HTML ever being touched.
- **HTML snapshots** — still capture one homepage and one article. They show KO's stock rendered DOM, which is exactly what the build will be overriding. A KB with no published articles has none to capture (05, "Snapshots").
- **Legacy Homepage Custom content** — always empty on a brand-new KB, so there's nothing to check: record `empty` in `# Baseline` and move on.

### Deliberately discarding a throwaway theme

A sandbox often already carries a trial-era or pre-sales first-pass theme that the build is meant to replace. That's a legitimate restart-from-stock case, but don't bulldoze it silently. The default, taken without asking, is the normal capture: it keeps the old theme as the rollback point at no cost, and v1 starts from the stock code. The other options, for when the person asks for one:

| Option | When it fits |
|---|---|
| **Capture the live code as a true rollback point** (normal path) | Any chance someone wants the old theme back, or it's on a live KB |
| **Use the Minimalist defaults as the baseline** | A sandbox throwaway nobody will miss — cleanest start |
| **Defaults as baseline, old theme archived in `Reference/`** | A throwaway the person wants gone from the version history: costs one file, keeps the option to look back |

Either defaults route carries the Style-Settings consequence flagged in `CLAUDE-RULES.md` → "Fresh or Stock-Minimalist Builds": read the live Style Settings before v1, or the Color-Change Checkpoint has nothing real to compare against.

---

## "Stock + a couple of hand-added rules" — reconstruct, don't transcribe

A common middle case: the KB isn't pristine stock, but it isn't really customized either — it's the seeded default plus one or two rules someone added by hand. Transcribing the customer's paste risks a silent character-level error in ~900 lines. Instead **rebuild the baseline from this folder's file and script the customer's additions back in** at their exact positions. The result is byte-accurate, and it makes the customer's real additions explicit rather than buried.

Two reusable moves:

1. **Verify "is this actually stock?" by comparing SECTION HEADERS first.** `custom-css.css` carries 21 distinctive `/*** … ***/` banners. Matching those in order is a fast, high-confidence signal — do it before diffing rule bodies, which is slower and noisier.
2. **Then assert no baseline selector is missing from whatever you ship.** Parse selectors (`([^{}]+)\{`, each list split at its top-level commas) out of both files and set-difference them. This is what catches the "replaced the whole field and silently lost the customer's one custom rule" failure — see the pre-deploy check in `CLAUDE-RULES.md` → Deployment Instructions.

On one build this turned a hand-transcription job into a two-line script, and the selector diff then proved the new version dropped none of the baseline's 159 selectors.

## Style Settings colors

The Minimalist theme's default Style Settings colors (Customize > Style > Style Settings > Colors) are **already documented** — this doc does not duplicate them:

- Every project's `no-changes/style-settings-colors.md` already lists the Minimalist defaults in its "Minimalist theme defaults (reference)" section (it ships in the `TEMPLATE-no-changes` template).
- They're also in `Reference/knowledgeowl-css-defaults.md` under "Minimalist Theme — Style Settings Defaults."

Claude's capture records the live values in the `## Values` table of `style-settings-colors.md`. On the manual path, for a stock Minimalist KB, the customer's actual values *are* those defaults (apart from the trial signup's top bar color and logo, if it set them), so you can copy them into that table rather than recording each swatch by hand.

---

## Also handy: resetting a sandbox KB to stock

These same files double as **deploy-ready stock code**. If you ever need to reset a sandbox KB back to the default Minimalist theme, copy them into a version folder and have Claude deploy it (or, on the manual path, paste each file's contents into its matching Customize > Style (HTML & CSS) field). (The primary use here is still the `no-changes` baseline above — this is just a convenient side benefit.)

---

## Keeping this current (for Chad / template maintainers)

This baseline is a point-in-time snapshot of KnowledgeOwl's Minimalist default. If KnowledgeOwl ships theme changes, refresh it:

1. Spin up (or open) a stock, uncustomized Minimalist KB.
2. Copy each Customize > Style (HTML & CSS) field into the matching file in `process-docs/minimalist-theme-defaults/` (a capture into a scratch folder does this byte-exact), then re-append the Editor Readability Guard to the end of `custom-css.css`.
3. Re-check the Style Settings default colors against `Reference/knowledgeowl-css-defaults.md` and each project template's `style-settings-colors.md`; update if they changed.
4. Commit and push. Because the copy fetches these raw files from GitHub at use time, every teammate picks up the refreshed defaults automatically — no local sync needed.

*Captured from a stock Minimalist KB. Verify against a current stock KB if KnowledgeOwl has updated the theme since.*
