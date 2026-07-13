# Fullstack Developer Portfolio

A modern, responsive portfolio website built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**.

## Features

- Hero section with professional profile photo
- About section with quick facts
- Work experience timeline
- Education cards
- Skills & technologies grid
- Featured projects with images
- Contact form with social links
- Fully responsive mobile-first design
- Dark theme with glassmorphism effects

## Getting Started

### Prerequisites

Install [Node.js](https://nodejs.org/) (v18 or later).

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Customize Your Portfolio

Edit `src/data/portfolio.ts` to update:

- Personal info (name, email, social links)
- Work experience
- Education
- Skills
- Projects

Replace `public/profile.jpg` with your own professional headshot.

## Tech Stack

- [Next.js 15](https://nextjs.org/) — App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) — Icons

## Project Structure

```
src/
├── app/           # Next.js App Router pages
├── components/    # React components
└── data/          # Portfolio content (edit this!)
public/
└── profile.jpg    # Your profile photo
```
