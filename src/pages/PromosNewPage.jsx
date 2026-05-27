import React, { useState } from 'react'
import PageHeader from '../components/PageHeader'
import FomoBanner from '../components/FomoBanner'
import InfoBanner from '../components/InfoBanner'
import CategoryTable from '../components/promos/CategoryTable'
import CompetitorsTable from '../components/promos/CompetitorsTable'
import DestinationUrl from '../components/promos/DestinationUrl'
import PromosSidebar from '../components/promos/PromosSidebar'
import { promosDefaults } from '../data/campaignDefaults'

export default function PromosNewPage() {
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedCompetitors, setSelectedCompetitors] = useState([])
  const [destinationUrl, setDestinationUrl] = useState(promosDefaults.destinationUrl)

  const breadcrumbs = [
    { label: 'Home', to: '/manage' },
    { label: 'G2 Advertising', to: '/manage' },
    { label: 'Manage Paid Promotions' }
  ]

  return (
    <div>
      <PageHeader
        breadcrumbs={breadcrumbs}
        title="Manage Paid Promotions"
        statusBadge={{ state: 'inactive' }}
        learnMoreUrl="https://documentation.g2.com/docs/paid-promotions"
        learnMoreText="Learn more about Paid Promotions"
      />

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', alignItems: 'start', gap: '24px', marginTop: '24px' }}>
        <div className="elv-bg-neutral-0" style={{ padding: '40px', borderRadius: '12px', border: '1px solid var(--elv-border-light, #e5e7eb)' }}>
          <FomoBanner />
          <div style={{ marginTop: '16px' }}>
            <InfoBanner variant="promos" />
          </div>
          
          <CategoryTable 
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />
          
          <CompetitorsTable 
            selectedCompetitors={selectedCompetitors}
            setSelectedCompetitors={setSelectedCompetitors}
          />
          
          <DestinationUrl 
            destinationUrl={destinationUrl}
            setDestinationUrl={setDestinationUrl}
          />
        </div>
        
        <div style={{ position: 'sticky', top: '24px' }}>
          <PromosSidebar 
            selectedCategories={selectedCategories}
            selectedCompetitors={selectedCompetitors}
            destinationUrl={destinationUrl}
          />
        </div>
      </div>
    </div>
  )
}
