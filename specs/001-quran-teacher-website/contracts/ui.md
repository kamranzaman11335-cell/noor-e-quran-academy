# UI Contract

## Sections (in order, `id` attributes)
1. `#home` — hero: eyebrow, H1, lead text, CTAs, image, badges
2. `#stats` — 4 facts (10+ years, 1-on-1, kids & adults, worldwide)
3. `#about` — teacher intro, photo slot, 4 highlight points
4. `#courses` — 6 course cards
5. `#fees` — 3 fee cards + note
6. `#start` — 3 steps
7. `#contact` — big WhatsApp CTA
8. footer

## Language toggle
- Button `#langToggle` in the header.
- Click -> `document.body.classList.toggle('lang-ur')`.
- On load, read `localStorage.getItem('qyw-lang')`.

## WhatsApp link format
- Every `a[data-wa]` gets `href` from the WhatsApp builder.
- Format: `https://wa.me/<NUMBER>?text=<encodeURIComponent(message)>`
- Message: "Assalam-o-Alaikum, I want to book a free trial Quran class." (Urdu version when language is UR)

## Responsive breakpoints
- Desktop > 1024px: two-column hero, 3-column course and fee grids.
- Tablet 768–1024px: 2-column grids.
- Phone < 768px: single column, hamburger nav, floating WhatsApp button.
