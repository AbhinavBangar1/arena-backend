import prisma from "../../config/prisma";
import { ArenaStatus } from "@prisma/client";
import { CreateArenaInput, ArenaFilters } from "./arena.types";

// Reusable select shape for arena details
const arenaSelect = {
  id: true,
  title: true,
  description: true,
  maxPlayers: true,
  status: true,
  createdAt: true,
  updatedAt: true,
  creatorId: true,
  creator: {
    select: { id: true, name: true, email: true },
  },
  participants: {
    select: {
      id: true,
      joinedAt: true,
      user: { select: { id: true, name: true, email: true } },
    },
    orderBy: { joinedAt: "asc" as const },
  },
  _count: {
    select: { participants: true },
  },
};

export const arenaRepository = {
  async create(data: CreateArenaInput & { creatorId: string }) {
    return prisma.arena.create({
      data: {
        title: data.title,
        description: data.description,
        maxPlayers: data.maxPlayers,
        creatorId: data.creatorId,
      },
      select: arenaSelect,
    });
  },

  async findMany(filters: ArenaFilters) {
    const { status, page = 1, limit = 10 } = filters;
    const skip = (page - 1) * limit;

    const where = status ? { status } : {};

    const [arenas, total] = await prisma.$transaction([
      prisma.arena.findMany({
        where,
        select: arenaSelect,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.arena.count({ where }),
    ]);

    return { arenas, total };
  },

  async findById(id: string) {
    return prisma.arena.findUnique({
      where: { id },
      select: arenaSelect,
    });
  },

  async updateStatus(id: string, status: ArenaStatus) {
    return prisma.arena.update({
      where: { id },
      data: { status },
    });
  },

  async addParticipant(arenaId: string, userId: string) {
    return prisma.arenaParticipant.create({
      data: { arenaId, userId },
      select: {
        id: true,
        joinedAt: true,
        user: { select: { id: true, name: true, email: true } },
      },
    });
  },

  async findParticipant(arenaId: string, userId: string) {
    return prisma.arenaParticipant.findUnique({
      where: { userId_arenaId: { userId, arenaId } },
    });
  },

  async countParticipants(arenaId: string) {
    return prisma.arenaParticipant.count({ where: { arenaId } });
  },
};
