import { Nostalgist } from 'nostalgist';
import { cheatService } from './CheatService';

export class AudioService {
  private _muted = false;
  private _volume = 0.5;

  get muted() { return this._muted; }
  set muted(v: boolean) { this._muted = v; }
  get volume() { return this._volume; }
  set volume(v: number) { this._volume = Math.max(0, Math.min(1, v)); }

  start() { /* managed by nostalgist */ }
  stop() { /* managed by nostalgist */ }
  resume() { /* managed by nostalgist */ }
}

// Nostalgist button names (index matches NES_BUTTONS values)
const BUTTON_NAMES = ['a', 'b', 'select', 'start', 'up', 'down', 'left', 'right'] as const;

export class EmulatorService {
  private nostalgist: Nostalgist | null = null;
  private canvas: HTMLCanvasElement | null = null;
  audio = new AudioService();
  private _running = false;
  private _paused = false;
  private onFrameCb: (() => void) | null = null;
  private lastFrameTime = 0;
  private frameCount = 0;
  private _fps = 0;
  private _fastForward = false;
  private fpsRafId = 0;
  private romData: Uint8Array | null = null;
  private pressedButtons: Map<string, boolean> = new Map();

  get running() { return this._running; }
  get paused() { return this._paused; }
  get fps() { return this._fps; }
  get fastForward() { return this._fastForward; }
  set fastForward(v: boolean) {
    this._fastForward = v;
    if (this.nostalgist) {
      try {
        this.nostalgist.sendCommand(v ? 'FAST_FORWARD' as any : 'FAST_FORWARD_HOLD' as any);
      } catch { /* may not be supported */ }
    }
  }

  setCanvas(canvas: HTMLCanvasElement) {
    if (this.canvas === canvas) return;
    this.canvas = canvas;
    canvas.width = 256;
    canvas.height = 240;
  }

  onFrame(cb: () => void) { this.onFrameCb = cb; }

  loadROM(data: Uint8Array) {
    this.romData = data;
  }

  async start() {
    if (this._running || !this.romData || !this.canvas) return;

    const romBlob = new Blob([new Uint8Array(this.romData)]);
    const romFile = new File([romBlob], 'game.nes', { type: 'application/octet-stream' });

    this.nostalgist = await Nostalgist.launch({
      element: this.canvas,
      core: 'fceumm',
      rom: romFile,
      retroarchConfig: {
        video_smooth: false,
        savestate_thumbnail_enable: true,
        audio_volume: 0,
        input_player2_up: 'num1',
        input_player2_down: 'num3',
        input_player2_left: 'num2',
        input_player2_right: 'num4',
        input_player2_a: 'num5',
        input_player2_b: 'num6',
        input_player2_start: 'num7',
        input_player2_select: 'num8',
      } as any,
    });

    this._running = true;
    this._paused = false;

    cheatService.setNostalgist(this.nostalgist);

    this.lastFrameTime = performance.now();
    this.frameCount = 0;
    this._startFpsCounter();

    (window as any).__NOSTALGIST__ = this.nostalgist;
  }

  private _startFpsCounter() {
    const tick = () => {
      if (!this._running) return;
      this.frameCount++;
      const now = performance.now();
      if (now - this.lastFrameTime >= 1000) {
        this._fps = this.frameCount;
        this.frameCount = 0;
        this.lastFrameTime = now;
        this.onFrameCb?.();
      }
      this.fpsRafId = requestAnimationFrame(tick);
    };
    this.fpsRafId = requestAnimationFrame(tick);
  }

  pause() { this._paused = true; this.nostalgist?.pause(); }
  resume() { this._paused = false; this.nostalgist?.resume(); }
  togglePause() { this._paused ? this.resume() : this.pause(); }

  stop() {
    this._running = false;
    this._paused = false;
    cancelAnimationFrame(this.fpsRafId);
    this.nostalgist?.exit();
    this.nostalgist = null;
  }

  buttonDown(player: number, button: number) {
    if (!this.nostalgist || button < 0 || button >= BUTTON_NAMES.length) return;
    const btnName = BUTTON_NAMES[button];
    const key = `${player}:${btnName}`;
    if (this.pressedButtons.get(key)) return;
    this.pressedButtons.set(key, true);
    if (player === 0) {
      this.nostalgist.pressDown(btnName);
    } else {
      this.nostalgist.pressDown({ button: btnName, player: player + 1 });
    }
  }

  buttonUp(player: number, button: number) {
    if (!this.nostalgist || button < 0 || button >= BUTTON_NAMES.length) return;
    const btnName = BUTTON_NAMES[button];
    const key = `${player}:${btnName}`;
    this.pressedButtons.set(key, false);
    if (player === 0) {
      this.nostalgist.pressUp(btnName);
    } else {
      this.nostalgist.pressUp({ button: btnName, player: player + 1 });
    }
  }

  async saveStateAsync(): Promise<string> {
    if (!this.nostalgist) return '';
    const { state } = await this.nostalgist.saveState();
    const arrayBuffer = await state.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return 'WASM_STATE:' + btoa(binary);
  }

  saveState(): string {
    console.warn('saveState() called synchronously - use saveStateAsync() for WASM core');
    return '';
  }

  async loadStateAsync(data: string) {
    if (!this.nostalgist) return;
    if (data.startsWith('WASM_STATE:')) {
      const base64 = data.slice('WASM_STATE:'.length);
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes]);
      await this.nostalgist.loadState(blob);
      return;
    }
    console.warn('Cannot load old jsnes save state format with WASM core');
  }

  loadState(json: string) {
    this.loadStateAsync(json).catch(e => console.error('Failed to load state:', e));
  }

  screenshot(): string | null {
    return this.canvas?.toDataURL('image/png') || null;
  }

  getEmscriptenModule(): any {
    if (!this.nostalgist) return null;
    try { return this.nostalgist.getEmscriptenModule(); } catch { return null; }
  }
}

export const emulator = new EmulatorService();

export const NES_BUTTONS = {
  A: 0,
  B: 1,
  SELECT: 2,
  START: 3,
  UP: 4,
  DOWN: 5,
  LEFT: 6,
  RIGHT: 7,
} as const;
