# Samsani Saibabu - Portfolio

React 19 + TypeScript + Tailwind CSS v4 + Framer Motion, built with Vite.

## Run
```bash
npm install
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
Messages go to the email in `src/data/profile.ts` through [FormSubmit](https://formsubmit.co). No keys or `.env` needed.
**One-time step:** after deploying, send a test message, then click the activation link FormSubmit emails you.

## Project logos
Replace `reach.png`, `loan.png` and `healthcare.png` in `public/projects/` (square PNGs, about 512×512).
