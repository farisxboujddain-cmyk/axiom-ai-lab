import { pipeline } from "@huggingface/transformers";
import { experiments } from "@/lib/ai/experiments";

type Embedding = { data: ArrayLike<number> };
type FeatureExtractor = (
  text: string,
  options: { pooling: "mean"; normalize: true },
) => Promise<Embedding>;

let extractorPromise: Promise<FeatureExtractor> | null = null;

async function getExtractor(): Promise<FeatureExtractor> {
  const experiment = experiments.find((item) => item.id === "semantic-similarity");
  if (!experiment) throw new Error("The semantic similarity experiment is not registered.");

  extractorPromise ??= pipeline(
    "feature-extraction",
    experiment.modelId,
  ) as unknown as Promise<FeatureExtractor>;

  try {
    return await extractorPromise;
  } catch (error) {
    extractorPromise = null;
    throw error;
  }
}

/** Compares two texts using cosine similarity between browser-generated embeddings. */
export async function compareTexts(firstText: string, secondText: string): Promise<number> {
  const first = firstText.trim();
  const second = secondText.trim();

  if (!first || !second) {
    throw new Error("Enter both texts before comparing them.");
  }

  const extractor = await getExtractor();
  const [firstEmbedding, secondEmbedding] = await Promise.all([
    extractor(first, { pooling: "mean", normalize: true }),
    extractor(second, { pooling: "mean", normalize: true }),
  ]);

  const a = firstEmbedding.data;
  const b = secondEmbedding.data;
  if (a.length === 0 || a.length !== b.length) {
    throw new Error("The model returned incompatible embeddings. Please try again.");
  }

  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let index = 0; index < a.length; index += 1) {
    const valueA = Number(a[index]);
    const valueB = Number(b[index]);
    dot += valueA * valueB;
    normA += valueA * valueA;
    normB += valueB * valueB;
  }

  if (normA === 0 || normB === 0) {
    throw new Error("The model returned an empty embedding. Please try again.");
  }

  return Math.max(-1, Math.min(1, dot / (Math.sqrt(normA) * Math.sqrt(normB))));
}
