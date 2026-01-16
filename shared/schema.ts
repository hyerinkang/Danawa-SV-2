import { z } from "zod";

export const nationSchema = z.enum(["domestic", "export"]);
export type Nation = z.infer<typeof nationSchema>;

export const radarModelSchema = z.object({
  id: z.string(),
  modelName: z.string(),
  manufacturer: z.string().optional(),
  nation: nationSchema,
  month: z.string(),
  sales: z.number(),
  prevSales: z.number(),
  momAbs: z.number(),
  momPct: z.number(),
  rank: z.number(),
  prevRank: z.number().nullable(),
  rankChange: z.number().nullable(),
  score: z.number(),
  danawaUrl: z.string(),
});

export type RadarModel = z.infer<typeof radarModelSchema>;

export const radarQuerySchema = z.object({
  month: z.string().optional(),
  nation: nationSchema.optional(),
  minSales: z.number().optional(),
  excludeNew: z.boolean().optional(),
});

export type RadarQuery = z.infer<typeof radarQuerySchema>;

export const radarResponseSchema = z.object({
  models: z.array(radarModelSchema),
  month: z.string(),
  nation: nationSchema,
  lastUpdated: z.string().optional(),
});

export type RadarResponse = z.infer<typeof radarResponseSchema>;

export const users = undefined;
export type InsertUser = { username: string; password: string };
export type User = { id: string; username: string; password: string };
