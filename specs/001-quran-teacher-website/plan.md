# Plan: Online Quran Teacher Website

## Summary and Tech Context
- Static one-page website: `index.html`, `css/styles.css`, `js/main.js`, `assets/images/`.
- No framework, no build step, no dependencies. Fonts from Google Fonts (Playfair Display, Inter, Noto Nastaliq Urdu) with system fallbacks.
- Hosting target: any static host (Vercel, Netlify, GitHub Pages).
- Language: HTML5, CSS3, vanilla JavaScript.
- Storage: `localStorage` for the language choice only.

## Constitution Check
| Rule | How it is met |
|---|---|
| Bilingual by default | Each text node carries `data-en` and `data-ur`; JS swaps them. |
| Trust without invention | No reviews or student counts. Only client-provided facts. |
| WhatsApp-first | WhatsApp CTA in header, hero, fees, contact, and a floating button. |
| Respectful design | Green/gold/cream palette, Quran imagery, no music, no autoplay. |
| Simple and fast | Static files, two compressed images, no JS libraries. |

## Project Structure
```
index.html
css/styles.css
js/main.js
assets/images/hero-quran.jpg
assets/images/kids-class.jpg
.specify/...
specs/001-quran-teacher-website/...
```

## Phase 0: Research
See `research.md`. Decisions: plain static site; CSS custom properties for the palette; JS dictionary via data attributes; images generated with AI as temporary decoration.

## Phase 1: Design and Contracts
- See `data-model.md` for content entities.
- See `contracts/ui.md` for the UI contract (sections, IDs, WhatsApp link format).

## Phases: Implementation Steps
1. Create images in `assets/images/`.
2. Build `index.html` with all sections and `data-en`/`data-ur` text.
3. Build `css/styles.css`: palette, layout, arch motif, responsive breakpoints 1024/768/480, Urdu typography.
4. Build `js/main.js`: WhatsApp link builder, language toggle + localStorage, mobile menu, scroll reveal, header state.
5. Check: start a local server, open the preview, check desktop and phone width, toggle language, check console.

## Open Questions
- Real WhatsApp number — RESOLVED: `923182838849` in `js/main.js` (`TEACHER.whatsapp`).
- Real photo of the teacher — RESOLVED: `assets/images/teacher.jpg`, shown in the arch frame in the About section.
