# Personal Portfolio

[![CI](https://github.com/ManikantaPerla07/personal_portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/ManikantaPerla07/personal_portfolio/actions/workflows/ci.yml)

A modern, responsive personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion.

This portfolio showcases:

- Professional profile and introduction
- Education and training timeline
- Certifications and achievements gallery
- Project showcase with live links and source code links
- Skills section (languages, tools, soft skills)
- Contact section with email, phone, and social links

Live site: https://manikantaperla07.github.io/personal_portfolio/

## Tech Stack

- React 18
- Vite 6
- Tailwind CSS 4
- Framer Motion
- React Icons
- gh-pages (deployment)

## Features

- Fully responsive layout for desktop, tablet, and mobile
- Animated sections and transitions using Framer Motion
- Custom fullscreen navigation menu
- Project carousel with preview cards
- Downloadable CV integration
- Clean dark-themed visual design
- Automated CI checks on push and pull requests

## Project Structure

src/
- App.jsx: Main page composition
- main.jsx: React bootstrap
- index.css: Global styles and Tailwind import
- components/
	- Home.jsx
	- About.jsx
	- Education.jsx
	- Certification.jsx
	- Certificate.jsx
	- PortfolioShowcase.jsx
	- Skills.jsx
	- Contact.jsx
	- Navbar.jsx
	- Footer.jsx
	- ProfileCard.jsx
	- CustomCursor.jsx

public/
- Profile and project images
- Certification images
- CV PDF

## Getting Started

1. Clone the repository

git clone https://github.com/ManikantaPerla07/personal_portfolio.git
cd personal_portfolio

2. Install dependencies

npm install

3. Start development server

npm run dev

4. Build for production

npm run build

5. Preview production build

npm run preview

## Deployment (GitHub Pages)

This project is configured for GitHub Pages deployment.

1. Ensure homepage in package.json points to:
https://manikantaperla07.github.io/personal_portfolio/

2. Deploy

npm run deploy

This runs predeploy (build) and publishes the dist directory via gh-pages.

## Available Scripts

- npm run dev: Start local development server
- npm run build: Build the app for production
- npm run preview: Preview production build locally
- npm run lint: Run ESLint checks
- npm run predeploy: Build before deployment
- npm run deploy: Deploy to GitHub Pages

## Customization Guide

You can quickly personalize this portfolio by editing:

- src/components/Home.jsx: Hero title, social links, CV link
- src/components/About.jsx: About summary and highlights
- src/components/Education.jsx: Education and training timeline
- src/components/Certification.jsx: Certifications
- src/components/Certificate.jsx: Additional achievements
- src/components/PortfolioShowcase.jsx: Project cards, links, tags
- src/components/Skills.jsx: Technical and soft skills
- src/components/Contact.jsx: Contact information

## Contact

- Name: Perla Manikanta
- Email: perlamanikanta02@gmail.com
- GitHub: https://github.com/ManikantaPerla07
- LinkedIn: https://www.linkedin.com/in/manikanta-perla-cse/

## License

This project is licensed under the MIT License. See LICENSE for details.
