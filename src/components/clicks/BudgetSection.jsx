import Revealer from '../Revealer'

export default function BudgetSection({ budget, setBudget }) {
  return (
    <Revealer title="Budget" description="Set your daily and monthly spend limits." defaultOpen={false}>
      <div className="elv-flex elv-flex-col elv-gap-4">
        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)', marginBottom: '4px' }}>
            Daily Budget
          </label>
          <div className="elv-flex elv-items-center elv-gap-2">
            <span style={{ fontSize: '14px', color: 'var(--elv-text-subtle)' }}>$</span>
            <input 
              type="number" 
              className="elv-input" 
              value={budget.dailyBudget} 
              onChange={(e) => setBudget({...budget, dailyBudget: Number(e.target.value)})}
            />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)', marginBottom: '4px' }}>
            Monthly Maximum
          </label>
          <div className="elv-flex elv-items-center elv-gap-2">
            <span style={{ fontSize: '14px', color: 'var(--elv-text-subtle)' }}>$</span>
            <input 
              type="number" 
              className="elv-input" 
              value={budget.monthlyMax} 
              onChange={(e) => setBudget({...budget, monthlyMax: Number(e.target.value)})}
            />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)', marginBottom: '4px' }}>
            Max CPC Bid
          </label>
          <div className="elv-flex elv-items-center elv-gap-2">
            <span style={{ fontSize: '14px', color: 'var(--elv-text-subtle)' }}>$</span>
            <input 
              type="number" 
              className="elv-input" 
              step="0.10"
              value={budget.cpcBid} 
              onChange={(e) => setBudget({...budget, cpcBid: Number(e.target.value)})}
            />
          </div>
          <p style={{ fontSize: '13px', color: 'var(--elv-text-subtle)', marginTop: '4px' }}>
            Your maximum Cost Per Click bid.
          </p>
        </div>
      </div>
    </Revealer>
  )
}
