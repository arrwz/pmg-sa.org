# PRD — جمعية المعادن الثمينة والأحجار الكريمة (Chaumet-style)

## Original problem statement
ابيك تصمم لي واجهة مستخدم مثل موقع شوميه https://www.chaumet.com/ar-sa ويكون على عناصر هذا الموقع https://www.pmg-sa.org/ ثانياً ابني لي صور مجوهرات فاخرة
Follow-ups: real partner logos; protected admin inbox to read/reply to contact messages; a page per news item with photos and full details; Saudi designers gallery. Keep the association identity (lilac/violet + gold), luxury gemstone/precious metal imagery; use DIN Next LT Arabic font (user upload).

## Architecture
- React SPA (react-router, framer-motion, lenis). Routes: /, /news/:slug, /admin/login, /admin
- Content: src/content.js + src/newsDetails.json (scraped from pmg-sa.org; photos saved in /public/media/news)
- FastAPI: POST /api/contact; JWT cookie auth (/api/auth/login|refresh|logout|me); admin /api/admin/messages (GET/PATCH/DELETE); admin seeded from env
- MongoDB: contact_messages, users, login_attempts

## User personas
- Visitors (members, partners, public) browsing the association; admin staff answering messages

## Implemented
- 2026-12-10: MVP landing (hero, marquee, about, creations bento, news, partners, contact, AR/EN)
- 2026-12-10: Brand palette violet + gold, real PMG logo + favicon, 14 AI jewelry images, real partner logos, news detail pages w/ real text + photo albums + lightbox + prev/next, designers gallery (placeholder designer names), admin login + inbox (filters, mark read, reply via email app + saved reply, delete), DIN Next Arabic Bold font
- 2026-12-10: Email alerts (Emergent managed Resend) to NOTIFY_EMAIL=info@pmg-sa.org for every contact message & membership application; /membership page (regular + affiliate, placeholder descriptions/perks) with application form -> membership_applications; admin "Applications" tab (status new/reviewing/accepted/rejected, delete); hero is now a 10s looping cinematic video (fal.ai Kling 2.5 Turbo Pro, image-to-video from tiara, /media/hero.mp4 + poster)
- 2026-12-10: Applicant confirmation email (branded, Arabic, max 3/hour per email), admin Excel export (/api/admin/applications/export, RTL sheet), preliminary membership descriptions/benefits/requirements written by agent (user-approved as preliminary) + disclaimer note; applications labelled "طلب مبدئي"
- 2026-12-10: Real decision emails to applicant when status changes to accepted/rejected (sent once per change, confirm dialog, toast + "notified" badge, decision_email_sent stored); admin dashboard stats (/api/admin/stats: applications this week, pending, messages this week, unread)
- 2026-12-10: Digital membership card: on acceptance assigns member_no PMG-YYYY-NNNN (counters collection) + card_token; acceptance email embeds HTML card + link to /card/:token (public page, 3D tilt, shine, PNG download, print); GET /api/cards/{token}; admin shows member no. Membership hero title size reduced. Test data + counter reset so first real member = PMG-2026-0001.
- 2026-12-13: Registration form expanded (national ID, birth date, employer, job title, qualification, experience…); staff/admin roles + Users tab; QR on membership card -> public /verify/:token page ("عضوية سارية"). Header now always dark with pure-white nav (الرئيسية، عن الجمعية، الحوكمة، العضويات، التطوع، التوظيف، المركز الإعلامي، اتصل بنا; governance/volunteer/jobs open pmg-sa.org). Hero redesigned (Lumière-style): centered association name, tiara removed, 2 cinematic looping videos generated from user's emerald & pear-diamond images (/media/emerald.mp4, /media/diamond.mp4, fal.ai Kling) with crossfade+blur, Ken Burns, soft radial mask.
- 2026-12-13: Header nav rebuilt like user's screenshot (NavBar.jsx/MobileNav.jsx/navData.js): icons + bilingual labels in pure white, dropdowns (About, Governance, Volunteering, Media Center, Contact); beside logo at >=1800px, second row under logo on 1024-1799px, full menu with sub-items on mobile. Governance/Volunteer/Jobs links -> pmg-sa.org until real URLs given. Hero GemSlides.jsx: zoom+blur+gold flash "mix" transition, 3D sway, contrast/saturation shine, light sweep and sparkles.
- 2026-12-13: Header = single row (logo + nav + actions) above white line (nav >=1360px, hamburger below). All tabs now internal pages with curtain page transition (PageCurtain.jsx) and cinematic page hero (PageShell.jsx): /about, /governance (board, assembly, policies & reports placeholders "يُتاح قريباً"), /volunteer (areas + form), /jobs (no vacancies + form), /media, /contact. Volunteer/Jobs forms post to /api/contact (subjects طلب تطوع / طلب توظيف) -> admin inbox + email. Content in src/pagesContent.js.
- 2026-12-27: Visual identity rebuild. Strict palette #211037/#35204F/#C9A34A/#F5F0E9/#FFFFFF across all components; fonts IBM Plex Sans Arabic + Montserrat (custom DIN font removed per user brief). New hero: 2 cinematic gem+gold videos (/media/v2/ha.mp4, hb.mp4), new subtitle and CTAs (عن الجمعية -> /about, استكشف القطاع -> metals section). "عالم من الضوء والمعدن" rebuilt as 4 metals (gold, silver, platinum, emerald) with user images + user texts (METALS in content.js), placed after News; then Designers "أيادٍ سعودية تصوغ الحُلي" (6 new craft photos /media/v2/craft_*.jpg, tagline), then Partners (uniform ivory cards, gold borders). Header always #211037. Each inner page has its own banner (/media/v2/*.jpg). About image = user's growth image.
- 2026-12-27 (b): User rejected new hero & About -> restored previous cinematic hero (emerald.mp4 + diamond.mp4, mix flash, 3D sway, shine, sparkles; GemSlides.jsx) and previous About design (arch image, ivory pillars with purple hover) using new palette + growth image. Metals section is now a horizontal carousel (metals-scroller, prev/next) with 5 items incl. new Diamond (user image + text). Association magazine (user HTML) served at /magazine/pmg-magazine.html, viewed in /magazine page (iframe + download + open full page), linked from About section and About dropdown. Note: CDN blocks iframes (X-Frame-Options), so the magazine file is stored in frontend/public/magazine.






## Backlog
- P1: real designer names/works; Regular/Light weights of DIN Next for body text; send replies directly from server (email service)
- P2: admin CMS for news/designers, newsletter
