import { create } from 'zustand';
import type { EmulatorState, NavTab } from '../types';

interface EmulatorStore extends EmulatorState {
  activeTab: NavTab;
  setTab: (tab: NavTab) => void;
  setRunning: (v: boolean) => void;
  setPaused: (v: boolean) => void;
  togglePause: () => void;
  setMuted: (v: boolean) => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
  setCurrentGame: (id: number | null, name: string) => void;
  setFps: (fps: number) => void;
  setGamepadConnected: (v: boolean) => void;
  setFastForward: (v: boolean) => void;
}

export const useEmulatorStore = create<EmulatorStore>((set) => ({
  running: false,
  paused: false,
  muted: false,
  volume: 0.5,
  currentGameId: null,
  currentGameName: '',
  fps: 0,
  gamepadConnected: false,
  fastForward: false,
  activeTab: 'library',
  setTab: (tab) => set({ activeTab: tab }),
  setRunning: (running) => set({ running }),
  setPaused: (paused) => set({ paused }),
  togglePause: () => set((s) => ({ paused: !s.paused })),
  setMuted: (muted) => set({ muted }),
  toggleMute: () => set((s) => ({ muted: !s.muted })),
  setVolume: (volume) => set({ volume }),
  setCurrentGame: (id, name) => set({ currentGameId: id, currentGameName: name }),
  setFps: (fps) => set({ fps }),
  setGamepadConnected: (v) => set({ gamepadConnected: v }),
  setFastForward: (v) => set({ fastForward: v }),
}));
