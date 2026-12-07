# Muzammil Raza — Developer Portfolio

Personal engineering portfolio for **Muzammil Raza (`ceccoder`)**, built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**, deployed automatically to **GitHub Pages** via GitHub Actions.

**Live Site:** [ceccoder.github.io/PORTFOLIO](https://ceccoder.github.io/PORTFOLIO/)

---

## Overview

A minimal, content-first developer portfolio designed to mirror my GitHub and LinkedIn technical identity:

- **Featured Projects:** Filterable engineering cards for [NAVIA](https://github.com/ceccoder/NAVIA), [ClassPulse](https://github.com/ceccoder/ClassPulse), [Hackathon Alert System](https://github.com/ceccoder/hackathon-alert-system), and [StudyMentor AI](https://github.com/ceccoder/StudyMentor-AI) with architecture highlights, test status, and live links.
- **Open Source:** CNCF Meshery contribution ([PR #25100](https://github.com/meshery/meshery/pull/25100)).
- **Achievements & Technical Stack:** Vishwakarma Award Phase 3 (IIT Indore), NAVKRITI 1st Place, Google Student Ambassador (Phase 1 → Phase 2), and Oracle OCI AI Foundations Associate.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide React
- **Build Tool:** Vite 6
- **Deployment:** GitHub Actions → GitHub Pages (also compatible with Vercel zero-config deployment)

---

## Local Development

```bash
git clone https://github.com/ceccoder/PORTFOLIO.git
cd PORTFOLIO
npm install
npm run dev
```

Build and type-check for production:

```bash
npm run build
npm run preview
```

---

## Deployment

Pushes to `main` automatically run `.github/workflows/deploy.yml`, which executes `npm ci`, runs TypeScript checks + `vite build` (with `base: '/PORTFOLIO/'`), and deploys `./dist` to GitHub Pages.

---

## License

This project is licensed under the [MIT License](LICENSE).
