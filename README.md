# Pranav Arun — Full-Stack & Cloud Developer Portfolio

[![Build Status](https://github.com/toxicbishop/Portfolio-1/actions/workflows/ci.yml/badge.svg)](https://github.com/toxicbishop/Portfolio-1/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

Source code for my space-themed personal portfolio website, built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and Three.js.

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript, Tailwind CSS
- **Backend & Languages**: Node.js, Express.js, Flask, Go, Python, Java, C, C++, Dart
- **Databases**: MySQL, PostgreSQL, MongoDB, Redis, Supabase, Firebase, SQLAlchemy, Prisma
- **AI / ML & Mobile**: PyTorch, TensorFlow, Chroma DB, Gemini AI, Jupyter, Flutter, React Native, Ionic
- **Cloud & DevOps**: AWS, AWS Lambda, Docker, Vercel, Nginx, Linux, Git, GitHub
- **Animations & 3D**: Framer Motion, Three.js

## Features

- **Space-Themed 3D UI**: Interactive starfield background with Three.js and glassmorphic sections.
- **Complete Portfolio Sections**: Hero (with Resume download), About, Skills (6 categories), Experience & Leadership, Education & Spoken Languages, Filterable Projects (21 projects with Live Demo + GitHub links, tech tags, and collaborators), Hackathons & Competitions, Certifications, and Contact (with Zod-validated email composer + social grid).
- **SEO & Static Export Ready**: Open Graph & Twitter metadata, 1200×630 preview image, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, custom 404 page, and GitHub Pages static export support.
- **Responsive Design**: Mobile navigation menu and fluid layouts across mobile, tablet, and desktop.

## Getting Started

1. **Clone the repository**:

   ```bash
   git clone https://github.com/toxicbishop/Portfolio-1.git
   ```

2. **Install dependencies**:

   ```bash
   pnpm install
   ```

3. **Run the development server**:

   ```bash
   pnpm run dev
   ```

4. **Open the site**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Notes

- Static export for GitHub Pages runs with `GITHUB_PAGES=true pnpm build` (outputs to `out/`). Note that `middleware.ts` is only active on server runtimes and does not run during static export.

## License

This project is licensed under the [MIT License](LICENSE).

&copy; 2026 Pranav Arun. All rights reserved.
