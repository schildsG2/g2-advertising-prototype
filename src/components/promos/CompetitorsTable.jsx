import React, { useState } from 'react'
import { competitors } from '../../data/competitors'
import { formatNumber, formatCurrency } from '../../data/campaignDefaults'

export default function CompetitorsTable({ selectedCompetitors, setSelectedCompetitors }) {
  const [searchTerm, setSearchTerm] = useState('')

  const handleToggle = (id) => {
    if (selectedCompetitors.includes(id)) {
      setSelectedCompetitors(selectedCompetitors.filter(compId => compId !== id))
    } else {
      setSelectedCompetitors([...selectedCompetitors, id])
    }
  }

  const selectedData = competitors.filter(c => selectedCompetitors.includes(c.id))
  const unselectedData = competitors.filter(c => !selectedCompetitors.includes(c.id))
  const filteredUnselected = unselectedData.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const handleAddSuggested = () => {
    const suggestedIds = unselectedData.slice(0, 3).map(c => c.id)
    setSelectedCompetitors([...selectedCompetitors, ...suggestedIds])
  }

  const renderRow = (row) => {
    const isChecked = selectedCompetitors.includes(row.id)

    return (
      <tr 
        key={row.id} 
        style={{ 
          borderBottom: '1px solid var(--elv-border-light)', 
          backgroundColor: isChecked ? 'var(--elv-bg-primary-10)' : 'transparent',
        }}
        className="elv-hover-bg-neutral-5"
      >
        <td className="elv-p-3" style={{ width: '40%' }}>
          <label className="elv-flex elv-items-center elv-gap-2" style={{ cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              className="elv-checkbox" 
              checked={isChecked}
              onChange={() => handleToggle(row.id)}
            />
            <span className="elv-flex elv-items-center elv-gap-1">
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)' }}>
                {row.name}
              </span>
              <a href="#preview" className="elv-text-subtle" title={`Preview Placement for ${row.name}`}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Preview">
                  <path d="M4.5 12L3.5 11L9.5 5H5V3.5H12V10.5H10.5V6.5L4.5 12Z" fill="currentColor" />
                </svg>
              </a>
            </span>
          </label>
        </td>
        <td className="elv-p-3" style={{ fontSize: '13px', color: 'var(--elv-text-default)' }}>
          {formatNumber(row.impressions)} / {formatNumber(row.clicks)}
        </td>
        <td className="elv-p-3">
          <span style={{ fontSize: '13px', color: 'var(--elv-text-default)' }}>{row.slotsAvailable}</span>
        </td>
        <td className="elv-p-3 elv-text-right">
          <div style={{ fontSize: '13px', color: 'var(--elv-text-subtle)', textDecoration: 'line-through' }}>
            {formatCurrency(row.price)}
          </div>
          <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)' }}>
            {formatCurrency(row.proratedPrice)}
          </div>
        </td>
      </tr>
    )
  }

  return (
    <div className="elv-mt-8">
      <div className="elv-mb-4">
        <h3 className="elv-text-default elv-mb-1" style={{ fontSize: '18px', fontWeight: 700 }}>Competitors' Alternatives Placements</h3>
        <p className="elv-text-subtle" style={{ fontSize: '14px' }}>
          Alternatives placements are shown in the 1st position on your competitors' Alternatives pages across G2, where available.
        </p>
      </div>

      <div className="elv-mb-6">
        <h4 className="elv-text-default elv-mb-2" style={{ fontSize: '14px', fontWeight: 700 }}>Selected Competitors</h4>
        <div className="elv-border elv-border-light elv-rounded-sm elv-bg-neutral-0">
          <table className="elv-w-full" style={{ borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--elv-border-light)', backgroundColor: 'var(--elv-bg-neutral-5)' }}>
                <th className="elv-p-3" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--elv-text-default)', width: '40%' }}>Competitor</th>
                <th className="elv-p-3" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--elv-text-default)' }}>Est. Impressions / Clicks</th>
                <th className="elv-p-3" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--elv-text-default)' }}>Slots Available</th>
                <th className="elv-p-3 elv-text-right" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--elv-text-default)' }}>
                  Prorated Price<br/>
                  <span className="elv-text-subtle" style={{ fontWeight: 400 }}>May 27 - Jul 31</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {selectedData.length > 0 ? (
                selectedData.map(renderRow)
              ) : (
                <tr>
                  <td colSpan="4" className="elv-p-8 elv-text-center">
                    <div className="elv-flex elv-flex-col elv-items-center elv-justify-center">
                      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="elv-mb-3" role="img" aria-label="No competitors">
                        <rect width="48" height="48" rx="8" fill="var(--elv-bg-neutral-5)" />
                        <path d="M24 14C18.48 14 14 18.48 14 24C14 29.52 18.48 34 24 34C29.52 34 34 29.52 34 24C34 18.48 29.52 14 24 14ZM25 29H23V23H25V29ZM25 21H23V19H25V21Z" fill="var(--elv-text-subtle)" />
                      </svg>
                      <p className="elv-text-default elv-mb-3" style={{ fontSize: '14px', fontWeight: 600 }}>You haven't added any competitors</p>
                      <button type="button" className="btn btn--secondary btn--sm" onClick={handleAddSuggested}>
                        Add Suggested Competitors
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <div className="elv-flex elv-justify-between elv-items-end elv-mb-2">
          <h4 className="elv-text-default" style={{ fontSize: '14px', fontWeight: 700 }}>Add Competitors</h4>
          <div className="elv-w-64">
            <input
              type="text"
              className="elv-input elv-input--sm elv-w-full"
              placeholder="Search Competitors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="elv-border elv-border-light elv-rounded-sm elv-bg-neutral-0">
          <table className="elv-w-full" style={{ borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--elv-border-light)', backgroundColor: 'var(--elv-bg-neutral-5)' }}>
                <th className="elv-p-3" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--elv-text-default)', width: '40%' }}>Competitor</th>
                <th className="elv-p-3" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--elv-text-default)' }}>Est. Impressions / Clicks</th>
                <th className="elv-p-3" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--elv-text-default)' }}>Slots Available</th>
                <th className="elv-p-3 elv-text-right" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--elv-text-default)' }}>
                  Prorated Price<br/>
                  <span className="elv-text-subtle" style={{ fontWeight: 400 }}>May 27 - Jul 31</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUnselected.length > 0 ? (
                filteredUnselected.map(renderRow)
              ) : (
                <tr>
                  <td colSpan="4" className="elv-p-6 elv-text-center elv-text-subtle" style={{ fontSize: '14px' }}>
                    No competitors found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
