# Building a Prototype Roadmap with AI Agents — Process Summary

> How a single prompt + iterative refinement produced a fully scoped, parallelizable implementation plan for the G2 Advertising prototype.

---

## The Process

### Prompt 1: "Plan how to create a 1:1 functioning prototype"

I pointed the agent at three sources — a spec doc, the production codebase, and a Figma file — and asked it to plan a roadmap for a team of agents to build concurrently.

**What it did:**
- Read the spec doc and project directory
- Pulled design context from Figma (screenshots, metadata, component structure across 34 screens)
- Launched parallel search agents to explore the production Rails codebase — one mapped the advertising feature's routes, controllers, models, and views; another mapped the design system (Elevate engine tokens, component library, VA theme)
- Consulted a pre-planning analyst (Metis) to identify blind spots, concurrency risks, and scope traps before writing the plan
- Collapsed 34 Figma screens into 7 actual pages (most screens are state variants, not separate pages)
- Wrote a full roadmap with phased execution, state schema, file ownership contracts, and per-task QA scenarios
- Submitted the plan to a plan critic (Momus) for review

### Prompt 2: (Momus rejection — automated)

The plan critic rejected the first draft for two reasons: unresolved open questions that blocked implementation, and missing executable QA scenarios at the task level.

**What it did:**
- Made opinionated decisions for all 6 open questions (demo presets, validation depth, chart library, deployment, settings page scope, Figma extraction method)
- Added detailed QA tables for every task in every phase — specific browser steps and expected results, not vague "verify it works"
- Removed the unnecessary settings page (Figma shows billing inline on dashboard)

### Prompt 3: "Does this plan consider Elevate Lite?"

I caught that the plan was rebuilding infrastructure I already had — the Elevate Lite design system and the Vendor Admin shell from my Chicago Labs exploration work.

**What it did:**
- Launched parallel search agents to find Elevate Lite (`/projects/elevate-lite`) and the G2 Activate prototype (`/projects/g2-activate-prototype`)
- Discovered the VA shell template already has "G2 Advertising" in the sidebar with correct sub-items
- Discovered the full component library (300+ tokens, 45+ templates, 293 icons) and a proven state management pattern
- Rewrote the entire roadmap — Phase 0 shrank from ~3 hours to ~1-2 hours since design tokens, component CSS, icons, navigation shell, and page template patterns already exist

### Prompt 4: "Summarize the steps and their dependencies"

Quick dependency graph for team alignment.

---

## The Roadmap

### Phase 0 — Foundation
*Sequential. 1 agent. ~1-2 hours.*

Sets up the repo and creates the two shared files everything else depends on.

```
┌─────────────────────────────────────────────────────────┐
│  PHASE 0 — Foundation                                   │
│                                                         │
│  0.1  Init repo + elevate-lite submodule                │
│  0.2  Write g2-advertising-state.js                     │
│  0.3  Generate analytics mock data (in state.js)        │
│  0.4  Create page template (adapt VA shell)             │
│  0.5  Write CLAUDE.md (agent context)                   │
│  0.6  Add competitor avatar images                      │
│                                                         │
│  ─── FREEZE: state.js + template locked ───             │
└─────────────────────────────────────────────────────────┘
```

**Internal dependencies:** 0.3 needs 0.2. 0.4 needs 0.1 + 0.2. 0.5 needs 0.2 + 0.4. Everything else is independent.

---

### Phase 1 — Core Pages
*Parallel. 4 agents. ~3-4 hours each.*

Each agent copies the frozen template, replaces the content area, and owns their page exclusively.

```
┌──────────────────────────────────────────────────────────────────────┐
│  PHASE 1 — Core Pages (all parallel, no dependencies between them)  │
│                                                                      │
│  Agent A ► index.html          Product cards, status-aware CTAs      │
│  Agent B ► dashboard.html      3 conditional variants, inline billing│
│  Agent C ► clicks-setup.html   4-step form, chips, state per step    │
│  Agent D ► analytics.html      Tabbed charts, 4 variants, date range │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

---

### Phase 2 — Checkout & Promos Setup
*Parallel. 2 agents. ~2-3 hours each.*

```
┌──────────────────────────────────────────────────────────────────────┐
│  PHASE 2 — Checkout & Promos (parallel)                              │
│                                                                      │
│  Agent E ► clicks-checkout.html     Invoice/CC toggle, completes     │
│                                     purchase → status flips to Active│
│  Agent F ► promos-setup.html        Mirrors clicks-setup pattern     │
│            promos-checkout.html      Same checkout pattern            │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

---

### Phase 3 — Integration & Polish
*Sequential. 1-2 agents. ~2 hours.*

```
┌──────────────────────────────────────────────────────────────────────┐
│  PHASE 3 — Integration & Polish (sequential)                         │
│                                                                      │
│  3.1  Cross-page flow testing (setup → checkout → dashboard → analytics) │
│  3.2  Shift+R reset from every page                                  │
│  3.3  State edge cases (localStorage manipulation)                   │
│  3.4  Visual QA against Figma                                        │
│  3.5  Empty state verification (all 7 pages)                         │
│  3.6  Navigation audit (every link, button, breadcrumb)              │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

---

### Dependency Graph

```
                    PHASE 0
                  (sequential)
                      │
               ───── FREEZE ─────
              │                   │
              ▼                   ▼
┌─────────────────┐  ┌─────────────────┐
│    PHASE 1      │  │                 │
│                 │  │                 │
│  A  index       │  │                 │
│  B  dashboard   │  │                 │
│  C  clicks-setup├──┼──►  PHASE 2    │
│  D  analytics   │  │                 │
│                 │  │  E  clicks-     │
│                 │  │     checkout    │
│                 │  │  F  promos-     │
│                 │  │     setup +     │
│                 │  │     checkout    │
└────────┬────────┘  └───────┬─────── │
         │                   │
         └─────────┬─────────┘
                   ▼
              PHASE 3
            (sequential)
         Integration & QA
```

**Wall-clock estimate:** ~6-9 hours with parallelism (vs. ~15-20 serial).

---

### What Gets Built

7 pages. Not 34.

| Page | Figma Screens Covered | State Variants |
|---|---|---|
| `index.html` | 6 screens | Products active vs. not set up |
| `dashboard.html` | 4 screens + billing frames | Both active / clicks only / promos only / neither |
| `clicks-setup.html` | 3 screens + component frames | 4-step wizard |
| `clicks-checkout.html` | 4 screens | Invoice vs. credit card |
| `promos-setup.html` | Setup frames | Mirrors clicks-setup |
| `promos-checkout.html` | Checkout frames | Mirrors clicks-checkout |
| `analytics.html` | 4 screens | Clicks active/inactive × Promos active/inactive |

### What We Didn't Have to Build

| Asset | Source |
|---|---|
| Design tokens (300+ CSS variables) | Elevate Lite |
| Component CSS (buttons, forms, cards, tables, badges, chips, tabs...) | Elevate Lite |
| 293 SVG icons | Elevate Lite |
| Vendor Admin shell (sidebar + header + product switcher) | Elevate Lite VA shell template |
| State management pattern (localStorage IIFE) | G2 Activate prototype |
| Page template pattern (self-contained HTML) | G2 Activate prototype |
