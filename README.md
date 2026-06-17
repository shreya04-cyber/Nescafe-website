# NESCAFÉ Cold Latte - Scroll Experience

A premium, interactive, scroll-driven landing page for NESCAFÉ Cold Latte. The site uses frame-by-frame canvas rendering to animate the cup smoothly as you scroll down the page, transitioning into elegant glassmorphic layouts and marketing sections.

## Features

- **Smooth Canvas Animation**: Preloads all 240 high-resolution frames to prevent flickering and ensure smooth interpolation.
- **Throttled Scroll Hook**: Uses `requestAnimationFrame` for stutter-free frame rendering matching display refresh rates.
- **Premium Glassmorphic UI**: Integrates clean overlays, custom typography ('Playfair Display' and 'Plus Jakarta Sans'), and coffee theme palettes.
- **Lightweight Local Server**: Powered by a zero-dependency PowerShell script (`server.ps1`).
- **Vercel Optimized**: Configured with caching headers for fast CDN delivery and clean URLs.

## Local Setup

1. Clone this repository to your local machine.
2. Open PowerShell in the project directory.
3. Run the lightweight local server:
   ```powershell
   powershell -ExecutionPolicy Bypass -File server.ps1
   ```
4. Access the site in your browser at `http://localhost:8080/`.

## Deploying on Vercel

This repository is optimized for Vercel out of the box:
1. Log in to your [Vercel Dashboard](https://vercel.com).
2. Click **New Project** and import this GitHub repository.
3. Vercel will automatically detect the static build configuration. Click **Deploy**.
4. Your site will be live on a global CDN!
