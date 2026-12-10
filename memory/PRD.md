# PRD — PMG Saudi (Chaumet-style)

## Original problem statement
ابيك تصمم لي واجهة مستخدم مثل موقع شوميه https://www.chaumet.com/ar-sa ويكون على عناصر هذا الموقع https://www.pmg-sa.org/ ثانياً ابني لي صور مجوهرات فاخرة

User choices: luxury informational site (Home, About, News, Partners, Contact); static news from pmg-sa.org + contact form saved to DB; AI-generated jewelry images; Arabic + English toggle.

## Architecture
- React SPA (framer-motion, lenis), content in src/content.js, components in src/components/site/
- FastAPI POST /api/contact -> MongoDB `contact_messages`
- AI jewelry images saved locally in /public/media; SVG gem logo + favicon

## Implemented (2026-12-10)
- Kinetic hero (masked line reveal, parallax + 3D mouse tilt, tiara image), slow marquee, About (arch frame + 4 pillars), Creations bento + lightbox, 8 real news titles, 3 partners, contact form w/ toasts, footer, AR/EN RTL/LTR toggle, mobile menu

## Backlog
- P1: real partner logos (pmg-sa.org blocks downloads), admin inbox for contact messages, real contact info (phone/email/address)
- P2: individual news pages, newsletter
