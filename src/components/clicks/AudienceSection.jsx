import Revealer from '../Revealer'
import { categories } from '../../data/categories'
import { competitors } from '../../data/competitors'

export default function AudienceSection({
  selectedCategories,
  setSelectedCategories,
  selectedCompetitors,
  setSelectedCompetitors
}) {
  const toggleCategory = (id) => {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(selectedCategories.filter(x => x !== id))
    } else {
      setSelectedCategories([...selectedCategories, id])
    }
  }

  const toggleCompetitor = (id) => {
    if (selectedCompetitors.includes(id)) {
      setSelectedCompetitors(selectedCompetitors.filter(x => x !== id))
    } else {
      setSelectedCompetitors([...selectedCompetitors, id])
    }
  }

  return (
    <Revealer title="Audience & Targeting" defaultOpen={true}>
      <div className="elv-flex elv-flex-col elv-gap-6">
        <div>
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)', marginBottom: '8px' }}>Categories</h4>
          <div className="elv-flex elv-flex-col elv-gap-2">
            {categories.map((c) => (
              <label key={c.id} className="elv-flex elv-items-center elv-gap-2" style={{ cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  className="elv-checkbox"
                  checked={selectedCategories.includes(c.id)}
                  onChange={() => toggleCategory(c.id)}
                />
                <span style={{ fontSize: '14px', color: 'var(--elv-text-default)' }}>{c.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--elv-text-default)', marginBottom: '8px' }}>Competitors</h4>
          <div className="elv-flex elv-flex-col elv-gap-2">
            {competitors.map((c) => (
              <label key={c.id} className="elv-flex elv-items-center elv-gap-2" style={{ cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  className="elv-checkbox"
                  checked={selectedCompetitors.includes(c.id)}
                  onChange={() => toggleCompetitor(c.id)}
                />
                <span style={{ fontSize: '14px', color: 'var(--elv-text-default)' }}>{c.name}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </Revealer>
  )
}
