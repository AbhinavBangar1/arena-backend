import { arenaRepository } from "./arena.repository";
import { CreateArenaInput, ArenaFilters, PaginatedArenas, ArenaWithDetails } from "./arena.types";
import { ArenaStatus } from "@prisma/client";
import {
  NotFoundError,
  ConflictError,
  BadRequestError,
  ForbiddenError,
} from "../../utils/error";

export const arenaService = {
  async createArena(
    input: CreateArenaInput,
    creatorId: string
  ): Promise<ArenaWithDetails> {
    const arena = await arenaRepository.create({ ...input, creatorId });
    return arena as unknown as ArenaWithDetails;
  },

  async listArenas(filters: ArenaFilters): Promise<PaginatedArenas> {
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 10;

    const { arenas, total } = await arenaRepository.findMany(filters);

    return {
      arenas: arenas as unknown as ArenaWithDetails[],
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  },

  async getArenaById(id: string): Promise<ArenaWithDetails> {
    const arena = await arenaRepository.findById(id);
    if (!arena) {
      throw new NotFoundError("Arena not found");
    }
    return arena as unknown as ArenaWithDetails;
  },

  async joinArena(arenaId: string, userId: string) {
    const arena = await arenaRepository.findById(arenaId);
    if (!arena) {
      throw new NotFoundError("Arena not found");
    }

    if (arena.status === ArenaStatus.CLOSED) {
      throw new ForbiddenError("This arena is closed and not accepting participants");
    }

    if (arena.status === ArenaStatus.FULL) {
      throw new BadRequestError("This arena is full");
    }

    // Prevent creator from joining their own arena
    if (arena.creatorId === userId) {
      throw new BadRequestError("Arena creators cannot join their own arena");
    }

    // Check if already joined
    const existingParticipant = await arenaRepository.findParticipant(arenaId, userId);
    if (existingParticipant) {
      throw new ConflictError("You have already joined this arena");
    }

    const participant = await arenaRepository.addParticipant(arenaId, userId);

    // Update arena status to FULL if max capacity is reached
    const participantCount = await arenaRepository.countParticipants(arenaId);
    if (participantCount >= arena.maxPlayers) {
      await arenaRepository.updateStatus(arenaId, ArenaStatus.FULL);
    }

    return participant;
  },
};
