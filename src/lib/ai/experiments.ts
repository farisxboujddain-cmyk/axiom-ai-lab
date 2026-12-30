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
  href: "/sentiment",
  number: "01",
  category: "TEXT CLASSIFICATION",
} as const;

export const similarityExperiment = {
  id: "semantic-similarity",
  name: "Semantic similarity",
  shortName: "Similarity Lab",
  description: "Compares the meaning of two English texts.",
  language: "English",
  task: "feature-extraction",
  runtime: "browser",
  modelId: "Xenova/all-MiniLM-L6-v2",
  status: "available",
  href: "/similarity",
  number: "02",
  category: "TEXT EMBEDDINGS",
} as const;

/**
 * Central registry for experiments exposed by AXIOM AI LAB.
 * Each entry describes a browser-side experiment and its model.
 */
export const experiments = [sentimentExperiment, similarityExperiment] as const;
