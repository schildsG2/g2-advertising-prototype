import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

export default function PageHeader({
  breadcrumbs = [],
  title,
  statusBadge,
  learnMoreUrl,
  learnMoreText,
  children,
}) {
  return (
    <div>
      <nav>
        <ul className="elv-flex elv-items-center elv-gap-1" style={{ listStyle: 'none', fontSize: '15px', color: 'var(--elv-text-subtle)', marginBottom: '8px' }}>
          {breadcrumbs.map((crumb, i) => (
            <li key={i} className="elv-flex elv-items-center elv-gap-1">
              {crumb.to ? (
                <Link to={crumb.to} style={{ color: 'var(--elv-text-subtle)' }}>{crumb.label}</Link>
              ) : (
                <span>{crumb.label}</span>
              )}
              {i < breadcrumbs.length - 1 && <span>/</span>}
            </li>
          ))}
        </ul>
      </nav>
      {learnMoreUrl && (
        <div className="elv-flex elv-justify-end elv-mb-2">
          <a
            href={learnMoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="elv-flex elv-items-center elv-gap-1"
            style={{ fontSize: '13px', color: 'var(--elv-text-primary)', fontWeight: 600 }}
          >
            {learnMoreText || 'Learn more'}
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4.5 12L3.5 11L9.5 5H5V3.5H12V10.5H10.5V6.5L4.5 12Z" fill="currentColor" /></svg>
          </a>
        </div>
      )}
      <div className="elv-flex elv-items-center elv-gap-2" style={{ marginBottom: '16px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, lineHeight: '36px', color: 'var(--elv-text-default)' }}>{title}</h1>
        {statusBadge && <StatusBadge {...statusBadge} className="elv-ml-2 elv-bg-neutral-0" />}
      </div>
      {children}
    </div>
  )
}
