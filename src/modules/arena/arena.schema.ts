import { z } from "zod";
import { ArenaStatus } from "@prisma/client";

export const createArenaSchema = z.object({
  title: z
    .string({ required_error: "Title is required" })
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be at most 100 characters")
    .trim(),

  description: z
    .string({ required_error: "Description is required" })
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be at most 1000 characters")
    .trim(),

  maxPlayers: z
    .number({ required_error: "Max players is required" })
    .int("Max players must be an integer")
    .min(2, "Arena must allow at least 2 players")
    .max(1000, "Arena cannot exceed 1000 players"),
});

export const listArenasSchema = z.object({
  status: z.nativeEnum(ArenaStatus).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const arenaIdSchema = z.object({
  id: z.string({ required_error: "Arena ID is required" }).uuid("Invalid arena ID format"),
});

export type CreateArenaSchema = z.infer<typeof createArenaSchema>;
export type ListArenasSchema = z.infer<typeof listArenasSchema>;
export type ArenaIdSchema = z.infer<typeof arenaIdSchema>;
