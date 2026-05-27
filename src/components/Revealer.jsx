import { useState } from 'react'

export default function Revealer({ title, description, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div style={{
      padding: '24px',
      border: '1px solid var(--elv-border-light, #dfdfE2)',
      borderRadius: '8px',
      background: 'var(--elv-bg-neutral-0, #fff)',
    }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="elv-w-full elv-flex elv-items-center elv-justify-between"
        style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: 0 }}
      >
        <div>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--elv-text-default)' }}>{title}</h3>
          {!open && description && (
            <p style={{ fontSize: '13px', color: 'var(--elv-text-subtle)', marginTop: '4px' }}>{description}</p>
          )}
        </div>
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s', flexShrink: 0, marginLeft: '16px' }}
        >
          <path d="M5.83 7.08L10 11.25L14.17 7.08L15.83 8.75L10 14.58L4.17 8.75L5.83 7.08Z" fill="var(--elv-text-subtle)" />
        </svg>
      </button>
      {open && (
        <div style={{ marginTop: '16px' }}>
          {description && (
            <p style={{ fontSize: '13px', color: 'var(--elv-text-subtle)', marginBottom: '16px' }}>{description}</p>
          )}
          {children}
        </div>
      )}
    </div>
  )
}
