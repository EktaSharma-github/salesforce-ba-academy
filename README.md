# TrailBA — Salesforce Business Analyst Academy

An interactive, self-paced web app for learning the Salesforce Business Analyst role and preparing for the **Salesforce Certified Business Analyst** exam.

**Live site:** https://salesforce-ba-academy.vercel.app/ (mirror: https://ektasharma-github.github.io/salesforce-ba-academy/)

## Features

- **Dashboard**: tracks your progress, XP, completed modules and best exam score.
- **Curriculum**: six modules with learning objectives, key points and common BA pitfalls:
  1. Customer Discovery & Stakeholder Alignment
  2. Salesforce Platform & Data Model for BAs
  3. Business Process Mapping (UPN)
  4. Requirements & User Stories
  5. Automation & Solution Design (Clicks vs. Code)
  6. User Acceptance Testing (UAT) & Go-Live
- **User Story Lab**: practise writing and critiquing user stories against the INVEST framework, using realistic Salesforce scenarios such as lead auto-assignment, discount approvals and case escalation.
- **Data Model & Flow**: an interactive explorer for Salesforce's core standard objects (API names, key fields, relationships and the discovery questions to ask), plus a Clicks-vs-Code Solution Advisor.
- **Exam Prep**: scenario-based practice questions with scoring and explanations.

Your progress is saved in your browser's `localStorage`. There's no account or backend.

## Tech stack

- [React 18](https://react.dev/) + TypeScript
- [Vite 5](https://vitejs.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/) icons

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173/).

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload      |
| `npm run build`   | Type-check and build to `dist/`           |
| `npm run preview` | Serve the production build locally        |

## Project structure

```
src/
├── App.tsx              # App shell, navigation and progress state
├── components/          # One view per tab (Dashboard, Curriculum, Story Lab, …)
├── data/
│   ├── curriculum.ts    # Module and section content
│   └── labs.ts          # User Story Lab scenarios
├── types.ts             # Shared TypeScript types
└── index.css            # Tailwind entry point
```

To add or edit learning content, update the files in `src/data/`. No component changes are needed.

## Deployment

Every push to `main` deploys the site to two places automatically:

- **Vercel**: the Vercel project is connected to this GitHub repository. Pushes to `main` go to production, and every other branch or pull request gets its own preview URL.
- **GitHub Pages**: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and publishes the site. You can also trigger it by hand from the repository's **Actions** tab.

GitHub Pages serves the site from the `/salesforce-ba-academy/` sub-path, while Vercel serves it from `/`. `vite.config.ts` picks the right base path from the `GITHUB_PAGES` environment variable, which only the Pages workflow sets. If you rename the repository, update the path in `vite.config.ts` to match.

## Disclaimer

This is an independent study resource. It is not affiliated with, endorsed by, or sponsored by Salesforce, Inc. Salesforce and Trailhead are trademarks of Salesforce, Inc.
