import { useEffect, useRef, useState, useCallback } from 'react';
import { useEmulatorStore } from './stores/useEmulatorStore';
import { useLibraryStore } from './stores/useLibraryStore';
import { emulator } from './services/EmulatorService';
import { gamepadService } from './services/GamepadService';
import { setupKeyboard } from './services/InputService';
import { saveToSlot, loadFromSlot, getSlotsForGame } from './services/SaveService';
import { cheatService } from './services/CheatService';
import type { Cheat, PresetCheat } from './services/CheatService';
import db from './db/database';
import type { GameMeta, SaveSlot, NavTab } from './types';

const TAGS = ['全部', '动作', '冒险', '射击', '益智', '体育', 'RPG', '格斗'];
const GRADIENTS = [
  'linear-gradient(135deg, #88ccff, #4488cc)',
  'linear-gradient(135deg, #66cc66, #338833)',
  'linear-gradient(135deg, #ffcc66, #cc8833)',
  'linear-gradient(135deg, #ff8866, #cc4433)',
  'linear-gradient(135deg, #aa88cc, #664488)',
  'linear-gradient(135deg, #88aacc, #446688)',
  'linear-gradient(135deg, #ccaa66, #886633)',
  'linear-gradient(135deg, #aabb88, #667744)',
  'linear-gradient(135deg, #ff9988, #cc5544)',
  'linear-gradient(135deg, #99aa99, #556655)',
];
const EMOJIS = ['🍄', '🔫', '🦆', '🏎️', '🥷', '🐉', '⚽', '🧊', '🎰', '👊', '🐢', '🎮', '⚔️', '🏀', '🎯'];

function formatTime(s: number): string {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (h > 0) return `${h}h${m}m`;
  return `${m}m`;
}

function formatDate(ts: number): string {
  const d = new Date(ts);
  const now = new Date();
  const diff = now.getTime() - ts;
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
  if (diff < 172800000) return '昨天';
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export default function App() {
  const store = useEmulatorStore();
  const lib = useLibraryStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasCbRef = useCallback((node: HTMLCanvasElement | null) => {
    canvasRef.current = node;
    if (node) emulator.setCanvas(node);
  }, []);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [slots, setSlots] = useState<(SaveSlot | null)[]>(Array(5).fill(null));
  const [quickSlot] = useState(0);
  const playTimeRef = useRef<number>(0);
  const playTimeIntervalRef = useRef<ReturnType<typeof setInterval>>(undefined);
  const [cheatOpen, setCheatOpen] = useState(false);
  const [cheatCode, setCheatCode] = useState('');
  const [cheats, setCheats] = useState<Cheat[]>([]);
  const [presets, setPresets] = useState<PresetCheat[]>([]);
  const turboARef = useRef<ReturnType<typeof setInterval> | null>(null);
  const turboBRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Load library on mount
  useEffect(() => {
    lib.loadGames().then(() => lib.preloadCatalog());
  }, []);

  // Setup canvas — callback ref handles all canvas binding
  // No separate useEffect needed since canvasCbRef fires on mount and DOM changes

  // Setup keyboard
  useEffect(() => {
    const cleanup = setupKeyboard(
      () => quickSave(),
      () => quickLoad(),
    );
    return cleanup;
  }, [store.currentGameId]);

  // Setup gamepad polling
  useEffect(() => {
    gamepadService.setCallbacks(
      () => quickSave(),
      () => quickLoad(),
    );
    emulator.onFrame(() => {
      gamepadService.poll();
      store.setGamepadConnected(gamepadService.connected);
    });
  }, [store.currentGameId]);

  // Play time tracking
  useEffect(() => {
    if (store.running && !store.paused && store.currentGameId) {
      playTimeIntervalRef.current = setInterval(() => {
        playTimeRef.current += 1;
      }, 1000);
    }
    return () => clearInterval(playTimeIntervalRef.current);
  }, [store.running, store.paused, store.currentGameId]);

  // Load slots when game changes
  useEffect(() => {
    if (store.currentGameId) {
      getSlotsForGame(store.currentGameId).then(setSlots);
    }
  }, [store.currentGameId]);

  const loadAndStartROM = useCallback(async (romData: ArrayBuffer, name: string, gameId?: number) => {
    emulator.stop();
    const data = new Uint8Array(romData);
    emulator.loadROM(data);
    await emulator.start();
    store.setRunning(true);
    store.setPaused(false);
    store.setCurrentGame(gameId || null, name);
    playTimeRef.current = 0;

    // Update last played
    if (gameId) {
      await lib.updateGame(gameId, { lastPlayed: Date.now() });
      getSlotsForGame(gameId).then(setSlots);
    }
  }, []);

  const handleFileLoad = useCallback(async (file: File) => {
    if (!file.name.endsWith('.nes')) {
      alert('请选择 .nes 文件');
      return;
    }
    const romData = await file.arrayBuffer();
    const name = file.name.replace('.nes', '');

    // Check if game exists
    const existing = (await db.games.where('name').equals(name).first());
    if (existing?.id) {
      loadAndStartROM(romData, name, existing.id);
    } else {
      const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      const gradient = GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)];
      const id = await lib.addGame({
        name,
        romData,
        emoji,
        tags: ['动作'],
        rating: 4,
        playTime: 0,
        lastPlayed: Date.now(),
        addedAt: Date.now(),
        coverGradient: gradient,
      });
      loadAndStartROM(romData, name, id);
    }
  }, [loadAndStartROM]);

  const playGame = useCallback(async (game: GameMeta) => {
    loadAndStartROM(game.romData, game.name, game.id);
  }, [loadAndStartROM]);

  const quickSave = useCallback(async () => {
    if (!store.currentGameId || !emulator.running) return;
    const state = await emulator.saveStateAsync();
    await saveToSlot(store.currentGameId, quickSlot, state, `快速存档`);
    getSlotsForGame(store.currentGameId).then(setSlots);
  }, [store.currentGameId, quickSlot]);

  const quickLoad = useCallback(async () => {
    if (!store.currentGameId) return;
    const state = await loadFromSlot(store.currentGameId, quickSlot);
    if (state) await emulator.loadStateAsync(state);
  }, [store.currentGameId, quickSlot]);

  const handleSaveSlot = useCallback(async (slot: number) => {
    if (!store.currentGameId || !emulator.running) return;
    const state = await emulator.saveStateAsync();
    await saveToSlot(store.currentGameId, slot, state, `存档 ${slot + 1}`);
    getSlotsForGame(store.currentGameId).then(setSlots);
  }, [store.currentGameId]);

  const handleLoadSlot = useCallback(async (slot: number) => {
    if (!store.currentGameId) return;
    const state = await loadFromSlot(store.currentGameId, slot);
    if (state) await emulator.loadStateAsync(state);
  }, [store.currentGameId]);

  const handleScreenshot = useCallback(() => {
    const url = emulator.screenshot();
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = `${store.currentGameName || 'screenshot'}.png`;
    a.click();
  }, [store.currentGameName]);

  // Drag and drop
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => setDragging(false), []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileLoad(file);
  }, [handleFileLoad]);

  // Sync mute/volume
  useEffect(() => {
    emulator.audio.muted = store.muted;
    emulator.audio.volume = store.volume;
  }, [store.muted, store.volume]);

  useEffect(() => {
    emulator.fastForward = store.fastForward;
  }, [store.fastForward]);

  const totalGames = lib.games.length;
  const totalPlayTime = lib.games.reduce((a, g) => a + g.playTime, 0);
  const totalSaves = slots.filter(Boolean).length;
  const recentGames = lib.recentGames();
  const filteredGames = lib.filteredGames();

  const handleFullscreen = useCallback(() => {
    const el = document.querySelector('.game-screen');
    if (el) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        el.requestFullscreen();
      }
    }
  }, []);

  // Virtual gamepad touch handlers
  const touchButton = useCallback((button: number, down: boolean) => {
    if (down) emulator.buttonDown(0, button);
    else emulator.buttonUp(0, button);
  }, []);

  // Turbo handlers (~15Hz toggle)
  const turboStart = useCallback((button: number, ref: React.MutableRefObject<ReturnType<typeof setInterval> | null>) => {
    if (ref.current) return;
    emulator.buttonDown(0, button);
    let pressed = true;
    ref.current = setInterval(() => {
      if (pressed) emulator.buttonUp(0, button);
      else emulator.buttonDown(0, button);
      pressed = !pressed;
    }, 33); // ~15Hz
  }, []);

  const turboStop = useCallback((button: number, ref: React.MutableRefObject<ReturnType<typeof setInterval> | null>) => {
    if (ref.current) {
      clearInterval(ref.current);
      ref.current = null;
    }
    emulator.buttonUp(0, button);
  }, []);

  // Cheat functions
  const handleAddCheat = useCallback((code: string, label?: string, preset?: any) => {
    const c = code.trim();
    if (!c) return;
    const ok = cheatService.addCheat(c, label, preset);
    if (ok) {
      setCheats([...cheatService.cheats]);
      setCheatCode('');
    } else {
      alert('无效的金手指代码');
    }
  }, []);

  const handleToggleCheat = useCallback((code: string) => {
    cheatService.toggleCheat(code);
    setCheats([...cheatService.cheats]);
  }, []);

  const handleRemoveCheat = useCallback((code: string) => {
    cheatService.removeCheat(code);
    setCheats([...cheatService.cheats]);
  }, []);

  // Update presets when game changes
  useEffect(() => {
    if (store.currentGameName) {
      setPresets(cheatService.getPresetsForGame(store.currentGameName));
    } else {
      setPresets([]);
    }
    cheatService.clearAll();
    setCheats([]);
  }, [store.currentGameName]);

  return (
    <div
      className={store.running ? 'app-playing' : ''}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {dragging && (
        <div className="drop-overlay">
          <div className="drop-overlay-inner">
            <p>🎮 放开以加载 ROM</p>
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".nes"
        style={{ display: 'none' }}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFileLoad(f);
          e.target.value = '';
        }}
      />

      {/* Header */}
      <header className="header">
        <div className="logo">
          <div className="logo-icon">🎮</div>
          <div>
            <div className="logo-text">像素时光机</div>
            <div className="logo-sub">PIXEL TIME MACHINE</div>
          </div>
        </div>
        <nav className="nav">
          {(['library', 'favorites', 'history', 'settings'] as NavTab[]).map((tab) => (
            <div
              key={tab}
              className={`nav-item ${store.activeTab === tab ? 'active' : ''}`}
              onClick={() => store.setTab(tab)}
            >
              {{ library: '游戏库', favorites: '收藏', history: '历史', settings: '设置' }[tab]}
            </div>
          ))}
        </nav>
        <div className="header-actions">
          <div className="gamepad-status" title={store.gamepadConnected ? 'Xbox 手柄已连接' : '未检测到手柄，请按任意键激活'}>
            <div className={`gamepad-dot ${store.gamepadConnected ? 'connected' : ''}`} />
            {store.gamepadConnected ? '🎮 已连接' : '🎮 未连接'}
          </div>
          <div className="search-box">
            <span>🔍</span>
            <input
              type="text"
              placeholder="搜索游戏..."
              value={lib.searchQuery}
              onChange={(e) => lib.setSearch(e.target.value)}
            />
          </div>
          <button className="btn-upload" onClick={() => fileInputRef.current?.click()}>
            📁 加载ROM
          </button>
        </div>
      </header>

      {/* Banner */}
      <div className="banner">
        <div className="banner-inner">
          <div className="banner-text">
            <h2>🕹️ 欢迎回到 8-BIT 时代！</h2>
            <p>拖拽 .nes 文件到游戏画面，或点击「加载ROM」开始游玩</p>
          </div>
          <div className="banner-mascot">🍄</div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stat-item">
          <div className="stat-icon">🎮</div>
          <div>
            <div className="stat-value">{totalGames}</div>
            <div className="stat-label">游戏总数</div>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">⏱️</div>
          <div>
            <div className="stat-value">{formatTime(totalPlayTime)}</div>
            <div className="stat-label">游玩时长</div>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">💾</div>
          <div>
            <div className="stat-value">{totalSaves}</div>
            <div className="stat-label">存档数</div>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">📊</div>
          <div>
            <div className="stat-value">{store.running ? `${store.fps || '—'}` : '—'}</div>
            <div className="stat-label">FPS</div>
          </div>
        </div>
      </div>

      {/* Recently played */}
      {recentGames.length > 0 && (
        <section className="section-wrap">
          <div className="section-header">
            <div className="section-title"><div className="dot" /> 最近游玩</div>
          </div>
          <div className="recent-list">
            {recentGames.map((g) => (
              <div key={g.id} className="recent-item" onClick={() => playGame(g)}>
                <div className="recent-icon">{g.emoji}</div>
                <div className="recent-info">
                  <div className="name">{g.name}</div>
                  <div className="time">{g.lastPlayed ? formatDate(g.lastPlayed) : ''} · {formatTime(g.playTime)}</div>
                  <div className="progress">
                    <div className="progress-bar" style={{ width: `${Math.min(100, (g.playTime / 36000) * 100)}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main: Game Screen + Side Panel */}
      <main className="main-content">
        <div>
          <div className="game-screen">
            {store.running ? (
              <canvas ref={canvasCbRef} />
            ) : (
              <>
                <canvas ref={canvasCbRef} style={{ display: 'none' }} />
                <div className="game-placeholder">
                  <div className="pixel-art">🎮</div>
                  <p>选择游戏开始</p>
                  <p className="hint">或拖拽 .nes 文件到此处</p>
                </div>
              </>
            )}
          </div>
          <div className="game-controls-bar">
            <button
              className={`ctrl-btn ${store.paused ? 'active' : ''}`}
              onClick={() => { store.togglePause(); emulator.togglePause(); }}
            >
              {store.paused ? '▶ 继续' : '⏸ 暂停'}
            </button>
            <button
              className={`ctrl-btn ${store.muted ? 'active' : ''}`}
              onClick={() => store.toggleMute()}
            >
              {store.muted ? '🔈 取消静音' : '🔇 静音'}
            </button>
            <button className="ctrl-btn" onClick={() => quickSave()}>💾 存档</button>
            <button className="ctrl-btn" onClick={handleScreenshot}>📸 截图</button>
            <button className="ctrl-btn" onClick={handleFullscreen}>⛶ 全屏</button>
            <button
              className={`ctrl-btn ${store.fastForward ? 'active' : ''}`}
              onClick={() => store.setFastForward(!store.fastForward)}
            >
              ⏩ 加速
            </button>
            <button className="ctrl-btn" onClick={() => setCheatOpen(true)}>
              🔧 金手指
            </button>
          </div>

          {/* Virtual Gamepad (mobile) */}
          <div className="virtual-gamepad">
            <div className="dpad">
              <div className="dpad-btn empty" />
              <div className="dpad-btn"
                onTouchStart={() => touchButton(4, true)} onTouchEnd={() => touchButton(4, false)}>▲</div>
              <div className="dpad-btn empty" />
              <div className="dpad-btn"
                onTouchStart={() => touchButton(6, true)} onTouchEnd={() => touchButton(6, false)}>◄</div>
              <div className="dpad-btn">✛</div>
              <div className="dpad-btn"
                onTouchStart={() => touchButton(7, true)} onTouchEnd={() => touchButton(7, false)}>►</div>
              <div className="dpad-btn empty" />
              <div className="dpad-btn"
                onTouchStart={() => touchButton(5, true)} onTouchEnd={() => touchButton(5, false)}>▼</div>
              <div className="dpad-btn empty" />
            </div>
            <div className="right-controls">
              <div className="ab-btns">
                <div className="ab-btn btn-b"
                  onTouchStart={() => touchButton(1, true)} onTouchEnd={() => touchButton(1, false)}>B</div>
                <div className="ab-btn btn-a"
                  onTouchStart={() => touchButton(0, true)} onTouchEnd={() => touchButton(0, false)}>A</div>
              </div>
              <div className="extra-btns">
                <div className="ab-btn turbo btn-tb"
                  onTouchStart={(e) => { e.preventDefault(); turboStart(1, turboBRef); }}
                  onTouchEnd={() => turboStop(1, turboBRef)}>TB</div>
                <div className="ab-btn combo btn-ab"
                  onTouchStart={() => { touchButton(0, true); touchButton(1, true); }}
                  onTouchEnd={() => { touchButton(0, false); touchButton(1, false); }}>A+B</div>
                <div className="ab-btn turbo btn-ta"
                  onTouchStart={(e) => { e.preventDefault(); turboStart(0, turboARef); }}
                  onTouchEnd={() => turboStop(0, turboARef)}>TA</div>
              </div>
              <div className="ss-btns">
                <div className="ss-btn"
                  onTouchStart={() => touchButton(2, true)} onTouchEnd={() => touchButton(2, false)}>SELECT</div>
                <div className="ss-btn"
                  onTouchStart={() => touchButton(3, true)} onTouchEnd={() => touchButton(3, false)}>START</div>
              </div>
            </div>
          </div>
        </div>

        {/* Side Panel */}
        <div className="side-panel">
          <div className="panel-card">
            <div className="panel-title">💾 存档位</div>
            <div className="panel-body">
              {slots.map((slot, i) => (
                <div key={i} className="save-slot">
                  <div>
                    <div className="slot-name">存档 {i + 1}</div>
                    {slot ? (
                      <div className="slot-time">{slot.label} · {formatDate(slot.savedAt)}</div>
                    ) : (
                      <div className="slot-empty">— 空 —</div>
                    )}
                  </div>
                  <div className="slot-actions">
                    {slot && (
                      <button className="slot-action" onClick={() => handleLoadSlot(i)} title="加载">▶</button>
                    )}
                    <button className="slot-action" onClick={() => handleSaveSlot(i)} title="保存">
                      {slot ? '💾' : '＋'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-title">⌨️ 键位</div>
            <div className="panel-body">
              <div className="key-grid">
                {[
                  ['W', '上'], ['S', '下'], ['A', '左'], ['D', '右'],
                  ['J', 'A键'], ['K', 'B键'], ['⏎', 'Start'], ['⇧', 'Select'],
                  ['F5', '快存'], ['F8', '快读'],
                ].map(([key, label]) => (
                  <div key={key} className="key-item">
                    <div className="key-badge">{key}</div>
                    <div className="key-label">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {store.gamepadConnected && (
            <div className="panel-card">
              <div className="panel-title">🎮 Xbox 手柄 · <span style={{color:'var(--pixel-green)'}}>已连接</span></div>
              <div className="panel-body">
                <div className="key-grid">
                  {[
                    ['A', 'A键'], ['B', 'B键'], ['X', '连发A'], ['Y', '连发B'],
                    ['D-Pad', '方向'], ['摇杆', '方向'],
                    ['Start', '开始'], ['Back', '选择'], ['LB', '快存'], ['RB', '快读'],
                  ].map(([key, label]) => (
                    <div key={key} className="key-item">
                      <div className="key-badge">{key}</div>
                      <div className="key-label">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {!store.gamepadConnected && (
            <div className="panel-card">
              <div className="panel-title">🎮 手柄状态</div>
              <div className="panel-body" style={{textAlign:'center', padding:'16px', fontSize:'12px', color:'var(--text-dim)'}}>
                <div style={{fontSize:'32px', marginBottom:'8px'}}>🕹️</div>
                未检测到手柄<br/>
                <span style={{fontSize:'10px'}}>连接 Xbox/PS 手柄后<br/>按任意键激活</span>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Pixel decoration */}
      <div className="pixel-decoration">
        {['--pixel-red', '--pixel-yellow', '--pixel-green', '--pixel-blue',
          '--pixel-red', '--pixel-yellow', '--pixel-green', '--pixel-blue'].map((c, i) => (
          <div key={i} className="pixel-dot" style={{ background: `var(${c})` }} />
        ))}
      </div>

      {/* Tab Content */}
      {store.activeTab === 'library' && (
        <section className="section-wrap">
          <div className="section-header">
            <div className="section-title"><div className="dot" /> 游戏库</div>
            <div className="tag-filters">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  className={`tag-btn ${lib.activeTag === tag ? 'active' : ''}`}
                  onClick={() => lib.setActiveTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {lib.loading ? (
            <div className="empty-state">
              <div className="icon">⏳</div>
              <div className="msg">正在加载游戏库...</div>
            </div>
          ) : filteredGames.length === 0 ? (
            <div className="empty-state">
              <div className="icon">📦</div>
              <div className="msg">
                还没有游戏哦！<br />
                点击「加载ROM」或拖拽 .nes 文件添加游戏
              </div>
            </div>
          ) : (
            <div className="game-grid">
              {filteredGames.map((game) => (
                <div key={game.id} className="game-card" onClick={() => playGame(game)}>
                  <div className="game-cover" style={{ background: game.coverGradient }}>
                    <span className="cover-art">{game.emoji}</span>
                    <div className="play-overlay"><div className="play-btn">▶</div></div>
                  </div>
                  <div className="game-meta">
                    <div className="game-name">{game.name}</div>
                    <div className="game-tags">
                      {game.tags.map((t) => (
                        <span key={t} className="game-tag">{t}</span>
                      ))}
                    </div>
                    <div className="stars">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <span key={s} className={`star ${s <= game.rating ? '' : 'empty'}`}>
                          {s <= game.rating ? '★' : '☆'}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {store.activeTab === 'favorites' && (
        <section className="section-wrap">
          <div className="section-header">
            <div className="section-title"><div className="dot" /> 收藏 (★5)</div>
          </div>
          {(() => {
            const favs = lib.games.filter((g) => g.rating >= 5);
            return favs.length === 0 ? (
              <div className="empty-state">
                <div className="icon">⭐</div>
                <div className="msg">还没有 5 星收藏游戏</div>
              </div>
            ) : (
              <div className="game-grid">
                {favs.map((game) => (
                  <div key={game.id} className="game-card" onClick={() => playGame(game)}>
                    <div className="game-cover" style={{ background: game.coverGradient }}>
                      <span className="cover-art">{game.emoji}</span>
                      <div className="play-overlay"><div className="play-btn">▶</div></div>
                    </div>
                    <div className="game-meta">
                      <div className="game-name">{game.name}</div>
                      <div className="game-tags">
                        {game.tags.map((t) => <span key={t} className="game-tag">{t}</span>)}
                      </div>
                      <div className="stars">★★★★★</div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </section>
      )}

      {store.activeTab === 'history' && (
        <section className="section-wrap">
          <div className="section-header">
            <div className="section-title"><div className="dot" /> 游玩历史</div>
          </div>
          {recentGames.length === 0 ? (
            <div className="empty-state">
              <div className="icon">🕹️</div>
              <div className="msg">还没有游玩记录</div>
            </div>
          ) : (
            <div className="game-grid">
              {recentGames.map((game) => (
                <div key={game.id} className="game-card" onClick={() => playGame(game)}>
                  <div className="game-cover" style={{ background: game.coverGradient }}>
                    <span className="cover-art">{game.emoji}</span>
                    <div className="play-overlay"><div className="play-btn">▶</div></div>
                  </div>
                  <div className="game-meta">
                    <div className="game-name">{game.name}</div>
                    <div className="game-info-line">
                      {game.lastPlayed ? formatDate(game.lastPlayed) : ''} · {formatTime(game.playTime)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {store.activeTab === 'settings' && (
        <section className="section-wrap">
          <div className="section-header">
            <div className="section-title"><div className="dot" /> 设置</div>
          </div>
          <div className="settings-panel">
            <div className="setting-group">
              <div className="setting-label">🔊 音量</div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={store.volume}
                onChange={(e) => store.setVolume(parseFloat(e.target.value))}
                className="setting-slider"
              />
              <span className="setting-value">{Math.round(store.volume * 100)}%</span>
            </div>
            <div className="setting-group">
              <div className="setting-label">🗑️ 清空游戏库</div>
              <button
                className="btn-danger"
                onClick={async () => {
                  if (confirm('确定清空所有游戏和存档？这不可恢复！')) {
                    await db.games.clear();
                    await db.saves.clear();
                    lib.loadGames();
                  }
                }}
              >
                清空全部
              </button>
            </div>
            <div className="setting-group">
              <div className="setting-label">🔄 重新加载内置游戏</div>
              <button
                className="ctrl-btn"
                onClick={async () => {
                  await db.games.clear();
                  await lib.preloadCatalog();
                }}
              >
                重新加载
              </button>
            </div>
            <div className="setting-group">
              <div className="setting-label">ℹ️ 关于</div>
              <div className="setting-info">
                像素时光机 v1.0<br />
                内核: FCEUmm (WASM) · 框架: React 19 + Vite<br />
                内置 {lib.games.length} 个游戏
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Pixel decoration */}
      <div className="pixel-decoration">
        {['--pixel-red', '--pixel-yellow', '--pixel-green', '--pixel-blue',
          '--pixel-red', '--pixel-yellow', '--pixel-green', '--pixel-blue'].map((c, i) => (
          <div key={i} className="pixel-dot" style={{ background: `var(${c})` }} />
        ))}
      </div>

      {/* Cheat Modal */}
      {cheatOpen && (
        <div className="cheat-overlay" onClick={() => setCheatOpen(false)}>
          <div className="cheat-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cheat-header">
              <h3>🔧 金手指 (Game Genie)</h3>
              <button className="cheat-close" onClick={() => setCheatOpen(false)}>✕</button>
            </div>
            <div className="cheat-body">
              <div className="cheat-input-row">
                <input
                  className="cheat-input"
                  placeholder="输入 Game Genie 代码..."
                  value={cheatCode}
                  onChange={(e) => setCheatCode(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleAddCheat(cheatCode); }}
                />
                <button className="cheat-add-btn" onClick={() => handleAddCheat(cheatCode)}>添加</button>
              </div>

              {/* Active cheats */}
              {cheats.length > 0 && (
                <>
                  <div className="cheat-section-title">已激活金手指</div>
                  <div className="cheat-list">
                    {cheats.map((c) => (
                      <div key={c.code} className="cheat-item">
                        <div
                          className={`cheat-toggle ${c.enabled ? 'on' : ''}`}
                          onClick={() => handleToggleCheat(c.code)}
                        />
                        <div className="cheat-item-info">
                          <div className="cheat-item-code">{c.code}</div>
                          <div className="cheat-item-label">{c.label}</div>
                        </div>
                        <button className="cheat-remove" onClick={() => handleRemoveCheat(c.code)}>✕</button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* Presets for current game */}
              {presets.length > 0 && (
                <>
                  <div className="cheat-section-title">📋 {store.currentGameName} 预设金手指</div>
                  <div className="cheat-list">
                    {presets.map((p) => (
                      <div key={p.code} className="cheat-item" style={{ cursor: 'pointer' }}
                        onClick={() => handleAddCheat(p.code, p.label, p)}>
                        <div className="cheat-item-info">
                          <div className="cheat-item-code">{p.code}</div>
                          <div className="cheat-item-label">{p.label} (点击添加)</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {cheats.length === 0 && presets.length === 0 && (
                <div className="cheat-empty">
                  输入 Game Genie 代码开始使用金手指<br />
                  支持 6 位和 8 位代码
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-left">
          像素时光机 v1.0<br />
          POWERED BY JSNES + REACT
        </div>
        <div className="footer-right">
          <span className="footer-link">GitHub</span>
          <span className="footer-link">说明</span>
          <span className="footer-link">键位</span>
          <span className="footer-link">关于</span>
        </div>
      </footer>
    </div>
  );
}
