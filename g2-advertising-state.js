/**
 * G2 Advertising Prototype — State Management
 * Generated: 2026-04-30
 *
 * localStorage-based state for a static HTML prototype.
 * Pattern: same IIFE as g2-activate-prototype/prototype-state.js
 *
 * Two presets:
 *   'populated' — Both products active with mock data (dashboard/analytics demos)
 *   'fresh'     — Neither product set up (setup flow demos)
 *
 * Keyboard shortcut: Shift+R to reset and redirect to index.html
 */

const G2AdvertisingState = (function () {
  const STORAGE_KEY = 'g2AdvertisingState';

  // ─── Mock data generators ───────────────────────────────────────────

  /**
   * Deterministic pseudo-random from seed (mulberry32).
   * Used so mock data is identical across page loads without storing it.
   */
  function seededRandom(seed) {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function generateTimeSeries(startDate, days, opts) {
    const series = [];
    const start = new Date(startDate);
    let seed = 42;
    for (let i = 0; i < days; i++) {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      seed++;
      const r1 = seededRandom(seed);
      const r2 = seededRandom(seed + 1000);
      const r3 = seededRandom(seed + 2000);

      // Slight upward trend + weekly seasonality (lower on weekends)
      const dayOfWeek = d.getDay();
      const weekendFactor = dayOfWeek === 0 || dayOfWeek === 6 ? 0.6 : 1;
      const trendFactor = 1 + (i / days) * 0.3; // 30% growth over period

      const impressions = Math.round(
        (opts.impressionsBase + r1 * opts.impressionsVariance) * weekendFactor * trendFactor
      );
      const clicks = Math.round(
        (opts.clicksBase + r2 * opts.clicksVariance) * weekendFactor * trendFactor
      );
      const spend =
        opts.spendPerClick != null
          ? Math.round(clicks * opts.spendPerClick * 100) / 100
          : undefined;

      const entry = {
        date: d.toISOString().slice(0, 10),
        impressions,
        clicks
      };
      if (spend !== undefined) entry.spend = spend;
      series.push(entry);
    }
    return series;
  }

  function summariseSeries(series, hasSpend) {
    const totals = series.reduce(
      (acc, d) => {
        acc.totalImpressions += d.impressions;
        acc.totalClicks += d.clicks;
        if (hasSpend) acc.totalSpend += d.spend || 0;
        return acc;
      },
      { totalImpressions: 0, totalClicks: 0, totalSpend: 0 }
    );
    totals.ctr =
      totals.totalImpressions > 0
        ? Math.round((totals.totalClicks / totals.totalImpressions) * 10000) / 100
        : 0;
    if (hasSpend) totals.totalSpend = Math.round(totals.totalSpend * 100) / 100;
    else delete totals.totalSpend;
    return totals;
  }

  function generateCategoryBreakdown(categories, totalClicks, totalImpressions, seed) {
    const out = [];
    let remaining = totalClicks;
    let remainingImp = totalImpressions;
    for (let i = 0; i < categories.length; i++) {
      const isLast = i === categories.length - 1;
      const r = seededRandom(seed + i);
      const share = isLast ? 1 : 0.15 + r * 0.35;
      const clicks = isLast ? remaining : Math.round(totalClicks * share);
      const impressions = isLast ? remainingImp : Math.round(totalImpressions * share);
      remaining -= clicks;
      remainingImp -= impressions;
      out.push({
        name: categories[i],
        clicks: Math.max(0, clicks),
        impressions: Math.max(0, impressions),
        ctr: impressions > 0 ? Math.round((clicks / impressions) * 10000) / 100 : 0
      });
    }
    return out;
  }

  // ─── Generate 6-month mock datasets ─────────────────────────────────

  const CLICKS_TIME_SERIES = generateTimeSeries('2025-01-01', 181, {
    impressionsBase: 2500,
    impressionsVariance: 2500,
    clicksBase: 15,
    clicksVariance: 35,
    spendPerClick: 2.45
  });

  const CLICKS_SUMMARY = summariseSeries(CLICKS_TIME_SERIES, true);

  const CLICKS_BY_CATEGORY = generateCategoryBreakdown(
    ['Marketing Automation', 'Email Marketing', 'Social Media Analytics', 'CRM Software'],
    CLICKS_SUMMARY.totalClicks,
    CLICKS_SUMMARY.totalImpressions,
    100
  );

  const CLICKS_BY_COMPETITOR = generateCategoryBreakdown(
    ['Trustpilot', 'ManyChat', 'HighLevel', 'Bitly', 'Lusha'],
    CLICKS_SUMMARY.totalClicks,
    CLICKS_SUMMARY.totalImpressions,
    200
  );

  const PROMOS_TIME_SERIES = generateTimeSeries('2025-01-01', 181, {
    impressionsBase: 5000,
    impressionsVariance: 5000,
    clicksBase: 150,
    clicksVariance: 350
  });

  const PROMOS_SUMMARY = (function () {
    const s = summariseSeries(PROMOS_TIME_SERIES, false);
    return {
      totalReach: s.totalImpressions,
      totalClicks: s.totalClicks,
      ctr: s.ctr
    };
  })();

  const PROMOS_BY_CATEGORY = generateCategoryBreakdown(
    ['CRM', 'Marketing Automation', 'ABM'],
    PROMOS_SUMMARY.totalClicks,
    PROMOS_SUMMARY.totalReach,
    300
  );

  const PROMOS_BY_PLACEMENT = generateCategoryBreakdown(
    ['Category Page — Sidebar', 'Category Page — Top', 'Comparison Page', 'Alternatives Page'],
    PROMOS_SUMMARY.totalClicks,
    PROMOS_SUMMARY.totalReach,
    400
  );

  // ─── Initial state presets ──────────────────────────────────────────

  const INITIAL_STATE_POPULATED = {
    _version: 1,
    _preset: 'populated',

    // ── G2 Clicks (PPC) ──
    g2Clicks: {
      status: 'active', // 'none' | 'pending' | 'active' | 'inactive' | 'paused'
      setupStep: 5,     // 0 = not started, 1-4 = in progress, 5 = complete
      plan: {
        topics: [
          { id: 'topic-1', name: 'Marketing Automation', active: true },
          { id: 'topic-2', name: 'Email Marketing', active: true },
          { id: 'topic-3', name: 'Social Media Analytics', active: true },
          { id: 'topic-4', name: 'CRM Software', active: true }
        ],
        competitors: [
          { id: 'comp-1', name: 'Trustpilot', icon: 'trustpilot_icon.svg' },
          { id: 'comp-2', name: 'ManyChat', icon: 'manychat_icon.svg' },
          { id: 'comp-3', name: 'HighLevel', icon: 'highlevel_icon.svg' },
          { id: 'comp-4', name: 'Bitly', icon: 'bitly_icon.svg' },
          { id: 'comp-5', name: 'Lusha', icon: 'lusha_icon.svg' }
        ],
        budget: {
          currentSpend: 4218.50,
          limit: null,           // null = "No Limit"
          spendNotification: 1750
        },
        cta: {
          text: 'Visit Website',
          destination: 'www.companywebsite.com',
          type: 'company_website' // 'book_demo' | 'company_website' | 'free_trial' | 'custom_url'
        },
        audience: {
          segments: ['Enterprise', 'Mid-Market'],
          regions: ['North America', 'Europe']
        }
      },
      billing: {
        cycle: 'monthly',
        nextPaymentDate: '2025-07-01',
        paymentMethod: 'invoice' // 'invoice' | 'cc'
      }
    },

    // ── Paid Promotions ──
    paidPromos: {
      status: 'active', // 'none' | 'active' | 'inactive'
      setupStep: 5,
      plan: {
        categories: [
          { id: 'cat-1', name: 'CRM', active: true },
          { id: 'cat-2', name: 'Marketing Automation', active: true },
          { id: 'cat-3', name: 'ABM', active: true }
        ],
        competitors: [
          { id: 'comp-1', name: 'Trustpilot', icon: 'trustpilot_icon.svg' },
          { id: 'comp-2', name: 'ManyChat', icon: 'manychat_icon.svg' },
          { id: 'comp-3', name: 'HighLevel', icon: 'highlevel_icon.svg' },
          { id: 'comp-4', name: 'Bitly', icon: 'bitly_icon.svg' },
          { id: 'comp-5', name: 'Lusha', icon: 'lusha_icon.svg' }
        ],
        cta: {
          text: 'Visit Website',
          destination: 'www.productwebsite.com',
          type: 'company_website'
        },
        adStyle: 'turnkey', // 'turnkey' | 'custom'
        customAdUrl: null,
        autoRenew: true
      },
      billing: {
        paymentMethod: 'invoice'
      }
    },

    // ── Analytics ──
    analytics: {
      activeTab: 'clicks', // 'clicks' | 'promos'
      dateRange: { start: '2025-01-01', end: '2025-06-30' },
      clicks: {
        timeSeries: CLICKS_TIME_SERIES,
        summary: CLICKS_SUMMARY,
        byCategory: CLICKS_BY_CATEGORY,
        byCompetitor: CLICKS_BY_COMPETITOR
      },
      promos: {
        timeSeries: PROMOS_TIME_SERIES,
        summary: PROMOS_SUMMARY,
        byCategory: PROMOS_BY_CATEGORY,
        byPlacement: PROMOS_BY_PLACEMENT
      }
    },

    // ── Checkout (transient) ──
    checkout: {
      active: false,
      flow: null,            // 'clicks' | 'promos'
      paymentMethod: 'invoice',
      step: 'details'        // 'details' | 'payment' | 'review' | 'confirmation'
    },

    // ── UI ──
    ui: {
      currentPage: 'index'
    }
  };

  // Fresh preset — both products not set up, no analytics data
  const INITIAL_STATE_FRESH = {
    _version: 1,
    _preset: 'fresh',

    g2Clicks: {
      status: 'none',
      setupStep: 0,
      plan: {
        topics: [],
        competitors: [],
        budget: { currentSpend: 0, limit: null, spendNotification: 1750 },
        cta: { text: '', destination: '', type: 'company_website' },
        audience: { segments: [], regions: [] }
      },
      billing: {
        cycle: 'monthly',
        nextPaymentDate: null,
        paymentMethod: 'invoice'
      }
    },

    paidPromos: {
      status: 'none',
      setupStep: 0,
      plan: {
        categories: [],
        competitors: [],
        cta: { text: '', destination: '', type: 'company_website' },
        adStyle: 'turnkey',
        customAdUrl: null,
        autoRenew: true
      },
      billing: {
        paymentMethod: 'invoice'
      }
    },

    analytics: {
      activeTab: 'clicks',
      dateRange: { start: '2025-01-01', end: '2025-06-30' },
      clicks: {
        timeSeries: [],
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

    checkout: {
      active: false,
      flow: null,
      paymentMethod: 'invoice',
      step: 'details'
    },

    ui: {
      currentPage: 'index'
    }
  };

  // ─── Core state operations ──────────────────────────────────────────

  function getPresets() {
    return { populated: INITIAL_STATE_POPULATED, fresh: INITIAL_STATE_FRESH };
  }

  function init() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STATE_POPULATED));
    }
  }

  function get() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      init();
      return JSON.parse(JSON.stringify(INITIAL_STATE_POPULATED));
    }
    return JSON.parse(raw);
  }

  function save(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function reset() {
    localStorage.removeItem(STORAGE_KEY);
  }

  function switchPreset(presetName) {
    const presets = getPresets();
    const preset = presets[presetName];
    if (!preset) {
      console.warn('Unknown preset:', presetName, '— available:', Object.keys(presets));
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preset));
    return get();
  }

  // ─── G2 Clicks domain methods ──────────────────────────────────────

  function beginClicksSetup() {
    const state = get();
    if (state.g2Clicks.status === 'none') {
      state.g2Clicks.status = 'pending';
    }
    state.g2Clicks.setupStep = 1;
    save(state);
    return state;
  }

  function advanceClicksStep() {
    const state = get();
    if (state.g2Clicks.setupStep < 4) {
      state.g2Clicks.setupStep++;
    }
    save(state);
    return state;
  }

  function retreatClicksStep() {
    const state = get();
    if (state.g2Clicks.setupStep > 1) {
      state.g2Clicks.setupStep--;
    }
    save(state);
    return state;
  }

  function completeClicksSetup() {
    const state = get();
    state.g2Clicks.setupStep = 5;
    state.g2Clicks.status = 'pending'; // Awaiting checkout
    save(state);
    return state;
  }

  function updateClicksPlan(updates) {
    const state = get();
    Object.assign(state.g2Clicks.plan, updates);
    save(state);
    return state;
  }

  function updateClicksBilling(updates) {
    const state = get();
    Object.assign(state.g2Clicks.billing, updates);
    save(state);
    return state;
  }

  function pauseClicks() {
    const state = get();
    state.g2Clicks.status = 'paused';
    save(state);
    return state;
  }

  function resumeClicks() {
    const state = get();
    if (state.g2Clicks.status === 'paused') {
      state.g2Clicks.status = 'active';
    }
    save(state);
    return state;
  }

  // ─── Paid Promotions domain methods ────────────────────────────────

  function beginPromosSetup() {
    const state = get();
    if (state.paidPromos.status === 'none') {
      state.paidPromos.status = 'pending';
    }
    state.paidPromos.setupStep = 1;
    save(state);
    return state;
  }

  function advancePromosStep() {
    const state = get();
    if (state.paidPromos.setupStep < 4) {
      state.paidPromos.setupStep++;
    }
    save(state);
    return state;
  }

  function retreatPromosStep() {
    const state = get();
    if (state.paidPromos.setupStep > 1) {
      state.paidPromos.setupStep--;
    }
    save(state);
    return state;
  }

  function completePromosSetup() {
    const state = get();
    state.paidPromos.setupStep = 5;
    state.paidPromos.status = 'pending';
    save(state);
    return state;
  }

  function updatePromosPlan(updates) {
    const state = get();
    Object.assign(state.paidPromos.plan, updates);
    save(state);
    return state;
  }

  function updatePromosBilling(updates) {
    const state = get();
    Object.assign(state.paidPromos.billing, updates);
    save(state);
    return state;
  }

  // ─── Shared: Budget & CTA helpers ──────────────────────────────────

  function updateBudget(updates) {
    const state = get();
    Object.assign(state.g2Clicks.plan.budget, updates);
    save(state);
    return state;
  }

  function updateCTA(product, updates) {
    const state = get();
    const target = product === 'clicks' ? state.g2Clicks : state.paidPromos;
    Object.assign(target.plan.cta, updates);
    save(state);
    return state;
  }

  function updateAudience(updates) {
    const state = get();
    Object.assign(state.g2Clicks.plan.audience, updates);
    save(state);
    return state;
  }

  // ─── Checkout ──────────────────────────────────────────────────────

  function beginCheckout(flow) {
    const state = get();
    state.checkout = {
      active: true,
      flow: flow, // 'clicks' | 'promos'
      paymentMethod: 'invoice',
      step: 'details'
    };
    save(state);
    return state;
  }

  function updateCheckout(updates) {
    const state = get();
    Object.assign(state.checkout, updates);
    save(state);
    return state;
  }

  function completeCheckout() {
    const state = get();
    const flow = state.checkout.flow;

    if (flow === 'clicks') {
      state.g2Clicks.status = 'active';
      state.g2Clicks.billing.paymentMethod = state.checkout.paymentMethod;
      state.g2Clicks.billing.nextPaymentDate = '2025-07-01';
      // Populate analytics mock data if switching from fresh
      if (state.analytics.clicks.timeSeries.length === 0) {
        state.analytics.clicks.timeSeries = CLICKS_TIME_SERIES;
        state.analytics.clicks.summary = CLICKS_SUMMARY;
        state.analytics.clicks.byCategory = CLICKS_BY_CATEGORY;
        state.analytics.clicks.byCompetitor = CLICKS_BY_COMPETITOR;
      }
    } else if (flow === 'promos') {
      state.paidPromos.status = 'active';
      state.paidPromos.billing.paymentMethod = state.checkout.paymentMethod;
      if (state.analytics.promos.timeSeries.length === 0) {
        state.analytics.promos.timeSeries = PROMOS_TIME_SERIES;
        state.analytics.promos.summary = PROMOS_SUMMARY;
        state.analytics.promos.byCategory = PROMOS_BY_CATEGORY;
        state.analytics.promos.byPlacement = PROMOS_BY_PLACEMENT;
      }
    }

    // Reset checkout state
    state.checkout = {
      active: false,
      flow: null,
      paymentMethod: 'invoice',
      step: 'details'
    };

    save(state);
    return state;
  }

  function abandonCheckout() {
    const state = get();
    state.checkout = {
      active: false,
      flow: null,
      paymentMethod: 'invoice',
      step: 'details'
    };
    save(state);
    return state;
  }

  // ─── Analytics helpers ─────────────────────────────────────────────

  function setAnalyticsTab(tab) {
    const state = get();
    state.analytics.activeTab = tab;
    save(state);
    return state;
  }

  function setAnalyticsDateRange(start, end) {
    const state = get();
    state.analytics.dateRange = { start, end };
    save(state);
    return state;
  }

  /**
   * Filter time series to current date range.
   * Returns a new array (does not mutate state).
   */
  function getFilteredTimeSeries(product) {
    const state = get();
    const { start, end } = state.analytics.dateRange;
    const source =
      product === 'clicks'
        ? state.analytics.clicks.timeSeries
        : state.analytics.promos.timeSeries;

    return source.filter(d => d.date >= start && d.date <= end);
  }

  // ─── UI helpers ────────────────────────────────────────────────────

  function setCurrentPage(page) {
    const state = get();
    state.ui.currentPage = page;
    save(state);
  }

  /**
   * Auto-update data-bound display elements.
   * Looks for [data-state="path.to.value"] attributes.
   * Example: <span data-state="g2Clicks.plan.budget.currentSpend">$0</span>
   */
  function updateDisplayElements() {
    const state = get();
    document.querySelectorAll('[data-state]').forEach(el => {
      const path = el.getAttribute('data-state');
      const value = path.split('.').reduce((obj, key) => (obj != null ? obj[key] : undefined), state);
      if (value !== undefined) {
        if (typeof value === 'number') {
          el.textContent = value.toLocaleString();
        } else if (value === null) {
          el.textContent = 'No Limit';
        } else {
          el.textContent = String(value);
        }
      }
    });
  }

  // ─── Initialization ────────────────────────────────────────────────

  init();

  // Shift+R to reset demo
  document.addEventListener('keydown', function (e) {
    if (e.shiftKey && e.key === 'R') {
      if (confirm('Reset demo data? This will clear all state and return to the landing page.')) {
        reset();
        // Navigate to index — works from any page depth
        const path = window.location.pathname;
        if (path.includes('/pages/')) {
          window.location.href = 'index.html';
        } else {
          window.location.href = 'pages/index.html';
        }
      }
    }
  });

  // Public API
  return {
    // Core
    get,
    save,
    reset,
    switchPreset,
    getPresets,

    // G2 Clicks
    beginClicksSetup,
    advanceClicksStep,
    retreatClicksStep,
    completeClicksSetup,
    updateClicksPlan,
    updateClicksBilling,
    pauseClicks,
    resumeClicks,

    // Paid Promotions
    beginPromosSetup,
    advancePromosStep,
    retreatPromosStep,
    completePromosSetup,
    updatePromosPlan,
    updatePromosBilling,

    // Shared
    updateBudget,
    updateCTA,
    updateAudience,

    // Checkout
    beginCheckout,
    updateCheckout,
    completeCheckout,
    abandonCheckout,

    // Analytics
    setAnalyticsTab,
    setAnalyticsDateRange,
    getFilteredTimeSeries,

    // UI
    setCurrentPage,
    updateDisplayElements
  };
})();

// Auto-update data-bound elements on page load
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function () {
    G2AdvertisingState.updateDisplayElements();
  });
}
