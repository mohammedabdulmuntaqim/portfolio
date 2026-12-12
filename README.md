# Mohammed Abdul Muntaqim – Portfolio

React + Vite + Tailwind CSS v4 + Motion + Lucide icons.

## Run it

```bash
npm install      # first time only
npm run dev      # open http://localhost:5173
npm run build    # production build into /dist
npm run preview  # preview the production build
```

Needs Node.js 20.19+ (22 LTS recommended).

## Where to edit things

| What                         | File                              |
|------------------------------|-----------------------------------|
| Name, title, email, phone    | `src/data/profile.js`             |
| Social links                 | `src/data/socials.js`             |
| Navbar links                 | `src/data/navigation.js`          |
| Colours / fonts / theme      | `src/styles/globals.css`          |
| Profile photo                | put it in `public/images/`, then set `photo` in `profile.js` |
| Resume PDF                   | put it in `public/resume/`, the name must match `resume` in `profile.js` |
| Favicon                      | `public/favicon.svg`              |

## Folder structure

```
portfolio/
├── index.html               ← page title, SEO meta, fonts, no-flash theme script
├── vite.config.js
├── public/
│   ├── favicon.svg          ← "MA" monogram
│   ├── images/              ← profile photo + project screenshots (later)
│   └── resume/              ← your resume PDF (later)
└── src/
    ├── main.jsx             ← entry point
    ├── App.jsx              ← puts the sections together
    ├── styles/globals.css   ← Tailwind, palette, day/night tokens
    ├── data/                ← ALL your content lives here
    ├── hooks/               ← useTheme (more later: useActiveSection…)
    ├── utils/               ← small helpers (cn)
    ├── components/
    │   ├── ui/              ← Button, ThemeToggle, (Modal, Lightbox later)
    │   ├── icons/           ← brand SVG logos
    │   └── layout/          ← Navbar, Footer (Phase 2+)
    ├── sections/            ← Hero, About, Skills, Projects… (Phase 2+)
    └── assets/images/       ← images imported from code
```

## Theme colours in Tailwind

Fixed brand colours: `bg-navy`, `bg-slate-navy`, `text-sun`, `bg-offwhite`, `text-mist`.

Colours that change with day/night: `bg-bg`, `bg-surface`, `bg-surface-2`, `text-fg`,
`text-muted`, `border-line`, `bg-accent`, `text-accent-fg`, `text-highlight`.
Use these in components so both themes work without writing `dark:` everywhere.
