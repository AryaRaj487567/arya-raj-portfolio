# Arya Raj — Developer Portfolio

Recruiter-focused developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Project Structure

- `src/config/portfolio.js` — Central profile info, availability flag, external links, resume status, and contact endpoint.
- `src/data/` — Modular data files for `projects.js`, `skills.js`, `experience.js`, `codingStats.js`, and `achievements.js`.
- `src/components/` — Reusable UI sections (`Hero`, `About`, `Skills`, `Projects`, `ProjectModal`, `ProjectVisual`, `Experience`, `CodingProfiles`, `Achievements`, `Education`, `ResumeSection`, `Contact`, `Navbar`, `Footer`).

## Local Setup

```bash
npm install
npm run dev
```

To test the production bundle locally:

```bash
npm run build
npm run preview
```

## Configuration Checklist

1. **Profile & Coding Links**: Copy `.env.example` to `.env.local` (or set variables in Vercel) to configure `VITE_LINKEDIN_URL`, `VITE_LEETCODE_URL`, `VITE_CODEFORCES_URL`, `VITE_CODECHEF_URL`, and `VITE_CONTACT_EMAIL`.
2. **Project Links**: Set `VITE_PROJECT_*_REPO` and `VITE_PROJECT_*_DEMO` in `.env.local` or directly in `src/data/projects.js`.
3. **Experience Verification**: Update `src/data/experience.js` once VertexLearn designation, organization name, and dates are finalized (`isPendingVerification: false`).
4. **Availability Indicator**: Keep `VITE_AVAILABILITY_ENABLED=false` unless actively claiming availability for roles.
5. **Resume PDF**: Place your PDF at `public/resume.pdf` and set `VITE_RESUME_AVAILABLE=true` and `VITE_RESUME_UPDATED` (e.g. `December 2026`).
6. **Contact Form**: Set `VITE_CONTACT_ENDPOINT` to a Formspree, Web3Forms, or custom backend POST endpoint. Without it, the form honestly notifies visitors that the endpoint is pending configuration.

## Deployment (Vercel)

1. Push this directory to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite via `vercel.json` (`npm run build` -> `dist`).
4. Add any `VITE_*` environment variables in **Project Settings → Environment Variables** and deploy.
