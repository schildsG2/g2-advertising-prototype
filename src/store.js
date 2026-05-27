import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'g2AdvertisingState'

const INITIAL_STATE = {
  company: { name: 'Acme Inc.', productSlug: 'acme-inc' },
  clicksPlan: null,
  promosPlan: null,
  campaigns: [],
  analytics: {
    clicks: [],
    promos: [],
  },
}

let listeners = new Set()
let cachedState = null

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function getState() {
  if (!cachedState) {
    cachedState = readStorage() || { ...INITIAL_STATE }
  }
  return cachedState
}

export function setState(updater) {
  const current = getState()
  const next = typeof updater === 'function' ? updater(current) : updater
  cachedState = next
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  listeners.forEach((fn) => fn())
}

export function resetState() {
  cachedState = null
  localStorage.removeItem(STORAGE_KEY)
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useStore(selector) {
  return useSyncExternalStore(subscribe, () => selector(getState()))
}

// Generate time-series analytics data points starting from a given date
function generateDailyData(startDate, daysCount, type) {
  const data = []
  const start = new Date(startDate)
  for (let i = 0; i < daysCount; i++) {
    const date = new Date(start)
    date.setDate(date.getDate() + i)
    const dateStr = date.toISOString().split('T')[0]

    if (type === 'clicks') {
      const impressions = Math.floor(Math.random() * 800) + 200
      const clicks = Math.floor(impressions * (0.02 + Math.random() * 0.03))
      const cpc = 1.5 + Math.random() * 2.5
      data.push({
        date: dateStr,
        impressions,
        clicks,
        ctr: clicks / impressions,
        spend: parseFloat((clicks * cpc).toFixed(2)),
      })
    } else {
      const impressions = Math.floor(Math.random() * 2000) + 500
      const clicks = Math.floor(impressions * (0.015 + Math.random() * 0.025))
      data.push({
        date: dateStr,
        impressions,
        clicks,
        ctr: clicks / impressions,
      })
    }
  }
  return data
}

let campaignIdCounter = 1000

export function createCampaign(campaignData) {
  const id = ++campaignIdCounter
  const now = new Date()
  const campaign = {
    id,
    createdAt: now.toISOString(),
    status: 'active',
    ...campaignData,
  }

  setState((state) => {
    const newState = { ...state }
    newState.campaigns = [...state.campaigns, campaign]

    if (campaignData.type === 'clicks') {
      newState.clicksPlan = campaign
      // Generate analytics data "from now" (a few days of data to show in charts)
      const existingData = state.analytics.clicks || []
      const newData = generateDailyData(now, 7, 'clicks')
      newState.analytics = {
        ...state.analytics,
        clicks: [...existingData, ...newData],
      }
    } else if (campaignData.type === 'promos') {
      newState.promosPlan = campaign
      const existingData = state.analytics.promos || []
      const newData = generateDailyData(now, 7, 'promos')
      newState.analytics = {
        ...state.analytics,
        promos: [...existingData, ...newData],
      }
    }

    return newState
  })

  return id
}
