import { categories } from '../../data/categories'
import { competitors } from '../../data/competitors'
import { formatCurrency, formatNumber } from '../../data/campaignDefaults'

export default function ClicksSidebar({ selectedCategories, selectedCompetitors, budget, onActivate }) {
  const selectedCats = categories.filter(c => selectedCategories.includes(c.id))
  const selectedComps = competitors.filter(c => selectedCompetitors.includes(c.id))
  
  const totalImpressions = [...selectedCats, ...selectedComps].reduce((sum, item) => sum + item.impressions, 0)
  const totalClicks = [...selectedCats, ...selectedComps].reduce((sum, item) => sum + item.clicks, 0)

  const impRange = totalImpressions === 0 
    ? '0 - 0' 
    : `${formatNumber(Math.floor(totalImpressions * 0.8))} - ${formatNumber(Math.floor(totalImpressions * 1.2))}`

  const clicksRange = totalClicks === 0 
    ? '0 - 0' 
    : `${formatNumber(Math.floor(totalClicks * 0.8))} - ${formatNumber(Math.floor(totalClicks * 1.2))}`

  const maxSpend = totalClicks * budget.cpcBid
  const spendRange = maxSpend === 0
    ? '$0.00 - $0.00'
    : `${formatCurrency(maxSpend * 0.8)} - ${formatCurrency(Math.min(maxSpend * 1.2, budget.monthlyMax))}`

  const isActivateDisabled = selectedCategories.length === 0 && selectedCompetitors.length === 0

  return (
    <div className="elv-flex elv-flex-col elv-gap-6">
      <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--elv-text-default)' }}>Estimated Monthly Results</h3>
      
      <div className="elv-flex elv-flex-col elv-gap-4">
        <div className="elv-flex elv-items-center elv-justify-between">
          <span style={{ fontSize: '14px', color: 'var(--elv-text-subtle)' }}>Impressions</span>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)' }}>{impRange}</span>
        </div>
        
        <div className="elv-flex elv-items-center elv-justify-between">
          <span style={{ fontSize: '14px', color: 'var(--elv-text-subtle)' }}>Clicks</span>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)' }}>{clicksRange}</span>
        </div>

        <div className="elv-flex elv-items-center elv-justify-between" style={{ borderTop: '1px solid var(--elv-border-light, #d1d2d4)', paddingTop: '16px' }}>
          <span style={{ fontSize: '14px', color: 'var(--elv-text-subtle)' }}>Spend</span>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)' }}>{spendRange}</span>
        </div>
      </div>

      <button 
        type="button" 
        className="btn btn--primary elv-w-full elv-mt-2"
        disabled={isActivateDisabled}
        onClick={onActivate}
      >
        Activate
      </button>

      {isActivateDisabled && (
        <p style={{ fontSize: '13px', color: 'var(--elv-text-subtle)', textAlign: 'center' }}>
          Select at least one audience target to activate.
        </p>
      )}
    </div>
  )
}
