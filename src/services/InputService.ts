import { emulator, NES_BUTTONS } from './EmulatorService';

const KEY_MAP: Record<string, { player: number; button: number }> = {
  'w': { player: 0, button: NES_BUTTONS.UP },
  'W': { player: 0, button: NES_BUTTONS.UP },
  'ArrowUp': { player: 0, button: NES_BUTTONS.UP },
  's': { player: 0, button: NES_BUTTONS.DOWN },
  'S': { player: 0, button: NES_BUTTONS.DOWN },
  'ArrowDown': { player: 0, button: NES_BUTTONS.DOWN },
  'a': { player: 0, button: NES_BUTTONS.LEFT },
  'A': { player: 0, button: NES_BUTTONS.LEFT },
  'ArrowLeft': { player: 0, button: NES_BUTTONS.LEFT },
  'd': { player: 0, button: NES_BUTTONS.RIGHT },
  'D': { player: 0, button: NES_BUTTONS.RIGHT },
  'ArrowRight': { player: 0, button: NES_BUTTONS.RIGHT },
  'j': { player: 0, button: NES_BUTTONS.A },
  'J': { player: 0, button: NES_BUTTONS.A },
  'k': { player: 0, button: NES_BUTTONS.B },
  'K': { player: 0, button: NES_BUTTONS.B },
  'Enter': { player: 0, button: NES_BUTTONS.START },
  'Shift': { player: 0, button: NES_BUTTONS.SELECT },
};

// Turbo keys — hold to auto-fire at ~15Hz
const TURBO_KEY_MAP: Record<string, { player: number; button: number }> = {
  'u': { player: 0, button: NES_BUTTONS.A },
  'U': { player: 0, button: NES_BUTTONS.A },
  'i': { player: 0, button: NES_BUTTONS.B },
  'I': { player: 0, button: NES_BUTTONS.B },
};

const turboState: Record<string, boolean> = {};
let turboInterval: ReturnType<typeof setInterval> | null = null;
let turboFrame = 0;

function startTurboLoop() {
  if (turboInterval) return;
  turboFrame = 0;
  turboInterval = setInterval(() => {
    turboFrame++;
    const press = turboFrame % 2 === 0; // ~15Hz toggle at 30Hz interval
    for (const [key, mapping] of Object.entries(TURBO_KEY_MAP)) {
      const baseKey = key.toLowerCase();
      if (turboState[baseKey]) {
        if (press) emulator.buttonDown(mapping.player, mapping.button);
        else emulator.buttonUp(mapping.player, mapping.button);
      }
    }
  }, 33); // ~30Hz
}

function stopTurboLoop() {
  if (turboInterval) {
    clearInterval(turboInterval);
    turboInterval = null;
  }
  // Release all turbo buttons
  for (const [key, mapping] of Object.entries(TURBO_KEY_MAP)) {
    const baseKey = key.toLowerCase();
    if (turboState[baseKey]) {
      emulator.buttonUp(mapping.player, mapping.button);
      turboState[baseKey] = false;
    }
  }
}

export function setupKeyboard(
  onQuickSave: () => void,
  onQuickLoad: () => void,
) {
  const onDown = (e: KeyboardEvent) => {
    if (e.key === 'F5') { e.preventDefault(); onQuickSave(); return; }
    if (e.key === 'F8') { e.preventDefault(); onQuickLoad(); return; }
    // Turbo keys
    const turboMapping = TURBO_KEY_MAP[e.key];
    if (turboMapping) {
      e.preventDefault();
      turboState[e.key.toLowerCase()] = true;
      startTurboLoop();
      return;
    }
    const mapping = KEY_MAP[e.key];
    if (mapping) {
      e.preventDefault();
      emulator.buttonDown(mapping.player, mapping.button);
    }
  };
  const onUp = (e: KeyboardEvent) => {
    // Turbo keys
    const turboMapping = TURBO_KEY_MAP[e.key];
    if (turboMapping) {
      e.preventDefault();
      turboState[e.key.toLowerCase()] = false;
      emulator.buttonUp(turboMapping.player, turboMapping.button);
      // Stop loop if no turbo keys held
      if (!Object.values(turboState).some(Boolean)) stopTurboLoop();
      return;
    }
    const mapping = KEY_MAP[e.key];
    if (mapping) {
      e.preventDefault();
      emulator.buttonUp(mapping.player, mapping.button);
    }
  };
  window.addEventListener('keydown', onDown);
  window.addEventListener('keyup', onUp);
  return () => {
    window.removeEventListener('keydown', onDown);
    window.removeEventListener('keyup', onUp);
  };
}
