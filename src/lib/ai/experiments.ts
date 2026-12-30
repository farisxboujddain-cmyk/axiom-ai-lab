export const sentimentExperiment = {
  id: "sentiment-analysis",
  name: "Text sentiment analysis",
  shortName: "Text Lab",
  description: "Classifies English text as positive or negative.",
  language: "English",
  task: "sentiment-analysis",
  runtime: "browser",
  modelId: "Xenova/distilbert-base-uncased-finetuned-sst-2-english",
  status: "available",
} as const;

/**
 * Central registry for experiments exposed by AXIOM AI LAB.
 * Add new experiment definitions here as their runtimes become available.
 */
export const experiments = [sentimentExperiment] as const;
