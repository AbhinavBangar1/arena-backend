import { ArenaStatus } from "@prisma/client";

export { ArenaStatus };

export interface CreateArenaInput {
  title: string;
  description: string;
  maxPlayers: number;
}

export interface ArenaFilters {
  status?: ArenaStatus;
  page?: number;
  limit?: number;
}

export interface PaginatedArenas {
  arenas: ArenaWithDetails[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ArenaWithDetails {
  id: string;
  title: string;
  description: string;
  maxPlayers: number;
  status: ArenaStatus;
  createdAt: Date;
  updatedAt: Date;
  creatorId: string;
  creator: {
    id: string;
    name: string;
    email: string;
  };
  participants: {
    id: string;
    joinedAt: Date;
    user: {
      id: string;
      name: string;
      email: string;
    };
  }[];
  _count: {
    participants: number;
  };
}
