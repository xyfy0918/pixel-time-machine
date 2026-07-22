import db from '../db/database';
import type { SaveSlot } from '../types';

export async function saveToSlot(gameId: number, slot: number, stateJson: string, label: string) {
  const encoder = new TextEncoder();
  const state = encoder.encode(stateJson).buffer as ArrayBuffer;
  const existing = await db.saves.where({ gameId, slot }).first();
  if (existing?.id) {
    await db.saves.update(existing.id, { state, savedAt: Date.now(), label });
  } else {
    await db.saves.add({ gameId, slot, state, savedAt: Date.now(), label } as SaveSlot);
  }
}

export async function loadFromSlot(gameId: number, slot: number): Promise<string | null> {
  const entry = await db.saves.where({ gameId, slot }).first();
  if (!entry) return null;
  const decoder = new TextDecoder();
  return decoder.decode(entry.state);
}

export async function getSlotsForGame(gameId: number): Promise<(SaveSlot | null)[]> {
  const saves = await db.saves.where('gameId').equals(gameId).toArray();
  const slots: (SaveSlot | null)[] = Array(5).fill(null);
  for (const s of saves) {
    if (s.slot >= 0 && s.slot < 5) slots[s.slot] = s;
  }
  return slots;
}

export async function deleteSlot(gameId: number, slot: number) {
  await db.saves.where({ gameId, slot }).delete();
}
