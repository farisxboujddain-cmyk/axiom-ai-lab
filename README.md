# AXIOM AI LAB

An independent Next.js prototype combining a SaaS-style shell with Hugging Face Transformers.js.

## Current scope
- Next.js + TypeScript + Tailwind CSS
- Browser-side sentiment analysis using `@huggingface/transformers`
- No API key, account system, payment provider, or backend required for the demo
- Model files are fetched on first use from Hugging Face; they are cached by the browser/runtime where supported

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
This is an experimental MVP, not a production SaaS. It does not yet include authentication, billing, database persistence, team workspaces, rate limiting, or production monitoring. Add those only after reviewing the architecture and deciding which services are acceptable.
