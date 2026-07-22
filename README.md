<p align="center">
  <img src="docs/banner.png" alt="Pixel Time Machine Banner" width="100%">
</p>

<h1 align="center">🕹️ 像素时光机 / Pixel Time Machine</h1>

<p align="center">
  <strong>在浏览器里重温小霸王时光 — 一个 CRT 怀旧风格的 NES/FC 网页模拟器</strong>
  <br />
  199 款经典游戏 · 即时存档 · 手柄支持 · 移动端虚拟按键
</p>

<p align="center">
  <a href="#-快速开始"><img src="https://img.shields.io/badge/Quick%20Start-green?style=for-the-badge&logo=rocket&logoColor=white" alt="Quick Start"></a>
  <a href="#-在线体验"><img src="https://img.shields.io/badge/Live%20Demo-blue?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Demo"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/games-199-blueviolet?style=flat-square" alt="199 Games">
  <img src="https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-blue?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite 8">
</p>

---

## 📸 截图

> _TODO: 添加实际运行截图（游戏库界面 + 游戏运行界面 + 移动端界面）_

---

## ✨ 功能特色

| 功能 | 说明 |
|------|------|
| 🎮 **NES 模拟内核** | 基于 [Nostalgist.js](https://github.com/nickmass/nostalgist)，浏览器原生运行，无需安装插件 |
| 📺 **CRT 扫描线 + 霓虹主题** | 致敬 90 年代显像管电视，像素风 UI 全套设计 |
| 💾 **即时存档** | 随时存/读，多存档位，基于 IndexedDB 持久化 |
| 📱 **移动端虚拟手柄** | 触屏设备完整支持，响应式布局适配手机/平板 |
| 🎮 **原生手柄支持** | Gamepad API，插上手柄即玩 |
| 🔍 **游戏库管理** | 分类浏览、关键词搜索、收藏、评分 |
| 📊 **游玩统计** | 游玩时长、历史记录追踪 |
| 🔐 **合规设计** | 用户自行加载 ROM，项目不分发受版权保护的内容 |

---

## 🛠️ 技术栈

```
┌──────────────────────────────────────────────┐
│              UI Layer (React 19)             │
│  GameLibrary  │  GameScreen  │  VirtualPad   │
├──────────────────────────────────────────────┤
│           Emulator Service                   │
│  Nostalgist Core │ Audio │ Input │ Save/Load │
├──────────────────────────────────────────────┤
│            Storage Layer                     │
│     IndexedDB (Dexie) — ROMs / States / Config│
└──────────────────────────────────────────────┘
```

| 模块 | 技术 |
|------|------|
| 框架 | React 19 + TypeScript |
| 模拟器 | Nostalgist.js (NES 模拟内核) |
| 状态管理 | Zustand |
| 渲染 | Canvas API |
| 音频 | Web Audio API |
| 手柄 | Gamepad API |
| 存储 | IndexedDB (Dexie ORM) |
| 构建 | Vite 8 |
| 样式 | CSS Variables + 自定义像素主题 |
| 包管理 | pnpm |

---

## 🚀 快速开始

### 前置要求

- [Node.js](https://nodejs.org/) >= 18
- [pnpm](https://pnpm.io/) >= 8（推荐）或 npm/yarn

### 安装 & 启动

```bash
# 1. 克隆仓库
git clone https://github.com/Zchary1106/pixel-time-machine.git
cd pixel-time-machine

# 2. 安装依赖
pnpm install

# 3. 启动开发服务器
pnpm dev
```

打开浏览器访问 `http://localhost:5173`，开始游戏！🎮

### 构建生产版本

```bash
# 构建
pnpm build

# 本地预览构建结果
pnpm preview
```

构建产物位于 `dist/` 目录，可以直接部署到任何静态托管服务。

---

## 🌐 部署指南

### 方式一：Vercel（推荐，一键部署）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Zchary1106/pixel-time-machine)

1. 点击上方按钮，或在 [Vercel](https://vercel.com) 中导入此仓库
2. 框架选择 **Vite**，其他设置保持默认
3. 点击 **Deploy**，等待约 30 秒即可上线

### 方式二：GitHub Pages

1. 修改 `vite.config.ts`，添加 base 路径：
   ```ts
   export default defineConfig({
     base: '/pixel-time-machine/',
     // ...其他配置
   })
   ```

2. 构建并部署：
   ```bash
   pnpm build
   ```

3. 在仓库 **Settings → Pages** 中，选择 `gh-pages` 分支或手动上传 `dist/` 目录

### 方式三：Netlify

```bash
# 安装 Netlify CLI
npm i -g netlify-cli

# 构建 & 部署
pnpm build
netlify deploy --prod --dir=dist
```

### 方式四：Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm i -g pnpm && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
```

```bash
docker build -t pixel-time-machine .
docker run -p 8080:80 pixel-time-machine
```

### 方式五：任意静态服务器

```bash
pnpm build

# 用任何你喜欢的方式托管 dist/ 目录
# 例如 Python:
cd dist && python3 -m http.server 8080

# 或者 serve:
npx serve dist
```

---

## 🎮 使用说明

### 键盘控制

| 按键 | 功能 |
|------|------|
| `↑` `↓` `←` `→` | 方向键 |
| `Z` | A 键 |
| `X` | B 键 |
| `Enter` | Start |
| `Shift` | Select |
| `F5` | 快速存档 |
| `F8` | 快速读档 |

### 手柄支持

插入 USB/蓝牙手柄后自动识别，支持 Xbox、PlayStation、Switch Pro 等标准手柄。

### 移动端

在手机/平板上打开页面，自动显示虚拟手柄按键。

---

## ⚖️ 法律声明

本项目是一个**开源的 NES 模拟器前端**，仅提供模拟器运行环境，**不包含任何受版权保护的 ROM 文件**。

- `roms/` 目录中的文件需要用户**自行准备合法拥有的 ROM**
- 请确保你拥有对应游戏卡带的合法副本
- 本项目不鼓励、不支持任何形式的盗版行为

---

## ⭐ Star History

<p align="center">
  <a href="https://star-history.com/#Zchary1106/pixel-time-machine&Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Zchary1106/pixel-time-machine&type=Date&theme=dark" />
      <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=Zchary1106/pixel-time-machine&type=Date" />
      <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=Zchary1106/pixel-time-machine&type=Date" width="600" />
    </picture>
  </a>
</p>

---

## 📜 License

[MIT](LICENSE) © [Zchary1106](https://github.com/Zchary1106)

---

<p align="center">
  <sub>
    用 ❤️ 和像素构建 · 致敬那些和小霸王一起度过的午后时光
    <br />
    <strong>INSERT COIN TO CONTINUE</strong> 🪙
  </sub>
</p>
