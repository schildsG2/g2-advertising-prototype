import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import InfoBanner from './InfoBanner'

export default function ManageClicksPanel({ plan }) {
  const status = plan.status || 'active'

  return (
    <div className="content-card">
      <div className="content-card__body">
        <div className="elv-flex elv-flex-col elv-gap-6">
          <div className="elv-flex elv-items-center elv-mt-4">
            <h2 style={{ fontSize: '18px', fontWeight: 700 }}>G2 Clicks</h2>
            <StatusBadge state={status} className="elv-ml-2 elv-bg-neutral-0" />
          </div>

          <Section title="Audience" editTo="/clicks/new">
            <div className="elv-flex elv-flex-wrap elv-gap-1">
              {(plan.selectedCategories || []).map((c) => (
                <span key={c.id} className="chip">{c.name}</span>
              ))}
              {(plan.selectedCompetitors || []).map((c) => (
                <span key={c.id} className="chip">{c.name}</span>
              ))}
              {(!plan.selectedCategories?.length && !plan.selectedCompetitors?.length) && (
                <span style={{ fontSize: '13px', color: 'var(--elv-text-subtle)' }}>No audience configured</span>
              )}
            </div>
          </Section>

          <hr />

          <Section title="Budget" editTo="/clicks/new">
            <div style={{ fontSize: '14px' }}>
              <div className="elv-flex elv-justify-between elv-mb-1">
                <span style={{ color: 'var(--elv-text-subtle)' }}>Daily budget</span>
                <span>${plan.dailyBudget || 50}/day</span>
              </div>
              <div className="elv-flex elv-justify-between elv-mb-1">
                <span style={{ color: 'var(--elv-text-subtle)' }}>Monthly max</span>
                <span>${plan.monthlyMax || 1500}/mo</span>
              </div>
              <div className="elv-flex elv-justify-between">
                <span style={{ color: 'var(--elv-text-subtle)' }}>CPC bid</span>
                <span>${plan.cpcBid || 3.50}</span>
              </div>
            </div>
          </Section>

          <hr />

          <Section title="CTA Tracking" editTo="/clicks/new">
            <div style={{ fontSize: '14px' }}>
              <p style={{ color: 'var(--elv-text-subtle)', fontSize: '12px', marginBottom: '4px' }}>CTA Button</p>
              <p style={{ marginBottom: '8px' }}>{plan.ctaText || 'Visit Website'}</p>
              <p style={{ color: 'var(--elv-text-subtle)', fontSize: '12px', marginBottom: '4px' }}>Destination URL</p>
              <a href={plan.destinationUrl || '#'} style={{ color: 'var(--elv-text-primary)', wordBreak: 'break-all' }}>
                {plan.destinationUrl || 'https://www.acme-inc.com'}
              </a>
            </div>
          </Section>

          <hr />

          <Section title="Billing" editTo="/clicks/new">
            <p style={{ fontSize: '12px', color: 'var(--elv-text-subtle)', marginBottom: '4px' }}>Monthly billing cycle</p>
            <p style={{ fontSize: '14px' }}>Next payment: Jul 1, 2026</p>
          </Section>

          <hr />

          <InfoBanner variant="clicks" />
        </div>
      </div>
    </div>
  )
}

function Section({ title, editTo, children }) {
  return (
    <div>
      <div className="elv-flex elv-items-center elv-justify-between elv-mb-2">
        <h3 style={{ fontSize: '14px', fontWeight: 600 }}>{title}</h3>
        <Link to={editTo} className="btn--text btn--sm elv-flex elv-items-center">
          Edit
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
      </div>
      {children}
    </div>
  )
}
