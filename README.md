# AXIOM AI LAB

An independent AXIOMTECH workspace for exploring practical AI models directly in the browser.

## Stack

- Next.js 15, React 19 and TypeScript
- Tailwind CSS v4
- Material UI (MUI) with Emotion
- Hugging Face Transformers.js for browser inference
- GitHub Actions for type, lint and production-build checks

## Experiments

- **Text sentiment analysis** at `/sentiment`: classifies English text as positive or negative using `Xenova/distilbert-base-uncased-finetuned-sst-2-english`.
- **Semantic similarity** at `/similarity`: compares the meaning of two English texts using `Xenova/all-MiniLM-L6-v2` embeddings.
- **Experiment dashboard** at `/`: central entry point listing available labs.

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

Model files are downloaded from Hugging Face when an experiment is first used. This requires an internet connection. Inference runs in the browser session; submitted text is not sent to an AXIOMTECH application backend by this prototype. Browser caching behavior depends on the runtime and browser.

These experiments are limited demonstrations. Sentiment scores and semantic-similarity values are model outputs, not guarantees or factual judgements. Model quality, supported language and runtime speed depend on the selected model and device.

## Project status

This is an experimental prototype, not a production SaaS. It does not include authentication, billing, persistent user data, team workspaces, a model-management service, rate limiting or production monitoring. The current prototype requires no paid infrastructure.
