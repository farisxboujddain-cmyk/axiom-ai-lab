# AXIOM AI LAB

An independent AXIOMTECH experiment for exploring practical AI models in the browser. The current MVP combines a polished workspace interface with an English sentiment-analysis model powered by Hugging Face Transformers.js.

## Stack

- Next.js 15, React 19 and TypeScript
- Tailwind CSS v4
- Material UI (MUI) with Emotion
- Hugging Face Transformers.js for browser inference
- GitHub Actions for type, lint and production-build checks

## Current features

- English sentiment analysis using `Xenova/distilbert-base-uncased-finetuned-sst-2-english`
- In-browser inference; submitted text is processed by the browser runtime, not an AXIOMTECH application backend
- Example inputs, reset action, loading/error feedback and confidence-score display
- Responsive interface for desktop and mobile
- No account, API key, payment provider or application backend required

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

The same checks run in GitHub Actions on pushes and pull requests to `main`.

## Model and privacy notes

The model files are downloaded from Hugging Face when the model is first used. This requires an internet connection. After loading, inference runs in the browser session. Browser caching behavior depends on the runtime and browser.

This demo is not a general-purpose private AI service: the model is an English sentiment classifier, and its scores are estimates rather than guarantees about human interpretation.

## Project status

This is an experimental MVP, not a production SaaS. It does not yet include authentication, billing, persistent user data, team workspaces, a model-management service, rate limiting or production monitoring. These should be designed and reviewed separately before implementation. No paid infrastructure is required by the current prototype.
