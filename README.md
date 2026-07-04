# Janani Gamage — Portfolio (React + Vite + Tailwind CSS)

A dark, glassmorphism-style portfolio built in React, matching the brief: blue/purple
gradient accents, animated hero background, glass cards, an experience timeline, animated
skill bars, and project cards with tech badges.

## 1. Requirements

- Node.js 18+ and npm installed ([nodejs.org](https://nodejs.org))

## 2. Install & run locally

```bash
# 1. Unzip the project, then move into it
cd janani-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## 3. Project structure

```
janani-portfolio/
├── index.html            # Tailwind CDN + Google Fonts + root div
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx           # React entry point
    ├── index.css          # Glassmorphism, gradients, animations, timeline styles
    ├── App.jsx             # Assembles all sections + scroll-reveal logic
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Experience.jsx
        ├── Projects.jsx
        ├── Education.jsx
        ├── Achievements.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

## 4. Customize your content

All content is plain data at the top of each component file — no need to touch markup:

- **Hero.jsx** — name, headline, intro paragraph, resume link (`href="/resume.pdf"`)
- **Skills.jsx** — the `CATEGORIES` array (each category is a list of technology names shown as chips)
- **Experience.jsx** — the `JOBS` array
- **Projects.jsx** — the `PROJECTS` array (`featured: true` makes a card span full width)
- **Education.jsx** — the `EDUCATION` array
- **Achievements.jsx** — the `ACHIEVEMENTS` array
- **Contact.jsx** — the `CHANNELS` array (email, LinkedIn, GitHub)

## 5. Add your real photo and resume

1. Drop your resume PDF into `public/resume.pdf` (create the `public` folder if it
   doesn't exist) — the Download Resume button already points to `/resume.pdf`.
2. To swap the "JG" placeholder for a real photo, open `Hero.jsx` and replace:
   ```jsx
   <span className="font-display font-bold text-7xl grad-text">JG</span>
   ```
   with:
   ```jsx
   <img src="/profile.jpg" alt="Janani Gamage" className="w-full h-full object-cover" />
   ```
   and place `profile.jpg` in the `public` folder.

## 6. Update social links

In `Contact.jsx`, replace the placeholder LinkedIn/GitHub URLs with your real profile URLs.

## 7. Build for production

```bash
npm run build
```

This outputs static files to `dist/`, ready to deploy anywhere static (Vercel, Netlify,
GitHub Pages, Azure Static Web Apps, etc.).

### Deploy quickly with Vercel
```bash
npm i -g vercel
vercel
```

### Deploy quickly with Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

## 8. Design notes

- **Theme**: dark background (`#05050a`), electric blue (`#5b7cfa`) and violet (`#9b6bff`)
  gradient accents, driven by Tailwind config in `index.html`.
- **Glassmorphism**: `.glass` class in `index.css` (blurred, translucent cards with subtle
  borders); `.glass-hover` adds the lift + glow on hover.
- **Animations**: `.reveal` classes fade/slide sections in on scroll (via
  `IntersectionObserver` in `App.jsx`); the hero background uses floating blurred "aurora"
  blobs; skill bars animate their width in when scrolled into view.
- **Responsive**: built mobile-first with Tailwind breakpoints (`sm`, `md`, `lg`) across
  every section, including a collapsible mobile nav menu.
