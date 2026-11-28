# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Three audiences share one general-purpose page: local clients in Costa Rica (businesses needing websites, booking systems, catalogs, admin panels), recruiters and companies hiring a junior full stack developer, and international freelance clients. Each visitor wants to know who Jose is, see real projects, and get in touch (WhatsApp, email) or download the CV.

## Product Purpose
Personal portfolio of Jose Medina, junior full stack web developer from Costa Rica. It introduces him, shows his projects, lists services and stack, and makes contact easy. Success: visitors come away knowing who he is and what he has built, and reach out or download the CV.

## Positioning
A real person, not a faceless freelancer or a bot. Jose prefers to talk things through face to face or on camera, and wants visitors to know they are dealing with a human being. He combines three strengths: systems already in real use (not mockups), direct and close dealings with the client, and end-to-end full stack work (design, frontend, backend, deploy) done by one person.

## Operating Context
Spanish first with an English toggle (language saved in localStorage); Jose is bilingual and English opens more doors. Contact goes through WhatsApp with a prefilled message, and email with copy-to-clipboard. CVs are provided as PDFs in both languages. Hosted on GitHub Pages via GitHub Actions (deploy not yet enabled at time of writing).

## Capabilities and Constraints
- Stack: React, Vite, Framer Motion, plain CSS; content lives in `src/data/` (projects, services, translations ES/EN).
- Every piece of user-facing copy must exist in both Spanish and English.
- Projects are data-driven: adding one means adding an object to `src/data/projects.js`.
- Services: websites, booking systems, admin dashboards, catalogs with WhatsApp.
- Declared stack: React, Node.js, JavaScript, TypeScript, PostgreSQL, Docker, Python, Git.

## Brand Commitments
Existing identity: "Gremio Elegante" with art direction "Materia & Luz" (warm charcoal, ivory, brass; Cormorant Garamond, Manrope, IBM Plex Mono; gold emblem at `public/assets/brand/emblem-gold.png`). Treated as the incumbent; not re-decided here.

## Evidence on Hand
Two real projects with screenshots: Puentes Fiscales (NAF, UNA Sarapiquí; Next.js, PostgreSQL) and H&Q Bienes Raíces (real estate catalog with admin panel). CVs in ES and EN. No testimonials, client metrics, or press exist; none may be fabricated.

## Product Principles
1. Show a person, not a template: the page should feel like talking to Jose, never to a bot.
2. Real work only: projects, claims and proof must be true and verifiable; no invented testimonials or metrics. Opinions from AI assistants are internal guidance, never page content or testimonials.
3. Delivered beats listed: the differentiator is turning a real need of a small business or institution into something shipped and in use, not a long technology list. Prefer case-study framing (problem, key decisions and why, result) over screenshot cards.
4. Honest level: title "Desarrollador Web Full Stack Junior" / "Junior Full Stack Web Developer"; neither inflated to senior nor played down. Do not show unfinished projects as portfolio pieces.
5. One page for every visitor: clients, recruiters and international leads each find what they need without separate versions.
6. Bilingual by default: Spanish leads, English is equal in quality.
7. Make contact easy and direct: WhatsApp, email and CV are never more than a step away.

## AI Tooling Stance
Jose works with AI assistants to move faster; decisions, requirements and architecture are his. The page does not advertise or badge tool use (decision confirmed by Jose), but it never claims work is hand-written or contradicts the use of AI. If asked, the answer is plain: AI speeds up the work, the decisions are his. Quality is shown through explained decisions, not a disclaimer.

## Accessibility & Inclusion
Basic accessibility: respect `prefers-reduced-motion` and keep text contrast readable.
