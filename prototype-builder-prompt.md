# Functional HTML Prototype Builder — Technical Specification

> **Context for building browser-based, stateful prototypes with no backend**  
> Use this as system context when working with an AI assistant to build interactive prototypes

---

## Overview

This specification describes how to build **fully functional HTML prototypes** that:

- Run entirely in the browser (no server/backend required)
- Maintain state across page navigation using localStorage
- Work on static hosting (GitHub Pages, Vercel, Netlify, etc.)
- Integrate with a design system for production-fidelity UI
- Allow users to interact, make changes, and see those changes persist
- Include a built-in demo reset mechanism

**Philosophy:** This is NOT a clickable mockup. It's a functional prototype where filters work, forms submit, data persists, and the user experience feels real.

---

## Core Architecture

### 1. State Management Pattern

**Single source of truth:** All application state lives in a single JavaScript file that manages localStorage.

**Implementation:**

```javascript
const [YourAppName]State = (function() {
  const STORAGE_KEY = 'yourAppStateKey';
  
  const INITIAL_STATE = {
    // Define your data model here
    // Example: credits, user selections, items lists, etc.
  };
  
  function init() {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STATE));
    }
  }
  
  function get() {
    init();
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  }
  
  function save(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    
    // Dispatch event so other pages can react
    window.dispatchEvent(new CustomEvent('yourAppStateChange', {
      detail: state
    }));
  }
  
  function reset() {
    localStorage.removeItem(STORAGE_KEY);
    // Clear any related localStorage keys
    init();
    window.location.reload();
  }
  
  // Add domain-specific methods here
  // Example: unlockItem(), addToCart(), submitForm(), etc.
  
  // Initialize on load
  init();
  
  // Public API
  return {
    get,
    save,
    reset,
    // ... your custom methods
  };
})();
```

**Key principles:**

- **IIFE pattern** — Encapsulates state logic, exposes only what's needed
- **Initialization** — Auto-creates initial state on first load
- **Event dispatching** — Allows multi-page reactivity
- **Domain methods** — Add operations specific to your prototype (e.g., `unlockItem()`, `addToCart()`)

### 2. Demo Reset Mechanism

**Pattern:** Keyboard shortcut to reset all state and return to starting conditions.

**Implementation:**

```javascript
// Add to your state management file
document.addEventListener('keydown', (e) => {
  if (e.shiftKey && e.key === 'R') {
    if (confirm('Reset demo data? This will clear all changes and return to the starting state.')) {
      [YourAppName]State.reset();
      window.location.href = 'your-starting-page.html'; // Redirect to first page
    }
  }
});
```

**User experience:**
- Press `Shift + R` from any page
- Confirmation dialog prevents accidental resets
- Instant return to pristine demo state
- Critical for demos, user testing, and presentations

### 3. Data-Driven Rendering

**Pattern:** Define all mock data in your state file, render it dynamically via JavaScript.

**Benefits:**
- Easy to add/modify data without touching HTML
- Data structure is clear and centralized
- Supports filtering, sorting, searching
- Single source of truth for both "available" and "modified" states

**Example data structure:**

```javascript
const INITIAL_STATE = {
  items: [
    {
      id: 'item-001',
      name: 'Item Name',
      category: 'Category A',
      price: 99,
      status: 'available',
      metadata: {
        // Additional fields specific to your domain
      }
    },
    // ... more items
  ],
  userSelections: [],
  filters: {
    category: null,
    priceRange: { min: 0, max: 1000 }
  }
};
```

### 4. Multi-Page State Persistence

**Pattern:** State is automatically available across all pages.

**Implementation:**

```html
<!-- Include in every HTML page -->
<script src="../your-state-management.js"></script>

<script>
  // Access state on any page
  const state = [YourAppName]State.get();
  
  // Render based on state
  renderContent(state);
  
  // Listen for changes from other pages
  window.addEventListener('yourAppStateChange', (e) => {
    renderContent(e.detail);
  });
</script>
```

**Use cases:**
- User selects items on Page A → sees selections on Page B
- User modifies settings → changes reflect across all pages
- Detail pages load data based on URL parameters

### 5. URL Parameter Navigation

**Pattern:** Pass IDs via URL parameters for detail pages.

**Implementation:**

```javascript
// Link from list page
<a href="detail-page.html?id=item-001">View Details</a>

// On detail page
const params = new URLSearchParams(window.location.search);
const itemId = params.get('id');
const state = [YourAppName]State.get();
const item = state.items.find(i => i.id === itemId);

// Render item details
```

---

## Design System Integration

### Using a Git Submodule (Recommended)

**Setup:**

```bash
# Add design system as submodule
git submodule add [design-system-repo-url] shared/your-design-system
git submodule update --init --recursive
```

**HTML reference:**

```html
<link rel="stylesheet" href="../shared/your-design-system/tokens/styles.css">
<link rel="stylesheet" href="../shared/your-design-system/components/components.css">
```

**Deployment consideration (Vercel):**

If deploying to Vercel, you may need a `vercel.json` to enable submodule cloning:

```json
{
  "git": {
    "deploymentEnabled": {
      "main": true
    }
  },
  "buildCommand": "git submodule update --init --recursive"
}
```

### Alternative: Direct CSS Files

If submodules aren't feasible, copy design system CSS files directly into your project:

```
your-prototype/
├── styles/
│   ├── tokens.css
│   ├── components.css
│   └── utilities.css
```

---

## Template-Based Page Structure

### Pattern: Reusable Page Templates

**Purpose:** Maintain consistency across pages, reduce duplication.

**Structure:**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- UPDATE: Page title -->
  <title>[Page Name] — [Your App Name]</title>
  
  <!-- Design system styles -->
  <link rel="stylesheet" href="../shared/your-design-system/tokens.css">
  <link rel="stylesheet" href="../shared/your-design-system/components.css">
  
  <style>
    /* ===== GLOBAL CHROME ===== */
    /* Header, navigation, common UI elements */
    
    /* ===== PAGE-SPECIFIC STYLES ===== */
    /* Styles unique to this page */
  </style>
</head>
<body>
  
  <!-- ===== GLOBAL HEADER ===== -->
  <header class="app-header">
    <!-- Logo, navigation, user menu, etc. -->
  </header>
  
  <!-- ===== BREADCRUMBS ===== -->
  <nav class="breadcrumbs">
    <!-- Breadcrumb trail -->
  </nav>
  
  <!-- ===== PAGE HEADER ===== -->
  <div class="page-header">
    <h1>Page Title</h1>
    <div class="page-actions">
      <!-- Action buttons, status displays, etc. -->
    </div>
  </div>
  
  <!-- ===== TABS (if applicable) ===== -->
  <nav class="tabs">
    <!-- Primary and/or secondary tabs -->
  </nav>
  
  <!-- ===== PAGE CONTENT ===== -->
  <main class="page-content">
    <!-- Your page-specific content here -->
  </main>
  
  <!-- ===== STATE MANAGEMENT ===== -->
  <script src="../your-state-management.js"></script>
  
  <!-- ===== PAGE LOGIC ===== -->
  <script>
    // Page-specific JavaScript
    function initializePage() {
      const state = [YourAppName]State.get();
      // Render content based on state
    }
    
    document.addEventListener('DOMContentLoaded', initializePage);
  </script>
  
</body>
</html>
```

**Usage workflow:**

1. Create `template-base.html` with common structure
2. For each new page:
   - Copy template
   - Update `<title>` tag
   - Add page-specific styles in marked section
   - Add page-specific content in marked section
   - Add page-specific JavaScript for rendering/interactions

---

## Auto-Updating UI Elements

### Pattern: Data Attributes for Dynamic Updates

**Problem:** When state changes (e.g., credits deducted, cart count updated), you need to update the UI across all pages.

**Solution:** Use data attributes to mark elements that should auto-update.

**Implementation:**

```html
<!-- Mark elements that should display a specific value -->
<span data-credits>0</span>
<span data-cart-count>0</span>
```

```javascript
// In your state management file
function updateDisplay() {
  const state = get();
  
  // Update credits
  document.querySelectorAll('[data-credits]').forEach(el => {
    el.textContent = state.credits.toLocaleString();
  });
  
  // Update cart count
  document.querySelectorAll('[data-cart-count]').forEach(el => {
    el.textContent = state.cart.length;
  });
}

// Call on page load
document.addEventListener('DOMContentLoaded', updateDisplay);

// Call after state changes
function save(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateDisplay(); // <-- Auto-refresh UI
  window.dispatchEvent(new CustomEvent('yourAppStateChange', {
    detail: state
  }));
}
```

---

## File Organization

### Recommended Structure

```
your-prototype/
├── README.md                          # Developer guide
├── CLAUDE.md                          # AI assistant context (optional)
├── vercel.json                        # Deployment config (if using Vercel)
├── .gitmodules                        # Submodule config (if using submodules)
│
├── shared/                            # Design system (submodule or copied files)
│   └── your-design-system/
│       ├── tokens/
│       ├── components/
│       └── icons/
│
├── your-state-management.js           # Core state logic
│
├── pages/
│   ├── template-base.html             # Base template
│   ├── index.html                     # Starting page
│   ├── list-page.html                 # List/table view
│   ├── detail-page.html               # Detail view (uses URL params)
│   └── settings-page.html             # Settings/config page
│
└── .internal/                         # Documentation, specs (optional)
    ├── design-specs.md
    └── qa-checklist.md
```

---

## Common Interactions & Patterns

### Filtering & Search

**Pattern:** Store filter state, apply client-side filtering.

```javascript
function getFilterValues() {
  return {
    category: document.querySelector('#category-filter').value,
    searchTerm: document.querySelector('#search-input').value.toLowerCase(),
    priceMin: parseInt(document.querySelector('#price-min').value) || 0,
    priceMax: parseInt(document.querySelector('#price-max').value) || Infinity
  };
}

function filterItems(items) {
  const filters = getFilterValues();
  
  return items.filter(item => {
    if (filters.category && item.category !== filters.category) return false;
    if (filters.searchTerm && !item.name.toLowerCase().includes(filters.searchTerm)) return false;
    if (item.price < filters.priceMin || item.price > filters.priceMax) return false;
    return true;
  });
}

function renderTable() {
  const state = [YourAppName]State.get();
  const filteredItems = filterItems(state.items);
  // Render filteredItems to the DOM
}

// Attach to filter inputs
document.querySelectorAll('.filter-input').forEach(input => {
  input.addEventListener('change', renderTable);
  input.addEventListener('input', renderTable);
});
```

### Moving Items Between Lists

**Pattern:** Common for "available → selected" or "locked → unlocked" flows.

```javascript
function moveItem(itemId, fromList, toList, cost = 0) {
  const state = get();
  
  // Find item
  const itemIndex = state[fromList].findIndex(i => i.id === itemId);
  if (itemIndex === -1) {
    return { success: false, message: 'Item not found' };
  }
  
  const item = state[fromList][itemIndex];
  
  // Optional: Check constraints (e.g., credits, permissions)
  if (cost > 0 && state.credits < cost) {
    return { success: false, message: 'Insufficient credits' };
  }
  
  // Deduct cost if applicable
  if (cost > 0) state.credits -= cost;
  
  // Move item
  state[toList].push({
    ...item,
    movedDate: new Date().toISOString(),
    cost: cost
  });
  
  state[fromList].splice(itemIndex, 1);
  
  // Save
  save(state);
  
  return { success: true, item: item };
}

// Usage
const result = [YourAppName]State.moveItem('item-001', 'availableItems', 'selectedItems', 50);
if (result.success) {
  // Update UI
}
```

### Form Submission & Persistence

**Pattern:** Capture form data, store in state, show confirmation.

```javascript
function handleFormSubmit(e) {
  e.preventDefault();
  
  const formData = {
    field1: document.querySelector('#field1').value,
    field2: document.querySelector('#field2').value,
    submittedAt: new Date().toISOString()
  };
  
  const state = [YourAppName]State.get();
  state.formSubmissions.push(formData);
  [YourAppName]State.save(state);
  
  // Show success message or redirect
  alert('Form submitted successfully!');
  window.location.href = 'confirmation-page.html';
}

document.querySelector('#your-form').addEventListener('submit', handleFormSubmit);
```

---

## Deployment Considerations

### Static Hosting Requirements

**What you need:**
- Hosting that serves HTML/CSS/JS files
- No server-side processing required
- No build step required (unless you choose to add one)

**Compatible platforms:**
- **GitHub Pages** — Free, dead simple, auto-deploys from `main` or `gh-pages` branch
- **Vercel** — Free tier, auto-deploys from GitHub, supports submodules with config
- **Netlify** — Free tier, drag-and-drop deployment
- **Any static file host** — AWS S3, Azure Blob Storage, etc.

### Submodule Considerations

If using a git submodule for your design system:

**GitHub Pages:**
- Submodules work automatically if they're public repos
- No special configuration needed

**Vercel:**
- May need `vercel.json` to clone submodules during build:

```json
{
  "git": {
    "deploymentEnabled": {
      "main": true
    }
  },
  "buildCommand": "git submodule update --init --recursive"
}
```

**Netlify:**
- Add build command in `netlify.toml`:

```toml
[build]
  command = "git submodule update --init --recursive"
  publish = "."
```

### No Backend Needed

**Key point:** Everything runs in the browser. There is no:
- API server
- Database
- User authentication system
- Server-side rendering

**This means:**
- ✅ Fast, cheap hosting
- ✅ Works offline (after initial load)
- ✅ Easy to share (just send a URL)
- ❌ State is per-browser (not synced across devices)
- ❌ Data is not secure (localStorage can be inspected/modified)
- ❌ Not suitable for production user data

**Use cases:**
- Design reviews
- User testing
- Stakeholder demos
- Proof-of-concept prototypes
- Internal tools (non-sensitive data)

---

## Development Workflow

### Local Development

1. **Clone repository:**
   ```bash
   git clone [your-repo-url]
   cd your-prototype
   git submodule update --init --recursive  # If using submodules
   ```

2. **Open in browser:**
   - Option A: Open `pages/index.html` directly (may have CORS issues with some features)
   - Option B: Use a local server:
     ```bash
     # Python 3
     python3 -m http.server 8000
     
     # Node.js (with npx)
     npx serve .
     
     # VS Code Live Server extension
     # Right-click index.html → "Open with Live Server"
     ```

3. **Make changes:**
   - Edit HTML/CSS/JS directly
   - Refresh browser to see changes
   - No build step required

4. **Reset demo data:**
   - Press `Shift + R` at any time
   - Clears localStorage and reloads

### Testing Multi-User Scenarios

**Approach:** Use browser profiles or incognito windows.

- Each browser profile has isolated localStorage
- Incognito mode has separate storage from normal mode
- Useful for testing "User A sees X, User B sees Y" scenarios

---

## Working with an AI Assistant

### Recommended Approach

When building your prototype with an AI assistant (like Claude):

1. **Provide this document as context** — Copy/paste this entire file into your conversation

2. **Describe your domain** — What is your prototype about?
   - What data does it manage?
   - What actions can users take?
   - What pages/views do you need?

3. **Share design references** — Link to Figma files, design system documentation, screenshots

4. **Start with state schema** — Define your data model first:
   ```
   "I need a prototype for [domain]. The data model includes:
   - [Entity 1]: fields A, B, C
   - [Entity 2]: fields X, Y, Z
   - User actions: [action 1], [action 2]
   
   Please create the state management file following the pattern in the spec."
   ```

5. **Build pages incrementally** — Start with one page, get it working, then add more:
   - List/table view first
   - Detail view second
   - Settings/configuration last

6. **Test frequently** — Use `Shift + R` to reset and test flows from scratch

### Example Initial Prompt

```
I need to build a functional HTML prototype following the technical specification in [this document].

The prototype is for [describe your domain/use case].

Data model:
- [Entity type]: [list fields and types]
- [Another entity]: [list fields]

User actions:
1. [Action 1]: user can [describe behavior]
2. [Action 2]: user can [describe behavior]

Pages needed:
1. [Page name]: [purpose]
2. [Page name]: [purpose]

Design system: I'm using [design system name] located at [path or URL]

Please start by creating:
1. The state management file with initial data
2. A base HTML template
3. The first page [page name]

Use the patterns from the specification, especially:
- localStorage for state persistence
- Shift+R reset mechanism
- Data-driven rendering
- Template-based pages
```

---

## Key Success Factors

### Do's ✅

- **Start simple** — Get one page working before building complex interactions
- **Define data model first** — Clear schema prevents refactoring later
- **Use templates** — Copy/paste from a template file for consistency
- **Test reset flow** — Make sure `Shift + R` works from every page
- **Keep state centralized** — One state file, one source of truth
- **Make it feel real** — Filters should filter, forms should submit, state should persist

### Don'ts ❌

- **Don't skip the reset mechanism** — Critical for demos and testing
- **Don't hardcode data in HTML** — Use JavaScript to render from state
- **Don't forget to call `save()`** — State changes must be persisted
- **Don't mix state logic across files** — Keep all state operations in one file
- **Don't build everything at once** — Incremental development prevents overwhelm
- **Don't ignore your design system** — Use existing components, don't reinvent

---

## Troubleshooting

### State not persisting between pages

**Cause:** Not calling `save()` after state changes  
**Fix:** Ensure every operation that modifies state calls `[YourApp]State.save(state)`

### Reset (Shift+R) not working

**Cause:** Listener not attached or JavaScript error  
**Fix:** Check browser console for errors, ensure state file is loaded

### Submodules not loading on deployment

**Cause:** Host not configured to clone submodules  
**Fix:** Add build command (see Deployment Considerations section)

### localStorage quota exceeded

**Cause:** Too much data in state (5-10MB limit in most browsers)  
**Fix:** Reduce mock data size, or paginate large datasets

### Filters not working

**Cause:** Filter function called before DOM elements exist  
**Fix:** Wrap in `DOMContentLoaded` listener or call after elements render

---

## Summary

This specification provides a proven pattern for building **browser-based, stateful prototypes** that feel real, work on static hosting, and require no backend infrastructure.

**Core principles:**
1. **localStorage** for state persistence
2. **Single state management file** for centralization
3. **Template-based pages** for consistency
4. **Data-driven rendering** for flexibility
5. **Shift+R reset** for demo-ability
6. **Design system integration** for fidelity
7. **Static hosting** for simplicity

**Use this pattern when:**
- You need a functional prototype, not just mockups
- You want to test user flows and interactions
- You need to demo to stakeholders
- You're validating a design before building production code
- You need something shareable via URL with no infrastructure

**Next steps:**
1. Define your data model
2. Set up your state management file
3. Create a base template
4. Build your first page
5. Test the full flow
6. Deploy and share

Good luck building! 🚀
