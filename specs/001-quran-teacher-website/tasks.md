# Tasks: Online Quran Teacher Website

## Phase 1: Setup
- [X] T001 [P] Create `assets/images/hero-quran.jpg` and `assets/images/kids-class.jpg` (AI-generated decoration)
- [X] T002 [P] Create project docs in `specs/001-quran-teacher-website/` and `.specify/memory/constitution.md`

## Phase 2: Foundational
- [X] T003 Create `js/main.js` with `TEACHER.whatsapp` constant, `waLink()` builder, and event wiring
- [X] T004 Create `css/styles.css` with palette variables, base typography, container, buttons, ornaments

## Phase 3: US1 + US6 — Book a trial / How to start (P1)
- [X] T005 [US1] Build header, nav, language button, hamburger and hero section in `index.html`
- [X] T006 [US1] Build contact section and floating WhatsApp button in `index.html` + `css/styles.css`
- [X] T007 [US6] Build 3-step "How to Start" section in `index.html` + `css/styles.css`

## Phase 4: US2 — About the teacher (P1)
- [X] T008 [US2] Build about section with photo placeholder, bio and 4 highlights in `index.html` + `css/styles.css`

## Phase 5: US3 + US4 — Courses and fees (P2)
- [X] T009 [US3] Build 6 course cards with EN/UR text in `index.html` + `css/styles.css`
- [X] T010 [US4] Build 3 fee cards + note in `index.html` + `css/styles.css`

## Phase 6: US5 — Urdu switch (P3) and polish
- [X] T011 [US5] Implement language toggle, `localStorage` memory, Urdu font and RTL rules in `js/main.js` + `css/styles.css`
- [X] T012 Add scroll reveal, mobile menu, responsive rules and footer in `css/styles.css`, `js/main.js`, `index.html`
- [X] T013 Check: serve on port 3000, view desktop + phone, toggle Urdu, check WhatsApp links

## Dependencies
T003 -> T011; T004 -> T005..T012; T005 -> T006, T007..T010.

## MVP
US1 + US2 + US3 + US4 (T001–T010). Then US5 and polish.
