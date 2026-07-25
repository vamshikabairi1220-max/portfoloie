# Bairi Vamshika — Developer Portfolio

A production-ready, dark-mode personal portfolio website built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

---

## 🚀 Live Sections

| Section | Description |
|---|---|
| **Hero** | Full-screen intro with animated background, CTA buttons, and social links |
| **About** | Bio, Education, and Certifications cards |
| **Skills** | Colour-coded tech skill badges |
| **Projects** | Responsive card grid with tech tags, GitHub & Live Demo links |
| **Contact** | Validated contact form + social link grid |

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4 + custom CSS variables
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Inter (via `next/font/google`)

---

## 📦 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run Locally

```bash
# 1. Clone / navigate to the project
cd portfololio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Build for Production

```bash
npm run build
npm start
```

---

## ☁️ Deploy to Vercel

### Option 1 — Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option 2 — GitHub Integration (Recommended)

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **New Project**.
3. Import the repository.
4. Vercel auto-detects Next.js — click **Deploy**.
5. Done! Your portfolio is live. 🎉

---

## ✏️ Customising Your Data

All personal content is in one file:

```
data/portfolio.ts
```

Update:
- `personalInfo` — name, role, email, GitHub, LinkedIn, phone, bio
- `skills` — add/remove skills and categories
- `certifications` — list of certifications
- `projects` — add real GitHub URLs and live demo links

---

## 📁 Project Structure

```
portfololio/
├── app/
│   ├── globals.css        # Design system (colours, glass cards, animations)
│   ├── layout.tsx         # Root layout + SEO metadata
│   └── page.tsx           # Main page
├── components/
│   ├── Navbar.tsx         # Sticky nav + mobile hamburger
│   ├── Hero.tsx           # Hero section
│   ├── About.tsx          # About + Skills sections
│   ├── Projects.tsx       # Project cards grid
│   ├── Contact.tsx        # Contact form + socials
│   └── Footer.tsx         # Footer
├── data/
│   └── portfolio.ts       # ← Edit YOUR data here
├── public/                # Static assets (add resume.pdf here)
└── README.md
```

---

## 📄 Adding Your Resume

Place your resume PDF at:

```
public/resume.pdf
```

The **Resume** button in the Hero section will automatically download it.

---

## 📝 License

MIT — free to use and customise.
