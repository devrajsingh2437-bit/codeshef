# CodeChef Contest Control Center (C4)

[![Vercel Deployment](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel&logoColor=white)](https://codechef-peach.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

A production-grade, highly interactive administrator command center and dashboard designed for monitoring, auditing, and managing competitive programming contests in real-time. Built using a modern frontend stack with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Zustand**, **Framer Motion**, and **Recharts**.

🌐 **Live Demo:** [https://codechef-peach.vercel.app/](https://codechef-peach.vercel.app/)

---

## 🚀 Key Features

### 1. High-Fidelity Overview Dashboard
* **Dynamic Stats Cards**: Real-time aggregation of Total Submissions, Acceptance Rate, Active Teams, and Top Contenders.
* **Timeline Metrics**: Submission activity frequency and language breakdowns rendered using responsive **Recharts** area and bar charts.
* **Drag-and-Drop Layouts**: Widgets can be dynamically rearranged via **Framer Motion** drag handles, styled with custom glassmorphic properties.

### 2. Live-Updating Leaderboard
* **ICPC Standing Logic**: Ranks contenders based on solved problem counts (descending), penalty points (ascending), and last accepted timestamp (ascending).
* **Smooth Row Transitions**: Animated standings recalculation. When scores change, ranks shift and elements animate smoothly into position.
* **CSV Standing Export**: Exports all live scores, penalty parameters, and status metrics per problem into a comma-separated value sheet.

### 3. Contest Freeze Mode
* **Countdown Progression**: Enters Freeze mode automatically in the last hour of the contest, or manually at any time.
* **Frozen Standings View**: Leaderboard entries made during freeze remain marked as "pending freeze" (indicated by `?` badges) and standings updates are suppressed.
* **Admin Overrides**: Administrators can toggle between the **Public Frozen View** and the **Admin Live Standings View** to inspect real results before unfreezing.

### 4. Submission Monitor & Stream Simulator
* **Simulated Submission Pipeline**: Integrated simulator with speed toggles (1x, 5x, 10x) that generates realistic submissions with varying languages and verdicts.
* **Deep Filtering & Search**: Find records instantly by username, verdict (AC, WA, TLE, RE, CE), problem (A to F), and language.
* **Inject Submissions**: Manually inject custom submissions for specific users and problems to check system behavior.

### 5. Advanced Rejudge Engine
* **Verdict Modification**: Alter any submission's verdict directly from the logs. Rankings, penalty points, solve status, and activities update instantly.
* **Audit History with Undo**: Keeps a stack trace of all rejudges. Click **Undo Last Rejudge** to revert standings, scores, and activity logs.

---

## 🛠️ Tech Stack & Architecture

* **Next.js (App Router)**: Hybrid routing, layout shell, and optimized build.
* **Zustand**: Clean, centralized store containing contest timelines, participant status, submissions, and layout states. Uses **persist middleware** to cache state in LocalStorage.
* **Framer Motion**: Custom dialog animations, slide layouts, timeline notifications, and spring-based grid list rearrangements.
* **Recharts**: Responsive data visualization.
* **Lucide React**: Clean developer-focused iconography.

### Folder Structure
```
src/
├── app/                  # Next.js App Router core layouts
├── core/                 # Shared codebase infrastructure
│   ├── components/       # Custom UI primitives (Buttons, Tables, Badges, Modals)
│   ├── hooks/            # Global custom hooks (useKeyboardShortcuts)
│   ├── store/            # Unified Zustand store (useContestStore)
│   ├── types/            # Strict TypeScript model contracts
│   └── utils/            # Calculations (ICPC ranking algorithms, style helpers)
├── features/             # Feature-first domain modules
│   ├── dashboard/        # Stats cards, charts, and drag-and-drop views
│   ├── participants/     # Contenders directory, search, filter, and pagination
│   ├── submissions/      # Log grid, filters, and rejudging triggers
│   ├── leaderboard/      # Standings, freeze overlays, and CSV export
│   └── control-panel/    # Simulator toggles, submission injectors, and audits
```

---

## ⌨️ Keyboard Shortcuts

All shortcuts use the specified modifiers to quickly navigate and manage the command center:

| Shortcut | Action |
| :--- | :--- |
| `Ctrl + K` | Open Command Palette |
| `Alt + D` | Navigate to Dashboard |
| `Alt + L` | Navigate to Live Standings |
| `Alt + S` | Navigate to Submission Feed |
| `Alt + P` | Navigate to Participant Hub |
| `Alt + C` | Navigate to Control Center |
| `Alt + Space` | Play / Pause Stream Simulation |
| `Alt + U` | Undo Last Rejudge Action |
| `Alt + T` | Toggle Light / Dark Appearance |
| `Alt + F` | Toggle Leaderboard Freeze Mode |

---

## 🏃‍♂️ Getting Started

### Prerequisites
Make sure you have **Node.js (LTS)** and **npm** installed.

### Setup & Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run development server:
   ```bash
   npm run dev
   ```
3. Build production bundle:
   ```bash
   npm run build
   ```
