# Techforge Digital: Full Website Build Prompt (for Antigravity)
 
## ROLE
 
You are a senior art director and front-end engineer at a boutique design studio. Build the complete marketing website for **Techforge Digital**, a full-service digital agency and software house. Work like a human craftsperson: every spacing, shadow, easing curve and line of copy is a deliberate decision. Nothing should look auto-generated or template-derived.
 
## 1. BRAND
 
- **Name:** Techforge Digital (wordmark: "Techforge" in heavy weight, "DIGITAL" in small tracked-out caps beneath or beside it)
- **Category line:** Software House • Digital Agency
- **Positioning:** A premium full-service agency that forges scalable websites, brand systems, e-commerce stores and growth campaigns.
- **Tone of voice:** Confident, direct, plain-spoken. Short sentences. No buzzword soup. Never use "unleash", "elevate", "revolutionize", "cutting-edge", "seamless", "in today's fast-paced world", or "game-changer".
- **Logo:** Create a simple original SVG wordmark with a small custom forge/anvil-inspired mark made from geometric shapes in acid lime. Do not use an emoji or a stock icon.
- **Contact placeholders** (keep in one config file, `/lib/site.ts`, so they are easy to change): phone `+92 XXX XXXXXXX`, email `hello@techforgedigital.com`, LinkedIn and Facebook URLs as `#` placeholders.
## 2. COLOR SYSTEM (use exactly these three brand colors)
 
| Token | Hex | Role |
|---|---|---|
| `--ink` | `#030407` | Page background, deepest surfaces, text on lime |
| `--cobalt` | `#0203E2` | Glow fields, gradient mass, active states, borders at low opacity, large fills |
| `--lime` | `#D4FF24` | Primary CTA, key numbers, hover accents, focus rings, small highlights only |
 
Derived tones (generated from the three above, no new hues):
- Surfaces: `--ink` lifted with white at 4%, 7%, 10% for layered panels
- Text: off-white `#F2F4FA` for headings, 68% opacity of it for body, 42% for captions
- Cobalt tints: 8%, 16%, 30% opacity versions for glows and glass tinting
Rules:
- Dark theme only. Midnight black dominates (about 70% of any screen).
- Cobalt is a mood, not a text color. It has weak contrast on black, so never set body text in cobalt. Use it for glows, gradients, fills and borders.
- Lime is the spark. Keep it under about 8% of any viewport. It marks the one thing to click or read next.
- Dark text (`--ink`) on lime backgrounds. Check WCAG AA contrast for all text.
- No purple, no pink, no teal, no rainbow gradients.
## 3. MATERIAL SYSTEM (the three-style blend)
 
Define these as reusable utility classes or components. Each has a clear job so they feel designed, not randomly mixed.
 
### A. Glassmorphism: structure and content containers
Used for: cards, nav bar, FAQ panels, testimonial cards, form container.
- `background: rgba(255,255,255,0.045)` over a faint cobalt-tinted gradient
- `backdrop-filter: blur(18px) saturate(140%)`
- 1px border using a gradient: white 18% at top-left fading to cobalt 25% at bottom-right
- Inner top highlight: `inset 0 1px 0 rgba(255,255,255,0.12)`
- Soft outer shadow tinted cobalt, not plain black
- Subtle noise texture overlay at 3 to 4% opacity so surfaces feel physical
### B. Claymorphism: tactile, pressable elements
Used for: buttons, service icon tiles, stat chips, tags, step indicators, toggle tabs.
- Fully rounded shapes (radius 20px to 999px), puffy and inflated
- Dual shadow system: a light inner highlight at top-left and a dark inner shadow at bottom-right, plus a soft outer drop shadow
- Primary clay button: lime fill with `inset 0 -6px 12px rgba(0,0,0,0.18)`, `inset 0 4px 8px rgba(255,255,255,0.55)`, and a cobalt-tinted drop shadow
- Secondary clay button: cobalt fill with the same inflated treatment and off-white text
- Pressed state: shadows invert, element moves down 2px, scale 0.97, with a springy 180ms ease
- Icon tiles: small clay squares in cobalt with lime line icons (custom SVG, 1.75px stroke, consistent grid)
### C. Liquid Glass: hero and interaction layer
Used for: the floating pill navbar, hero floating chips, cursor lens, hover reveal on service rows, section transitions, the dome portfolio overlay.
- Refractive glass using an SVG filter (`feTurbulence` + `feDisplacementMap`) applied via `backdrop-filter: url(#liquid)` with a standard blur fallback
- Bright specular edge: a thin 1px inner rim with white at 35% opacity on the top edge and cobalt at 40% on the bottom edge
- Slight chromatic fringe on edges (1px red-blue split at 6% opacity, kept very subtle)
- Surfaces should feel like they bend the content behind them, so large cobalt blobs and lime accents slowly drift behind the glass
- Motion: elements gently morph border-radius and respond to cursor position with a magnetic pull of up to 8px
### Blend logic (important)
Layer them: liquid glass floats on top (nav, chips, cursor), glass holds content in the middle, clay is what the user touches. A viewer should sense three distinct material depths on every screen.
 
## 4. TYPOGRAPHY
 
- **Display/headings:** Clash Display (Fontshare), weights 500 to 700, tight tracking (-0.03em), large scale with `clamp()`
- **Body:** General Sans (Fontshare), 400/500, 17px base, 1.6 line-height
- **Labels, eyebrows, numbers:** JetBrains Mono, 12 to 13px, uppercase, 0.14em tracking
- Hero headline is huge (up to about 11vw on desktop), with one word set in outlined text (stroke only) and another with a lime underline swash drawn in SVG
- Avoid centering everything. Use left-aligned editorial layouts with deliberate asymmetry and a 12-column grid with offset blocks.
## 5. SITE STRUCTURE
 
Build with **Next.js (App Router) + TypeScript + Tailwind CSS**, with **Framer Motion** for UI motion, **Lenis** for smooth scroll, and **Three.js (react-three-fiber)** for the portfolio dome (provide a CSS 3D fallback for low-power devices and `prefers-reduced-motion`).
 
Routes: `/` (single-page with anchored sections) and `/portfolio`.
 
### Navbar (liquid glass pill, fixed, auto-hide on scroll down)
Logo left. Links: Home, What We Offer, Portfolio, Pricing, Testimonials, Contact. Right: clay lime button **"Talk"** that scrolls to contact. On mobile: a menu button opens a full-screen liquid-glass overlay with large numbered links (01 Home, 02 What We Offer, 03 Portfolio, 04 Pricing, 05 Testimonials, 06 Contact) and a "Get in Touch" block with phone and email at the bottom.
 
### 1) Hero
- Eyebrow: `Software House • Digital Agency`
- Headline (stacked): **"We Build"** / **"Digital"** / **"Excellence"**
- Subtext (write in own words, same meaning): A premium full-service digital agency building scalable websites, brand systems and search campaigns made to grow your business.
- Buttons: clay lime **"Start Project"** → #contact, glass secondary **"Explore Services"** → #services
- Floating liquid-glass chips orbiting a central 3D Techforge mark: **AI Systems, Web3, UI / UX, Branding, Socials, Media Ads, Scale, Creative**
- A small "Explore" scroll cue at the bottom
- Background: midnight black with 2 to 3 large blurred cobalt masses that drift slowly, one tiny lime light point, fine grain overlay
### 2) Founder block
Left: a portrait placeholder (framed in a glass card with a clay "Founder" tag). Right: name placeholder `[Founder Name]`, a short first-person quote about taking responsibility for clients' momentum and shipping work that holds up in real use (write an original version, not a copy), one line of role description, and a "Connect on LinkedIn" glass button.
 
### 3) What We Offer (Services)
Heading: eyebrow "Services", title **"Our What We Offer"** (render as: small "Our" above, large "What We Offer").
Subtext: Interactive workflows built to solve growth problems. Hover each service to see deliverables.
 
Layout: large typographic list, one row per service with a big number. On hover or tap, the row expands with a liquid-glass panel revealing the description, three tag chips (clay) and three "Key Deliverables" chips. A floating preview card follows the cursor on desktop.
 
Six services (keep these exact offerings and deliverables):
 
1. **Logo Design**: 3 custom logo concepts and brand logo design delivering modern, professional identity assets. Tags: Brand Marks, Vector Assets, Visual Concepts. Deliverables: Unlimited Revisions, Source Files, High Resolution.
2. **Branding Suite**: Complete identity suite covering corporate stationery, custom envelopes and letterheads. Tags: Stationery Design, Visiting Cards, Corporate Stamps. Deliverables: Envelope Design, Print Ready Files, Modern Themes.
3. **Company Profile**: Professional company profile layouts presenting services, portfolio and vision. Tags: Page Presentation, Corporate Layouts, Brand-Themed Design. Deliverables: 10-12 Pages Design, High Quality PDF, Source Files Included.
4. **Corporate Web**: Modern, secure, fully responsive corporate website that builds a professional business presence. Tags: Next.js & React, SEO Optimization, Contact Forms. Deliverables: Up to 5-7 Pages, Admin Panel Access, 1 Month Support.
5. **E-Commerce Web**: Custom online store with product listings, checkout, payment gateway integration and an admin dashboard. Tags: Shopping Carts, Checkout Integrations, Order Dashboards. Deliverables: Categories Setup, Payment Gateways, Performance Audits.
6. **Social Media Marketing**: Organic content, ad campaign management, caption research and monthly performance insights. Tags: Ads Campaigns, Content Scheduling, Audience Engagement. Deliverables: Starter/Growth Tiers, Creative Reels, Insights Reports.
Closing statement under the list (large, editorial): *"What we do is not just a service, it's a commitment to excellence and a promise to turn your vision into reality. Techforge Digital."* Follow with a short line: From websites and brand identities to SEO strategy and social campaigns, we build solutions made for growth.
 
### 4) Why Choose Techforge
Eyebrow "Why Us", title **"Why Choose Techforge"**. Subtext: We pair technical excellence with creative thinking to ship digital products that make a measurable difference.
 
Six reasons in a bento grid (varied card sizes, not a uniform grid), each with a clay icon tile:
- Lightning Fast Delivery: on-time projects, agile cycles, no quality trade-off
- Enterprise-Grade Security: OWASP guidelines and industry best practices
- Dedicated Team: experts committed to your project, direct communication, no middlemen
- 24/7 Support & Maintenance: round-the-clock support to keep things running
- Transparent Communication: regular updates, milestone reviews, open channels
- Scalable Solutions: architecture that grows from startup to enterprise
Beside the grid, a "Detail Showcase" glass panel with four animated count-up stats: **Projects Delivered, Client Satisfaction (%), Happy Clients, Years Experience.** Use placeholder values stored in the config file (marked TODO) and animate from 0 on scroll into view.
 
### 5) Portfolio preview
Eyebrow "Our Showcase", title **"Work That Speaks For Itself"**. Subtext: Explore our interactive 3D portfolio wall. Drag to spin the dome and browse web platforms, brand packages, campaigns and Web3 products.
Build an interactive **3D dome of project tiles** (drag to rotate with inertia, click to open a detail modal in liquid glass). Hint label: "Drag to Spin Dome • Click to View". Clay button **"View All Items"** → `/portfolio`.
Use clearly labeled placeholder tiles (gradient cards with project name, category and year) so real images can be dropped in later via a `/data/projects.ts` file.
 
### 6) `/portfolio` page
Filterable grid (All, Web, Branding, E-Commerce, Social, Web3) with clay filter tabs, masonry layout with glass cards, hover lift and a modal detail view. Include a "Download Company Portfolio (PDF)" link in the footer, pointing to a placeholder file.
 
### 7) Testimonials
Eyebrow "Testimonials", title **"Word From Our Clients"**. Subtext: Don't take our word for it. Hear from the people we've worked with.
Interaction: a draggable, hover-responsive grid of glass cards. Hint: "Drag or hover over the grid to read client testimonials."
Use 6 clearly marked placeholder testimonials in `/data/testimonials.ts` with a `TODO: replace with real client quotes` comment. Never present invented quotes as real in the final copy, so keep a visible "sample" flag in the data file.
 
### 8) FAQ
Eyebrow "FAQ", title **"Common Questions & Answers"**. Subtext: Answers on our tech stacks, SEO campaigns, collaboration process and launch timelines.
Tab filter (clay): **General · Services · Process & Tech**. Accordion in glass panels with smooth height animation. Starter questions (rewrite answers in own words, same meaning):
1. What services does your digital agency provide? (end-to-end: websites, web apps, UI/UX, graphic design, SEO, social media marketing, API development, cloud integration, plus strategy, design, development, optimization and maintenance)
2. How do your plans work? (flexible by goals, scope and timeline; custom quotes; no fixed public pricing because the work is premium and tailored)
3. Can you work with our existing development team? (yes, we integrate with in-house teams, tools and communication channels as an extension of their capacity)
Add 3 more questions each for Process & Tech (timelines, tech stack, post-launch support).
### 9) Pricing section (anchor `#pricing`)
The reference site hides static prices and prefers custom quotes. Do the same: a glass section titled **"Custom Plans, Fair Quotes"** with three clay-styled tiers by service type (Brand, Web, Growth) showing what's included and a **"Get a Custom Quote"** button for each. No numeric prices.
 
### 10) CTA band
Eyebrow "Let's build something", title **"Ready To Transform?"** Subtext: Work with us to build scalable websites, outstanding visual identities and growth-first marketing that delivers results. Buttons: clay lime **"Let's Talk"** → #contact, glass **"View Service Packages"** → #pricing. Large liquid-glass panel with a slow cobalt aurora behind it.
 
### 11) Contact (`#contact`)
Title **"Let's Talk"**. Subtext: Great products start with a conversation. Walk through our step-by-step form to launch your project.
Left: direct contact cards (Email, Call, LinkedIn, Facebook) in glass. Right: **5-step conversational form** in a glass container with a clay progress indicator ("Step 1 of 5"), one question per step, Back/Next buttons:
1. What is your name?
2. What is your email?
3. Which service do you need? (multi-select clay chips from the six services)
4. What is your budget range and timeline?
5. Tell us about your project (textarea) → Submit
Validate each step inline, animate transitions horizontally, show a success state, and submit to a Next.js API route that sends an email (use Resend or Nodemailer with env variables; add `.env.example`).
### 12) Footer
Logo and short description (Techforge Digital is a full-service digital agency offering web development, graphic design, UI/UX, SEO and social media marketing, building high-performance platforms that scale your business online). Columns: Navigate (all links + Company Portfolio PDF), Connect (phone, email, socials). Giant outlined "TECHFORGE" wordmark across the bottom. Line: `© 2026 Techforge Digital. All rights reserved.`
 
## 6. MOTION & INTERACTION RULES
 
- Smooth scrolling (Lenis). Section reveals with staggered, masked text-line animations, not generic fade-up-everything.
- Easing: custom cubic-bezier (e.g. `0.22, 1, 0.36, 1`) for entrances, spring for clay presses.
- Magnetic buttons, a custom cursor (small lime dot plus a liquid-glass lens that grows over interactive elements), disabled on touch devices.
- Ambient background: slow-drifting cobalt blobs and grain. Keep GPU cost low.
- Respect `prefers-reduced-motion`: disable the dome auto-rotation, parallax and blobs.
- Page-load intro: a short 1.2s preloader with the Techforge mark drawing itself in lime, then a clip-path reveal.
## 7. "NOT AI-GENERATED" DESIGN CHECKLIST (enforce all)
 
- No generic purple/blue gradient hero, no centered-stack-of-three-cards layout, no uniform 3×N card grids
- No emoji as icons, no Lucide/Heroicons left at default weight (draw or restyle a consistent custom icon set)
- No lorem ipsum, no "Feature 1 / Feature 2", no stock-photo placeholders
- Vary section rhythm: alternate full-bleed, split, bento and horizontal-scroll layouts
- Deliberate asymmetry, oversized type, tight crops, overlapping elements, hairline dividers and small mono labels for an editorial feel
- Consistent spacing scale (4/8 base) and a single radius scale
- Micro-details: custom text selection color (lime on ink), styled scrollbar, designed 404 page, focus-visible rings in lime, custom favicon
- Copy is written for Techforge Digital in its own voice: same offerings and structure as the reference, but rewritten, not pasted
## 8. TECHNICAL REQUIREMENTS
 
- Fully responsive (360px to 1920px+), mobile-first, touch-friendly
- Lighthouse targets: Performance 90+, Accessibility 95+, SEO 100
- Semantic HTML, proper heading hierarchy, ARIA for accordion, tabs, modal and form steps, full keyboard navigation
- `next/image` for images, `next/font` for fonts, lazy-load the Three.js dome
- SEO: metadata, Open Graph and Twitter cards, JSON-LD `Organization` schema, sitemap.xml, robots.txt
- Clean folder structure: `/components`, `/sections`, `/lib`, `/data`, `/styles`; design tokens in `globals.css` and `tailwind.config`
- Provide a README with setup, env variables and deployment steps (Vercel)
 
## 9. DELIVERABLES
 
1. Complete working project, runnable with `npm install && npm run dev`
2. Both routes (`/`, `/portfolio`) and all sections above
3. Design tokens file and a small `/styles/materials.css` documenting the three material classes (`.glass`, `.clay`, `.liquid`)
4. Placeholder data files clearly marked TODO for real stats, testimonials, projects and contact info
5. Final summary of what was built and what the owner must replace
Before coding, show a short plan (file tree and component list). Then build section by section and verify each in the browser at mobile, tablet and desktop widths before moving on.
 