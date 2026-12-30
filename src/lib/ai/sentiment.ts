import { pipeline } from "@huggingface/transformers";
import { sentimentExperiment } from "@/lib/ai/experiments";

export type Classification = {
  label: string;
  score: number;
};

type SentimentPipeline = (text: string) => Promise<Classification[]>;

let pipelinePromise: Promise<SentimentPipeline> | null = null;

async function getSentimentPipeline(): Promise<SentimentPipeline> {
  pipelinePromise ??= pipeline(
    sentimentExperiment.task,
    sentimentExperiment.modelId,
  ) as unknown as Promise<SentimentPipeline>;

  try {
    return await pipelinePromise;
  } catch (error) {
    pipelinePromise = null;
    throw error;
  }
}

/**
 * Runs sentiment inference in the user's browser.
 * Model assets are fetched on demand and inference runs client-side.
 */
export async function analyzeSentiment(text: string): Promise<Classification[]> {
  const normalizedText = text.trim();

  if (!normalizedText) {
    throw new Error("Enter some text before running sentiment analysis.");
  }

  const classifier = await getSentimentPipeline();
  const output = await classifier(normalizedText);

  if (!Array.isArray(output) || output.length === 0) {
    throw new Error("The model returned no result. Please try another sentence.");
  }

  return output;
}
