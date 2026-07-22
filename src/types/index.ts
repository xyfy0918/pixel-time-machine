export interface GameMeta {
  id?: number;
  name: string;
  romData: ArrayBuffer;
  emoji: string;
  tags: string[];
  rating: number;
  playTime: number; // seconds
  lastPlayed?: number; // timestamp
  addedAt: number;
  coverGradient: string;
}

export interface SaveSlot {
  id?: number;
  gameId: number;
  slot: number; // 0-4
  state: ArrayBuffer;
  savedAt: number;
  label: string;
}

export type NavTab = 'library' | 'favorites' | 'history' | 'settings';

export interface EmulatorState {
  running: boolean;
  paused: boolean;
  muted: boolean;
  volume: number;
  currentGameId: number | null;
  currentGameName: string;
  fps: number;
  gamepadConnected: boolean;
  fastForward: boolean;
}
