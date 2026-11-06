# Midnight Atelier

> The official personal portfolio of **Kavi Priya Mohan** — MCA Graduate, Full Stack Developer & UI/UX Designer.

Midnight Atelier combines creative editorial aesthetics, an atmospheric dark plum, pastel pink, and lavender visual identity, and solid full-stack web engineering. Built with the **Next.js 14 App Router**, custom modular CSS, GSAP animations, MongoDB persistence, and automated Nodemailer email notifications.

---

## Key Features

- **GSAP Sliced Preloader:** Architectural sliced-screen opening animation with sequential name reveal.
- **Atmospheric Visuals:** Canvas-rendered background light rays, floating particles, and custom lavender aura cursor.
- **Interactive 3D Skills Ring:** 3D CSS transform carousel with mouse dragging, touch swipe, auto-rotation, and accessible arrow-key navigation.
- **Hero Character Parallax:** High-resolution 3D character illustration with multi-axis pointer parallax.
- **Theme Switching:** Dark plum ("Midnight") and light parchment modes with zero flash of unstyled theme (FOUT).
- **Dynamic Case Studies:** Prerendered SSG project deep dives (`/work/[slug]`) for MedTrack, DocMentor, BloodConnect, Neo-Banking, EduConnect, and E-Commerce.
- **Full-Stack Contact Engine:**
  - Client-side & server-side input validation and HTML entity sanitization.
  - Invisible honeypot spam bot trap (`company_hp`).
  - Atomic true sliding-window rate limiting backed by MongoDB TTL (max 3 submissions per IP per 10-minute sliding window).
  - Reliable message persistence in MongoDB before notification attempt.
  - Automated HTML email dispatch to the portfolio owner using Nodemailer and Gmail SMTP, with visitor `Reply-To`.
- **Search Engine Optimization:** Dynamic `robots.txt`, auto-generated `sitemap.xml`, Open Graph cards, Twitter metadata, and canonical links.
- **Responsive & Accessible:** Fluid scaling from 320px mobile screens to large desktop monitors, full `prefers-reduced-motion` compliance, and visible focus indicators.

---

## Technology Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Frontend Library:** [React 18](https://react.dev/)
- **Language:** JavaScript ES6+
- **Styling:** Custom CSS (Modular design tokens, no CSS frameworks)
- **Animation & Graphics:** [GSAP 3](https://gsap.com/), HTML5 Canvas, CSS 3D Transforms
- **Database & Modeling:** [MongoDB](https://www.mongodb.com/) & [Mongoose 8](https://mongoosejs.com/)
- **Email Delivery:** [Nodemailer](https://nodemailer.com/) via Gmail SMTP
- **Hosting & Deployment:** [Vercel](https://vercel.com/) & [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

---

## Project Structure

```text
c:/Port/
├── public/                       # Static public assets
│   ├── assets/
│   │   ├── docs/                 # Career resume PDF
│   │   └── images/               # 3D character illustrations
│   ├── favicon.ico               # Portfolio icon
│   └── favicon.svg               # SVG favicon
├── src/
│   ├── app/                      # Next.js 14 App Router routes
│   │   ├── about/                # About page
│   │   ├── api/
│   │   │   ├── contact/          # POST /api/contact handler
│   │   │   └── health/           # GET /api/health database ping
│   │   ├── contact/              # Contact page
│   │   ├── project/              # Legacy route redirects
│   │   ├── resume/               # Career snapshot & printable resume
│   │   ├── work/                 # Selected work index & [slug] case studies
│   │   ├── error.js              # Global error boundary
│   │   ├── layout.js             # Root layout with fonts & metadata
│   │   ├── not-found.js          # Custom 404 page
│   │   ├── page.js               # Homepage
│   │   ├── robots.js             # Dynamic robots.txt
│   │   └── sitemap.js            # Dynamic sitemap.xml
│   ├── components/               # Modular React components
│   │   ├── animations/           # GSAP preloader, cursor, canvas rays, skills ring
│   │   ├── layout/               # Header, navbar, footer, theme scripts
│   │   ├── sections/             # Page sections (Hero, About, Work, Skills, etc.)
│   │   └── ui/                   # Contact form, crystal glass buttons
│   ├── lib/                      # Reusable utilities
│   │   ├── mailer.js             # Nodemailer configuration & email templates
│   │   ├── mongodb.js            # Mongoose connection with global caching
│   │   └── projectsData.js       # Case study database & content
│   ├── models/                   # Mongoose data models
│   │   ├── Contact.js            # Inquiries schema with emailStatus tracking
│   │   └── RateLimit.js          # Atomic true sliding-window rate limiter
│   └── styles/                   # Custom styling
│       ├── preloader.css         # Architectural preloader styles
│       └── style.css             # Main stylesheet & responsive layout tokens
├── .env.example                  # Environment variable reference template
├── DEPLOYMENT.md                 # Production deployment & configuration guide
├── jsconfig.json                 # Path aliases configuration (@/*)
├── next.config.js                # Next.js configuration & security headers
├── package.json                  # Dependencies and build scripts
└── README.md                     # Project overview and documentation
```

---

## Local Setup and Installation

### 1. Prerequisites
- **Node.js:** v18.17.0 or later
- **npm:** v9.0.0 or later
- **MongoDB:** Local Community Server running on `mongodb://127.0.0.1:27017` or a free MongoDB Atlas connection string.

### 2. Clone and Install Dependencies
```bash
git clone https://github.com/Kavi-Priya1309/midnight-atelier.git
cd midnight-atelier
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to create a local `.env.local` file:
```bash
cp .env.example .env.local
```
Fill in the configuration details in `.env.local`:
```env
# MongoDB Connection String (Atlas or Local)
MONGODB_URI=mongodb://127.0.0.1:27017/midnight_atelier

# Nodemailer / Gmail SMTP Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=465
EMAIL_SECURE=true
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=your_16_character_gmail_app_password

# Contact Form Recipient
CONTACT_TO_EMAIL=your_email@example.com

# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production
```bash
npm run build
npm run start
```

---

## API Endpoints

| Endpoint | Method | Description | Response Codes |
|---|---|---|---|
| `/api/contact` | `POST` | Validates, rate-limits, persists to MongoDB, and emails inquiries | `200` (Success), `400` (Validation), `415` (Content-Type), `429` (Rate Limit), `500` (Server) |
| `/api/health` | `GET` | Verifies database connectivity | `200` (`{ success: true, database: "connected" }`) |

---

## Production Deployment

This application is ready for deployment on **Vercel** with **MongoDB Atlas**:
1. Push this repository to GitHub.
2. Import the project into [Vercel](https://vercel.com).
3. Set the 8 production environment variables from `.env.example` in Vercel Project Settings.
4. Deploy.

For step-by-step instructions on setting up MongoDB Atlas network security and generating Gmail App Passwords, refer to [DEPLOYMENT.md](DEPLOYMENT.md).

---

## License

This project is created by **Kavi Priya Mohan** for personal portfolio and showcase purposes.
