import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createCampaign } from '../store'
import { clicksDefaults } from '../data/campaignDefaults'
import PageHeader from '../components/PageHeader'
import InfoBanner from '../components/InfoBanner'

import AudienceSection from '../components/clicks/AudienceSection'
import BudgetSection from '../components/clicks/BudgetSection'
import CtaSection from '../components/clicks/CtaSection'
import BillingSection from '../components/clicks/BillingSection'
import ClicksSidebar from '../components/clicks/ClicksSidebar'

export default function ClicksNewPage() {
  const navigate = useNavigate()

  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedCompetitors, setSelectedCompetitors] = useState([])
  
  const [budget, setBudget] = useState({
    dailyBudget: clicksDefaults.dailyBudget,
    monthlyMax: clicksDefaults.monthlyMax,
    cpcBid: clicksDefaults.cpcBid,
  })

  const [cta, setCta] = useState({
    type: 'visit_website',
    url: clicksDefaults.destinationUrl,
  })

  const handleActivate = () => {
    if (selectedCategories.length === 0 && selectedCompetitors.length === 0) return

    createCampaign({
      type: 'clicks',
      selectedCategories,
      selectedCompetitors,
      budget,
      cta,
    })
    navigate('/manage')
  }

  return (
    <div className="elv-pb-10">
      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/manage' },
          { label: 'G2 Advertising', to: '/manage' },
          { label: 'Manage Plan' },
        ]}
        title="Manage Plan"
        statusBadge={{ state: 'inactive' }}
        learnMoreUrl="https://sell.g2.com/g2-clicks"
        learnMoreText="Learn more about G2 Clicks"
      />

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', alignItems: 'start', borderRadius: '12px', border: '1px solid var(--elv-border-light, #e5e7eb)' }}>
        <div className="elv-bg-neutral-0" style={{ padding: '40px', borderRight: '1px solid var(--elv-border-light, #e5e7eb)', borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--elv-text-default)', marginBottom: '8px' }}>
            Welcome! Let's set up G2 Clicks
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--elv-text-subtle)', marginBottom: '24px' }}>
            Set up G2 Clicks by completing the four sections below. Reach and spend estimates update as you make selections.
          </p>

          <div style={{ marginBottom: '24px' }}>
            <InfoBanner variant="clicks" title="Where could my Ads appear on G2?" />
          </div>

          <div className="elv-flex elv-flex-col elv-gap-6">
            <AudienceSection 
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              selectedCompetitors={selectedCompetitors}
              setSelectedCompetitors={setSelectedCompetitors}
            />
            
            <BudgetSection 
              budget={budget}
              setBudget={setBudget}
            />

            <CtaSection 
              cta={cta}
              setCta={setCta}
            />

            <BillingSection />
          </div>
        </div>

        <div className="elv-bg-neutral-5" style={{ padding: '40px', position: 'sticky', top: '24px', borderTopRightRadius: '12px', borderBottomRightRadius: '12px' }}>
          <ClicksSidebar 
            selectedCategories={selectedCategories}
            selectedCompetitors={selectedCompetitors}
            budget={budget}
            onActivate={handleActivate}
          />
        </div>

      </div>
    </div>
  )
}
