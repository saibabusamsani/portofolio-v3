# Samsani Saibabu - Portfolio

React 19 + TypeScript + Tailwind CSS v4 + Framer Motion, built with Vite.

## Run
```bash
npm install
cp .env.example .env   # add your EmailJS keys
npm run dev
npm run build          # type-check + production build
```

## Edit content (no component changes needed)
| What                         | File                      |
|------------------------------|---------------------------|
| Name, roles, summary, links  | `src/data/profile.ts`     |
| Skills                       | `src/data/skills.ts`      |
| Jobs, education              | `src/data/experience.ts`  |
| Projects (+ store links)     | `src/data/projects.ts`    |
| Colours, fonts, animations   | `src/index.css` (`@theme`)|

## Assets
- Resume: put your PDF at `public/resume.pdf`.
- Project screenshots: put in `public/projects/` and set `image: "/projects/x.png"` in `projects.ts`.

## Contact form
Create `.env` from `.env.example`. Variables are read from `import.meta.env`. Rotate any keys that were committed earlier.
