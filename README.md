# AXIOM AI LAB

An independent Next.js prototype combining a SaaS-style interface with browser-based AI experiments using Hugging Face Transformers.js.

## Stack

- Next.js 15 + React 19 + TypeScript
- Tailwind CSS v4
- Material UI (MUI) with Emotion for accessible interface components and theming
- Transformers.js for in-browser inference

## Current scope

- Browser-side English sentiment analysis
- Model assets are fetched from Hugging Face on first use and cached by the browser/runtime where supported
- MUI components are integrated through the official Next.js App Router cache provider with CSS layers enabled for Tailwind compatibility
- No API key, account system, payment provider, or backend is required for the demo

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build check

```bash
npm run build
```

## Important

This is an experimental MVP, not a production SaaS. It does not yet include authentication, billing, persistent user data, team workspaces, rate limiting, or production monitoring. Add those only after reviewing the architecture and selecting acceptable services.