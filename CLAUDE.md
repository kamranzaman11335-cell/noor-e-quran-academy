# CLAUDE.md — Qari Muhammad Yousuf website

Project rules for this repository. Read these before any change.

## Rules

1. Follow `.specify/memory/constitution.md`:
   - Every visible text has an English and an Urdu version.
   - No fake reviews, student counts or certificates.
   - Every screen has one clear action: book a free trial on WhatsApp.
   - Calm palette (deep green, gold, cream). No music, no autoplay video.
   - Static files only. No build step, no heavy libraries.
2. Mobile first. Check 360px, 768px and 1280px widths.
3. No secrets, API keys or passwords in the repo.
4. One task at a time. Keep changes small and test them in the browser.
5. Use relative paths with lowercase file names so the site works on GitHub Pages and Vercel.

## Structure

- `index.html` — page markup with `data-en` / `data-ur` text pairs
- `css/styles.css` — all styles, including `body.lang-ur` Urdu rules
- `js/main.js` — language switch, WhatsApp links (`TEACHER.whatsapp`), menu, reveal
- `assets/images/` — images
- `specs/001-quran-teacher-website/` — spec-driven documents

## Commands

- Run locally: `python3 -m http.server 3000`
- Commit style: start with a verb, say what changed, for example `Add real teacher photo and WhatsApp number`.
