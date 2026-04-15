<div align="center">

# Personal Portfolio

Modern, responsive portfolio website built to showcase professional profile, projects, certifications, education, and contact details with a polished animated UI.

[![CI](https://github.com/ManikantaPerla07/personal_portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/ManikantaPerla07/personal_portfolio/actions/workflows/ci.yml)
[![Live Site](https://img.shields.io/badge/Live-Vercel-black?logo=vercel&logoColor=white)](https://personal-portfolio-two-orcin-17.vercel.app/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-Animations-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)

</div>

## Table of Contents

- [Live Demo](#live-demo)
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Available Scripts](#available-scripts)
- [Customization Guide](#customization-guide)
- [Contact](#contact)
- [License](#license)

## Live Demo

- Website: https://personal-portfolio-two-orcin-17.vercel.app/
- Repository: https://github.com/ManikantaPerla07/personal_portfolio

## Overview

This portfolio is designed to present a developer profile in a clean, modern, and recruiter-friendly format. It brings together profile highlights, education, certifications, projects, technical skills, and contact details in a single responsive single-page experience.

## Features

- Fully responsive layout for desktop, tablet, and mobile
- Animated sections and smooth transitions with Framer Motion
- Fullscreen navigation menu for a premium browsing experience
- Project showcase with preview cards and external links
- Education timeline and certification gallery
- Downloadable CV integration
- Clean dark-themed visual design with consistent spacing and typography
- Automated CI checks on push and pull requests

## Tech Stack

- React 18
- Vite 6
- Tailwind CSS 4
- Framer Motion
- React Icons
- gh-pages for deployment workflows

## Project Structure

```text
src/
  App.jsx                 # Main page composition
  main.jsx                # React bootstrap
  index.css               # Global styles and Tailwind import
  components/
    Home.jsx
    About.jsx
    Education.jsx
    Certification.jsx
    Certificate.jsx
    PortfolioShowcase.jsx
    Skills.jsx
    Contact.jsx
    Navbar.jsx
    Footer.jsx
    ProfileCard.jsx
    CustomCursor.jsx

public/
  Profile and project images
  Certification images
  CV PDF
