import { fomoCompetitors } from '../data/competitors'

export default function FomoBanner({ competitors = fomoCompetitors }) {
  if (!competitors || competitors.length === 0) return null

  const showCount = 5
  const visible = competitors.slice(0, showCount)
  const remaining = competitors.length - showCount

  return (
    <div
      className="elv-flex elv-items-center elv-border elv-rounded-xs elv-bg-neutral-0 elv-w-full elv-mb-3 elv-p-3"
      style={{ borderLeft: '4px solid var(--elv-border-primary, #5746b2)' }}
    >
      <div className="elv-shrink-0 elv-mr-2">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 22V10L14 14V10L26 16L14 22V18L6 22Z" fill="var(--elv-text-primary, #5746b2)" />
        </svg>
      </div>
      <div className="elv-ml-2">
        <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--elv-text-default)' }}>
          Your competitors are already advertising!
        </div>
        <div style={{ fontSize: '13px', color: 'var(--elv-text-subtle)' }}>
          Don't miss out on reaching buyers who are comparing you with competitors.
        </div>
        <div className="elv-flex elv-gap-2 elv-mt-1">
          {visible.map((c) => (
            <CompetitorChip key={c.name} name={c.name} />
          ))}
          {remaining > 0 && (
            <span style={{ fontSize: '13px', color: 'var(--elv-text-subtle)', alignSelf: 'center' }}>
              +{remaining} more
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

function CompetitorChip({ name }) {
  return (
    <span className="elv-flex elv-items-center elv-gap-1 elv-px-2 elv-py-1 elv-rounded-xs elv-bg-neutral-5" style={{ fontSize: '12px' }}>
      <span className="avatar avatar--xs" style={{ width: '16px', height: '16px', borderRadius: '4px', background: 'var(--elv-bg-primary-10)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700, color: 'var(--elv-text-primary)' }}>
        {name.charAt(0)}
      </span>
      {name}
    </span>
  )
}
