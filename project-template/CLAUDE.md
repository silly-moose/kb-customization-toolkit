# Project Rules — Bootstrap

You are helping customize a KnowledgeOwl knowledge base.

## First: Load the latest process rules

1. **Download the rules file with `curl -o`** — not a web-fetch tool. Fetch-and-transcribe fails here: a summarizing fetcher won't echo a full file back verbatim, so the saved copy ends up truncated or paraphrased.
   ```bash
   curl -fsSL -o CLAUDE-RULES.md.new https://raw.githubusercontent.com/silly-moose/kb-customization-toolkit/main/project-template/CLAUDE-RULES.md && mv CLAUDE-RULES.md.new CLAUDE-RULES.md
   ```
   This writes it byte-exact, and downloading to a temp file first means a **failed or interrupted** fetch can't clobber the local copy you'd fall back on (a network drop mid-transfer would otherwise leave a truncated file). The same applies anywhere else a doc says "fetch X and save it" — download it, don't retype it.
2. **Read the saved file** and follow all instructions in it for the rest of this session.

If the fetch fails (e.g., network issue), read the existing local `CLAUDE-RULES.md` instead — it was saved during the last successful session.

## Process Documentation

All process docs live in the GitHub repo and should be fetched on demand — they are not stored in customer project folders.

- **Repo:** https://github.com/silly-moose/kb-customization-toolkit
- **Process docs location:** `process-docs/` folder in the repo

Available docs (fetch from GitHub when needed):
- `00-README.md` — Onboarding overview for new teammates
- `01-KB_CUSTOMIZATION_PROJECT_SETUP.md` — Detailed setup instructions
- `02-VERSION_CONTROL_PROCESS.md` — Full version control process, examples, and rollback procedures
- `03-LOCALHOST_PREVIEW.md` — Optional localhost preview for faster CSS iteration
- `04-MINIMALIST_THEME_DEFAULTS.md` — Minimalist theme default code + how to copy it into a project's `no-changes` folder as a baseline
- `05-BROWSER_CAPTURE_AND_DEPLOY.md`: how Claude captures the KB and deploys versions through the built-in browser, with the `kb-io/` helpers. Fetch it before the first capture or deploy of a session
- `06-PAGE_COVERAGE.md`: every page and surface a reader can reach (login, Restricted Access, search, lists, widget, AI chatbot, PDFs), what styles each, and the check that finds unbranded ones. Fetch it for the Page coverage mandatory check
- `accessibility/README.md`: the accessibility layer a build adopts in its first version (script, CSS, template edits and checks). Fetch it for the Accessibility layer mandatory check
- `editor-simulation/README.md` — harness that reproduces the article editor's cascade locally; use it to verify the mandatory Editor Readability Guard before deploying
- `guided-paths/README.md`: guided paths (decision trees), the script, CSS and author articles that turn an ordinary article into a step-by-step path, with how to adopt and brand it. Fetch it when the customer wants guided paths or decision trees
- `light-dark-mode/README.md`: a reader light/dark mode, the script, CSS and AI chatbot styles, with how to adopt it and design the dark palette. Fetch it when the customer wants dark mode

If the user asks a question about the process, setup, or version control, fetch the relevant doc from:
`https://raw.githubusercontent.com/silly-moose/kb-customization-toolkit/main/process-docs/[filename]`
