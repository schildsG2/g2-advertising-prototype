import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import InfoBanner from './InfoBanner'

export default function ManagePromosPanel({ plan }) {
  const endDate = plan.endDate || 'Sep 30'

  return (
    <div className="content-card">
      <div className="content-card__body">
        <div className="elv-flex elv-flex-col elv-gap-6">
          <div className="elv-flex elv-items-center elv-justify-between">
            <div className="elv-flex elv-items-center elv-mt-4">
              <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Paid Promotions</h2>
              <StatusBadge
                state="active"
                label={`Active (ends ${endDate})`}
                className="elv-ml-2 elv-bg-neutral-0"
              />
            </div>
            <Link to="/promos/new" className="btn--text btn--sm elv-flex elv-items-center">
              Manage
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>

          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Placements</h3>
            <div className="elv-flex elv-flex-wrap elv-gap-1">
              {(plan.selectedCategories || []).map((c) => (
                <span key={c.id} className="chip">{c.name}</span>
              ))}
              {(plan.selectedCompetitors || []).map((c) => (
                <span key={c.id} className="chip">{c.name}</span>
              ))}
              {(!plan.selectedCategories?.length && !plan.selectedCompetitors?.length) && (
                <span style={{ fontSize: '13px', color: 'var(--elv-text-subtle)' }}>No placements configured</span>
              )}
            </div>
          </div>

          <hr />

          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>CTA Tracking</h3>
            <p style={{ color: 'var(--elv-text-subtle)', fontSize: '12px', marginBottom: '4px' }}>CTA button text</p>
            <p style={{ fontSize: '14px', marginBottom: '8px' }}>{plan.ctaText || 'Visit Website'}</p>
            <p style={{ color: 'var(--elv-text-subtle)', fontSize: '12px', marginBottom: '4px' }}>Destination URL</p>
            <a href={plan.destinationUrl || '#'} style={{ color: 'var(--elv-text-primary)', wordBreak: 'break-all' }}>
              {plan.destinationUrl || 'https://www.acme-inc.com'}
            </a>
          </div>

          <hr />

          <InfoBanner variant="promos" />
        </div>
      </div>
    </div>
  )
}
