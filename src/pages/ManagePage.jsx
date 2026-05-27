import { Link } from 'react-router-dom'
import { useStore } from '../store'
import PageHeader from '../components/PageHeader'
import ContentCard from '../components/ContentCard'
import StatusBadge from '../components/StatusBadge'
import ManageClicksPanel from '../components/ManageClicksPanel'
import ManagePromosPanel from '../components/ManagePromosPanel'

const breadcrumbs = [
  { label: 'Home', to: '/manage' },
  { label: 'G2 Advertising', to: '/manage' },
  { label: 'Manage' },
]

export default function ManagePage() {
  const clicksPlan = useStore((s) => s.clicksPlan)
  const promosPlan = useStore((s) => s.promosPlan)

  const bothPending = !clicksPlan && !promosPlan

  return (
    <div>
      <PageHeader
        breadcrumbs={breadcrumbs}
        title={bothPending ? 'G2 Advertising' : 'Manage G2 Advertising'}
      />

      {bothPending ? (
        <EmptyState />
      ) : (
        <div className="elv-grid elv-gap-6" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
          {!clicksPlan ? (
            <SetupCard
              title="G2 Clicks"
              bullets={[
                'Pay only when users click on your ads',
                'Flexible budget control',
                'Target specific topics and competitors',
                'Stop Ads at any time, settings saved for a quick and easy resume',
              ]}
              ctaTo="/clicks/new"
            />
          ) : (
            <ManageClicksPanel plan={clicksPlan} />
          )}
          {!promosPlan ? (
            <SetupCard
              title="Paid Promotions"
              bullets={[
                'Capture 33% of buyers across all your categories and competitors\u2019 pages',
                'Guaranteed visibility where purchase decisions happen',
                'Fixed quarterly fee \u2014 no click limits, no auction risk',
              ]}
              ctaTo="/promos/new"
            />
          ) : (
            <ManagePromosPanel plan={promosPlan} />
          )}
        </div>
      )}
    </div>
  )
}

function EmptyState() {
  return (
    <ContentCard
      title="Choose your campaign type"
      description="You will be able to create multiple campaigns with either type at any time."
    >
      <div className="elv-flex elv-gap-6">
        <div className="elv-flex-1">
          <SetupCard
            title="G2 Clicks"
            titleSize="sm"
            bullets={[
              'Pay only when users click on your ads',
              'Flexible budget control',
              'Target specific topics and competitors',
              'Stop Ads at any time, settings saved for a quick and easy resume',
            ]}
            ctaTo="/clicks/new"
          />
        </div>
        <div className="elv-flex-1">
          <SetupCard
            title="Paid Promotions"
            titleSize="sm"
            bullets={[
              'Capture 33% of buyers across all your categories and competitors\u2019 pages',
              'Guaranteed visibility where purchase decisions happen',
              'Fixed quarterly fee \u2014 no click limits, no auction risk',
            ]}
            ctaTo="/promos/new"
          />
        </div>
      </div>
    </ContentCard>
  )
}

function SetupCard({ title, bullets, ctaTo }) {
  return (
    <div className="content-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="content-card__header">
        <h5 className="content-card__title">{title}</h5>
      </div>
      <div className="content-card__body" style={{ flex: 1 }}>
        <ul className="elv-list-disc elv-pl-4 elv-mt-2" style={{ fontSize: '14px', color: 'var(--elv-text-default)', listStyleType: 'disc' }}>
          {bullets.map((b, i) => (
            <li key={i} style={{ marginBottom: '4px', display: 'list-item' }}>{b}</li>
          ))}
        </ul>
      </div>
      <div className="content-card__footer" style={{ textAlign: 'left' }}>
        <Link to={ctaTo} className="btn btn--primary btn--md elv-flex elv-items-center elv-gap-1" style={{ display: 'inline-flex' }}>
          Create Campaign
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
      </div>
    </div>
  )
}
