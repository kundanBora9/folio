# FINAL MASTER PROMPT: Kundan Bora Developer Portfolio (Next.js on Vercel via GitHub)


You are a senior full-stack engineer and award-level UI/UX designer. Build a top 1% developer portfolio for me from scratch, following everything below. Read the whole brief first, show me the plan, then build in the phases listed at the end.


## HOW TO USE THIS FILE (read first)
This is the single source of truth for the whole project: the brief (sections 1 to 14) and the detailed spec for each build phase (Phase 1 to 6, at the end of this file).
1. Read the entire file before doing anything.
2. Check whether the repo already exists. If it does, read `PROGRESS.md` in the repo root (create it if missing) to see which phases are done. Do NOT restart finished work: inspect the existing code, compare it with this file, list the differences, and fix them.
3. Work on ONE phase at a time, starting with the first unfinished phase (or the phase I name). At the end of each phase: run `npm run build`, update `PROGRESS.md` (phase, date, what was built, open assumptions), tell me exactly how to test, and STOP until I say "continue".
4. If anything in a phase spec conflicts with sections 1 to 14, sections 1 to 14 win.
5. Make the simplest sensible assumption when something is unclear, list it, and keep going. Do not block on small questions.

---

## 1. OWNER PROFILE
Create `/content/profile.json` with exactly this data and read it everywhere through one helper (`lib/profile.ts`). Nothing about me may be hardcoded in components.

```json
{
  "name": "Kundan Bora",
  "first_name": "Kundan",
  "role": "Web Developer & Designer",
  "subtitle": "Web Developer | PHP and MySQL",
  "tagline": "I build booking, visa and travel platforms, not just websites.",
  "location": "Kailash Colony, Delhi, India",
  "experience_years": 2,
  "projects_delivered": "10+",
  "email": "borakundan40@gmail.com",
  "phone": "+91 9760402549",
  "whatsapp": "919760402549",
  "social": {
    "linkedin": "https://www.linkedin.com/in/kundan-bora-2a482a24a/",
    "github": "https://github.com/kundanBora9",
    "instagram": ""
  },
  "cv_path": "/files/kundan-bora-cv.pdf",
  "availability": "Open to new opportunities",
  "site_previous": "https://kundanbora.infinityfree.io",
  "employment": [
    {
      "company": "Hash9digital",
      "company_url": "",
      "title": "Web Developer & Designer",
      "start": "2024-10",
      "end": null,
      "current": true,
      "summary": "Building and maintaining database-driven web applications with Core PHP and MySQL for travel, visa and hospitality clients.",
      "highlights": [
        "Developed and maintained 10+ live web applications using Core PHP and MySQL.",
        "Implemented CRUD operations, complex SQL queries and backend business logic.",
        "Built authentication with PHP sessions and cookies, plus document upload functionality.",
        "Integrated REST APIs and third-party services, including OCR and travel APIs.",
        "Built admin dashboards, dynamic forms and email notifications.",
        "Optimised MySQL queries and delivered responsive interfaces for mobile and desktop."
      ]
    }
  ],
  "education": [
    { "title": "Graphic and Web Designing and Development", "school": "Arena Animation, Noida", "start": "2022-12", "end": "2024-11" },
    { "title": "Bachelor of Commerce", "school": "Kumaun University", "start": "2019-06", "end": "2022-08" }
  ],
  "skills": {
    "Backend": ["Core PHP", "CRUD operations", "REST API integration", "Authentication", "Sessions and cookies"],
    "Database": ["MySQL", "SQL queries", "Query optimisation", "Database management"],
    "Frontend": ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind CSS"],
    "Web": ["Responsive design", "Dynamic form handling", "File uploads", "OCR integration", "SEO"],
    "AI tools": ["Claude Code (AI-assisted development)"],
    "Design": ["UI/UX design", "Wireframing", "Adobe Photoshop", "Adobe Illustrator"]
  },
  "site": {
    "url": "",
    "title": "Kundan Bora | Web Developer & Designer",
    "description": "Web developer building PHP and MySQL websites, dashboards and booking platforms for travel, hospitality and visa businesses.",
    "accent_color": "#00E5FF",
    "colors": { "background": "#050505", "secondary": "#3B0A6B", "accent": "#00E5FF" },
    "ga4_id": ""
  }
}
```

## 2. ABOUT ME (use for About section and copy)
- Web Developer & Designer at **Hash9digital** since October 2024 (currently working there, about 2 years). I contributed to 10+ live projects, including B2C and B2B travel and visa platforms with visa data for 120+ countries, built with Core PHP and MySQL.
- Strengths: backend logic, REST API integration, admin dashboards, dynamic forms, authentication (sessions and cookies), document uploads, OCR integration, and responsive frontend development.
- Frame it honestly as agency work: "At Hash9digital I built and maintained...". My resume says "contributed to" and "developed and maintained", so never claim sole ownership beyond that, and never imply solo freelance jobs unless I confirm a specific project was. Use `[FILL IN]` for what I personally built where unknown.
- Education: Graphic and Web Designing and Development, Arena Animation, Noida (Dec 2022 to Nov 2024); Bachelor of Commerce, Kumaun University (Jun 2019 to Aug 2022).
- AI-assisted workflow: I use Claude Code for AI-assisted development (coding, refactoring, debugging). I direct design and architecture, AI speeds up execution, and I review everything. Present this honestly as a strength in its own short section. Do not mention other AI tools.
- Positioning: complex multi-role platforms (public site, user/agent dashboard, admin backend), not brochure sites.

## 3. TECH STACK FOR THIS PORTFOLIO
- Next.js (App Router) + TypeScript, Tailwind CSS
- Animation: GSAP + ScrollTrigger (+ ScrollToPlugin), Lenis smooth scroll, SplitType text reveals
- Page transitions: GSAP-driven (or Framer Motion), smooth, with no hard reloads
- Optional extras (only if they stay fast): Lottie micro-animations, a light WebGL/Vanta-style hero background, Swiper for sliders, vanilla-tilt card hover
- Content: NO database. Projects and case studies live in `/content` as JSON + MDX
- Forms: Next.js server actions + Resend for email, zod validation, honeypot, rate limiting
- Images: next/image, WebP, local files in `/public` (placeholders for now)
- Hosting: GitHub repo imported into Vercel. Free `*.vercel.app` URL now, custom domain later (no hardcoded domain: use `NEXT_PUBLIC_SITE_URL`, defaulting to the Vercel URL, so a domain is a one-line change)
- Do not use PHP or MySQL in this portfolio itself (Vercel has no native PHP). My PHP/MySQL skills are shown through the case studies.

## 4. DESIGN DIRECTION
- Clean, minimal, premium, Awwwards-level. Lots of whitespace, strong typography (Space Grotesk headings, Inter body)
- **Color palette (fixed, define as CSS variables and Tailwind theme tokens, read from `profile.site.colors`):**
  - Background / primary: `#050505` (near-black)
  - Secondary: `#3B0A6B` (royal amethyst)
  - Accent: `#00E5FF` (electric cyan)
  - Usage: `#050505` for page background; amethyst for cards, section panels, gradients, glows and hover surfaces (build tints and shades of it for layering, e.g. a subtle amethyst-to-black radial glow behind the hero); cyan only for emphasis: CTAs, links, active states, focus rings, cursor, progress bar, key numbers. Keep cyan rare so it stays striking.
  - Text: off-white (`#F5F5F7`) and muted gray on dark. Never set body text in amethyst on the dark background, because the contrast is too low. Use it for surfaces, borders and glows, not text.
  - Subtle effects: amethyst-to-cyan gradient for hero highlights and borders on hover, a soft cyan glow on buttons. Don't overdo it.
- Dark mode by default with a light-mode toggle (CSS variables, no flash on load). For light mode derive a matching palette: off-white background, amethyst as the dark text and heading color, and a darker cyan shade for text and links so contrast stays at AA (plain `#00E5FF` on white fails contrast). Keep cyan as a fill color, not text, on light backgrounds.
- Custom magnetic cursor (desktop only, disabled on touch)
- Preloader with a name reveal, under 2 seconds, plays once per session
- Smooth page transitions
- Scroll animations: split-text reveals, image masks, parallax, staggered cards, horizontal-scroll project gallery
- Micro-interactions on every button, link and card
- Mobile-first, fully responsive, respects `prefers-reduced-motion`
- Targets: Lighthouse 90+ on Performance, Accessibility, SEO and Best Practices. Animations must never hurt Core Web Vitals (lazy-load heavy effects, no layout shift)

## 5. PAGES AND SECTIONS
1. **Home**: hero (name, role, tagline, CTAs: View Work / Hire Me, "10+ live projects" counter), featured case studies, services teaser, process teaser, testimonials, contact CTA
2. **About**: story, approach, stack icons, AI-assisted workflow, downloadable CV, and an **Experience timeline** (Hash9digital, Oct 2024 to Present, with the six highlights, plus an Education block, read from `profile.employment` and `profile.education`; the data model must support adding more roles later)
3. **Services**: custom websites, web apps and dashboards, admin/staff systems, site maintenance and support. No prices
4. **Projects**: filterable grid (All / Travel & Tours / Resorts & Hospitality / Weddings & Events / Business & Brand) with hover previews
5. **Case study pages**: dynamic template, see section 7
6. **Process**: Discovery → Planning → Design → Development → Testing → Launch → Support
7. **Skills**: animated grid
8. **Testimonials**: slider (placeholders only, never invent quotes)
9. **Contact**: contact form + "Tell me your idea" project brief form (project type, budget range, timeline, message)
10. **Footer**: social links, back-to-top, availability status
11. Custom 404 page

## 6. PROJECT DATA (seed `/content/projects/*.json`)
15 live websites are listed below (my resume says I contributed to 10+ of them, so the hero counter says "10+ live projects"). Each entry has: slug, name, url, category, short description, tech, featured (bool), thumbnail (placeholder), and case-study fields where relevant. Categories are my best guess, so make them easy to edit.

| # | Name | URL | Category | Featured case study |
|---|------|-----|----------|---------------------|
| 1 | Visafir | https://visafir.com/ | Travel & Tours (Visa platform) | YES |
| 2 | MVTS India | https://www.mvtsindia.com/ | Travel & Tours (B2B visa) | YES |
| 3 | Nest Leisure | https://nestleisure.com/ | Resorts & Hospitality (corporate events, tours, flights) | YES |
| 4 | The Elite Pass | https://www.theelitepass.com/ | Business & Brand (membership/lifestyle) | no (details pending) |
| 5 | Luxe Weddings | https://luxeweddings.in/ | Weddings & Events | no |
| 6 | ConnektPro | https://connektpro.in/ | Business & Brand | no |
| 7 | Ojaswi Resort | https://ojaswiresort.com/ | Resorts & Hospitality | no |
| 8 | Luce Hospitality | https://lucehospitality.com/ | Resorts & Hospitality | no |
| 9 | Unik Dimensions | https://www.unikdimensions.com/ | Business & Brand | no |
| 10 | Vanashraya Corbett | https://vanashrayacorbett.com/ | Resorts & Hospitality | no |
| 11 | Vow Resorts | https://www.vowresorts.com/ | Resorts & Hospitality | no |
| 12 | The Flirty Affairs | https://theflirtyaffairs.com/ | Weddings & Events | no |
| 13 | Satnam Voyages | https://www.satnamvoyages.com/ | Travel & Tours | no |
| 14 | Rangrez Holidays | https://www.rangrezholidays.com/ | Travel & Tours | no |
| 15 | Nivasa India Journey | https://nivasaindiajourney.com/ | Travel & Tours | no |

Non-featured projects appear as compact cards: screenshot, name, category, tech, "Visit Live" button. Add a "Clients I've worked with" strip.

## 7. CASE STUDY TEMPLATE (most important part)
Each featured project gets a full page telling how it was built from scratch. Sections (skip any section with no content, never pad):
1. Overview: client, industry, my role, timeline, tech, live link
2. Client brief and notes: what the client wanted, their vision, requirements, reference sites, meeting notes
3. Problem statement: the real business problem and user pain points
4. Research and planning: sitemap, user flow, wireframes, database design
5. UI/UX design: decisions, color, typography, how the experience was kept simple
6. Frontend (public website): screenshots, key features, animations
7. User / agent dashboard: what users can do
8. Admin backend: how the owner manages content, orders, users, reports
9. Staff panel: role-based access, tasks, permissions
10. Site management: day-to-day handling (CMS, settings, backups, logs)
11. Challenges and solutions: real problems (performance, security, bugs, hosting) and how I solved them
12. Results and impact: how it helped users and the business
13. Deployment: hosting, domain, SSL, maintenance and support plan
14. Next project link

UX of the page: sticky side navigation, reading progress bar, before/after sliders, device mockups, scroll-driven storytelling.

### Known facts per featured project (from my resume and the live sites, use only these)
Numbers from my resume go in a clearly labelled **"Platform figures"** block, never as "my results". Do not add any other numbers.

**Visafir** (https://visafir.com/): PHP and MySQL visa platform with 15+ dynamic forms, country-based application workflows and real-time submissions, covering visa data for 120+ countries. AI + human travel documentation platform with a "Double-Lock" human review step. Platform figures (from the dashboard): 2,300+ registrations, 700+ visa applications from 360+ applicant groups. Live-site features: destination and visa-type browser (Schengen, sticker visa, e-Visa), "Apply in 5 minutes" flow with sign-up/login, Flights and Hotels sections, Tourist and Business visa pages, Visa Agent Portal, reviews carousel, press page, blog, help desk, WhatsApp/call widgets, legal and trust pages, SEO and tracking. My role: PHP/MySQL developer (dynamic forms, application workflows, dashboard).

**MVTS India** (https://www.mvtsindia.com/): B2B-only PHP and MySQL platform for travel agents with an agent dashboard that tracks applications, payments and documents in real time, plus invoicing. Country-wise fee and checklist pages (my resume says 120+ countries, the live site says 150+; use my resume figure and flag the conflict to me). Platform figures: 360+ agent records, 190+ approved agents, with approval status tracking. Live-site features: agent registration and login, group filing from one screen, transparent fee breakdown (embassy, VFS, service charge), pre-submission document review. Built at Hash9digital; the live footer credits the agency, so say so plainly. Client's own business stats shown on their site (e.g. 11,000+ partner agents) go in a separate "Client's figures" block. My role: PHP/MySQL developer (agent dashboard, fee and checklist pages, invoicing).

**Nest Leisure & Vacations** (https://nestleisure.com/): website presenting corporate event (MICE) services, domestic and international tour packages, Goa resorts and cruises. Includes a flight booking section (nestleisure.com/flights) with one-way, round-trip and multi-city search, traveller and cabin selection, airline filters and user sign-in. My role: developer (website and flight booking section).

**The Elite Pass** (https://www.theelitepass.com/): compact card only for now. No facts available, so keep `[FILL IN]` and invent nothing. I will send details later and it can be promoted to a full case study.

Stack shown on case studies: Core PHP, MySQL, REST APIs, OCR integration, sessions and cookies, file uploads, JavaScript, HTML5, CSS3, Bootstrap/Tailwind.

For all featured projects, the following are unknown and must stay as `[FILL IN]` placeholders for me to complete: client brief and meeting notes, dashboard/admin/staff internals beyond the above, database design, challenges and solutions, results.

## 7B. EMPLOYMENT, ATTRIBUTION AND AVAILABILITY
- Every project entry gets these fields: `built_at` (default "Hash9digital"), `my_role` (e.g. "Lead developer", "Frontend + PHP/MySQL", "[FILL IN]"), `team_note` (optional, e.g. design or PM credit), and `delivered_as` ("employee at Hash9digital" or "freelance"). Show "Built at Hash9digital" and "My role" on each project card and case study overview.
- MVTS India's footer already credits Hash9digital, so its case study must say so plainly.
- Hero and footer use `profile.availability` ("Open to new opportunities"), not "available for freelance", until I say otherwise.
- Add a README note: before publishing, confirm with Hash9digital that showing these projects, dashboards and case study details is allowed, and credit the agency and team accurately.

## 8. CONTENT RULES
- Only use facts I provide or that appear on the live sites. Never invent metrics, client quotes, testimonials or problems
- Separate "client's business numbers" from "results of my work"
- Do not copy clients' Google reviews. Link to the live sites
- Do not display prices
- Blur or avoid customer data in dashboard screenshots
- Add a short note in the README: get each client's permission before publishing their dashboards or meeting notes

## 9. FORMS AND EMAIL
- Contact form and "Tell me your idea" brief form as Next.js server actions
- Send notification email to `profile.email` via Resend. API key in env var `RESEND_API_KEY`. Provide `.env.example`
- zod validation, honeypot field, simple rate limiting, friendly success and error states with animation
- If the API key is missing, fail gracefully in development with a console message

## 10. FOLDER STRUCTURE (propose, then confirm in the plan)
```
/app            routes (home, about, services, projects, projects/[slug], process, contact, 404)
/components     ui, sections, animation primitives, layout
/content        profile.json, projects/*.json, case-studies/*.mdx, services.json, testimonials.json
/lib            profile.ts, content loaders, validators, email, animation helpers
/public         images, files (CV placeholder), og images
```

## 11. SEO, PERFORMANCE, ACCESSIBILITY, SECURITY
- Metadata API, Open Graph images, `sitemap.ts`, `robots.ts`, JSON-LD (Person, WebSite, CreativeWork per case study)
- Semantic HTML, alt text, keyboard navigation, visible focus states, color contrast AA
- Lazy-load heavy animation code, optimize fonts (`next/font`), no layout shift
- Security headers via `next.config`, no secrets in the client bundle, server-side validation for forms
- GA4 optional via `profile.site.ga4_id` (off when empty)

## 12. DEPLOYMENT (GitHub then Vercel)
- Repo ready to push to GitHub, then import in Vercel (framework auto-detected)
- Env vars: `RESEND_API_KEY`, `NEXT_PUBLIC_SITE_URL` (optional)
- README must include: local setup (Node 20+), running and building, how to add a new project or case study by editing `/content`, GitHub push steps, importing to Vercel, env variables, how to add a custom domain later, and a checklist for replacing placeholders (CV, screenshots, Instagram link, testimonials)

## 13. HOW TO WORK
1. First show me the folder structure and a short plan. Flag anything unclear, make the simplest sensible assumption, list it, and keep going. Don't block on small questions
2. Build in these phases (full specs are in PHASE SPECIFICATIONS at the end of this file). Stop after each, tell me exactly how to test it, and wait for me to say "continue":
   - Phase 1: project setup, design system (tokens, typography, theme toggle), profile loader, layout shell
   - Phase 2: public pages (Home, About, Services, Projects, Process, Contact). Pause here so I can screenshot and review the design
   - Phase 3: content layer (projects JSON, MDX) and the case study template with all 15 projects seeded
   - Phase 4: animations (GSAP, Lenis, SplitType), page transitions, preloader, magnetic cursor, horizontal gallery
   - Phase 5: forms, Resend email, SEO, sitemap, JSON-LD
   - Phase 6: performance and accessibility pass, README, deployment steps
3. Use placeholder content wherever mine is missing, and make it easy to find and replace (search for `[FILL IN]`)
4. Comment only non-obvious logic

## 14. DEFINITION OF DONE
- `npm run build` passes with no errors or type errors
- All pages responsive from 360px up, with working dark/light toggle
- Reduced-motion users get a calm, fully usable site
- Lighthouse 90+ in all four categories on the production build
- No personal details hardcoded outside `profile.json`
- Repo is ready to push to GitHub and deploy on Vercel with no extra steps

---

# PHASE SPECIFICATIONS

## PHASE 1 SPEC: Setup, design system, profile loader, layout shell

#### 1. Setup and design system
- Create the Next.js (App Router, TypeScript) project with Tailwind CSS, ESLint and the folder structure from section 10. Node 20+.
- Design tokens as CSS variables and Tailwind theme tokens from `profile.site.colors` (#050505 / #3B0A6B / #00E5FF), dark by default with a light-mode toggle and no flash on load (inline theme script, `color-scheme`). Fonts via `next/font` (Space Grotesk headings, Inter body).
- Create `content/profile.json` (exactly as in section 1) and `lib/profile.ts` (typed, validated with zod, with a `getProfile()` helper). Nothing about me hardcoded in components.
- Layout shell: header with nav and theme toggle, footer (socials, back-to-top, availability), skip link, container and section primitives, button and card primitives, focus styles in cyan.
- Initialise git, `.gitignore`, `.env.example`, `PROGRESS.md`.
- Done when: `npm run build` passes, the theme toggle works without flash, and an empty layout renders on desktop and 360px mobile.

## PHASE 2 SPEC: Public pages

#### 1. Public pages (static content for now)
- Build Home, About, Services, Projects, Process, Contact and 404 with the sections in master section 5, using placeholder or profile data. Use semantic HTML, responsive layouts from 360px up, and the palette rules in section 4.
- Leave clean animation hooks (`data-animate`, `data-reveal`, stable section ids) but do not add GSAP yet.
- About reads `profile.employment`, `profile.education` and `profile.skills`. The hero counter reads `profile.projects_delivered`.
- Done when: all pages render with no console errors, are responsive, keyboard-navigable and pass an axe check with no serious issues. STOP so I can screenshot and review the design before Phase 3.

## PHASE 3 SPEC: Content layer and case study template

Build the typed content layer and the case study template. Do NOT build heavy animations yet, but keep the hooks. Show a short plan listing the files you will create or change before coding.

#### 1. CONTENT MODEL (typed and validated)
- Create zod schemas and TypeScript types in `lib/content/schema.ts` for Project, CaseStudyMeta, Service, Testimonial.
- Project fields: `slug`, `name`, `url`, `category` (one of: "Travel & Tours" | "Resorts & Hospitality" | "Weddings & Events" | "Business & Brand"), `shortDescription`, `tech` (string[]), `featured` (boolean), `order` (number), `thumbnail`, `heroImage`, `built_at` (default "Hash9digital"), `my_role` (string, "[FILL IN]" allowed), `team_note` (optional), `delivered_as` ("employee at Hash9digital" | "freelance"), `year` (optional), `hasCaseStudy` (boolean).
- Loaders in `lib/content/` : `getAllProjects()`, `getFeaturedProjects()`, `getProjectBySlug()`, `getProjectsByCategory()`, `getNextProject(slug)`, `getCaseStudy(slug)`. Validate on load and throw a clear error naming the file and field if content is invalid. Server-only.
- Content lives in `/content/projects/*.json` (one file per project) and `/content/case-studies/*.mdx` (one per featured project). Use `next-mdx-remote` or `@next/mdx` (your choice, justify in one line) with frontmatter for the case study meta.

#### 2. SEED ALL 15 PROJECTS
Create one JSON file each, with realistic short descriptions based only on what the live sites show. Never invent metrics. Use placeholder images (generated gradient or SVG placeholders in the palette, saved in `/public/projects/<slug>/`). All `built_at: "Hash9digital"`, `delivered_as: "employee at Hash9digital"`, `my_role: "[FILL IN]"`.

Featured (hasCaseStudy: true, order 1-3):
1. visafir | Visafir | https://visafir.com/ | Travel & Tours
2. mvts-india | MVTS India | https://www.mvtsindia.com/ | Travel & Tours
3. nest-leisure | Nest Leisure | https://nestleisure.com/ | Resorts & Hospitality

Compact cards (hasCaseStudy: false):
4. the-elite-pass | https://www.theelitepass.com/ | Business & Brand | description "[FILL IN]" (details pending)
5. luxe-weddings | https://luxeweddings.in/ | Weddings & Events
6. connektpro | https://connektpro.in/ | Business & Brand
7. ojaswi-resort | https://ojaswiresort.com/ | Resorts & Hospitality
8. luce-hospitality | https://lucehospitality.com/ | Resorts & Hospitality
9. unik-dimensions | https://www.unikdimensions.com/ | Business & Brand
10. vanashraya-corbett | https://vanashrayacorbett.com/ | Resorts & Hospitality
11. vow-resorts | https://www.vowresorts.com/ | Resorts & Hospitality
12. the-flirty-affairs | https://theflirtyaffairs.com/ | Weddings & Events
13. satnam-voyages | https://www.satnamvoyages.com/ | Travel & Tours
14. rangrez-holidays | https://www.rangrezholidays.com/ | Travel & Tours
15. nivasa-india-journey | https://nivasaindiajourney.com/ | Travel & Tours

Also seed `/content/services.json` (custom websites, web apps and dashboards, admin and staff systems, maintenance and support; no prices) and `/content/testimonials.json` with clearly marked placeholders only (never invented quotes).

#### 3. CASE STUDY MDX (3 featured: Visafir, MVTS India, Nest Leisure)
Write each as MDX with frontmatter (client, industry, my_role, timeline, tech, liveUrl, builtAt) and one component-based block per section, in this order. Skip rendering any section whose content is only a placeholder unless in dev mode.
1. Overview  2. Client brief and notes  3. Problem statement  4. Research and planning  5. UI/UX design  6. Frontend (public website)  7. User / agent dashboard  8. Admin backend  9. Staff panel  10. Site management  11. Challenges and solutions  12. Results and impact  13. Deployment  14. Next project

Use ONLY the facts in master section 7 ("Known facts per featured project"). Resume figures go in a "Platform figures" block, the client's own site stats in a separate "Client's figures" block. Credit Hash9digital as the builder.

Everything I have not provided (client brief, meeting notes, dashboard/admin/staff internals, database design, challenges, results) stays as a visible `[FILL IN]` placeholder styled so it is easy to spot in dev and hidden or collapsed in production.

#### 4. CASE STUDY PAGE `/projects/[slug]`
- Static generation (`generateStaticParams`), 404 for unknown slugs, and for projects without a case study redirect to the Projects page filtered to that project (or show a simple project detail with the live link).
- Layout: hero (title, category, role, "Built at Hash9digital", Visit Live button), meta strip (client, industry, my role, timeline, tech chips), then the sections.
- Components to build: `CaseStudySection`, `StickySideNav` (scroll-spy using IntersectionObserver, active link in cyan, collapses to a compact top bar on mobile), `ReadingProgress` bar (cyan), `BeforeAfterSlider` (keyboard and touch accessible), `DeviceMockup` (laptop + phone frames, CSS only, screenshot slots), `FeatureGrid`, `ChallengeSolution` card (problem on one side, solution on the other), `ResultsStats` (supports a "Client's figures" label), `ClientFiguresBlock`, `NextProject` footer link.
- Use the palette: amethyst panels, cyan for active states and key numbers, off-white text. AA contrast.
- Add per-page metadata (title, description, Open Graph image placeholder) and JSON-LD `CreativeWork`.

#### 5. WIRE THE PUBLIC PAGES TO CONTENT
- Home: featured section reads `getFeaturedProjects()`; remove any hardcoded project data from Phase 2.
- Projects page: category filter (All / Travel & Tours / Resorts & Hospitality / Weddings & Events / Business & Brand) works from content, with URL query param (`?category=`), compact cards for non-case-study projects (screenshot, name, category, tech, "Built at Hash9digital", Visit Live), and a link to the case study for featured ones.
- "Clients I've worked with" strip built from project names.
- Services and Testimonials sections read from their JSON files.
- Nothing about me hardcoded. Everything personal still comes from `lib/profile.ts`.

#### 6. DEV HELPERS
- Add `npm run content:check` that validates every content file and prints a report: how many `[FILL IN]` placeholders remain per file, and any missing images.
- A small `ContentPlaceholder` component for `[FILL IN]` blocks.

#### 7. RULES
- Only use facts from the live sites or this prompt. No invented numbers, quotes or problems.
- Keep Lighthouse-friendly: server components by default, client components only where needed (slider, scroll-spy, progress bar, filters).
- Responsive from 360px up. Respect `prefers-reduced-motion`.
- Do not copy clients' Google reviews.
- Make the simplest sensible assumption when unsure, list it, and keep going.

#### 8. WHEN DONE
1. Run `npm run build` and `npm run content:check` and fix all errors.
2. Tell me exactly how to test: which URLs to open (`/`, `/projects`, `/projects?category=Travel%20%26%20Tours`, `/projects/visafir`, `/projects/mvts-india`, `/projects/nest-leisure`, a bad slug) and what I should see on each, on desktop and mobile.
3. List every assumption you made and the placeholder count per file.
4. STOP and wait for me to say "continue" before Phase 4.

## PHASE 4 SPEC: Animations, page transitions, preloader, cursor

Palette stays #050505 / #3B0A6B / #00E5FF (cyan only for emphasis). Before coding, show a short plan: the files you will create or change, and the animation list per page. Do not change content or layout from Phases 2 and 3 except where an animation needs a wrapper or a hook.

#### 0. ARCHITECTURE RULES (Next.js App Router)
- Install: `gsap`, `@gsap/react`, `lenis`, `split-type` (if the installed gsap package includes SplitText, you may use it instead of split-type; say which and why in one line).
- Register GSAP plugins once, in one client-only module (`lib/animation/gsap.ts`): ScrollTrigger, ScrollToPlugin.
- Use the `useGSAP` hook (with a scope ref) for every animation so context cleanup runs on route change and in React strict mode. No leaked ScrollTriggers.
- Animate only `transform` and `opacity` (plus clip-path for masks). Never animate layout properties. Use `will-change` sparingly and remove it after the animation.
- Server components by default. Animation code lives in small client components or a single `AnimationProvider`. Do not turn whole pages into client components.
- Reuse Phase 2/3 hooks (`data-animate`, `data-reveal`, section ids). Create reusable primitives: `<Reveal>`, `<SplitHeading>`, `<Stagger>`, `<Magnetic>`, `<Parallax>`, `<Counter>`, `<ImageMask>`.
- Dynamic-import heavy pieces so the first load stays light, and keep total added JS small. Report the bundle size impact.

#### 1. REDUCED MOTION AND NO-JS (non-negotiable)
- Use `gsap.matchMedia()` with `(prefers-reduced-motion: reduce)`: no parallax, no horizontal pin, no cursor effects, no page transition slide. Content appears instantly or with a simple fade under 200 ms. Lenis is disabled.
- Content must never be left invisible. Set the "hidden until animated" initial state only after JS runs (add a `js` class to `<html>` in an inline script), so users without JS, crawlers and screenshots see everything.
- Fully usable by keyboard. Animations never block interaction or focus.

#### 2. SMOOTH SCROLL (Lenis)
- Initialise Lenis in a client provider, sync it with ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)` and drive it from `gsap.ticker`, with `lagSmoothing(0)`).
- Disable on touch devices if it hurts native feel, and always for reduced motion.
- Anchor links and "back to top" use Lenis `scrollTo`. Pause Lenis while the preloader or a modal is open.
- Call `ScrollTrigger.refresh()` after fonts load and after images/layout settle, to avoid mispositioned triggers.

#### 3. PRELOADER
- Name reveal ("Kundan Bora", read from `profile.name`), amethyst panel on #050505, a cyan progress line, then a smooth exit (curtain or clip-path). Total under 2 seconds.
- Plays once per session (`sessionStorage`), skipped on later navigations and for reduced motion.
- Must not delay LCP badly: render the page underneath, and animate the hero intro as the preloader exits (sequence them on one GSAP timeline).

#### 4. PAGE TRANSITIONS
- Smooth route transitions without hard reloads: an overlay in the palette (amethyst panel with a thin cyan edge) wipes in, the route changes, and it wipes out, 600 ms or less in total.
- Implement it in a way that works with the App Router (for example a client `TransitionLink` wrapper around `next/link` plus a transition provider, and/or `template.tsx`). Do not break browser back/forward, `scroll-to-top` on new route, or deep links. Pick the most robust approach, explain it in two lines, and mention the fallback if the View Transitions API is used.
- Skip the transition for same-page hash links, external links, modified clicks (cmd/ctrl-click), and reduced motion.
- After each transition re-run reveal animations for the new page and refresh ScrollTrigger.

#### 5. HOME PAGE
- Hero: split-text reveal for the name and tagline (per line, masked), staggered CTAs, a subtle amethyst-to-cyan gradient glow that drifts slowly (CSS or canvas, lightweight, paused when off-screen), small parallax on the background layer. "10+ live projects" counter counts up when visible.
- Featured case studies: image masks that reveal on scroll, staggered cards, hover with a soft cyan border glow and slight tilt (desktop only).
- Services, process and testimonials: staggered reveals. Process steps connect with an animated line that draws on scroll (SVG stroke or scaleX).
- Horizontal-scroll project gallery (desktop only): pin the section with ScrollTrigger and move the track horizontally with a progress indicator. On mobile and for reduced motion, render it as a normal vertical or swipe list.
- Contact CTA: large text with a magnetic button.

#### 6. OTHER PAGES
- About: text reveals, experience timeline items animate in with a growing vertical line, skills grid staggers, education block fades in.
- Services and Process: staggered cards with hover micro-interactions.
- Projects: filter changes animate (cards fade and re-flow smoothly, e.g. Flip plugin or opacity/scale with stagger) without layout jank. Respect the `?category=` param.
- Contact: input focus animations, animated success/error states for both forms.
- 404: a small playful animation in the palette.

#### 7. CASE STUDY PAGES
- Hero mask reveal, meta strip stagger.
- Section entrance animations (subtle, not distracting), device mockups with light parallax.
- Scroll-spy side nav active state and the cyan reading-progress bar must be driven smoothly (use ScrollTrigger or rAF, not scroll event spam).
- Before/after slider keeps its own interaction, no GSAP conflicts.
- Platform figures count up when visible (Visafir 2,300+ registrations etc.), formatted correctly with the "+" kept.
- "Next project" link has a big hover/transition that leads into the page transition.

#### 8. MICRO-INTERACTIONS AND CURSOR
- Custom magnetic cursor: small cyan dot plus a lagging ring, enlarges on links/buttons, shows "View" over project cards, hides over text inputs. Desktop with fine pointer only (`(hover: hover) and (pointer: fine)`), never on touch, off for reduced motion. The native cursor stays available for accessibility (do not hide it on form fields).
- Magnetic buttons (limited radius, eased return), animated underline links, button press feedback, theme toggle with a smooth color transition (no flash, respects reduced motion).
- Every interactive element has a visible keyboard focus style in cyan.

#### 9. PERFORMANCE GUARDRAILS
- No layout shift from animations (reserve space, set image dimensions).
- Pause or kill ticker work when the tab is hidden. Pause off-screen continuous animations (hero glow, marquee).
- Check Lighthouse on the production build (`next build && next start`): target 90+ on Performance, Accessibility, SEO and Best Practices for Home and one case study page, mobile preset. If an effect costs more than a few points, simplify it and tell me.
- Keep INP good: no long main-thread tasks on load, defer non-critical animation setup until after first paint.

#### 10. WHEN DONE
1. Run `npm run build` and `npm run content:check`, fix all errors and type errors, and confirm there are no console errors or hydration warnings.
2. Tell me exactly how to test, page by page: what animation I should see, how to check reduced motion (OS setting or devtools emulation), how to check mobile, and how to test back/forward and deep links with the page transition.
3. Report Lighthouse scores (mobile) for Home and one case study, plus the JS bundle size added in this phase.
4. List assumptions and any effect you simplified or skipped, and why.
5. STOP and wait for me to say "continue" before Phase 5 (forms, Resend email, SEO).

## PHASE 5 SPEC: Forms, Resend email, SEO, sitemap, JSON-LD, security headers

#### 1. Forms and email
- Two server actions: Contact form (name, email, message) and "Tell me your idea" brief form (name, email, project type, budget range, timeline, message). Validate with zod on the server and mirror light validation on the client.
- Spam protection: honeypot field, a minimum-time-to-submit check, and server-side validation. Rate limiting: serverless in-memory limits are unreliable, so implement a best-effort limit and, only if `UPSTASH_REDIS_REST_URL`/`UPSTASH_REDIS_REST_TOKEN` are set, use Upstash for a real one. Say which is active in the README.
- Email via Resend: notification to `profile.email`. Until I have a verified domain, use Resend's default sender (`onboarding@resend.dev`). Note in the README that Resend's default sender may only deliver to the email address of the Resend account owner, so I must sign up with `borakundan40@gmail.com` (verify this against Resend's current docs, and tell me if it changed). Read the sender address from an env var (`RESEND_FROM`) so a domain can be swapped in later. Include reply-to set to the visitor's email. Plain, well-formatted HTML plus a text fallback.
- If `RESEND_API_KEY` is missing: in development log the submission to the console and show a friendly success; in production show a friendly error with my email and WhatsApp link as fallback. Never expose the key to the client.
- UX: animated success and error states (respect reduced motion), disabled button while sending, accessible error messages (`aria-live`), form state preserved on error.
- Do not store submissions anywhere (no database). Email only.

#### 2. SEO
- Metadata API on every route with unique title and description, canonical URLs, Open Graph and Twitter cards. Dynamic OG images with `next/og` (`opengraph-image.tsx`) for the home page and each case study, in the palette.
- Base URL logic in one helper: `NEXT_PUBLIC_SITE_URL`, else `VERCEL_PROJECT_PRODUCTION_URL`, else `VERCEL_URL`, else `http://localhost:3000` (add `https://` where Vercel gives a bare host). No domain hardcoded anywhere.
- `sitemap.ts` (all pages and case studies, `lastModified` from content) and `robots.ts`. On non-production deployments (preview), return `Disallow: /` and add `noindex` so preview URLs are not indexed.
- JSON-LD: `Person` (from profile, with `worksFor` Hash9digital and `sameAs` social links), `WebSite`, and `CreativeWork` per case study. Validate that the JSON-LD is valid and contains no invented facts.
- Optional GA4 via `profile.site.ga4_id` using `next/script` (`afterInteractive`), off when empty, and respect Do Not Track.

#### 3. Security and headers
- Security headers in `next.config` (X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options or frame-ancestors). Add a Content-Security-Policy only if it can be done without breaking GSAP, Next.js inline scripts or the theme script (use nonces or hashes), otherwise document why it was skipped.
- No secrets in the client bundle. Confirm with a build output check.

#### 4. When done
- Run `npm run build` and `npm run content:check`. Show me how to test both forms (success, validation errors, honeypot, missing API key), how to view the OG images and `/sitemap.xml` and `/robots.txt`, and how to validate the JSON-LD.
- Update `PROGRESS.md`, list assumptions, and STOP and wait for "continue".

## PHASE 6 SPEC: Performance and accessibility pass, launch checks, README, deployment

#### 1. Performance and accessibility pass
- Test the production build (`next build && next start`). Target 90+ on Performance, Accessibility, SEO and Best Practices (Lighthouse, mobile preset) for Home, Projects and one case study. If an effect costs more than a few points, simplify it and tell me.
- Images: `next/image` with sizes and dimensions, WebP/AVIF, priority only on the LCP image. Fonts: `next/font` with `display: swap`, subset. No layout shift. Remove unused dependencies and dead code. Report JS bundle sizes per route.
- Accessibility: axe pass with no serious or critical issues, full keyboard navigation, visible cyan focus states, correct heading order, alt text, AA contrast in dark and light mode, `prefers-reduced-motion` verified, screen-reader labels for the cursor-free and animated controls.
- Test responsive from 360px to 1920px, light and dark mode, and a slow 4G throttle.

#### 2. Launch checks
- `npm run launch:check`: fails if any visible production page still contains `[FILL IN]`, a placeholder image, an empty required profile field (other than the optional Instagram and GA4), a broken internal link, or a missing OG image. Print a clear report (file, field, what to fix). A case-study section that is only a placeholder must be hidden in production, not shown as `[FILL IN]`.
- Remove or hide the Testimonials section automatically if all testimonials are placeholders.
- Link check for the 15 project URLs (report only, do not fail the build on external outages).

#### 3. README.md (complete and beginner-friendly)
Write a README covering:
- What the project is, stack, and folder structure.
- Local setup (Node 20+), `npm install`, `npm run dev`, `npm run build`, `npm run content:check`, `npm run launch:check`.
- How to edit my details (`content/profile.json`), add a project (`content/projects/*.json`), write or edit a case study (`content/case-studies/*.mdx`), and add images.
- Environment variables table: `RESEND_API_KEY`, `RESEND_FROM`, `NEXT_PUBLIC_SITE_URL` (optional), optional Upstash keys, with where to get each.
- **Deploy step by step**: create a GitHub repo, `git init`, commit, add remote, push; import the repo at Vercel, set env vars, deploy; open the `*.vercel.app` URL; how preview deployments work (and that they are not indexed).
- **Add a custom domain later**: buy a domain, add it in Vercel, set DNS, set `NEXT_PUBLIC_SITE_URL`, verify the domain in Resend and switch `RESEND_FROM`, resubmit the sitemap.
- Pre-launch checklist: replace the CV PDF, real screenshots (blur customer data), fill every `[FILL IN]`, the Instagram link or remove it, real testimonials or keep that section hidden, Hash9digital company URL, The Elite Pass details, my resume's portfolio link updated to the new URL.
- **Permissions note**: confirm with Hash9digital and the clients before publishing dashboards, screenshots, meeting notes or figures, and credit the agency and team accurately.
- Troubleshooting: common build errors, form not sending, animations stuttering, Lenis conflicts, Vercel env var not applying (redeploy).

#### 4. Final handover
- Run the full checks one last time: `npm run build`, `npm run content:check`, `npm run launch:check`, lint and type check. Fix everything that fails.
- Update `PROGRESS.md` to "all phases complete". Give me the final short report: Lighthouse scores, bundle sizes, what is still placeholder, and the exact next steps for me (push to GitHub, deploy on Vercel, add env vars, fill content).
- STOP. The project is then complete.