import { Request, Response, NextFunction } from "express";
import { arenaService } from "./arena.service";
import { sendSuccess } from "../../utils/response";
import { CreateArenaSchema, ListArenasSchema } from "./arena.schema";

export const arenaController = {
  async createArena(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input: CreateArenaSchema = req.body;
      const creatorId = req.user!.userId;
      const arena = await arenaService.createArena(input, creatorId);
      sendSuccess(res, "Arena created successfully", arena, 201);
    } catch (error) {
      next(error);
    }
  },

  async listArenas(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const filters: ListArenasSchema = req.query as unknown as ListArenasSchema;
      const result = await arenaService.listArenas(filters);
      sendSuccess(res, "Arenas fetched successfully", result);
    } catch (error) {
      next(error);
    }
  },

  async getArenaById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const arena = await arenaService.getArenaById(id);
      sendSuccess(res, "Arena fetched successfully", arena);
    } catch (error) {
      next(error);
    }
  },

  async joinArena(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.user!.userId;
      const participant = await arenaService.joinArena(id, userId);
      sendSuccess(res, "Successfully joined the arena", participant, 201);
    } catch (error) {
      next(error);
    }
  },
};
