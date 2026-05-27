import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { formatCurrency, formatNumber } from '../data/campaignDefaults'
import { fomoCompetitors } from '../data/competitors'
import PageHeader from '../components/PageHeader'
import StatusBadge from '../components/StatusBadge'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend,
} from 'recharts'

const breadcrumbs = [
  { label: 'Home', to: '/manage' },
  { label: 'G2 Advertising', to: '/manage' },
  { label: 'Analytics' },
]

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState('clicks')
  const clicksPlan = useStore((s) => s.clicksPlan)
  const promosPlan = useStore((s) => s.promosPlan)
  const clicksData = useStore((s) => s.analytics.clicks)
  const promosData = useStore((s) => s.analytics.promos)

  const activePlan = activeTab === 'clicks' ? clicksPlan : promosPlan
  const activeData = activeTab === 'clicks' ? clicksData : promosData

  return (
    <div>
      <PageHeader breadcrumbs={breadcrumbs} title="G2 Advertising Analytics" />

      <div className="elv-flex elv-gap-0 elv-mb-4" role="tablist" style={{ borderBottom: '2px solid var(--elv-border-light)' }}>
        <TabButton
          active={activeTab === 'clicks'}
          onClick={() => setActiveTab('clicks')}
          label="G2 Clicks"
        />
        <TabButton
          active={activeTab === 'promos'}
          onClick={() => setActiveTab('promos')}
          label="Paid Promotions"
        />
      </div>

      <div className="elv-flex elv-items-center elv-gap-2 elv-mt-4 elv-mb-6">
        <h2 style={{ fontSize: '18px', fontWeight: 700 }}>
          {activeTab === 'clicks' ? 'Clicks Analytics' : 'Paid Promotions Analytics'}
        </h2>
        <StatusBadge
          state={activePlan ? 'active' : 'inactive'}
          className="elv-ml-2 elv-bg-neutral-0"
        />
      </div>

      {!activePlan ? (
        <EmptyAnalytics type={activeTab} />
      ) : (
        <AnalyticsDashboard data={activeData} type={activeTab} />
      )}
    </div>
  )
}

function TabButton({ active, onClick, label }) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      style={{
        padding: '10px 16px',
        fontSize: '14px',
        fontWeight: active ? 600 : 400,
        color: active ? 'var(--elv-text-primary)' : 'var(--elv-text-subtle)',
        background: 'none',
        border: 'none',
        borderBottom: active ? '2px solid var(--elv-text-primary)' : '2px solid transparent',
        marginBottom: '-2px',
        cursor: 'pointer',
      }}
    >
      {label}
    </button>
  )
}

function EmptyAnalytics({ type }) {
  const ctaTo = type === 'clicks' ? '/clicks/new' : '/promos/new'
  const title = type === 'clicks'
    ? 'Get 2x conversion than Google Ads with G2 Clicks!'
    : 'Reach buyers on category pages with Paid Promotions!'
  const description = type === 'clicks'
    ? "You're missing out on reaching potential buyers. G2 Clicks places your product in prominent positions on pages with the highest amount of traffic!"
    : "Paid Promotions guarantees your product visibility on the category and alternatives pages where buyers make their decisions."

  return (
    <div>
      <div className="content-card elv-mb-6">
        <div className="content-card__body elv-flex elv-gap-6 elv-items-center">
          <div className="elv-flex-1">
            <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>{title}</h2>
            <p style={{ fontSize: '14px', color: 'var(--elv-text-subtle)', marginBottom: '16px' }}>{description}</p>
            <Link to={ctaTo} className="btn btn--primary btn--md elv-flex elv-items-center elv-gap-1" style={{ display: 'inline-flex' }}>
              Activate {type === 'clicks' ? 'G2 Clicks' : 'Paid Promotions'}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
          <div style={{ width: '200px', height: '140px', background: 'var(--elv-bg-primary-10)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <rect x="8" y="28" width="12" height="28" rx="2" fill="var(--elv-text-primary)" opacity="0.3" />
              <rect x="26" y="18" width="12" height="38" rx="2" fill="var(--elv-text-primary)" opacity="0.5" />
              <rect x="44" y="8" width="12" height="48" rx="2" fill="var(--elv-text-primary)" opacity="0.8" />
            </svg>
          </div>
        </div>
      </div>

      {type === 'clicks' && (
        <div className="content-card elv-mb-6">
          <div className="content-card__body">
            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Start advertising before your competitors do!</h2>
            <p style={{ fontSize: '14px', color: 'var(--elv-text-subtle)', marginBottom: '12px' }}>
              G2 Clicks secures premium placement on pages buyers visit most. Get your product seen right next to top players in your category
            </p>
            <div className="elv-flex elv-gap-3 elv-mb-4">
              {fomoCompetitors.map((c) => (
                <div key={c.name} className="elv-flex elv-items-center elv-gap-2">
                  <div className="avatar avatar--sm" style={{ width: '32px', height: '32px', borderRadius: '6px', background: 'var(--elv-bg-primary-10)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, color: 'var(--elv-text-primary)' }}>
                    {c.name.charAt(0)}
                  </div>
                  <span style={{ fontSize: '13px' }}>{c.name}</span>
                </div>
              ))}
            </div>
            <Link to="/clicks/new" className="btn btn--primary btn--md elv-flex elv-items-center elv-gap-1" style={{ display: 'inline-flex' }}>
              Activate G2 Clicks
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

function AnalyticsDashboard({ data, type }) {
  if (!data || data.length === 0) {
    return <p style={{ color: 'var(--elv-text-subtle)' }}>No analytics data yet. Data will appear after your campaign starts running.</p>
  }

  const totalImpressions = data.reduce((sum, d) => sum + d.impressions, 0)
  const totalClicks = data.reduce((sum, d) => sum + d.clicks, 0)
  const avgCtr = totalClicks / totalImpressions
  const totalSpend = type === 'clicks' ? data.reduce((sum, d) => sum + (d.spend || 0), 0) : null

  const metrics = [
    { label: 'Impressions', value: formatNumber(totalImpressions) },
    { label: 'Clicks', value: formatNumber(totalClicks) },
    { label: 'CTR', value: `${(avgCtr * 100).toFixed(2)}%` },
    type === 'clicks'
      ? { label: 'Spend', value: formatCurrency(totalSpend) }
      : { label: 'Categories', value: '—' },
  ]

  return (
    <div>
      <div className="elv-flex elv-gap-4 elv-mb-6">
        {metrics.map((m) => (
          <div key={m.label} className="content-card elv-flex-1">
            <div className="content-card__body" style={{ textAlign: 'center', padding: '16px' }}>
              <p style={{ fontSize: '12px', color: 'var(--elv-text-subtle)', marginBottom: '4px' }}>{m.label}</p>
              <p style={{ fontSize: '24px', fontWeight: 700 }}>{m.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="content-card elv-mb-6">
        <div className="content-card__body" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Impressions & Clicks Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--elv-border-light)" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} tickFormatter={(v) => v.slice(5)} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="impressions" stroke="var(--elv-text-primary, #5746b2)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="clicks" stroke="#10b981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {type === 'clicks' && (
        <div className="content-card">
          <div className="content-card__body" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Daily Spend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--elv-border-light)" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} tickFormatter={(v) => v.slice(5)} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Bar dataKey="spend" fill="var(--elv-text-primary, #5746b2)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}

