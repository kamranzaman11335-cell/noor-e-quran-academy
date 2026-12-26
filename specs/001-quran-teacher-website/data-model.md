# Data Model

No database. Content is stored in `index.html` and `js/main.js`.

## Teacher (constant in `js/main.js`)
| Field | Type | Rule |
|---|---|---|
| name | string | "Qari Muhammad Yousuf" |
| title | string | "Molana Sahab · Hafiz-e-Quran" |
| experienceYears | number | 10 |
| whatsapp | string | digits with country code, no `+`; real number `923182838849` |
| trialMessage | string | pre-filled WhatsApp text |

## Course (6 items in HTML, in this order)
| Field | Rule |
|---|---|
| icon | inline SVG name |
| nameEn, nameUr | non-empty |
| descEn, descUr | 1–2 short sentences |

Order: Noorani Qaida, Nazra Quran, Hifz, Tajweed, Tarjuma and Tafseer, Namaz/Duain/Islamiyat.

## FeePlan (3 items in HTML)
| Field | Rule |
|---|---|
| label | plan name in EN and UR |
| daysPerWeek | 5, 3, or "trial" |
| minutes | 30 (trial: 30) |
| price | "$40", "$30", "Free" |
| badge | "Most Popular" on the 5-day plan only |

## StartStep (3 items)
1. Book a free trial
2. Meet the teacher
3. Start regular classes
