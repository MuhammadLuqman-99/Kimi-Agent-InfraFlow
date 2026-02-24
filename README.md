# InfraFlow - Visual Infrastructure Diagram Designer

A powerful, browser-based system architecture workflow designer for building infrastructure diagrams. Drag-and-drop cloud components onto an interactive canvas, connect them visually, and export your designs — all from your browser.

**Live Demo:** [https://mqsno4bnnmvy2.ok.kimi.link](https://mqsno4bnnmvy2.ok.kimi.link)

**GitHub Repository:** [https://github.com/MuhammadLuqman-99/Kimi-Agent-InfraFlow](https://github.com/MuhammadLuqman-99/Kimi-Agent-InfraFlow)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)

---

## What is InfraFlow?

InfraFlow is an Excalidraw-inspired diagram tool built specifically for **infrastructure and system architecture design**. Instead of generic shapes, it provides a library of **40+ infrastructure components** (servers, databases, load balancers, Kubernetes clusters, etc.) that you can drag onto a canvas, connect with lines, and arrange into clear architecture diagrams.

Use it to design:

- Cloud infrastructure layouts (AWS, GCP, Azure style)
- Microservice architecture diagrams
- Network topology maps
- System design documentation

---

## Features

### Interactive Canvas
- Zoom, pan, and fit-view controls
- Grid background with snap-to-grid alignment
- MiniMap for navigating large diagrams

### 40+ Infrastructure Components

Organized into 8 categories:

| Category | Components |
|---|---|
| **Compute** | Virtual Server, Function, Container, Kubernetes, Auto Scaling |
| **Storage** | Object Storage, File System, Block Storage, Backup |
| **Network** | VPC, Subnet, Load Balancer, CDN, DNS, Firewall, API Gateway |
| **Database** | SQL Database, NoSQL DB, Cache, Search |
| **Security** | IAM, WAF, Encryption, Certificate, Secrets |
| **Analytics** | Monitoring, Logging, Analytics, Queue, Stream |
| **Integration** | Event Bus, Workflow, Notification, Email |
| **Generic** | User, Client, Mobile, Rectangle, Text |

### Drawing & Editing
- **Drag & drop** components from the sidebar library onto the canvas
- **Connect** components with animated, styled connection lines
- **Properties panel** to edit labels, descriptions, and colors per component
- **Multi-selection** support for batch operations
- Delete components with `Delete` or `Backspace`

### History & Export
- **Undo / Redo** with full history tracking (`Ctrl+Z` / `Ctrl+Y`)
- **Export** diagrams as PNG, SVG, or JSON
- Clear canvas or start a new diagram at any time

### Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `V` | Select tool |
| `H` | Pan tool |
| `C` | Connect tool |
| `G` | Toggle grid |
| `S` | Toggle snap-to-grid |
| `F` | Fit view |
| `+` / `-` | Zoom in / out |
| `Ctrl+Z` | Undo |
| `Ctrl+Y` | Redo |
| `Ctrl+N` | New diagram |
| `Ctrl+E` | Export |
| `Delete` | Delete selected |

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vite](https://vite.dev/) | Build tool & dev server |
| [React Flow (@xyflow/react)](https://reactflow.dev/) | Interactive node-based canvas |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Radix UI](https://www.radix-ui.com/) | Accessible UI primitives |
| [Lucide React](https://lucide.dev/) | Icon library |
| [html-to-image](https://github.com/bubkoo/html-to-image) | PNG/SVG export |
| [Sonner](https://sonner.emilkowal.dev/) | Toast notifications |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/MuhammadLuqman-99/Kimi-Agent-InfraFlow.git
cd Kimi-Agent-InfraFlow

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder, ready to deploy to any static hosting service.

---

## Project Structure

```
src/
├── components/
│   ├── canvas/          # FlowCanvas - main diagram area
│   ├── dialogs/         # Export dialog
│   ├── nodes/           # Custom infrastructure node renderer
│   ├── panels/          # Component library & properties panel
│   ├── toolbar/         # Top toolbar with tools & actions
│   └── ui/              # Reusable UI components (shadcn/ui)
├── data/
│   └── components.ts    # 40+ infrastructure component definitions
├── hooks/
│   ├── useHistory.ts    # Undo/redo history management
│   └── use-mobile.ts    # Mobile detection hook
├── types/
│   └── index.ts         # TypeScript type definitions
├── lib/
│   └── utils.ts         # Utility functions
├── App.tsx              # Main application component
└── main.tsx             # Entry point
```

---

## License

This project is open source and available for personal and educational use.

---

Made by [MuhammadLuqman-99](https://github.com/MuhammadLuqman-99)
