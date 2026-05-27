import Revealer from '../Revealer'

export default function BillingSection() {
  return (
    <Revealer title="Payment" description="Review your billing details." defaultOpen={false}>
      <div className="elv-p-4 elv-bg-neutral-5 elv-rounded-md elv-border">
        <p style={{ fontSize: '14px', color: 'var(--elv-text-default)', fontWeight: 500 }}>
          Payment method on file — Visa ending in 4242
        </p>
        <p style={{ fontSize: '13px', color: 'var(--elv-text-subtle)', marginTop: '4px' }}>
          This is a prototype placeholder.
        </p>
      </div>
    </Revealer>
  )
}
