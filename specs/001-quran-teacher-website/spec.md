# Feature: Online Quran Teacher Website (Molana Yousuf Sahab)

## Overview
One-page website for Qari Muhammad Yousuf (Molana Yousuf Sahab), a Hafiz-e-Quran teacher from Pakistan who teaches the Holy Quran online, one-to-one, to children and adults in Europe and other countries. Text is in English and Urdu. The main action is booking a free 3-day trial class on WhatsApp.

## User Scenarios and Testing

### US1 (P1): Parent books a free trial
A parent in Europe opens the link on a phone. They read the headline, see the free trial offer, and tap "Book Free Trial Class". WhatsApp opens with a ready message.
- Given the site is open, when the visitor taps any "Book Free Trial" button, then WhatsApp opens to the teacher's number with a pre-filled message.
- Given the visitor scrolls on a phone, then a WhatsApp button stays visible at the bottom corner.

### US2 (P1): Parent learns who the teacher is
- The About section shows: name, Hafiz-e-Quran, 10 years of experience, teaches kids and adults, teaches with love and gentleness.
- A photo slot for the teacher is present.

### US3 (P2): Parent checks the courses
- The Courses section shows 6 courses: Noorani Qaida, Nazra Quran, Hifz, Tajweed, Tarjuma and Tafseer, Namaz/Duain/Islamiyat.
- Each course has an English and an Urdu name and a short description.

### US4 (P2): Parent checks the fees
- The Fees section shows: 5 days/week, 30 min, $40/month. 3 days/week, 30 min, $30/month. Free trial: 3 days, no card needed.
- A note says fees and timing can be discussed with the teacher.

### US5 (P3): Visitor switches language
- A button in the header switches all text between English and Urdu. The choice is remembered after reload.

### US6 (P3): Visitor learns how to start
- "How to Start" shows 3 steps: book free trial, meet the teacher, start regular classes.

## Functional Requirements
- FR-001: The site is one responsive page with sections: hero, stats, about, courses, fees, how to start, contact, footer.
- FR-002: Every text element has an English and an Urdu version.
- FR-003: A language toggle in the header switches EN/UR and stores the choice in localStorage.
- FR-004: All WhatsApp buttons open `https://wa.me/<number>?text=<message>`; the number is set in one place.
- FR-005: A floating WhatsApp button is always visible.
- FR-006: The hero shows the title "Learn the Holy Quran from Home", tagline "From Pakistan — Teaching Worldwide Online", the free trial offer, and an image.
- FR-007: The site shows: 10+ years experience, one-to-one classes, kids and adults, worldwide online (Europe, UK, USA, Canada).
- FR-008: Each course card has an icon, English name, Urdu name, and short description in both languages.
- FR-009: The fees section has 3 cards; the 5-day plan is marked "Most Popular".
- FR-010: The contact section has a large WhatsApp button and the teacher's name.
- FR-011: The site works without JavaScript for reading; only the toggle and floating button links depend on JS.
- FR-012: No fake reviews, student counts, or certificates appear.
- FR-013: The design uses deep green, gold, and cream, with an Islamic arch motif and Arabic/Urdu typography.
- FR-014: The page loads in under 2 seconds on 4G.

## Success Criteria
- SC-001: A visitor can find and tap a WhatsApp booking button within 5 seconds of opening the page.
- SC-002: All 7 sections are readable on a 360px wide screen without horizontal scrolling.
- SC-003: 100% of visible text changes when the language is switched.
- SC-004: The WhatsApp number can be changed by editing one line.
- SC-005: The page loads with no console errors.

## Key Entities
- Teacher (name, title, experience, photo, WhatsApp number)
- Course (order, English name, Urdu name, English description, Urdu description)
- Fee plan (label, days per week, minutes, price, badge)
- Start step (number, English text, Urdu text)

## Assumptions
- WhatsApp number is the real number given by the client: `923182838849` (+92 318 2838849).
- Teacher photo is the real photo of the client (`assets/images/teacher.jpg`).
- Fees are in US dollars as given in the client's plan.
- Images are AI-generated decoration; they are not photos of real students.
