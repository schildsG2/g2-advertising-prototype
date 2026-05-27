const STATE_MAP = {
  active: 'status-badge--success',
  inactive: '',
  paused: 'status-badge--unassigned',
  draft: 'status-badge--info',
  pending: 'status-badge--warning',
  upgrade: 'status-badge--upgrade',
  critical: 'status-badge--critical',
}

const DEFAULT_LABELS = {
  active: 'Active',
  inactive: 'Inactive',
  paused: 'Paused',
  draft: 'Draft',
  pending: 'Pending',
  upgrade: 'Upgrade Plan to Access',
  critical: 'Low Inventory',
}

export default function StatusBadge({ state = 'inactive', label, className = '' }) {
  const variant = STATE_MAP[state] || ''
  const text = label || DEFAULT_LABELS[state] || state

  return (
    <span className={`status-badge ${variant} ${className}`.trim()}>
      {text}
    </span>
  )
}
