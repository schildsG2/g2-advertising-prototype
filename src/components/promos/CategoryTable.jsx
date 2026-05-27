import React, { useState } from 'react'
import { categories, getCoreCategories, getExpandedCategories } from '../../data/categories'
import { formatNumber, formatCurrency } from '../../data/campaignDefaults'
import StatusBadge from '../StatusBadge'

export default function CategoryTable({ selectedCategories, setSelectedCategories }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const allFiltered = categories.filter((c) => c.name.toLowerCase().includes(searchTerm.toLowerCase()))
  
  const handleToggle = (id, disabled) => {
    if (disabled) return
    if (selectedCategories.includes(id)) {
      setSelectedCategories(selectedCategories.filter(catId => catId !== id))
    } else {
      setSelectedCategories([...selectedCategories, id])
    }
  }

  const coreFiltered = getCoreCategories().filter((c) => c.name.toLowerCase().includes(searchTerm.toLowerCase()))
  const expandedFiltered = getExpandedCategories().filter((c) => c.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const tableData = []
  coreFiltered.forEach(c => { tableData.push({ ...c, type: 'core' }) })
  if (expandedFiltered.length > 0) {
    tableData.push({ isDivider: true, id: 'divider-expanded', name: 'Expanded Topics' })
    expandedFiltered.forEach(c => { tableData.push({ ...c, type: 'expanded' }) })
  }

  const totalItems = tableData.length
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage))
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedData = tableData.slice(startIndex, startIndex + itemsPerPage)

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  return (
    <div className="elv-mt-8">
      <div className="elv-flex elv-justify-between elv-items-end elv-mb-4">
        <div>
          <h3 className="elv-text-default elv-mb-1" style={{ fontSize: '18px', fontWeight: 700 }}>Category Placements</h3>
          <p className="elv-text-subtle" style={{ fontSize: '14px' }}>
            Category placements are shown in a prominent location on the selected category pages. Only categories you are listed in are available.
          </p>
        </div>
        <div className="elv-w-64">
          <input
            type="text"
            className="elv-input elv-input--sm elv-w-full"
            placeholder="Search Categories"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
          />
        </div>
      </div>

      <div className="elv-border elv-border-light elv-rounded-sm elv-bg-neutral-0">
        <table className="elv-w-full" style={{ borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--elv-border-light)', backgroundColor: 'var(--elv-bg-neutral-5)' }}>
              <th className="elv-p-3" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--elv-text-default)', width: '40%' }}>
                Category ({selectedCategories.length} of {categories.length} selected)
              </th>
              <th className="elv-p-3" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--elv-text-default)' }}>
                Est. Impressions / Clicks
              </th>
              <th className="elv-p-3" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--elv-text-default)' }}>
                Slots Available
              </th>
              <th className="elv-p-3 elv-text-right" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--elv-text-default)' }}>
                Prorated Price<br/>
                <span className="elv-text-subtle" style={{ fontWeight: 400 }}>May 27 - Jul 31</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row) => {
              if (row.isDivider) {
                return (
                  <tr key={row.id} style={{ borderBottom: '1px solid var(--elv-border-light)', backgroundColor: 'var(--elv-bg-neutral-5)' }}>
                    <td colSpan="4" className="elv-p-3" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--elv-text-default)' }}>
                      {row.name}
                    </td>
                  </tr>
                )
              }

              const isChecked = selectedCategories.includes(row.id)
              const isDisabled = row.unavailable

              return (
                <tr 
                  key={row.id} 
                  style={{ 
                    borderBottom: '1px solid var(--elv-border-light)', 
                    backgroundColor: isDisabled ? 'var(--elv-bg-neutral-5)' : (isChecked ? 'var(--elv-bg-primary-10)' : 'transparent'),
                    opacity: isDisabled ? 0.6 : 1
                  }}
                  className={!isDisabled ? 'elv-hover-bg-neutral-5' : ''}
                >
                  <td className="elv-p-3">
                    <label className="elv-flex elv-items-center elv-gap-2" style={{ cursor: isDisabled ? 'not-allowed' : 'pointer' }}>
                      <input 
                        type="checkbox" 
                        className="elv-checkbox" 
                        checked={isChecked}
                        disabled={isDisabled}
                        onChange={() => handleToggle(row.id, isDisabled)}
                      />
                      <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)' }}>
                        {row.name}
                      </span>
                    </label>
                  </td>
                  <td className="elv-p-3" style={{ fontSize: '13px', color: 'var(--elv-text-default)' }}>
                    {formatNumber(row.impressions)} / {formatNumber(row.clicks)}
                  </td>
                  <td className="elv-p-3">
                    <div className="elv-flex elv-items-center elv-gap-2">
                      <span style={{ fontSize: '13px', color: 'var(--elv-text-default)' }}>{row.slotsAvailable}</span>
                      {row.lowInventory && <StatusBadge state="critical" label="Low Inventory" />}
                    </div>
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
            })}
            {paginatedData.length === 0 && (
              <tr>
                <td colSpan="4" className="elv-p-6 elv-text-center elv-text-subtle" style={{ fontSize: '14px' }}>
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div className="elv-p-3 elv-flex elv-justify-center" style={{ borderTop: '1px solid var(--elv-border-light)' }}>
            <ul className="pagination elv-flex elv-gap-1">
              {currentPage > 1 && (
                <li>
                  <button type="button" className="pagination__named-link" onClick={() => handlePageChange(currentPage - 1)}>Prev</button>
                </li>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <li key={page}>
                  <button 
                    type="button"
                    className={page === currentPage ? 'pagination__page-number--current' : 'pagination__page-number'} 
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </button>
                </li>
              ))}
              {currentPage < totalPages && (
                <li>
                  <button type="button" className="pagination__named-link" onClick={() => handlePageChange(currentPage + 1)}>Next</button>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
