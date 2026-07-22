import { emulator, NES_BUTTONS } from './EmulatorService';

// Xbox gamepad button mapping
const BUTTON_MAP: Record<number, number> = {
  0: NES_BUTTONS.A,      // A → NES A
  1: NES_BUTTONS.B,      // B → NES B
  9: NES_BUTTONS.START,  // Start → Start
  8: NES_BUTTONS.SELECT, // Back → Select
  12: NES_BUTTONS.UP,
  13: NES_BUTTONS.DOWN,
  14: NES_BUTTONS.LEFT,
  15: NES_BUTTONS.RIGHT,
};

// Turbo buttons — X = Turbo A, Y = Turbo B
const TURBO_BUTTON_MAP: Record<number, number> = {
  2: NES_BUTTONS.A,  // X → Turbo A
  3: NES_BUTTONS.B,  // Y → Turbo B
};

const DEADZONE = 0.3;

class PlayerGamepad {
  prevButtons: boolean[] = [];
  prevAxes: boolean[] = [false, false, false, false];
  turboHeld: Record<number, boolean> = {};
}

export class GamepadService {
  private players: [PlayerGamepad, PlayerGamepad] = [new PlayerGamepad(), new PlayerGamepad()];
  private turboFrame = 0;
  private _connected = false;
  private _p2Connected = false;
  private onQuickSave: (() => void) | null = null;
  private onQuickLoad: (() => void) | null = null;

  get connected() { return this._connected; }
  get p2Connected() { return this._p2Connected; }

  constructor() {
    window.addEventListener('gamepadconnected', () => { this._updateConnectionState(); });
    window.addEventListener('gamepaddisconnected', () => { this._updateConnectionState(); });
  }

  private _updateConnectionState() {
    const gamepads = navigator.getGamepads();
    this._connected = !!(gamepads[0]?.connected);
    this._p2Connected = !!(gamepads[1]?.connected);
  }

  setCallbacks(save: () => void, load: () => void) {
    this.onQuickSave = save;
    this.onQuickLoad = load;
  }

  poll() {
    const gamepads = navigator.getGamepads();
    this.turboFrame++;
    const turboPress = this.turboFrame % 4 < 2;

    // Poll P1 (gamepad index 0)
    const gp1 = gamepads[0];
    if (gp1?.connected) {
      this._connected = true;
      this._pollPlayer(gp1, 0, this.players[0], turboPress);
    } else {
      this._connected = false;
    }

    // Poll P2 (gamepad index 1)
    const gp2 = gamepads[1];
    if (gp2?.connected) {
      this._p2Connected = true;
      this._pollPlayer(gp2, 1, this.players[1], turboPress);
    } else {
      this._p2Connected = false;
    }
  }

  private _pollPlayer(gp: Gamepad, playerIdx: number, state: PlayerGamepad, turboPress: boolean) {
    // Regular buttons
    for (const [btnIdx, nesBtn] of Object.entries(BUTTON_MAP)) {
      const idx = Number(btnIdx);
      const pressed = gp.buttons[idx]?.pressed ?? false;
      const wasPressed = state.prevButtons[idx] ?? false;
      if (pressed && !wasPressed) emulator.buttonDown(playerIdx, nesBtn);
      if (!pressed && wasPressed) emulator.buttonUp(playerIdx, nesBtn);
      state.prevButtons[idx] = pressed;
    }

    // LB = quick save, RB = quick load (P1 only)
    if (playerIdx === 0) {
      const lb = gp.buttons[4]?.pressed ?? false;
      const rb = gp.buttons[5]?.pressed ?? false;
      const wasLb = state.prevButtons[4] ?? false;
      const wasRb = state.prevButtons[5] ?? false;
      if (lb && !wasLb) this.onQuickSave?.();
      if (rb && !wasRb) this.onQuickLoad?.();
      state.prevButtons[4] = lb;
      state.prevButtons[5] = rb;
    }

    // Turbo buttons (X = Turbo A, Y = Turbo B)
    for (const [btnIdx, nesBtn] of Object.entries(TURBO_BUTTON_MAP)) {
      const idx = Number(btnIdx);
      const held = gp.buttons[idx]?.pressed ?? false;
      if (held) {
        state.turboHeld[idx] = true;
        if (turboPress) emulator.buttonDown(playerIdx, nesBtn);
        else emulator.buttonUp(playerIdx, nesBtn);
      } else if (state.turboHeld[idx]) {
        state.turboHeld[idx] = false;
        emulator.buttonUp(playerIdx, nesBtn);
      }
    }

    // Left stick as directions
    const lx = gp.axes[0] ?? 0;
    const ly = gp.axes[1] ?? 0;
    const stickDirs = [
      ly < -DEADZONE,
      ly > DEADZONE,
      lx < -DEADZONE,
      lx > DEADZONE,
    ];
    const stickBtns = [NES_BUTTONS.UP, NES_BUTTONS.DOWN, NES_BUTTONS.LEFT, NES_BUTTONS.RIGHT];
    for (let i = 0; i < 4; i++) {
      if (stickDirs[i] && !state.prevAxes[i]) emulator.buttonDown(playerIdx, stickBtns[i]);
      if (!stickDirs[i] && state.prevAxes[i]) emulator.buttonUp(playerIdx, stickBtns[i]);
      state.prevAxes[i] = stickDirs[i];
    }
  }
}

export const gamepadService = new GamepadService();
