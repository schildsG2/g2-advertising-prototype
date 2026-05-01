# G2 Advertising Prototype — Implementation Roadmap

> **Purpose**: Phased plan for building a fully functional, static HTML prototype of G2's Advertising product space. Designed for concurrent agent execution with zero merge conflicts.
>
> **Source of Truth**:
> - Figma: `JGji8xluxhbmbdxOwSbLBj` (MVP section, 34 screens)
> - Production codebase: `/Users/schilds/projects/ue` (Rails + Elevate engine)
> - Prototype spec: `prototype-builder-prompt.md`
> - Design system: **Elevate Lite** at `/Users/schilds/projects/elevate-lite`
> - Reference prototype: **G2 Activate** at `/Users/schilds/projects/g2-activate-prototype`
> - VA Shell template: `/Users/schilds/projects/elevate-lite/components/templates/navigation/vendor-admin-shell.html`

---

## 0. Existing Infrastructure (What's Already Built)

The plan is built on top of two existing assets that eliminate most foundation work:

### Elevate Lite (`/Users/schilds/projects/elevate-lite`)

A standalone design system repo, consumable as a git submodule at `shared/elevate-lite`.

| Asset | Path | What It Provides |
|---|---|---|
| **Design tokens** | `tokens/elevate.css` | 300+ CSS custom properties: colors (Rorange, Purple, Neutral, Blue, Green, Yellow), semantic colors, typography (Figtree), spacing (4px grid), shadows, border-radius |
| **Component CSS** | `components/elevate.css` | Buttons (5 variants × 3 sizes), forms (text, select, combobox, checkbox, radio, textarea, toggle, date-picker, file-upload, search), cards, tables, modals, slide-out panels, chips, badges, avatars, pagination, breadcrumbs, tabs, progress bars |
| **Component templates** | `components/templates/` | 45+ copy-paste HTML templates organized by complexity (simple, moderate, complex, forms, navigation, specialized) |
| **Icons** | `icons/` | 293 SVG icons (UI, functional, status, avatars, social) + `icons.css` |
| **VA Shell** | `components/templates/navigation/vendor-admin-shell.html` | Complete 1191-line Vendor Admin shell with collapsible sidebar (72px↔240px), header with product switcher, and **"G2 Advertising" already in the sidebar** with "Manage Ads" + "PPC Analytics" sub-items |
| **Design spec** | `design-system/DESIGN.md` | Authoritative Elevate design language specification |
| **Component guide** | `components/ELEVATE_COMPONENTS.md` | Quick reference: class names, patterns, layout utilities |

### G2 Activate Prototype (`/Users/schilds/projects/g2-activate-prototype`)

A functioning prototype that demonstrates the exact patterns we'll follow.

| Asset | Path | What It Provides |
|---|---|---|
| **State management** | `prototype-state.js` | 722-line localStorage IIFE: `get()`, `save()`, `reset()`, Shift+R reset, cross-page persistence, `updateCreditDisplay()`, event dispatching |
| **Page templates** | `pages/template-prospects.html` | Complete boilerplate: MyG2 header, breadcrumbs, primary/secondary tabs, Elevate CSS imports, state.js reference, content area |
| **Submodule config** | `.gitmodules` | `shared/elevate-lite` → `https://github.com/schildsG2/elevate-lite.git` |
| **Architecture doc** | `CLAUDE.md` | 400-line agent context: state schema patterns, filtering system, combobox components, design system integration, QA notes |
| **Working pages** | `pages/*.html` | 16 pages demonstrating: filterable tables, detail views, multi-step forms, activation flows — all patterns needed for advertising |

### What This Means for Phase 0

| Originally Planned | Now Status | Action |
|---|---|---|
| Extract design tokens → `tokens.css` | **DONE** | `elevate-lite/tokens/elevate.css` exists |
| Base styles & font | **DONE** | Elevate handles Figtree, reset, typography |
| Component styles (buttons, badges, chips, etc.) | **DONE** | `elevate-lite/components/elevate.css` exists |
| SVG icons | **DONE** | 293 icons in `elevate-lite/icons/` |
| Shared navigation (sidebar, header) | **DONE** | `vendor-admin-shell.html` with G2 Advertising already present |
| Page template | **90% DONE** | Adapt `template-prospects.html` pattern for advertising context |
| State management pattern | **PATTERN EXISTS** | Fork `prototype-state.js` → new `g2-advertising-state.js` with advertising-specific schema |
| Tailwind CDN config | **NOT NEEDED** | Elevate Lite provides its own utility classes (`elv-flex`, `elv-gap-4`, `elv-p-6`, `elv-text-sm`, etc.) |
| Analytics mock data | **STILL NEEDED** | Must generate advertising-specific time-series data |

---

## 1. Screen-to-Page Mapping

34 Figma screens collapse into **7 actual HTML pages**. Most screens are state variants rendered conditionally on the same page.

| # | HTML Page | Figma Screens (Variant Of) | Rendering Logic |
|---|---|---|---|
| 1 | `pages/index.html` | "G2 Advertising" (1025:22749, 1025:27743, 1736:23445, 1736:23801, 1736:23963, 1736:24128) | Onboarding landing. Shows product cards with "Set Up" or "Manage" CTAs based on product status. |
| 2 | `pages/dashboard.html` | "Dashboard - Both Active" (1025:24098), "Dashboard - Only Clicks Active" (1025:24374), "Dashboard - Only Paid Promos Active" (1025:24579, 1056:12068), Billing frames (1097:12905, 1097:12909, 1097:12912, 1096:11185) | Single page. Conditionally renders G2 Clicks card (left) and/or Paid Promos card (right) based on `g2Clicks.status` and `paidPromos.status`. Billing & Settings displayed inline with "Edit" buttons routing to setup pages. |
| 3 | `pages/clicks-setup.html` | "Paid Promotions Set Up" (1025:28054), "Custom URL" (1040:12966, 1033:11347), component frames (1056:14817–14865, 1053:17739) | Multi-step form: Audience & Targeting > Budget > CTA Settings > Billing. Steps toggle visibility, not separate pages. |
| 4 | `pages/clicks-checkout.html` | "Check Out - Invoice" (1028:34511, 1056:11784), "Check Out - CC (existing)" (1028:36472), "Check Out - CC (no CC)" (1028:36774) | Single page. Payment method toggle (Invoice vs CC) renders different form sections. |
| 5 | `pages/promos-setup.html` | Paid Promotions setup frames, component detail frames | Multi-step: Category/Product Selection > CTA Customization > Payment Method. |
| 6 | `pages/promos-checkout.html` | Checkout frames for paid promotions | Same pattern as clicks-checkout with invoice/CC toggle. |
| 7 | `pages/analytics.html` | "Analytics - G2 Clicks Active" (1012:12249), "Analytics - G2 Clicks Inactive" (1012:10808), "Analytics - Paid Promos Active" (1013:18350), "Analytics - Paid Promos Inactive" (1013:17658) | Single page with tabs (G2 Clicks / Paid Promotions). Each tab renders active state (charts + data) or inactive state (setup prompt) based on product status. |

**Reference-only frames** (not separate pages): "Current Flow" (1053:14631) is a Figma-only flow diagram. Unnamed "Frame 1430102xxx" entries are isolated component explorations.

---

## 2. Architecture & File Structure

```
g2-advertising-prototype/
├── prototype-builder-prompt.md          # Tech spec (existing)
├── .sisyphus/plans/                     # This roadmap
├── CLAUDE.md                            # Agent context (new — modeled on g2-activate's)
│
├── shared/
│   └── elevate-lite/                    # Git submodule → schildsG2/elevate-lite
│       ├── tokens/elevate.css           # Design tokens (300+ CSS vars)
│       ├── components/elevate.css       # Component styles
│       ├── components/templates/        # 45+ HTML templates
│       │   └── navigation/
│       │       └── vendor-admin-shell.html  # VA Shell (THE shell)
│       ├── icons/                       # 293 SVG icons
│       └── design-system/DESIGN.md      # Design spec
│
├── g2-advertising-state.js              # State management IIFE (FROZEN after Phase 0)
│
├── pages/
│   ├── index.html                       # Onboarding / landing
│   ├── dashboard.html                   # Main dashboard (3 variants + inline billing)
│   ├── clicks-setup.html                # G2 Clicks multi-step setup
│   ├── clicks-checkout.html             # G2 Clicks checkout
│   ├── promos-setup.html                # Paid Promotions multi-step setup
│   ├── promos-checkout.html             # Paid Promotions checkout
│   └── analytics.html                   # Analytics with tabs (4 variants)
│
└── assets/
    └── images/                          # Product logos, competitor avatars
```

**Key difference from original plan**: No `shared/tokens.css`, `shared/base.css`, `shared/components.css`, `shared/components.js`, or `css/` directory. Elevate Lite provides all of these. Page-specific styles go in `<style>` blocks within each HTML file (matching the g2-activate pattern where each page is self-contained).

### Key Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| **Design system** | Elevate Lite via git submodule | Already built for this exact use case. 300+ tokens, 45+ component templates, VA shell included. |
| **Styling approach** | Elevate utility classes (`elv-flex`, `elv-gap-4`, `elv-p-6`) + `<style>` blocks per page | Matches g2-activate pattern. No build step. No Tailwind needed. |
| **Page shell** | `vendor-admin-shell.html` adapted per page | Complete VA nav with G2 Advertising sidebar item already present. Copy shell, customize content area. |
| **Charts** | Chart.js via CDN | Lightweight, CDN-available, handles line/bar/doughnut for analytics. |
| **State pattern** | Fork of `prototype-state.js` → `g2-advertising-state.js` | Same IIFE + localStorage pattern proven in g2-activate. New schema for advertising domain. |
| **Font** | Figtree via Elevate tokens (Google Fonts link in shell) | Already configured in the VA shell template. |
| **Initial state presets** | Two presets: `FRESH` (empty, for setup demos) and `POPULATED` (active campaigns, for dashboard demos) | Supports both demo narratives. |
| **Page template pattern** | Each page is self-contained HTML (shell + styles + content + scripts) | Matches g2-activate. No shared JS components file needed — shell HTML is copied per page. |

---

## 3. State Schema Contract

Every agent reads this. No agent modifies `g2-advertising-state.js` after Phase 0.

```javascript
const G2AdvertisingState = (function() {
  const STORAGE_KEY = 'g2AdvertisingState';

  const INITIAL_STATE_POPULATED = {
    _version: 1,
    _preset: 'populated',

    // ===== G2 CLICKS (PPC) =====
    g2Clicks: {
      status: 'active',        // 'none' | 'pending' | 'active' | 'inactive' | 'paused'
      setupStep: 5,            // 0 = not started, 1-4 = step in progress, 5 = complete
      plan: {
        topics: [
          { id: 'topic-1', name: 'Marketing Automation', active: true },
          { id: 'topic-2', name: 'Email Marketing', active: true },
          { id: 'topic-3', name: 'Social Media Analytics', active: true },
          { id: 'topic-4', name: 'CRM Software', active: true }
        ],
        competitors: [
          { id: 'comp-1', name: 'Trustpilot', icon: 'trustpilot_icon.png' },
          { id: 'comp-2', name: 'ManyChat', icon: 'manychat_symbol.png' },
          { id: 'comp-3', name: 'HighLevel', icon: 'highlevel_icon.jpeg' },
          { id: 'comp-4', name: 'Bitly', icon: 'bitly_symbol.png' },
          { id: 'comp-5', name: 'Lusha', icon: 'lusha_symbol.png' }
        ],
        budget: {
          currentSpend: 0,
          limit: null,               // null = "No Limit"
          spendNotification: 1750
        },
        cta: {
          text: 'Visit Website',
          destination: 'www.companywebsite.com',
          type: 'company_website'    // 'book_demo' | 'company_website' | 'free_trial' | 'custom_url'
        },
        audience: { segments: [], regions: [] }
      },
      billing: {
        cycle: 'monthly',
        nextPaymentDate: '2025-07-01',
        paymentMethod: 'invoice'     // 'invoice' | 'cc'
      }
    },

    // ===== PAID PROMOTIONS =====
    paidPromos: {
      status: 'active',              // 'none' | 'active' | 'inactive'
      setupStep: 5,
      plan: {
        categories: [
          { id: 'cat-1', name: 'CRM', active: true },
          { id: 'cat-2', name: 'Marketing Automation', active: true },
          { id: 'cat-3', name: 'ABM', active: true }
        ],
        competitors: [
          { id: 'comp-1', name: 'Trustpilot', icon: 'trustpilot_icon.png' },
          { id: 'comp-2', name: 'ManyChat', icon: 'manychat_symbol.png' },
          { id: 'comp-3', name: 'HighLevel', icon: 'highlevel_icon.jpeg' },
          { id: 'comp-4', name: 'Bitly', icon: 'bitly_symbol.png' },
          { id: 'comp-5', name: 'Lusha', icon: 'lusha_symbol.png' }
        ],
        cta: {
          text: 'Visit Website',
          destination: 'www.productwebsite.com',
          type: 'company_website'
        },
        adStyle: 'turnkey',          // 'turnkey' | 'custom'
        customAdUrl: null,
        autoRenew: true
      },
      billing: { paymentMethod: 'invoice' }
    },

    // ===== ANALYTICS MOCK DATA =====
    analytics: {
      activeTab: 'clicks',
      dateRange: { start: '2025-01-01', end: '2025-06-30' },
      clicks: {
        timeSeries: [],              // Generated in Phase 0: { date, clicks, impressions, spend }
        summary: { totalClicks: 0, totalImpressions: 0, ctr: 0, totalSpend: 0 },
        byCategory: [],
        byCompetitor: []
      },
      promos: {
        timeSeries: [],
        summary: { totalReach: 0, totalClicks: 0, ctr: 0 },
        byCategory: [],
        byPlacement: []
      }
    },

    // ===== CHECKOUT (transient) =====
    checkout: {
      active: false,
      flow: null,                    // 'clicks' | 'promos'
      paymentMethod: 'invoice',
      step: 'details'
    },

    // ===== UI STATE =====
    ui: { currentPage: 'index' }
  };

  const INITIAL_STATE_FRESH = {
    ...INITIAL_STATE_POPULATED,
    _preset: 'fresh',
    g2Clicks: { ...INITIAL_STATE_POPULATED.g2Clicks, status: 'none', setupStep: 0 },
    paidPromos: { ...INITIAL_STATE_POPULATED.paidPromos, status: 'none', setupStep: 0 },
    analytics: {
      ...INITIAL_STATE_POPULATED.analytics,
      clicks: { timeSeries: [], summary: { totalClicks: 0, totalImpressions: 0, ctr: 0, totalSpend: 0 }, byCategory: [], byCompetitor: [] },
      promos: { timeSeries: [], summary: { totalReach: 0, totalClicks: 0, ctr: 0 }, byCategory: [], byPlacement: [] }
    }
  };

  // Public API (same pattern as g2-activate's prototype-state.js)
  return {
    get, save, reset, switchPreset,
    // Domain methods:
    beginClicksSetup, advanceClicksStep, completeClicksSetup,
    beginPromosSetup, advancePromosStep, completePromosSetup,
    beginCheckout, completeCheckout, abandonCheckout,
    updateBudget, updateCTA, updateAudience,
    updateCreditDisplay  // Auto-update all [data-*] display elements
  };
})();
```

### State Mutation Contracts (Who Writes What)

| Agent / Page | WRITES | READS |
|---|---|---|
| `index.html` | `ui.currentPage` | `g2Clicks.status`, `paidPromos.status` |
| `dashboard.html` | `ui.currentPage` | `g2Clicks.*`, `paidPromos.*` (read-only display) |
| `clicks-setup.html` | `g2Clicks.setupStep`, `g2Clicks.plan.*`, `g2Clicks.billing.*`, `g2Clicks.status` | `g2Clicks.*` |
| `clicks-checkout.html` | `checkout.*`, `g2Clicks.status` (→ active), `g2Clicks.billing.*` | `g2Clicks.plan.*`, `checkout.*` |
| `promos-setup.html` | `paidPromos.setupStep`, `paidPromos.plan.*`, `paidPromos.billing.*`, `paidPromos.status` | `paidPromos.*` |
| `promos-checkout.html` | `checkout.*`, `paidPromos.status` (→ active), `paidPromos.billing.*` | `paidPromos.plan.*`, `checkout.*` |
| `analytics.html` | `analytics.activeTab`, `analytics.dateRange` | `g2Clicks.status`, `paidPromos.status`, `analytics.*` |

---

## 4. Phased Implementation Plan

### Phase 0 — Foundation (Sequential, Single Agent)

**Owner**: Foundation Agent
**Duration**: ~1-2 hours (dramatically reduced — most assets exist)
**Prerequisite**: None

| Task | File(s) | Details |
|---|---|---|
| 0.1 Init repo + submodule | `.gitmodules`, `shared/elevate-lite/` | `git init` + `git submodule add https://github.com/schildsG2/elevate-lite.git shared/elevate-lite` |
| 0.2 State management | `g2-advertising-state.js` | Fork pattern from `g2-activate-prototype/prototype-state.js`. New IIFE with advertising schema (Section 3), both presets, all domain methods, Shift+R reset. FROZEN after this. |
| 0.3 Analytics mock data | Inline in `g2-advertising-state.js` | Generate 6-month daily time-series for both products. Clicks: 5-50/day, impressions: 500-5000/day. Promos: reach 1000-10000/day, clicks 50-500/day. |
| 0.4 Page template | `pages/template-advertising.html` | Adapt VA shell (`vendor-admin-shell.html`) for advertising context: update sidebar hrefs to point to advertising pages, set "G2 Advertising" nav item as active/expanded, add `g2-advertising-state.js` script reference, add Elevate CSS imports. Include `<!-- PAGE CONTENT -->` placeholder. |
| 0.5 CLAUDE.md | `CLAUDE.md` | Agent context doc (modeled on g2-activate's): state schema reference, page inventory, Elevate integration patterns, component class names, QA notes. |
| 0.6 Competitor avatars | `assets/images/` | Download/create small avatar images for Trustpilot, ManyChat, HighLevel, Bitly, Lusha (referenced in state schema). |

**Per-Task QA Scenarios (Phase 0)**:

| Task | Tool | Steps | Expected Result |
|---|---|---|---|
| 0.1 | Terminal | `ls shared/elevate-lite/tokens/elevate.css` | File exists. `git submodule status` shows clean checkout. |
| 0.2 | Browser Console | Open `pages/template-advertising.html` → `G2AdvertisingState.get()` | Returns full state object. `._preset === 'populated'`. `.g2Clicks.status === 'active'`. `.g2Clicks.plan.topics` has 4 items. |
| 0.2b | Browser Console | `G2AdvertisingState.switchPreset('fresh')` → `G2AdvertisingState.get()` | `.g2Clicks.status === 'none'`. `.paidPromos.status === 'none'`. |
| 0.2c | Browser | Press `Shift+R` → Confirm dialog | Redirects to `index.html`. `localStorage.getItem('g2AdvertisingState')` is `null`. |
| 0.3 | Browser Console | `G2AdvertisingState.get().analytics.clicks.timeSeries.length` | `>= 180` (6 months daily). Each entry has `{ date, clicks, impressions, spend }` with non-zero values. |
| 0.4 | Browser | Open `pages/template-advertising.html` | VA shell renders: dark sidebar (collapsed 72px), header with "Acme Inc." product switcher. Hovering sidebar expands to 240px. "G2 Advertising" nav item visible with "Manage Ads" + "PPC Analytics" sub-items. |
| 0.4b | Browser | Click sidebar nav items | Links point to advertising page URLs (`dashboard.html`, `analytics.html`, etc.). |
| 0.6 | File check | `ls assets/images/` | Contains avatar images for 5 competitors. |

**FREEZE POINT**: After Phase 0, `g2-advertising-state.js` and `pages/template-advertising.html` are locked.

---

### Phase 1 — Core Pages (Parallel, 4 Agents)

**Prerequisite**: Phase 0 FROZEN
**Duration**: ~3-4 hours per agent (parallel)

Each agent copies `template-advertising.html` as their starting point and replaces the content area.

| Agent | Page | Figma Reference Nodes | Key Interactions |
|---|---|---|---|
| **Agent A** | `pages/index.html` | 1025:22749, 1025:27743 | Product cards with status-aware CTAs ("Set Up" / "Manage"). Routes to setup or dashboard. |
| **Agent B** | `pages/dashboard.html` | 1025:24098, 1025:24374, 1025:24579 | Conditional two-column layout. G2 Clicks card (left): audience, budget, CTA, billing summary. Paid Promos card (right): placements, CTA, notifications. Edit buttons route to setup pages. |
| **Agent C** | `pages/clicks-setup.html` | 1025:28054, 1040:12966, 1033:11347 | Multi-step form (4 steps). Topics/categories with chips, competitor selection, budget inputs, CTA dropdown + custom URL, audience targeting. Save to state on each step. |
| **Agent D** | `pages/analytics.html` | 1012:12249, 1012:10808, 1013:18350, 1013:17658 | Tab navigation (Clicks / Promos). Active: Chart.js charts + summary metrics + category breakdown. Inactive: setup prompt with CTA. Date range filter. |

**Agent Rules**:
- Copy `template-advertising.html` as starting point. Add page-specific styles in `<style>` block.
- Use Elevate classes: `elv-flex`, `elv-gap-4`, `elv-p-6`, `elv-text-sm`, `elv-font-semibold`, `btn btn--primary btn--md`, etc.
- Wrap content in `<div elv>` container per Elevate convention.
- Use `G2AdvertisingState.get()` to read, `G2AdvertisingState.save()` to write. Call domain methods for mutations.
- Use `figma_get_design_context` with Figma node IDs for pixel-accurate layout reference.
- Reference `shared/elevate-lite/design-system/DESIGN.md` for component specs.
- Reference `shared/elevate-lite/components/ELEVATE_COMPONENTS.md` for class name patterns.
- Never modify `g2-advertising-state.js` or `shared/` files.

**Per-Task QA Scenarios (Phase 1)**:

**Agent A — index.html**:

| # | Tool | Steps | Expected Result |
|---|---|---|---|
| A1 | Browser | Open with POPULATED preset | Two product cards: "G2 Clicks" (Active badge) + "Paid Promotions" (Active badge). Each shows "Manage" button. |
| A2 | Browser | Open with FRESH preset | Two cards with "Set Up" buttons. No status badges. |
| A3 | Browser | Click "Manage" on G2 Clicks | Navigates to `dashboard.html`. |
| A4 | Browser | Click "Set Up" on G2 Clicks (FRESH) | Navigates to `clicks-setup.html`. |
| A5 | Browser | Zero console errors | Confirmed. |

**Agent B — dashboard.html**:

| # | Tool | Steps | Expected Result |
|---|---|---|---|
| B1 | Browser | POPULATED preset (both active) | Two-column: Left = G2 Clicks card (Active badge, 4 topic chips, 5 competitor chips, budget stats: $0 / No Limit / $1,750, CTA: Visit Website / www.companywebsite.com, billing: Monthly / July 01 2025). Right = Paid Promotions card (same structure). |
| B2 | Browser Console | Set `g2Clicks.status='active'`, `paidPromos.status='none'` → refresh | Only G2 Clicks card renders. |
| B3 | Browser Console | Set both to `'none'` → refresh | Empty state: both columns show setup prompts. |
| B4 | Browser | Click "Edit" on Audience & Targeting | Navigates to `clicks-setup.html`. |
| B5 | Browser | Sidebar shows "G2 Advertising" → "Manage Ads" highlighted | Confirmed. |
| B6 | Browser | FRESH preset → open dashboard | Empty state messaging, no broken layout. |

**Agent C — clicks-setup.html**:

| # | Tool | Steps | Expected Result |
|---|---|---|---|
| C1 | Browser | Open page | Step 1 (Audience & Targeting) visible. Steps 2-4 hidden. Step indicator shows 1/4. |
| C2 | Browser | Toggle topic chips | Chips toggle filled/outline. State reflects: `G2AdvertisingState.get().g2Clicks.plan.topics`. |
| C3 | Browser | Advance through all 4 steps | Step 1: Topics + Competitors. Step 2: Budget inputs. Step 3: CTA dropdown + URL. Step 4: Billing method. |
| C4 | Browser | Step 3: select "Custom URL" | Custom URL input appears. URL updates state. |
| C5 | Browser | Complete all steps → "Continue to Checkout" | Navigates to `clicks-checkout.html`. Status = `'pending'`. SetupStep = `5`. |
| C6 | Browser | Click "Back" on step 2 | Returns to step 1 with values intact. |

**Agent D — analytics.html**:

| # | Tool | Steps | Expected Result |
|---|---|---|---|
| D1 | Browser | POPULATED preset | "G2 Clicks" tab active. Line chart with 6-month data. Summary row: Total Clicks, Impressions, CTR, Spend — non-zero. |
| D2 | Browser | Click "Paid Promotions" tab | Tab switches. Chart re-renders with promos data. Summary: Reach, Clicks, CTR. |
| D3 | Browser Console | Set `g2Clicks.status='none'` → refresh → Clicks tab | Inactive state: "Set up G2 Clicks to view analytics" + CTA to `clicks-setup.html`. |
| D4 | Browser | Change date range filter | Chart + summary update to reflect filtered range. |
| D5 | Browser | All 4 variant combos have zero console errors | Confirmed. |

---

### Phase 2 — Checkout & Promos Setup (Parallel, 2 Agents)

**Prerequisite**: Phase 1 complete
**Duration**: ~2-3 hours per agent

| Agent | Page | Details |
|---|---|---|
| **Agent E** | `pages/clicks-checkout.html` | Invoice vs CC toggle. Light validation (required fields, disabled submit). "Complete" flips `g2Clicks.status` → `active`, redirects to dashboard. |
| **Agent F** | `pages/promos-setup.html` + `pages/promos-checkout.html` | Promos setup (mirrors clicks-setup) + checkout. |

**Per-Task QA Scenarios (Phase 2)**:

| # | Tool | Steps | Expected Result |
|---|---|---|---|
| E1 | Browser | Open after clicks-setup complete (`status='pending'`) | Order summary + Invoice payment form (default). |
| E2 | Browser | Toggle to Credit Card | CC fields appear (card, expiry, CVV). Invoice hides. |
| E3 | Browser | Click "Complete" with empty required fields | Submit disabled or fields highlighted. |
| E4 | Browser | Fill fields → "Complete" | `g2Clicks.status` → `'active'`. Redirects to dashboard. Dashboard shows Active G2 Clicks card. |
| E5 | Browser | Navigate away mid-checkout → return | Checkout state reset. Must restart. |
| F1 | Browser | FRESH → "Set Up" Paid Promos → complete steps → checkout → complete → dashboard | Paid Promos card shows "Active". G2 Clicks still "none". |

---

### Phase 3 — Integration & Polish (Sequential, 1-2 Agents)

**Prerequisite**: All pages built
**Duration**: ~2 hours

| # | Tool | Steps | Expected Result |
|---|---|---|---|
| 3.1a | Browser | FRESH → index → Set Up Clicks → 4 steps → checkout → complete → dashboard | G2 Clicks "Active". Promos empty state. |
| 3.1b | Browser | Continue → Set Up Promos → steps → checkout → dashboard | Both cards "Active" (matches Figma 1025:24098). |
| 3.1c | Browser | → Analytics sidebar | Clicks tab: chart data. Promos tab: chart data. |
| 3.2a | Browser | `dashboard.html` → Shift+R → Confirm | Redirects to index. localStorage cleared. Both products show "Set Up". |
| 3.2b | Browser | Shift+R from every page (7 pages) | All redirect cleanly. |
| 3.3a | Console | Set `g2Clicks.status='active'`, `paidPromos.status='none'` → dashboard | Clicks-only variant (matches Figma 1025:24374). |
| 3.3b | Console | Both `'none'` → dashboard | Empty state. No JS errors. |
| 3.4a | Browser + Figma | Compare dashboard (both active) against Figma 1025:24098 | Layout, spacing, colors, typography match. |
| 3.5a | Browser | FRESH preset → visit all 7 pages | Every page renders. No JS errors. Appropriate empty states. |
| 3.6a | Browser | Click every sidebar link, every "Edit" button, every breadcrumb | All route correctly. Active states highlight. |

---

## 5. Concurrency Contract

### File Ownership (Parallel Phases)

| File | Owner | Others May |
|---|---|---|
| `g2-advertising-state.js` | Foundation Agent (Phase 0) | READ only. Call methods only. Never modify. |
| `shared/elevate-lite/*` | Submodule (external) | READ only. Never modify. |
| `pages/template-advertising.html` | Foundation Agent | COPY as starting point. Never modify original. |
| `pages/index.html` | Agent A | No other agent touches. |
| `pages/dashboard.html` | Agent B | No other agent touches. |
| `pages/clicks-setup.html` | Agent C | No other agent touches. |
| `pages/clicks-checkout.html` | Agent E | No other agent touches. |
| `pages/promos-setup.html` | Agent F | No other agent touches. |
| `pages/promos-checkout.html` | Agent F | No other agent touches. |
| `pages/analytics.html` | Agent D | No other agent touches. |

### Communication Protocol

If an agent needs a new shared component or state method:
1. Document the need (what method/component, expected API).
2. Flag as a Phase 3 integration task.
3. Continue with a local stub.
4. NEVER modify shared files during parallel phases.

---

## 6. Component Usage Guide (from Elevate Lite)

Agents should use these existing Elevate patterns. NO custom component CSS unless Elevate doesn't cover it.

| UI Element | Elevate Pattern | Reference |
|---|---|---|
| **Buttons** | `<button class="btn btn--primary btn--md">Label</button>` | 5 variants × 3 sizes |
| **Status Badge** | `<span class="badge badge--success">Active</span>` | success, warning, critical, info, neutral |
| **Chip** | `<div class="chip"><img src="..." class="chip__avatar"> <span>Label</span></div>` | With optional avatar |
| **Card** | `<div class="elv-bg-neutral-0 elv-border elv-border-light elv-rounded-md elv-p-6 elv-shadow-1">` | Standard card pattern |
| **Form inputs** | `<input class="form-control" type="text">` | Elevate form styling |
| **Tabs** | Use tab pattern from `template-prospects.html` | Primary + secondary tab styles |
| **Breadcrumbs** | Breadcrumb pattern from templates | Separator: `›` |
| **Layout** | `elv-flex`, `elv-gap-{n}`, `elv-items-center`, `elv-justify-between` | Flexbox utilities |
| **Typography** | `elv-text-{size}`, `elv-font-{weight}`, `elv-text-{color}` | Full scale in ELEVATE_COMPONENTS.md |
| **Spacing** | `elv-p-{n}`, `elv-m-{n}`, `elv-px-{n}`, `elv-py-{n}`, `elv-mb-{n}` | 4px grid (n = steps) |
| **Icons** | Material Symbols: `<span class="material-symbols-outlined">icon_name</span>` | Already loaded in shell |

---

## 7. Resolved Design Decisions

| # | Decision | Choice | Rationale |
|---|---|---|---|
| 1 | **Design system** | Elevate Lite via submodule. No Tailwind CDN. | Purpose-built for these prototypes. All tokens, components, utilities included. |
| 2 | **Demo presets** | Two: `FRESH` + `POPULATED`. No third. | Mid-setup reachable by walking through from FRESH. |
| 3 | **Checkout fidelity** | Light validation (required fields highlighted, disabled submit). No inline error messages. | Feels real without 3x effort. |
| 4 | **Analytics charts** | Full interactive Chart.js with pre-generated 6-month mock data. | Key demo surface. Static images undermine "functioning" goal. |
| 5 | **Deployment** | Local dev (`python3 -m http.server` or `npx serve`). | Deployment config trivial to add later. |
| 6 | **Settings page** | No separate page. Billing inline on dashboard cards. "Edit" routes to setup pages. | Figma shows inline, not standalone. |
| 7 | **Figma extraction** | Agents use `figma_get_design_context` per-screen during implementation. | More accurate than a spec doc. |
| 8 | **Page shell pattern** | Copy VA shell into each page (self-contained pages). No shared JS component renderer. | Matches g2-activate pattern. Simpler. Each page is independently functional. |

---

## 8. Risk Mitigations Summary

| Risk | Severity | Mitigation |
|---|---|---|
| `state.js` merge conflicts | Critical | Single owner in Phase 0, FROZEN for all parallel phases |
| 34 screens → scope explosion | Critical | Explicit screen-to-page mapping (Section 1): 7 pages, not 34 |
| Navigation divergence | Critical | All pages copy the same VA shell template. Sidebar structure is identical. |
| Checkout doesn't update product status | High | State mutation contract table (Section 3) |
| Analytics has no mock data | High | Pre-generated in Phase 0 task 0.3 |
| Design token drift | Eliminated | Elevate Lite submodule is the single source of truth. No extraction needed. |
| Agents invent custom CSS | Medium | Agent rules: use Elevate classes first. Reference ELEVATE_COMPONENTS.md and DESIGN.md. |
| Empty states not handled | Medium | Explicit QA for FRESH preset on every page |
| Chart library inconsistency | Medium | Chart.js standardized, CDN link in template |
