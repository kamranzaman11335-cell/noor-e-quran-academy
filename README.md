# Noor-e-Quran Academy — Online Quran Classes

One-page website for Noor-e-Quran Academy. The teacher is Qari Muhammad Yousuf (Molana Sahab), a Hafiz-e-Quran from Pakistan who teaches the Holy Quran online to kids and adults in Europe.

The page text is in **English and Urdu**. A button in the header switches the language and remembers the choice.

## What is on the page

- Top bar and sticky header with language switch and WhatsApp button
- Hero with free 3-day trial offer
- About section with the teacher's photo
- 6 courses: Noorani Qaida, Nazra, Hifz, Tajweed, Tarjuma, Tafseer / Islamic Studies
- Fees: $40 for 5 days a week, $30 for 3 days a week, 3-day free trial free, no card needed
- 3 steps to start and a contact section
- Floating WhatsApp button on every screen

All WhatsApp buttons open `https://wa.me/923182838849` with a pre-filled message in the selected language.

## Tech used

Plain static files. No build step, no dependencies, no framework.

- `index.html` — page markup, English and Urdu text on each element (`data-en` / `data-ur`)
- `css/styles.css` — design, layout, responsive rules, Urdu (RTL) rules
- `js/main.js` — language switch, WhatsApp links, mobile menu, scroll reveal
- `assets/images/` — photos (teacher, hero, kids class)

Fonts are loaded from Google Fonts: Playfair Display, Inter, Amiri, Noto Nastaliq Urdu.

## Run locally

Open `index.html` in a browser. Or start a small local server:

```bash
python3 -m http.server 3000
```

Then open <http://localhost:3000>.

## Edit the WhatsApp number

Open `js/main.js` and change `TEACHER.whatsapp` (country code + number, digits only). Every WhatsApp link on the page uses this one value.

## Spec-driven documents

- `.specify/memory/constitution.md` — project rules
- `specs/001-quran-teacher-website/` — spec, plan, research, data model, UI contract, tasks, quickstart
