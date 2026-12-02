# Curasia Pet Clinic - Custom Website

A lightweight, high-performance website crafted for **Curasia Pet Clinic** (Sector 14, Panchkula).

Built using pure **HTML5, CSS3, and Vanilla JavaScript** with **zero build steps, zero node_modules, and zero heavy dependencies**, mirroring the structural elegance, tactile components, and user experience of the reference repository while using tailored business copy and veterinary branding.

---

## Demo web link https://curasiapetclinic.octafor.workers.dev/
## Business Details Integrated

- **Business Name:** Curasia Pet Clinic
- **Category:** 24/7 Veterinary Clinic, Hospital & Emergency Surgery
- **Address:** Amartex Road, Sector 14, Panchkula, Haryana — 134113 (Near CSB Bank & Little Idli)
- **Phone / Emergency Hotline:** `+91 85110 07039`
- **WhatsApp Integration:** Direct WhatsApp pre-filled booking handoff (`https://wa.me/918511007039`)
- **Hours:** Open 24 Hours, 7 Days a week (24/7 Midnight Emergency Care & In-Patient)
- **Google Maps Location:** [https://maps.app.goo.gl/h2PLEdhMqwk4ex9J9](https://maps.app.goo.gl/h2PLEdhMqwk4ex9J9)

---

## Architectural & Design Highlights

1. **Lightweight & Fast:** 
   - No React, no Vite, no npm packages needed.
   - Loads in milliseconds with minimal CPU and memory overhead.
2. **Structural Fidelity to Format Repo:**
   - **Top Emergency Bar:** Location pill, 24/7 status indicator, and direct call link (hidden on mobile).
   - **Sticky Navigation:** Responsive navigation with mobile drawer, brand logo, and "Book Visit" CTA on desktop.
   - **Hero Section:** Bold typography, 24/7 trust badges, interactive magnetic pet portrait card with subtle cursor tracking, and floating micro-metric badges.
   - **Smart Steps to Trusted Care:** 3-step procedural cards in high-contrast dark theme.
   - **Thoughtful Care Services:** Filterable categories (Primary Care, Preventive, 24/7 Emergency & Surgery) with interactive detail popups.
   - **About Us Section:** Interactive 4-tab experience switcher (Calm Environment, 24/7 Readiness, Clear Guidance, Complete Facilities).
   - **Veterinary Doctors & Specialists:** Clinical qualifications, surgical expertise, and interactive Q&A accordion.
   - **Reviews Marquee:** Infinite auto-scrolling track featuring authentic Panchkula pet parent reviews with pause-on-hover.
   - **Pet Care Journal / Blog:** Health guides with in-depth reader modal.
   - **Trust Stats Banner:** 5 core credibility markers.
   - **Emergency CTA Banner:** Direct appointment and emergency call buttons.
   - **Google Maps Section:** Interactive embedded map with 1-click directions.
   - **Mobile Sticky Booking Strip:** Slides up on mobile screens when scrolling past the hero section.
   - **Appointment Booking Modal:** Complete appointment intake with instant 1-click WhatsApp handoff pre-filling all details to the clinic.
   - **Floating Action Hub & AI Chatbot:** Floating 24/7 Call button, WhatsApp button, and an interactive Chat Assistant with pre-programmed intelligent answers.
3. **Strict Asset Compliance:**
   - **Zero photos from Google Maps** were used.
   - **Zero emojis**: Professional vector SVGs and clean typography throughout.
   - All visual elements use royalty-free licensed photography or inline SVGs.

---

## How to Run Locally

You can open `index.html` directly in any web browser:

```bash
# In your terminal or file explorer:
start index.html
```

Or run a lightweight local static server:

```bash
python -m http.server 3000
```
Then visit `http://localhost:3000`.

---

## How to Upload to GitHub (When You're Ready)

Whenever you give the word to push, we can run:

```bash
cd custom_website
git init
git add .
git commit -m "Initial commit: Custom website for Curasia Pet Clinic"
gh repo create curasia-pet-clinic --public --source=. --remote=origin --push
```
