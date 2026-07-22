# 技术架构文档

## 1. 系统总览

```
┌────────────────────────────────────────────────────┐
│                    Presentation                     │
│  ┌──────────┐ ┌──────────┐ ┌───────────────────┐  │
│  │ GameLib   │ │ Screen   │ │ VirtualGamepad    │  │
│  │ Component │ │ Component│ │ Component         │  │
│  └────┬─────┘ └────┬─────┘ └────────┬──────────┘  │
├───────┴────────────┬┴────────────────┴──────────────┤
│                State Management (Zustand)            │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌──────────┐ │
│  │ game    │ │ emulator│ │ library │ │ settings │ │
│  │ store   │ │ store   │ │ store   │ │ store    │ │
│  └────┬────┘ └────┬────┘ └────┬────┘ └─────┬────┘ │
├───────┴───────────┴───────────┴─────────────┴───────┤
│                 Service Layer                        │
│  ┌────────────┐ ┌──────────┐ ┌──────────────────┐  │
│  │ Emulator   │ │ Audio    │ │ Input            │  │
│  │ Service    │ │ Service  │ │ Service           │  │
│  │ (jsnes)    │ │ (WebAudio│ │ (Keyboard/Gamepad│  │
│  └────────────┘ └──────────┘ │  /Touch)         │  │
│  ┌────────────┐ ┌──────────┐ └──────────────────┘  │
│  │ Save       │ │ ROM      │                        │
│  │ Service    │ │ Service  │                        │
│  └────────────┘ └──────────┘                        │
├─────────────────────────────────────────────────────┤
│              Storage Layer (IndexedDB)               │
│  ROMs │ SaveStates │ Metadata │ Config              │
└─────────────────────────────────────────────────────┘
```

## 2. 核心模块

### 2.1 EmulatorService

模拟器服务是系统核心，封装 jsnes 实例：

```typescript
class EmulatorService {
  private nes: NES
  private frameBuffer: Uint32Array
  private audioBuffer: Float32Array
  private running: boolean
  
  // 生命周期
  loadROM(data: Uint8Array): void
  start(): void
  pause(): void
  reset(): void
  
  // 帧循环
  frame(): void  // 每帧调用一次，驱动 CPU + PPU + APU
  
  // 存档
  saveState(): Uint8Array   // 序列化完整状态
  loadState(state: Uint8Array): void
  
  // 输入
  buttonDown(player: 0|1, button: Button): void
  buttonUp(player: 0|1, button: Button): void
}
```

帧循环使用 `requestAnimationFrame`，确保与屏幕刷新率同步：

```typescript
const gameLoop = () => {
  if (!running) return
  emulator.frame()
  renderToCanvas(frameBuffer)
  rafId = requestAnimationFrame(gameLoop)
}
```

### 2.2 AudioService

```typescript
class AudioService {
  private context: AudioContext
  private worklet: AudioWorkletNode
  
  init(): Promise<void>  // 需要用户交互后才能创建 AudioContext
  writeSamples(samples: Float32Array): void
  setVolume(v: number): void
  mute(): void
}
```

音频通过 AudioWorklet 实现低延迟播放，用环形缓冲区避免爆音：

```
jsnes APU → Ring Buffer (2048 samples) → AudioWorklet → Speaker
```

### 2.3 InputService

统一管理三种输入源：

```typescript
class InputService {
  // 键盘
  private keyMap: Map<string, [player, button]>
  
  // 触屏（虚拟手柄）
  onTouchStart(player: number, button: Button): void
  onTouchEnd(player: number, button: Button): void
  
  // 原生手柄
  pollGamepads(): void  // 每帧轮询 navigator.getGamepads()
}
```

### 2.4 SaveService

```typescript
class SaveService {
  // IndexedDB via Dexie.js
  private db: Dexie
  
  saveState(romHash: string, slot: number, state: Uint8Array): Promise<void>
  loadState(romHash: string, slot: number): Promise<Uint8Array | null>
  listSlots(romHash: string): Promise<SaveSlot[]>
  deleteSlot(romHash: string, slot: number): Promise<void>
  exportState(romHash: string, slot: number): Promise<Blob>  // JSON 导出
  importState(blob: Blob): Promise<void>
}
```

ROM 通过 SHA-1 哈希标识，确保同一游戏的不同文件名指向同一存档。

## 3. 组件结构

```
src/
├── components/
│   ├── Layout/
│   │   ├── Header.tsx          # 顶栏导航
│   │   ├── Footer.tsx          # 底部信息
│   │   └── StatsBar.tsx        # 数据统计栏
│   ├── GameScreen/
│   │   ├── GameScreen.tsx      # 游戏画面 Canvas
│   │   ├── GameControls.tsx    # 暂停/存档/全屏控制条
│   │   └── CRTFilter.tsx       # CRT 滤镜效果
│   ├── GameLibrary/
│   │   ├── GameGrid.tsx        # 游戏卡片网格
│   │   ├── GameCard.tsx        # 单个游戏卡片
│   │   ├── TagFilter.tsx       # 分类标签筛选
│   │   └── SearchBox.tsx       # 搜索框
│   ├── SidePanel/
│   │   ├── SaveSlots.tsx       # 存档位列表
│   │   └── KeyMap.tsx          # 键位映射显示
│   ├── RecentPlayed/
│   │   └── RecentList.tsx      # 最近游玩横向列表
│   ├── VirtualGamepad/
│   │   ├── DPad.tsx            # 方向键
│   │   ├── ActionButtons.tsx   # AB 键
│   │   └── SystemButtons.tsx   # Start/Select
│   └── common/
│       ├── PixelText.tsx       # 像素风文字
│       └── NeonButton.tsx      # 霓虹按钮
├── services/
│   ├── EmulatorService.ts
│   ├── AudioService.ts
│   ├── InputService.ts
│   ├── SaveService.ts
│   └── ROMService.ts
├── stores/
│   ├── useEmulatorStore.ts
│   ├── useLibraryStore.ts
│   └── useSettingsStore.ts
├── hooks/
│   ├── useGamepad.ts
│   ├── useKeyboard.ts
│   └── useFullscreen.ts
├── types/
│   └── index.ts
├── App.tsx
└── main.tsx
```

## 4. 数据流

```
用户点击「开始游戏」
    ↓
ROMService.load(romId) → IndexedDB 读取 ROM
    ↓
EmulatorService.loadROM(data)
    ↓
GameLoop 启动 (requestAnimationFrame)
    ↓
┌─── 每帧循环 ──────────────────────────┐
│ InputService.poll()  → NES.buttonDown  │
│ NES.frame()          → frameBuffer     │
│ Canvas.putImageData(frameBuffer)       │
│ AudioService.write(audioBuffer)        │
└────────────────────────────────────────┘
    ↓ (用户按存档)
SaveService.saveState(hash, slot, state)
    ↓
IndexedDB 持久化
```

## 5. 性能优化策略

1. **Canvas 直接写像素** — 避免 DOM 操作，putImageData 最快
2. **AudioWorklet** — 音频处理不阻塞主线程
3. **Web Worker（可选）** — 模拟器内核移到 Worker，UI 不卡
4. **ROM 懒加载** — 游戏库只加载元数据，ROM 按需读取
5. **虚拟滚动** — 游戏列表超过 100 个时启用

## 6. 部署方案

纯静态站点，零后端依赖：

| 方案 | 优势 | 适用 |
|------|------|------|
| GitHub Pages | 免费，CI/CD 简单 | 个人项目 |
| Vercel | 全球 CDN，自动部署 | 推荐首选 |
| Cloudflare Pages | 无限带宽 | 流量大时 |
| 自托管 (Nginx) | 完全控制 | tripflow.top 子域名 |
