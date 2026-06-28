# CodeChef Contest Control Center (C4)

A production-grade, highly interactive administrator command center and real-time dashboard designed for monitoring, auditing, and managing competitive programming contests.

---

<div align="center">
  <h3>🏆 CodeChef Contest Control Center (C4)</h3>
  <p><em>Real-Time Contest Orchestration, Advanced Auditing, and ICPC Standings Engine</em></p>

  <p>
    <a href="https://codechef-peach.vercel.app/"><strong>Explore the Live Platform »</strong></a>
  </p>

  <!-- GitHub Badges -->
  <img src="https://img.shields.io/github/stars/devraj/codeshef?style=for-the-badge&logo=github&color=amber&labelColor=1e293b" alt="GitHub Stars" />
  <img src="https://img.shields.io/github/forks/devraj/codeshef?style=for-the-badge&logo=git&color=orange&labelColor=1e293b" alt="GitHub Forks" />
  <img src="https://img.shields.io/github/issues/devraj/codeshef?style=for-the-badge&logo=github&color=rose&labelColor=1e293b" alt="GitHub Issues" />
  <br />

  <!-- Tech Stack Badges -->
  <img src="https://img.shields.io/badge/Next.js-16.2.9-black?style=for-the-badge&logo=next.js&logoColor=white&labelColor=111111" alt="Next.js Version" />
  <img src="https://img.shields.io/badge/React-19.2.4-blue?style=for-the-badge&logo=react&logoColor=61DAFB&labelColor=1e293b" alt="React Version" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4.0.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white&labelColor=1e293b" alt="Tailwind Version" />
  <img src="https://img.shields.io/badge/Zustand-v5.0.14-orange?style=for-the-badge&logo=react&logoColor=white&labelColor=1e293b" alt="Zustand Version" />
  <img src="https://img.shields.io/badge/TypeScript-v5.0-blue?style=for-the-badge&logo=typescript&logoColor=white&labelColor=1e293b" alt="TypeScript Version" />
  <br />

  <!-- Deployment & License Badges -->
  <img src="https://img.shields.io/badge/Vercel-Deployed-emerald?style=for-the-badge&logo=vercel&logoColor=white&labelColor=1e293b" alt="Vercel Deployment" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&labelColor=1e293b" alt="License" />
  <img src="https://img.shields.io/badge/Last_Updated-June_2026-blueviolet?style=for-the-badge&labelColor=1e293b" alt="Last Updated" />
  <img src="https://img.shields.io/badge/Repo_Status-Active-success?style=for-the-badge&labelColor=1e293b" alt="Repository Status" />
</div>

---

## 🌐 Live Demo

- **Production Deployment Link:** [https://codechef-peach.vercel.app/](https://codechef-peach.vercel.app/)
- **GitHub Repository:** [https://github.com/devraj/codechef](https://github.com/devrajsingh2437-bit/codechef)

### 📸 Interface Tour

*Below is a visual walk-through of C4 showing the dark-mode layout, real-time analytics graphs, and interactive standings grids.*

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [🏆 C4 Contest Control]  [Dashboard] [Standings] [Submissions] [Settings]   │
├─────────────────────────────────────────────────────────────────────────────┤
│  ⚡ SIMULATION SPEED: [1x] [5x] [10x]          ⏱️ CONTEST TIME: 02:38:20     │
├──────────────────────────────────────┬──────────────────────────────────────┤
│  SUBMISSION RATE (RECHARTS AREA)    │  LANGUAGE BREAKDOWN (RECHARTS BAR)   │
│  ┌────────────────────────────────┐  │  ┌────────────────────────────────┐  │
│  │/\    /\    /\                  │  │  │████                            │  │
│  │  \  /  \  /  \                 │  │  │████   ████                     │  │
│  │   \/    \/    \                │  │  │████   ████   ████              │  │
│  └────────────────────────────────┘  │  └─C++────Java───Python───Go──────┘  │
├──────────────────────────────────────┴──────────────────────────────────────┤
│  ICPC LIVE STANDINGS ( podium layout )                                      │
│      🥇 tourist (ITMO)  -  🥈 ecnerwala (Harvard)  -  🥉 um_nik (Ural)       │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📝 Project Overview

### What the Application Does
The **CodeChef Contest Control Center (C4)** is a state-of-the-art administrative web application built to monitor, audit, and simulate the execution of highly competitive programming contests. It provides contest coordinators and platform engineers with a single, high-fidelity source of truth for participant submissions, analytics, standings updates, and system integrity logs.

### Who it is Built For
- **Contest Administrators & Directors**: To inspect real-time submission patterns, configure contest clocks, and manage leaderboard integrity.
- **Auditors & Judges**: To perform immediate rejudges on faulty testcases or incorrect compile limits, tracking histories with full state undo options.
- **Frontend Architects & Recruiters**: To serve as a showcase of clean directory architecture, robust client-side state management (Zustand), high-performance rendering (Framer Motion transitions), and beautiful UI aesthetics.

### What Problem it Solves
Standard competitive programming platforms lack integrated real-time administrative panels that can easily manipulate, freeze, and rejudge scores client-side with zero latency. C4 bridges this gap by offering a sandboxed control deck where administrators can inject submissions, fast-forward contest execution with simulated pipelines, toggle leaderboard freeze limits, and immediately audit standings rules under standard ICPC conditions.

### Why this Project is Different
Unlike typical dashboards that rely on static tables, C4 features:
1. **Interactive Glassmorphic UI**: Dynamic layout grids that can be drag-rearranged and state-persisted.
2. **Keyboard-First Design**: Native command palette (`Ctrl + K`) and extensive `Alt`-modified shortcuts.
3. **Pure State Derivation**: Score calculation maps and penalty additions occur in pure utility layers, eliminating state synchronization bugs.
4. **Framer Motion Transition Engine**: Standings rows animate dynamically to their new heights and slots as scoreboard ranks shift under rejudges or live submissions.

### Real-World Use Case
In a 5-hour ICPC regional contest, organizers freeze the public standings during the final hour. Using C4, administrators toggle the public leaderboard to **Frozen Mode** (caching live updates into `pending` states marked with `?` badges for viewers) while retaining an **Admin Live Standings View** to monitor actual outcomes. If a late testcase is found to be broken, the head judge selects the affected runs, changes the verdict to `AC`, inspects the recalculated scoreboard, and exports the final official stands as a CSV file to print Medals.

---

## ⚡ Key Highlights

- **Dynamic Leaderboard**: Calculates standings based on official ICPC rules (solved problems count, penalty points, and last accepted timestamp) with visual row transitions using Framer Motion springs.
- **Contest Freeze Mode**: Simulates the standard ICPC final-hour freeze. Hides run verdicts behind `?` badges for the public view, while providing an administrative overlay for live inspection.
- **Rejudge System**: Features an in-memory audit stack enabling judges to alter any submission's verdict. The entire state (points, status, activity stream) recalculates instantly, supported by an **Undo Last Rejudge** rollback queue.
- **Advanced Filtering**: Ultra-fast filters on submission logs and participant hubs using highly optimized memoized queries.
- **Real-Time Simulated Updates**: Features a multi-speed background simulation engine (1x, 5x, 10x) that generates realistic submissions to simulate high-frequency load.
- **Activity Feed**: Centralized notification log detailing submissions, state changes, and rejudges, tagged with color-coded severity metrics.
- **Responsive Dashboard**: Beautiful KPIs featuring high-performance `requestAnimationFrame` animated counters and customized inline sparkline graphs showing submission density trends.
- **Modern UI**: Dark-first glassmorphism with high visual contrast, tailored border glows, clean custom modals, and cohesive typography.
- **State Synchronization**: Integrated Zustand store backed by persistent LocalStorage caching to survive page reloads and state hydration.
- **Reusable Architecture**: Pure TypeScript types, custom hooks, and atomic React components (`Badge`, `Button`, `Card`, `Dialog`, `Input`, `Select`, `Table`).

---

## ⚙️ Features

### Core Features
- [x] **Contest Status Control**: Start, pause, resume, and slide the elapsed time bar across the 5-hour (18,000s) timeline.
- [x] **ICPC Ranking Computations**: Standings ranked by Solved count (descending) -> Penalty minutes (ascending) -> Last solve time (ascending).
- [x] **Submission Logging**: Reverse-chronological table of contest submissions with complete pagination, language tags, and status states.
- [x] **Theme Toggling**: System-wide dark and light appearances persisting automatically.
- [x] **Mock Database Seed**: Pre-seeded with 10 legendary contestants (`tourist`, `ecnerwala`, `um_nik`, etc.) and 6 competitive problems (A to F).

### Advanced Features
- [x] **Contest Freeze Mode (Manual & Auto)**: Automatically freezes the board at 4 hours (14,400s). Pending freeze entries render with specialized styling.
- [x] **Administrative Standing Override**: Toggle between public frozen views and actual standings.
- [x] **Advanced Rejudge Engine**: Reevaluate any submission. Standings, penalties, and solved matrices are updated immediately via pure selector compilation.
- [x] **Audit Stack Tracing**: Undo rejudging history actions sequentially, restoring previous verdicts and rolling back changes.
- [x] **Keyboard Command Palette**: Press `Ctrl + K` to trigger quick navigation tabs or system resets.

### Bonus Features
- [x] **Custom Submission Injector**: Manual submission form allowing administrators to test edge cases by forcing specific verdicts, problems, languages, and users onto the scoreboard.
- [x] **Reorderable Widgets**: Drag and drop dashboard tiles (Charts vs Timeline grids) with Framer Motion spring handles.
- [x] **Animated KPI Counters**: Smoothly counts upward on state changes using browser-native animation loops.
- [x] **CSV Data Export**: One-click download of the active standings board formatted as comma-separated values, detailing individual problem attempts, solved times, and points.

### Future Features
- [ ] **Multi-Contest Management**: Configure and swap between multiple active contests.
- [ ] **Live WebSockets Integration**: Connect to a real judgment daemon (e.g. CodeChef/Vjudge API) instead of simulation mocks.
- [ ] **Role-Based Access Control (RBAC)**: Secure pages with login screens distinguishing public readers, contest judges, and system administrators.
- [ ] **AI-Powered Analytics**: Generate text summaries detailing contestant comeback arcs and problem difficulty ratings.

---

## 🛠️ Tech Stack

| Technology Category | Selected Tool / Framework | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js (v16.2.9 App Router) | Layout shell, static routing optimization, configuration |
| **Language** | TypeScript (v5) | Compile-time validation and strict models for state and components |
| **Styling** | Tailwind CSS (v4.0.0) | Utility-first responsive styling, dark mode configuration |
| **State Management** | Zustand (v5.0.14) | Unified global store with LocalStorage persistence middleware |
| **Charts** | Recharts (v3.9.0) | Interactive Area charts (Submission frequency) and Bar charts (Languages) |
| **Animations** | Framer Motion (v12.42.0) | Drag-and-drop widgets, dialog models, and list layouts |
| **Icons** | Lucide React (v1.21.0) | Highly consistent, responsive system icons |
| **Utilities** | Tailwind-merge & Clsx | Clean conditional class management and style consolidation |
| **Development Tools** | ESLint & PostCSS | Coding standards enforcement and build optimization |
| **Deployment** | Vercel | High-performance edge hosting with automatic deployment pipelines |

---

## 📐 Architecture

C4 is designed with a **Feature-First Domain Architecture** integrated with a **Unified Global Store**. This ensures clean boundaries between independent UI layouts while sharing a single, reactive source of truth.

```
src/
├── app/                  # Application routing, global metadata, and fonts
├── core/                 # Shared infrastructure (non-domain specific)
│   ├── components/       # Design System UI primitives and shell wrappers
│   ├── hooks/            # Global custom hooks (e.g., hotkeys)
│   ├── store/            # Unified Zustand state management store
│   ├── types/            # Strict TypeScript model definitions
│   └── utils/            # Pure calculation utilities (e.g., ICPC algorithms)
└── features/             # Feature-first domain modules
    ├── control-panel/    # Simulator controllers and manual submission forms
    ├── dashboard/        # Stats cards, charts, and activity log views
    ├── leaderboard/      # Standings lists, top-3 podium, and CSV exporters
    ├── participants/     # Contenders directory, advanced filters, and drawers
    └── submissions/      # Submission logs, paging, and rejudging modallers
```

### Key Architectural Pillars:
1. **Separation of Concerns**: Feature directories contain their own components. Features do not share components directly; instead, any shared primitive is promoted to the `core/components/ui/` directory.
2. **Feature-First Approach**: Developers building a new page or tool work entirely within their dedicated feature folder. This maintains local scopes, speeds up feature rollouts, and simplifies testing.
3. **Pure Calculation Layer**: The ranking algorithm `src/core/utils/ranking.ts` is fully isolated from React component lifecycles. It accepts raw inputs and returns calculated lists. This enables easy unit testing and guarantees identical logic is used across the dashboard, leaderboard, and participant analytics.
4. **Zustand Reactive Architecture**: State actions trigger state transitions, causing React to recompile selectors and update views in a unidirectional flow.

---

## 📂 Folder Structure

```
codeshef/
├── public/               # Static assets, logos, and icons
└── src/
    ├── app/              # Next.js App Router entry points
    │   ├── globals.css   # Main styles, Tailwind imports, custom font variables
    │   ├── layout.tsx    # Root layout configuration and meta configuration
    │   └── page.tsx      # Main application page managing active view tabs
    ├── core/             # Base primitives and utilities
    │   ├── components/   # Application wrapper widgets
    │   │   ├── ui/       # Atom components (Badge, Button, Card, Dialog, Table)
    │   │   ├── Shell.tsx # Sidebar, header, navigation, and time controller
    │   │   └── ThemeWrapper.tsx # System theme class injections
    │   ├── hooks/        # Core hooks (useKeyboardShortcuts for key binders)
    │   ├── store/        # Zustand state definitions and persistent store
    │   ├── types/        # TypeScript interfaces for submissions, participants, alerts
    │   └── utils/        # ICPC rank calculators and style mergers
    └── features/         # Feature-first pages and domain blocks
        ├── control-panel/# Mock simulation deck and manual log injectors
        ├── dashboard/    # KPI metrics grid, Area charts, and activity feed
        ├── leaderboard/  # Podium cards and rank grid with freeze mode toggles
        ├── participants/ # Profile lists and filter drawer modules
        └── submissions/  # Paged submission logs and rejudging modals
```

---

## 🔄 Data Flow

C4 enforces a strict **Unidirectional Data Flow**. Real-time updates (via simulated tick increments) or manual admin triggers flow through a structured state machine.

### Data Flow Diagram

```mermaid
graph TD
    %% User Action Definitions
    A[Admin/User Action] -->|Manual Submission/Rejudge| B(useContestStore Actions)
    C[Simulation Tick Loop] -->|Automated Run Trigger| B
    D[Elapsed Time Slider] -->|Adjust Clock| B

    %% Zustand Store Update
    B -->|Modify Raw State Arrays| E[Zustand Store State]
    E -->|Triggers Standings Compilation| F[compileStandings Utility]
    F -->|Pure Pure Function Processing| G[Derived Leaderboard Data]

    %% Standings Calculation Logic
    G -->|solvedCount, totalPenalty, lastAcceptedTime| H[rankParticipants Engine]
    H -->|Calculate Ranks and Ties| I[Calculated Standings Array]

    %% React Views Update
    I -->|Zustand Reactive Selector| J[Dashboard KPI Grid]
    I -->|Framer Motion Layout Springs| K[Standings Podium & Table]
    E -->|Filtered Query Memoization| L[Submission Log Table]
    E -->|Chronological Slices| M[Activity Log Widget]
```

### Detailed Flow Explanation:
1. **Action Trigger**: An event occurs—either the background simulation interval ticks (`Shell.tsx`), a user triggers a manual submission (`ControlPanelView.tsx`), or a judge rejudges a submission's verdict (`SubmissionsView.tsx`).
2. **State Mutation**: The appropriate action in `useContestStore.ts` modifies the raw inputs: the `submissions` log array, `status`, or `elapsedTime`.
3. **Standings Recalculation**: The store calls the utility `compileStandings`. This utility iterates over the pre-seeded participants, processes their submissions up to the current `elapsedTime`, checks if a submission was made during the freeze period (if the public frozen view is active), and computes solved counts and penalties.
4. **ICPC Sorting**: Ranks are computed by sorting the array through `rankParticipants` according to ICPC criteria.
5. **View Update**: React components subscribed to selectors detect state updates. The Standings view gets the sorted array and renders items, animating rows smoothly to their new positions.

---

## 📦 State Management

C4 utilizes **Zustand** as its primary state container. Zustand was chosen over Redux or React Context due to its lightweight API, performance optimizations (preventing unnecessary re-renders via selector-based subscriptions), and built-in middleware options.

```typescript
// Example of C4 state subscription using Zustand selectors
const submissions = useContestStore((state) => state.submissions);
const rejudgeSubmission = useContestStore((state) => state.rejudgeSubmission);
```

### State Division Matrix

| Global State (Stored) | Derived State (Compiled) | UI Ephemeral State (Local) |
| :--- | :--- | :--- |
| `submissions` (Raw array) | Solved count per contestant | `search` query input |
| `elapsedTime` (Contest clock) | Total penalty per contestant | `currentPage` pagination numbers |
| `status` (Contest lifecycle) | Individual problem attempt counts | `filterDrawerOpen` slide flag |
| `freezeLeaderboard` (Freeze flag) | Overall participant ranks | `isRejudgeOpen` dialog open state |
| `rejudgeHistory` (History stack) | Submission trend sparklines | Selected filter parameters |
| `activityLog` (Logs list) | Top competitor calculation | Command palette open state |
| `theme` (Dark/light flag) | Language use frequencies | Active view tab selector |

### How Updates Propagate:
- Actions call the `set` function to merge updates into the store.
- To maintain consistency, the store calls `get().recompileParticipants()` inside status updates, time ticks, and submission updates. This immediately updates the derived stats, updating the UI in one step.
- The Zustand store uses `persist` middleware, caching values (excluding timers/simulations) in `LocalStorage` under the key `contest-control-center-persist-store`. This preserves the contest state even if the browser is closed or refreshed.

---

## 🔍 Feature Deep Dive

### 📊 Dashboard
- **Purpose**: Provides administrators with a high-level overview of the contest's status.
- **Business Logic**: Aggregates submissions, accepts, and contestant active times into KPI cards. It calculates the top contender and plots submission trends over time.
- **Technical Implementation**:
  - The stats cards use custom-built SVG sparklines that slice submissions into 8 chronological buckets.
  - Recharts is configured with gradients (`linearGradient`) and custom glassmorphic tooltips (`CustomChartTooltip`) to display details on hover.
  - The dashboard widgets are wrapped in a Framer Motion `Reorder` component, allowing users to drag and rearrange the layout. Layout changes are saved in Zustand.

---

### 👥 Participants Directory
- **Purpose**: Displays contestant rosters, university details, and individual progress.
- **Business Logic**: Evaluates contestant records, computes academic summaries, and plots a detailed problem grid showing attempts per problem.
- **Technical Implementation**:
  - Includes a slide-out filter panel (`SlidersHorizontal`) containing options for filtering by university and minimum solved counts.
  - Features university initials inside a custom-generated avatar circle. The circle's background is generated by hashing the college's name to generate an HSL gradient:
    ```typescript
    function getGradientLogo(str: string) {
      let hash = 0;
      for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
      }
      const c1 = Math.abs(hash % 360);
      return `linear-gradient(135deg, hsl(${c1}, 75%, 65%), hsl(${c2}, 85%, 55%))`;
    }
    ```

---

### 📝 Submission Feed & Logs
- **Purpose**: A real-time ledger of all submissions received during the contest.
- **Business Logic**: Formats submission records (Run ID, Username, Language, Problem, Verdict, Time) in reverse-chronological order.
- **Technical Implementation**:
  - Features real-time pagination (10 items per page) and instant keyword filtering by username, language, and problem.
  - Provides a **Rejudge Trigger Action** next to each entry, opening a dialog that lets admins modify the verdict.
  - Verdict cells render with color-coded glass badges (green for `AC`, red for `WA`/`RE`, orange for `TLE`, and grey for `CE`).

---

### 🏆 Leaderboard & Standings
- **Purpose**: Displays the official standings of the contest in real-time.
- **Business Logic**: Implements the official ICPC standings rules, ranking participants by solved count, penalty, and last solved time.
- **Technical Implementation**:
  - Displays podium cards for the top 3 spots, featuring animated hover scales, medal emojis, and accent glows.
  - Restructures the scoreboard layout during **Freeze Mode**, hiding pending standings behind a purple animated `?` badge.
  - Includes a CSV exporter that outputs participant standings and problem matrices as a formatted sheet.

---

### ❄️ Contest Freeze Mode
- **Purpose**: Simulates the standard ICPC final-hour freeze to build suspense for the final standings.
- **Business Logic**: Hides submissions submitted after the freeze timestamp (4 hours / 14,400s) from the public scoreboard.
- **Technical Implementation**:
  - When freeze mode is active, the `compileStandings` function processes submissions with the `ignoreFrozenSubmissions` flag enabled.
  - Submissions made after the freeze timestamp are flagged as `frozen: true` in the store. On the scoreboard, these problems are marked as "pending" with a `?` and an attempts counter.
  - Administrators can toggle the **Show Admin Live** view, bypassing the freeze logic to view real standings.

---

### ⚖️ Rejudge Engine
- **Purpose**: Allows judges to re-evaluate submissions in real-time.
- **Business Logic**: Recalculates contestant scores, rank metrics, and penalties when a submission's verdict is updated.
- **Technical Implementation**:
  - Selecting a new verdict calls `rejudgeSubmission(id, verdict)`. This updates the submission in the store and appends a `RejudgeHistory` record to the audit stack.
  - Standings are automatically recompiled, and a log entry is added to the activity feed.
  - The **Undo Last Rejudge** action pops the top item off the history stack and restores the submission's previous verdict.

---

### 🔔 Activity Feed
- **Purpose**: A real-time audit log of all contest events.
- **Business Logic**: Logs system status changes, submissions, and judge overrides.
- **Technical Implementation**:
  - Displays events in chronological order, capping the log at 100 entries to optimize memory.
  - Renders indicators with color-coded severities: `info` (blue), `success` (green), `warning` (orange), and `danger` (red).

---

### 📈 Submission Analytics
- **Purpose**: Visualizes submission rates and language usage statistics.
- **Business Logic**: Breaks down submissions into 10-minute buckets to show submission frequency and aggregates programming language popularity.
- **Technical Implementation**:
  - Recharts Area and Bar charts render dynamic gradients (`#gradCpp`, `#gradPython`) for a premium look.
  - Interactive tooltips follow the cursor to display data details on hover.

---

## 🎨 UI/UX Design

C4 is designed with a high-fidelity visual aesthetic, featuring a dark-first color scheme, smooth animations, and clean layouts.

- **Design Philosophy**: Uses a glassmorphism style featuring semi-transparent panels (`bg-white/70`, `dark:bg-slate-900/40`), blurred backdrops (`backdrop-blur-md`), and thin borders (`border-slate-200/60`).
- **Responsive Layout**: Adapts to different screen sizes. Reorders sidebars and collapses tables into card views on mobile.
- **Transitions & Springs**: Uses Framer Motion spring physics (`stiffness: 450, damping: 20`) for smooth animations on hover and drag actions.
- **Micro-Interactions**: Provides instant feedback via hover states, pulsing indicators, and bouncing podium icons.
- **Keyboard Shortcuts**: Includes a set of `Alt`-modified hotkeys and a global search palette (`Ctrl + K`) for keyboard-first navigation.
- **Visual Hierarchy**: Uses typography sizes (`Geist` fonts), font weights, and color accents to highlight key information.

---

## ⚖️ Engineering Decisions

### Why Next.js (v16 App Router) instead of Vite?
- **Static Assets & Layouts**: Next.js provides structured layouts and handles static asset routing out-of-the-box.
- **Production Optimization**: Optimizes performance by pre-rendering shells, minifying bundles, and optimizing font loading.

### Why Zustand instead of Redux?
- **Zero Boilerplate**: Avoids the complex actions, reducers, and context templates of Redux.
- **State Selection**: Prevents unnecessary component re-renders by allowing components to subscribe to specific slices of state.
- **Persistent Middleware**: Easily saves state to LocalStorage with minimal configuration.

### Why React 19?
- **Performance**: Provides efficient virtual DOM updates, clean hook rules, and supports concurrent rendering out-of-the-box.

### Why Tailwind CSS v4?
- **Optimized Engine**: Features a fast compiler, native support for CSS variables, and clean theme styling.
- **Utility Classes**: Simplifies styling with responsive design modifiers (`lg:grid-cols-3`, `hidden md:table-cell`).

---

## 🚧 Challenges Faced & Solutions

### 1. Scoreboard Jumps during Standings Recomputation
- **The Challenge**: Updating a submission's verdict forced table rows to reorder immediately, which could look jarring and confuse users.
- **The Solution**: Used Framer Motion's `<motion.tr layout>` wrapping. When ranks are reordered, row elements animate smoothly to their new positions.

### 2. Freeze Mode Standings Masking
- **The Challenge**: Leaderboard freeze rules require masking submissions made during the freeze period from public standings calculations, but admin views must show real scores.
- **The Solution**: Implemented a dual-evaluation process in `compileStandings`. Passing `ignoreFrozen = true` filters out submissions where `timestamp >= freezeTimestamp`. This allows the UI to swap between public and admin views by toggling a single boolean flag.

### 3. State Desynchronization on Page Reloads
- **The Challenge**: If a user refreshed the page during a simulation, the timer reset to 0, but simulated submissions were saved in LocalStorage, creating inconsistencies.
- **The Solution**: Separated state persistence into two groups: configuration states (submissions, theme, drag layouts) are saved in LocalStorage, while temporary states (simulators, timers) are reset on hydration.

### 4. Search and Filter Performance
- **The Challenge**: Filtering logs with complex search queries could cause UI lag.
- **The Solution**: Wrapped filter logic in `React.useMemo`, ensuring calculations only run when input arrays or filter variables change.

---

## 🚀 Performance Optimizations

- **Memoized Derived State**: Computes standings and filters using `useMemo` hooks, avoiding recalculation during unrelated UI updates.
- **Component Subscriptions**: Subscribes components to specific store fields (e.g. `state.theme`), preventing full-page re-renders.
- **CSS Transitions**: Uses CSS transitions for simple color changes to reduce CPU load.
- **Animated Counters**: Uses `window.requestAnimationFrame` to animate counters instead of standard JavaScript intervals, improving performance.
- **Paged Lists**: Restricts table rendering to 10 entries per page, keeping the DOM light.

---

## ⚙️ Keyboard Shortcuts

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

## 🛠️ Installation & Setup

### Prerequisites
- **Node.js (LTS Version 20+)**
- **npm (Version 10+)**

### 1. Clone the Repository
```bash
git clone https://github.com/devraj/codeshef.git
cd codeshef
```

### 2. Install Project Dependencies
```bash
npm install
```

### 3. Launch Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Build and Compile Production Bundle
```bash
npm run build
npm run start
```

---

## 🌐 Environment Variables
This application runs entirely on client-side state. **No environment variables (.env) are required** to run the platform locally or in production.

---

## 📤 Deployment

### Deploying to Vercel
1. Install Vercel CLI: `npm install -g vercel`
2. Run deployment: `vercel`
3. Follow the prompts to configure and deploy the project.

### Deploying to Netlify
1. Log in to Netlify and select **New site from Git**.
2. Select your repository and set the build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
3. Click **Deploy site**.

---

## 🔮 Future Improvements

- **WebSockets Standings Sync**: Support streaming updates from real-world competitive programming APIs.
- **Database Integration**: Connect to an external database (e.g. PostgreSQL, Redis) for data persistence.
- **User Authentication**: Add login options for administrators and judges using NextAuth.
- **CI/CD Pipeline**: Automate build testing and deployment using GitHub Actions.
- **Dockerization**: Create a Docker container for the application to simplify deployment.

---

## 📖 Lessons Learned

- **State Organization**: Derived state should not be saved in local storage. Computing values on-the-fly from raw inputs keeps state synchronized.
- **Aesthetics & Utility**: Design details like layout transitions, keyboard shortcuts, and interactive features make tools more engaging.
- **Zustand Flexibility**: Zustand is a scalable alternative to Redux, providing simple state persistence with minimal setup.

---

## 🤝 Acknowledgements
- **Next.js & React Teams**: For providing modern web development frameworks.
- **Framer Motion**: For visual layout animations.
- **Lucide Icons**: For the clean UI iconography.
- **CodeChef**: For the project inspiration.

---

## 📬 Contact
- **GitHub**: [github.com/devraj](https://github.com/devrajsingh2437-bit)
- **LinkedIn**: [linkedin.com/in/devraj-placeholder](https://www.linkedin.com/in/devraj-singh-3048b439a/)
- **Email**: [devraj.coder.placeholder@gmail.com](mailto:devrajsingh.2437@gmail.com)
