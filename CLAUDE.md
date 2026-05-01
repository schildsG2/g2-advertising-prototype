# G2 Advertising Prototype — Agent Context

> Last updated: 2026-04-30

---

## Overview

Functional HTML prototype of G2's Advertising product space (G2 Clicks PPC + Paid Promotions). Browser-based state via localStorage. No server, no build step.

**Design system**: Elevate Lite (submodule at `shared/elevate-lite`)
**State management**: `g2-advertising-state.js` (IIFE, localStorage, Shift+R reset)
**Shell**: Vendor Admin shell adapted from `shared/elevate-lite/components/templates/navigation/vendor-admin-shell.html`

---

## File Structure

```
g2-advertising-prototype/
├── CLAUDE.md                            ← This file
├── prototype-builder-prompt.md          ← Original tech spec
├── g2-advertising-state.js              ← State management (FROZEN)
├── shared/
│   └── elevate-lite/                    ← Git submodule (DO NOT MODIFY)
│       ├── tokens/elevate.css           ← Design tokens
│       ├── components/elevate.css       ← Component styles
│       ├── components/templates/        ← HTML templates
│       ├── icons/                       ← 293 SVG icons
│       └── design-system/DESIGN.md      ← Authoritative design spec
├── pages/
│   ├── template-advertising.html        ← Base template (FROZEN — copy, don't modify)
│   ├── index.html                       ← Onboarding landing
│   ├── dashboard.html                   ← Dashboard (3 conditional variants)
│   ├── clicks-setup.html                ← G2 Clicks 4-step setup wizard
│   ├── clicks-checkout.html             ← Checkout (Invoice/CC toggle)
│   ├── promos-setup.html                ← Paid Promotions setup
│   ├── promos-checkout.html             ← Paid Promotions checkout
│   └── analytics.html                   ← Tabbed analytics (4 variants)
└── assets/
    └── images/                          ← Competitor avatar SVGs
```

---

## State Management

**File**: `g2-advertising-state.js` (FROZEN — do not modify)

### Reading State
```javascript
const state = G2AdvertisingState.get();
// state.g2Clicks.status     → 'none' | 'pending' | 'active' | 'inactive' | 'paused'
// state.paidPromos.status   → 'none' | 'active' | 'inactive'
// state.g2Clicks.plan.topics → [{ id, name, active }]
// state.analytics.clicks.timeSeries → [{ date, clicks, impressions, spend }]
```

### Writing State (use domain methods, not raw save)
```javascript
G2AdvertisingState.beginClicksSetup();        // status → 'pending', setupStep → 1
G2AdvertisingState.advanceClicksStep();        // setupStep++
G2AdvertisingState.retreatClicksStep();        // setupStep--
G2AdvertisingState.completeClicksSetup();      // setupStep → 5, status stays 'pending'
G2AdvertisingState.updateClicksPlan({ topics: [...] });
G2AdvertisingState.updateBudget({ limit: 5000 });
G2AdvertisingState.updateCTA('clicks', { type: 'custom_url', destination: '...' });

G2AdvertisingState.beginCheckout('clicks');     // checkout.active → true
G2AdvertisingState.updateCheckout({ paymentMethod: 'cc' });
G2AdvertisingState.completeCheckout();          // product status → 'active', checkout reset
G2AdvertisingState.abandonCheckout();           // checkout reset only

G2AdvertisingState.setAnalyticsTab('promos');
G2AdvertisingState.getFilteredTimeSeries('clicks');  // returns filtered by dateRange
```

### Presets
```javascript
G2AdvertisingState.switchPreset('fresh');       // Both products 'none', no analytics
G2AdvertisingState.switchPreset('populated');   // Both 'active', 6 months of data
```

### Auto-binding Display Elements
```html
<span data-state="g2Clicks.plan.budget.currentSpend">$0</span>
```
Call `G2AdvertisingState.updateDisplayElements()` after state changes to refresh all `[data-state]` elements.

### Reset
Shift+R → confirms → clears localStorage → redirects to index.html.

---

## Creating a New Page

1. Copy `pages/template-advertising.html` to your new page name
2. Update `<title>` tag
3. Replace `<!-- PAGE CONTENT -->` with your content inside `<div elv>`
4. Add page-specific styles in the existing `<style>` block
5. Add page-specific JS before `</body>` (after the state.js and shell script tags)

### Elevate Classes (use these, don't write custom CSS)
```html
<div elv>
  <!-- Layout -->
  <div class="elv-flex elv-gap-4 elv-items-center elv-justify-between">...</div>
  <div class="elv-flex-col elv-gap-6">...</div>

  <!-- Typography -->
  <h1 class="elv-text-2xl elv-font-bold elv-text-default">Heading</h1>
  <p class="elv-text-sm elv-text-subtle">Body text</p>

  <!-- Spacing -->
  <div class="elv-p-6 elv-mb-4">Padded container</div>

  <!-- Buttons -->
  <button class="btn btn--primary btn--md">Primary</button>
  <button class="btn btn--secondary btn--sm">Secondary</button>

  <!-- Cards -->
  <div class="elv-bg-neutral-0 elv-border elv-border-light elv-rounded-md elv-p-6 elv-shadow-1">
    Card content
  </div>

  <!-- Badges -->
  <span class="badge badge--success">Active</span>
  <span class="badge badge--warning">Pending</span>

  <!-- Chips -->
  <div class="chip">
    <img src="../assets/images/trustpilot_icon.svg" class="chip__avatar">
    <span>Trustpilot</span>
  </div>

  <!-- Form inputs -->
  <input class="form-control" type="text" placeholder="Enter value">
  <select class="form-control">...</select>
</div>
```

### Full Reference
- Component patterns: `shared/elevate-lite/components/ELEVATE_COMPONENTS.md`
- Design spec: `shared/elevate-lite/design-system/DESIGN.md`
- Live demo: open `shared/elevate-lite/components/elevate-demo.html` in browser

---

## Figma References

**File key**: `JGji8xluxhbmbdxOwSbLBj`

| Page | Figma Node IDs |
|---|---|
| index.html | 1025:22749, 1025:27743 |
| dashboard.html | 1025:24098 (both active), 1025:24374 (clicks only), 1025:24579 (promos only) |
| clicks-setup.html | 1025:28054, 1040:12966, 1033:11347 |
| clicks-checkout.html | 1028:34511, 1028:36472, 1028:36774 |
| analytics.html | 1012:12249 (clicks active), 1012:10808 (clicks inactive), 1013:18350 (promos active), 1013:17658 (promos inactive) |

Use `figma_get_design_context(nodeId, fileKey)` for pixel-accurate specs.

---

## Page Ownership (Parallel Phases)

Each page has exactly one owner. No two agents modify the same file.

| File | Owner | Constraint |
|---|---|---|
| `g2-advertising-state.js` | Foundation (Phase 0) | FROZEN — read-only for all page agents |
| `template-advertising.html` | Foundation (Phase 0) | FROZEN — copy as starting point, never modify |
| `shared/elevate-lite/*` | Submodule | NEVER modify |
| `pages/[page].html` | Assigned agent | Exclusive ownership |

---

## Key Mantras

- Elevate first — don't invent UI patterns
- Use domain methods — don't write raw state mutations
- Self-contained pages — all styles in `<style>`, all scripts inline
- 4px spacing grid
- No pure black text (use `elv-text-default` which is dark gray)
- Figtree font via tokens (already loaded in shell)
