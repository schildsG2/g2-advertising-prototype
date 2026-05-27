import React from 'react'
import { useNavigate } from 'react-router-dom'
import { categories } from '../../data/categories'
import { competitors } from '../../data/competitors'
import { formatCurrency } from '../../data/campaignDefaults'
import { createCampaign } from '../../store'

export default function PromosSidebar({ selectedCategories, selectedCompetitors, destinationUrl }) {
  const navigate = useNavigate()

  const selectedCats = categories.filter(c => selectedCategories.includes(c.id))
  const selectedComps = competitors.filter(c => selectedCompetitors.includes(c.id))

  const totalCost = 
    selectedCats.reduce((sum, c) => sum + c.proratedPrice, 0) + 
    selectedComps.reduce((sum, c) => sum + c.proratedPrice, 0)

  const isCheckoutEnabled = selectedCategories.length > 0 || selectedCompetitors.length > 0

  const handleCheckout = () => {
    if (!isCheckoutEnabled) return
    createCampaign({
      type: 'promos',
      selectedCategories,
      selectedCompetitors,
      destinationUrl
    })
    navigate('/manage')
  }

  return (
    <div className="elv-bg-neutral-5 elv-rounded-md elv-p-6 elv-border elv-border-light" style={{ position: 'sticky', top: '24px' }}>
      <h3 className="elv-text-default elv-mb-4" style={{ fontSize: '18px', fontWeight: 700 }}>
        Purchase Summary
      </h3>
      
      <div className="elv-mb-4">
        <div className="elv-flex elv-justify-between elv-mb-2">
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)' }}>Categories ({selectedCats.length})</span>
        </div>
        {selectedCats.length > 0 ? (
          <ul className="elv-flex elv-flex-col elv-gap-2">
            {selectedCats.map(c => (
              <li key={c.id} className="elv-flex elv-justify-between elv-items-start">
                <span style={{ fontSize: '13px', color: 'var(--elv-text-subtle)', paddingRight: '8px' }}>{c.name}</span>
                <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--elv-text-default)', whiteSpace: 'nowrap' }}>
                  {formatCurrency(c.proratedPrice)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div style={{ fontSize: '13px', color: 'var(--elv-text-subtle)' }}>None selected</div>
        )}
      </div>

      <div className="elv-mb-6">
        <div className="elv-flex elv-justify-between elv-mb-2">
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)' }}>Competitors ({selectedComps.length})</span>
        </div>
        {selectedComps.length > 0 ? (
          <ul className="elv-flex elv-flex-col elv-gap-2">
            {selectedComps.map(c => (
              <li key={c.id} className="elv-flex elv-justify-between elv-items-start">
                <span style={{ fontSize: '13px', color: 'var(--elv-text-subtle)', paddingRight: '8px' }}>{c.name}</span>
                <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--elv-text-default)', whiteSpace: 'nowrap' }}>
                  {formatCurrency(c.proratedPrice)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div style={{ fontSize: '13px', color: 'var(--elv-text-subtle)' }}>None selected</div>
        )}
      </div>

      <div className="elv-flex elv-justify-between elv-items-center elv-mb-4 elv-pt-4" style={{ borderTop: '1px solid var(--elv-border-light)' }}>
        <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--elv-text-default)' }}>TOTAL</span>
        <span style={{ fontSize: '18px', fontWeight: 700, color: 'var(--elv-text-default)' }}>
          {formatCurrency(totalCost)}
        </span>
      </div>

      <button 
        type="button"
        className="btn btn--primary elv-w-full"
        disabled={!isCheckoutEnabled}
        onClick={handleCheckout}
      >
        Proceed to Checkout
      </button>
    </div>
  )
}
