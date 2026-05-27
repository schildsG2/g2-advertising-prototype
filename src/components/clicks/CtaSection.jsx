import Revealer from '../Revealer'
import { clicksDefaults } from '../../data/campaignDefaults'

export default function CtaSection({ cta, setCta }) {
  return (
    <Revealer title="CTA Settings" description="Choose where users go when they click your ad." defaultOpen={false}>
      <div className="elv-flex elv-flex-col elv-gap-6">
        <div>
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)', marginBottom: '8px' }}>Destination Type</h4>
          <div className="elv-flex elv-flex-col elv-gap-2">
            {clicksDefaults.ctaOptions.map(option => (
              <label key={option.value} className="elv-flex elv-items-center elv-gap-2" style={{ cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="ctaType"
                  value={option.value}
                  checked={cta.type === option.value}
                  onChange={(e) => setCta({...cta, type: e.target.value})}
                />
                <span style={{ fontSize: '14px', color: 'var(--elv-text-default)' }}>{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)', marginBottom: '4px' }}>
            Destination URL
          </label>
          <input 
            type="url" 
            className="elv-input elv-w-full" 
            value={cta.url} 
            onChange={(e) => setCta({...cta, url: e.target.value})}
          />
        </div>
      </div>
    </Revealer>
  )
}
