import { z } from "zod";

export const qnaApiResponseSchema = z.object({
  answer: z.string().min(1),
  provider: z.enum(["deterministic", "openai"]),
  confidence: z.enum(["low", "medium", "high"]),
  support: z.enum(["supplied-context", "unsupported"]),
  sourceRefIds: z.array(z.string()),
  evidenceIds: z.array(z.string()),
  cacheStatus: z.enum(["hit", "miss"]),
  caveat: z.string().optional(),
  warning: z.string().optional()
});

export type QnaApiResponse = z.infer<typeof qnaApiResponseSchema>;
