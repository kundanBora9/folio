# Kundan Bora: portfolio

Personal portfolio built with Next.js 16 (App Router, TypeScript), Tailwind CSS 4 and GSAP. Content lives in plain JSON and MDX files in `/content`, so there's no database or CMS. It deploys to Vercel from GitHub.

- **Pages:** Home, Work (filterable), three case studies, About, Services, Process, Contact, and a 404 page.
- **Forms:** project brief and contact message, sent by email through Gmail SMTP (Nodemailer).
- **Motion:** preloader, page transitions, smooth scrolling and scroll animations. All of it switches off for visitors who prefer reduced motion.
- **SEO:** metadata, Open Graph images, `sitemap.xml`, `robots.txt` and structured data (JSON-LD).

---

## 1. Run it locally

You need **Node.js 20.9 or newer** (`node -v`).

```bash
npm install
cp .env.example .env.local   # optional: add Gmail SMTP details to receive emails
npm run dev                  # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Checks the content, then makes a production build |
| `npm start` | Serves the production build (run `npm run build` first) |
| `npm run content:check` | Validates everything in `/content` and lists remaining `[FILL IN]` placeholders |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no output files |

To see what visitors see, run `npm run build && npm start`, then open the site in a new tab. The preloader plays once per browser tab session.

---

## 2. Editing content

Everything personal is in `/content`. Components never hardcode your details.

| File | What it controls |
|---|---|
| `content/profile.json` | Name, role, tagline, contact details, social links, availability, experience, education, skills, site title and description, brand colours, GA4 ID |
| `content/projects/*.json` | One file per project: name, link, category, description, tech, your role, where it was built |
| `content/case-studies/*.mdx` | The full write-up for each featured project |
| `content/categories.json` | The filter categories on the Work page |
| `content/services.json` | The services list |
| `content/process.json` | The seven process steps |
| `content/testimonials.json` | Client quotes |

Run `npm run content:check` after editing. `npm run build` runs it too and fails if something is broken, for example:
- a bad category
- a featured project without a case study
- an unknown section heading
- a missing image file

### Add a project

Copy any file in `content/projects/`, rename it to the new slug (e.g. `my-client.json`) and edit it. The fields:

```jsonc
{
  "slug": "my-client",                 // must match the file name
  "name": "My Client",
  "url": "https://myclient.com/",
  "category": "travel",                // travel | hospitality | weddings | business
  "kind": "Resort",                    // short label shown on cards
  "description": "One sentence about the site.",
  "tech": ["Core PHP", "MySQL", "JavaScript"],
  "featured": false,                   // true = gets a case study page
  "order": 16,                         // position in lists (must be unique)
  "surfaces": ["Public site"],         // shown as tags on featured rows
  "thumbnail": "",                     // e.g. "/images/my-client/home.webp"
  "built_at": "Hash9digital",
  "my_role": "Frontend and PHP/MySQL",
  "team_note": "",                     // optional credit, e.g. "Design by …"
  "delivered_as": "employee at Hash9digital"   // or "freelance"
}
```

### Add or promote a case study

1. Set `"featured": true` in the project's JSON.
2. Create `content/case-studies/<slug>.mdx`. Copy `visafir.mdx` as a starting point.
3. Run `npm run content:check`.

The frontmatter at the top holds the overview data:

```yaml
---
slug: my-client
client: My Client Ltd
industry: Resorts and hospitality
timeline: "Jan 2025 to Mar 2025"
summary: "One or two sentences shown under the title."
credit_note: "Optional attribution line."
platform_figures:          # usage numbers of the platform, never "my results"
  - value: "1,200+"
    label: bookings
platform_figures_source: "Where these numbers come from."
client_figures:            # the client's own business numbers, shown separately
  - value: "2016"
    label: operating since
client_figures_source: "As shown on the client's website."
---
```

The body uses these `##` headings, in this order. Leave out any you don't need:

`Client brief and notes` · `Problem statement` · `Research and planning` · `UI/UX design` · `Frontend (public website)` · `User and agent dashboard` · `Admin backend` · `Staff panel` · `Site management` · `Challenges and solutions` · `Results and impact` · `Deployment`

Two components are available inside MDX:

```mdx
<Screenshot src="/images/my-client/home.webp" label="Homepage" device="desktop" />
<Screenshot src="/images/my-client/app.webp" label="Booking on mobile" device="mobile" />
<BeforeAfter before="/images/my-client/old.webp" after="/images/my-client/new.webp" label="Homepage redesign" />
```

Put images in `public/images/<slug>/`, ideally WebP: about 1600px wide for desktop shots and 800px for mobile.

### How `[FILL IN]` placeholders behave

- **Development** (`npm run dev`): they show as dashed cyan boxes so you can find them.
- **Production:**
  - any paragraph or list item containing `[FILL IN]` is removed
  - a case-study section left empty is hidden
  - "My role: [FILL IN]" on cards is hidden

  So the live site never shows a placeholder, but those sections stay missing until you fill them in.
- Placeholder testimonials (`"placeholder": true`) appear only in development.

---

## 3. Before you publish: checklist

**Permissions**
- [ ] **Hash9digital:** confirm you're allowed to show these projects, dashboards and case-study details. Credit the agency and team accurately (`built_at`, `my_role`, `team_note`).
- [ ] **Clients:** get each client's permission before publishing their dashboards, screenshots or meeting notes. Blur or avoid any customer data in screenshots.

**Content to replace** (`npm run content:check` lists most of these)
- [ ] **CV:** put your PDF at `public/files/kundan-bora-cv.pdf`. The "Download CV" links appear automatically once the file exists.
- [ ] **Screenshots:** homepage screenshots of all 15 live sites are in `public/images/<slug>/` and used as thumbnails, plus the public pages in the case studies (Visafir desktop and mobile, the MVTS homepage, Nest Leisure's homepage and flight search). Cookie banners were hidden for the capture. Still missing: dashboard and admin screenshots, which need a login. Blur any customer data before adding them.
- [ ] **The Elite Pass:** its live site currently shows a "preview build, sample content" notice, which is visible in its screenshot. Retake it once the site is final.
- [ ] **`[FILL IN]` text:** your role on the 12 non-featured projects, case-study briefs, problems, planning, internals, challenges, results, deployment and timelines, plus one paragraph on the About page (`app/about/page.tsx`).
- [ ] **Testimonials:** replace the placeholders in `content/testimonials.json` with real quotes (with permission), and remove `"placeholder": true`. Never invent quotes.
- [ ] **Instagram:** add the URL in `profile.json` (it's hidden while empty).
- [ ] **The Elite Pass:** add details, then promote it to a case study if you like.
- [ ] **Copy I drafted for you:** check the "How I work" points (`app/about/page.tsx`) and the wording in `content/services.json` and `content/process.json`.
- [ ] **Categories:** check them. Nest Leisure, ConnektPro and The Flirty Affairs are best guesses.
- [ ] **MVTS country count:** your resume says 120+ and their site says 150+. 120+ is used.
- [ ] **`config/PROMPT.md`:** this contains your phone number and email. They're already on the site, but delete the file or move it out of the repo if you'd rather not publish it in a public GitHub repo.

---

## 4. Contact form email (Gmail SMTP)

The form sends email with [Nodemailer](https://nodemailer.com) through Gmail's SMTP server, signed in with a Gmail **App Password**.

1. On the Gmail account that will send the emails, turn on **2-Step Verification** (Google Account → Security).
2. Create an App Password: Google Account → Security → **App passwords** (or go to myaccount.google.com/apppasswords), name it "Portfolio", and copy the 16-character password.
3. Add both to `.env.local` for local testing, and to Vercel for the live site (see section 6):
   ```
   SMTP_USER=yourname@gmail.com
   SMTP_PASS=abcd efgh ijkl mnop
   ```
   Spaces in the app password are fine (they are removed).
4. Restart `npm run dev` after editing `.env.local`.

Emails go to `profile.email` (or `CONTACT_TO` if set), sent from `SMTP_USER`, with "Reply-To" set to the visitor's address so you can reply directly. Another SMTP provider works too: set `SMTP_HOST` and `SMTP_PORT` (465 = SSL, 587 = STARTTLS).

**If sending fails:** the terminal shows the reason. `Invalid login: 535` means the address or app password is wrong (use the app password, not your normal Gmail password).

**Without SMTP settings:**
- **In development:** the form still succeeds and prints the email in your terminal.
- **In production:** visitors see a polite error that includes your email address.

**Spam protection:**
- **Honeypot:** a hidden field that bots fill in. They get a fake success.
- **Server-side validation** with Zod.
- **Rate limit:** 5 submissions per 10 minutes per visitor. It's kept in memory per server instance, which is enough to stop bursts. For a strict global limit, add a store such as Upstash Redis.

---

## 5. Push to GitHub

Create an **empty** repository on GitHub (no README or .gitignore), then in this folder:

```bash
git init -b main          # skip if the folder is already a git repo
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/kundanBora9/<repo-name>.git
git push -u origin main
```

`.env.local` and other `.env*` files are ignored by git (only `.env.example` is committed), so your app password never reaches GitHub.

---

## 6. Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub, then **Add New → Project** and import the repository.
2. Vercel detects Next.js automatically, so leave the build settings as they are (the build command is `npm run build`).
3. Under **Environment Variables**, add:

   | Name | Value | Required |
   |---|---|---|
   | `SMTP_USER` | the Gmail address that sends the emails | Yes, for the contact form |
   | `SMTP_PASS` | its Gmail App Password | Yes, for the contact form |
   | `CONTACT_TO` | where submissions go (default: `profile.email`) | No |
   | `NEXT_PUBLIC_SITE_URL` | e.g. `https://kundanbora.com` | Only once you have a custom domain |

4. Click **Deploy**. Your site is live at `https://<project>.vercel.app`.

Every push to `main` redeploys automatically, and pull requests get preview URLs.

Without `NEXT_PUBLIC_SITE_URL`, canonical links, the sitemap, Open Graph tags and structured data all use your Vercel production URL automatically.

---

## 7. Add a custom domain later

1. In Vercel: **Project → Settings → Domains → Add**, enter your domain, and add the DNS records Vercel shows at your domain registrar. SSL is issued automatically.
2. Set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in Vercel's environment variables, then redeploy. This is the only change needed.
3. Submit `https://yourdomain.com/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).

**Google Analytics 4:** put your measurement ID (e.g. `G-XXXXXXX`) in `site.ga4_id` in `profile.json`. Analytics only loads when this is set.

---

## 8. How it's built

```
app/                 Routes: pages, case-study template, contact form action,
                     OG images, icons, sitemap, robots, 404
components/
  layout/            Header, footer, theme toggle, back to top
  sections/          Hero frame, services, process, skills, testimonials, CTA
  projects/          Cards, featured rows, filterable grid, horizontal gallery
  case-study/        MDX components, side navigation, reading progress
  contact/           The two forms
  motion/            Animation primitives, preloader, transitions (GSAP + Lenis)
  seo/               JSON-LD
content/             All text and data (see section 2)
lib/                 Content loaders, validation, email, SEO and animation helpers
public/              Images and files (CV)
scripts/             content-check.mjs
```

- **Colours:** set in `profile.site.colors`. Everything else is mixed from those three values in `app/globals.css`.
- **Theme:** dark by default. The toggle remembers the visitor's choice, and a small inline script applies it before the first paint, so there's no flash.
- **Motion:**
  - **No JS or reduced motion:** visitors who prefer reduced motion get no preloader, transitions or smooth scrolling, and see all content immediately. Visitors without JavaScript see all content too.
  - **Touch devices:** use native scrolling.
- **Accessibility:**
  - a skip link and visible focus styles
  - keyboard-operable tabs, menu and slider
  - AA colour contrast in both themes

  Checked with axe on every page in both themes, at 1440px and 360px.
- **Security headers** are set in `next.config.ts`.

### Troubleshooting

- **"Another next dev server is already running":** only one `npm run dev` can run per folder. Stop the other one, or use the URL it prints.
- **The build fails at `content:check`:** the message names the file and the problem. Fix it and run the check again.
- **Hydration warning in the browser console mentioning `cz-shortcut-listen` or `contenteditable`:** a browser extension (e.g. ColorZilla) is changing the page. Check in a private window with extensions off.
