import Dexie, { type EntityTable } from 'dexie';
import type { GameMeta, SaveSlot } from '../types';

const db = new Dexie('PixelTimeMachine') as Dexie & {
  games: EntityTable<GameMeta, 'id'>;
  saves: EntityTable<SaveSlot, 'id'>;
};

db.version(1).stores({
  games: '++id, name, lastPlayed',
  saves: '++id, gameId, slot, [gameId+slot]',
});

export default db;
