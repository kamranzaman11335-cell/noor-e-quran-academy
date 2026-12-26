# Research Decisions

## D1: Static HTML/CSS/JS instead of a framework
- Decision: plain static files, no build step.
- Rationale: The site has 7 sections and no backend. It loads fast and the client can host it anywhere for free.
- Alternatives: Next.js (too heavy for one page), WordPress (needs updates and hosting).

## D2: Bilingual text inside HTML attributes
- Decision: each element has `data-en` and `data-ur`; JS swaps text and adds `.ur` class.
- Rationale: No duplicate pages, no build step, one source of truth, works without a server.
- Alternatives: two separate pages (harder to keep in sync), i18n library (extra weight).

## D3: WhatsApp deep links
- Decision: `https://wa.me/<number>?text=<url-encoded message>` built in one function from one constant.
- Rationale: Matches the client's plan; changing the number is a one-line edit.
- Alternatives: contact form (needs a backend or a third-party service).

## D4: Images
- Decision: two AI-generated images as temporary decoration; about-photo is a styled placeholder.
- Rationale: The client has not sent real photos yet; fake teacher photos would break the trust rule.
- Alternatives: stock photos (licensing), no images (less attractive).

## D5: Reference sites studied
- Quranic Mind Academy, Al Quran Companion (DE), Bright Path Quran Academy, Madrasa Darul Yasin.
- Common patterns used: free-trial hero, 6 course cards, transparent pricing cards, 3-step start, big WhatsApp button.
