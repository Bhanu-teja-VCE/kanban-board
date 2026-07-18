# ⚡ Solarsis Kanban — Internal Operations Task Board

[![Live App](https://img.shields.io/badge/Live_Website-Launch_Solarsis_Kanban-06B6D4?style=for-the-badge&logo=firefox&logoColor=white)](https://bhanu-teja-vce.github.io/kanban-board/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Motion](https://img.shields.io/badge/Motion-Framer_Motion-F24E1E?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg?style=for-the-badge)](LICENSE)

> **Agile internal operations task board engineered for Solarsis Agency.** Featuring native HTML5 Drag-and-Drop state management, Framer Motion 12 layout animations, zero-latency LocalStorage synchronization, and responsive mobile navigation fallbacks.

---

## 🌐 Live Website Preview

Experience the interactive Kanban board live in your browser:

👉 **[Launch Solarsis Kanban Board](https://bhanu-teja-vce.github.io/kanban-board/)** 👈

---

## 📌 Project Overview & Value Proposition

**Solarsis Kanban** provides digital agencies and engineering teams with an intuitive, distraction-free internal task management interface. Tasks move through three core workflow columns:
- 🔵 **To Do**: Backlog tasks, new client onboarding items, and incoming leads (`text-cyan-400`).
- 🟣 **In Progress**: Active engineering tasks, automation workflows, and review stages (`text-purple-400`).
- 🟢 **Shipped**: Completed deployments, verified features, and delivered client assets (`text-emerald-400`).

---

## 🎨 Technical Capabilities & Code Innovations

### 1. Native HTML5 Drag-and-Drop API
- Custom event handlers (`handleDragStart`, `handleDragOver`, `handleDrop`) utilizing `e.dataTransfer.setData('taskId', id)` for column-to-column transfers.
- Visual opacity feedback (`opacity 0.5`) on active drag start and reset (`opacity 1`) on drag end.

### 2. Framer Motion 12 Layout Animations
- Built with `<AnimatePresence>` and `<motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}>`.
- Smooth automatic layout reordering when adding tasks, moving items between columns, or deleting completed tasks.

### 3. LocalStorage State Synchronization (`solarsis-tasks`)
- Client-side persistence hook automatically loading and saving state to `localStorage.setItem('solarsis-tasks', JSON.stringify(tasks))`.
- Default task seeding for immediate UI demonstration on first load.

### 4. Responsive Mobile Fallback Controls
- Touch-friendly directional step controls (`getPrevStatus`, `getNextStatus`) allowing mobile users to move tasks between columns without touch drag conflicts.

---

## 🛠 Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend Framework** | **React 19** | Modern component-driven UI architecture with hooks and state |
| **Language** | **TypeScript 5.8** | Full static type safety across task models and column definitions |
| **Animations** | **Motion (Framer Motion 12)** | Smooth layout reordering, entry reveals, and modal exit transitions |
| **Styling** | **TailwindCSS v4** | Cyberpunk dark aesthetics with ambient glassmorphism panels |
| **Icons** | **Lucide React** | Modern vector icon suite (`GripVertical`, `Trash2`, `Plus`, `X`) |
| **Bundler** | **Vite 6** | Ultra-fast local development server and production bundler |

---

## 🏗 Component Architecture & Project Structure

```text
kanban-board/
├── index.html                # Entry HTML with preloaded JetBrains Mono & Inter fonts
├── package.json              # Project dependencies & script configuration
├── vite.config.ts            # Vite 6 bundler configuration
└── src/
    ├── main.tsx              # React 19 root entry point
    ├── index.css             # Custom scrollbar styles & background ambient glows
    └── App.tsx               # Main application featuring:
        ├── Header            # Agency title, brand logo, & New Task CTA
        ├── Board Grid        # 3-column layout (To Do, In Progress, Shipped)
        ├── Drag & Drop Zone  # HTML5 drag listeners & drop state handlers
        └── Task Modal        # Framer Motion animated modal form for task creation
```

---

## 🚀 Quick Start & Local Setup

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **yarn**

### 2. Installation
```bash
git clone https://github.com/Bhanu-teja-VCE/kanban-board.git
cd kanban-board
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
```

---

## 💼 Resume & Portfolio Showcase

If you are reviewing this repository for technical roles, here are key engineering accomplishments demonstrated in this project:

- **Native HTML5 Drag-and-Drop Integration**: Implemented drag-and-drop state management with zero external drag libraries, reducing bundle size while guaranteeing 60fps performance.
- **Framer Motion Layout Reordering**: Engineered layout animation pipelines for dynamic task list insertion, deletion, and cross-column state transitions.
- **Client-Side State Persistence**: Designed robust local storage state synchronization with default fallback seeding and error boundaries.
- **Cyberpunk Glassmorphism UI**: Crafted a dark ambient UI using React 19, TypeScript, and TailwindCSS v4.

---

## 📄 License & Credits

Designed & Engineered with ✨ by **Bhanu Teja** for **Solarsis Agency**.  
Released under the [Apache 2.0 License](LICENSE).
