# OpenClaw Landing Page

Landing page for OpenClaw - AI Agent Platform

## Overview

This is the official landing page for OpenClaw, built with:
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vercel** - Hosting & deployment

## Design Inspiration

The design draws inspiration from the Upstox Brand Guidelines with:
- Bold gradient accents (orange to red)
- Clean, modern typography
- Dark theme with high contrast
- Professional fintech aesthetic

## Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

## Deployment

### Automatic (GitHub Actions)
Every push to `main` triggers automatic deployment to Vercel.

### Manual
```bash
# Deploy to preview
./deploy.sh

# Deploy to production
./deploy.sh production

# Quick deploy
./quick-deploy.sh "your commit message"
```

## Project Structure

```
openclaw-landing/
├── app/              # Next.js app directory
│   ├── layout.tsx   # Root layout
│   ├── page.tsx     # Home page
│   └── globals.css  # Global styles
├── components/       # React components
├── lib/             # Utility functions
├── .github/         # GitHub Actions
└── public/          # Static assets
```

## Links

- **Live Site**: https://openclaw-landing.vercel.app
- **GitHub**: https://github.com/Haneef0123/openclaw-landing
- **OpenClaw**: https://github.com/openclaw/openclaw
