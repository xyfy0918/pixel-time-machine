import { create } from 'zustand';
import db from '../db/database';
import type { GameMeta } from '../types';
import { GAMES_CATALOG } from '../data/gamesCatalog';

interface LibraryStore {
  games: GameMeta[];
  searchQuery: string;
  activeTag: string;
  loading: boolean;
  setSearch: (q: string) => void;
  setActiveTag: (t: string) => void;
  loadGames: () => Promise<void>;
  preloadCatalog: () => Promise<void>;
  addGame: (game: Omit<GameMeta, 'id'>) => Promise<number>;
  updateGame: (id: number, changes: Partial<GameMeta>) => Promise<void>;
  deleteGame: (id: number) => Promise<void>;
  filteredGames: () => GameMeta[];
  recentGames: () => GameMeta[];
}

export const useLibraryStore = create<LibraryStore>((set, get) => ({
  games: [],
  searchQuery: '',
  activeTag: '全部',
  loading: false,
  setSearch: (q) => set({ searchQuery: q }),
  setActiveTag: (t) => set({ activeTag: t }),
  loadGames: async () => {
    set({ loading: true });
    const games = await db.games.toArray();
    set({ games, loading: false });
  },
  preloadCatalog: async () => {
    const existingCount = await db.games.count();
    if (existingCount > 0) return; // Already loaded

    set({ loading: true });
    const batchSize = 5;
    for (let i = 0; i < GAMES_CATALOG.length; i += batchSize) {
      const batch = GAMES_CATALOG.slice(i, i + batchSize);
      const results = await Promise.allSettled(
        batch.map(async (entry) => {
          const url = `/roms/${encodeURIComponent(entry.file)}`;
          const resp = await fetch(url);
          if (!resp.ok) return null;
          const romData = await resp.arrayBuffer();
          return {
            name: entry.name,
            romData,
            emoji: entry.emoji,
            tags: entry.tags,
            rating: entry.rating,
            playTime: 0,
            addedAt: Date.now(),
            coverGradient: entry.gradient,
          };
        })
      );
      const games = results
        .filter((r): r is PromiseFulfilledResult<GameMeta | null> => r.status === 'fulfilled')
        .map((r) => r.value)
        .filter((g): g is GameMeta => g !== null);
      if (games.length > 0) {
        await db.games.bulkAdd(games);
      }
      // Update UI progressively
      const allGames = await db.games.toArray();
      set({ games: allGames });
    }
    set({ loading: false });
  },
  addGame: async (game) => {
    const id = await db.games.add(game as GameMeta);
    await get().loadGames();
    return id as number;
  },
  updateGame: async (id, changes) => {
    await db.games.update(id, changes);
    await get().loadGames();
  },
  deleteGame: async (id) => {
    await db.games.delete(id);
    await db.saves.where('gameId').equals(id).delete();
    await get().loadGames();
  },
  filteredGames: () => {
    const { games, searchQuery, activeTag } = get();
    let filtered = games;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter((g) => g.name.toLowerCase().includes(q));
    }
    if (activeTag !== '全部') {
      filtered = filtered.filter((g) => g.tags.includes(activeTag));
    }
    return filtered;
  },
  recentGames: () => {
    const { games } = get();
    return games
      .filter((g) => g.lastPlayed)
      .sort((a, b) => (b.lastPlayed || 0) - (a.lastPlayed || 0))
      .slice(0, 10);
  },
}));
