# Kyla Lagumbay — Interactive Developer Portfolio

A dark-themed interactive developer portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **React Three Fiber**.

## Features
- **Percentage Preloader** (`000` → `100`) with vertical curtain reveal
- **Floating Glassmorphic Navbar** with active section tracking and availability indicator
- **Interactive Hero Portrait** with cursor-tracking graphite sketch reveal and click-to-lock mode
- **About & Highlights (`01`)** with Bento stats, interactive Resume/CV modal, timeline deck, and a draggable/flippable **3D Lanyard ID Card**
- **Featured Case Study (`02`)** showcasing **HydroMonitor — IoT-Based Micro-Hydropower Monitoring System** with interactive case study modal
- **Filterable Tech Stack (`03`)** & **Capabilities (`04`)** with cursor-tracked glow cards
- **Interactive Contact & Collaboration Pass (`05`)** with tearable ticket stub, one-click email copy, and real Gmail inquiry delivery

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your preferred mail provider (Web3Forms, EmailJS, or Gmail SMTP):
   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment (Vercel)
1. Push this repository to GitHub.
2. Import the repository at [vercel.com](https://vercel.com).
3. Add your environment variables (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` and `NEXT_PUBLIC_CONTACT_RECIPIENT`) in Vercel Project Settings → Environment Variables.
4. Click **Deploy**.
