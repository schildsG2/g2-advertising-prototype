export const categories = [
  { id: 1, name: 'Buyer Intent Data Providers', slug: 'buyer-intent-data-providers', impressions: 3200, clicks: 96, slotsAvailable: 3, price: 1000, proratedPrice: 706.52 },
  { id: 2, name: 'A/B Testing', slug: 'ab-testing', impressions: 1800, clicks: 54, slotsAvailable: 3, price: 1000, proratedPrice: 706.52 },
  { id: 3, name: 'Account-Based Analytics', slug: 'account-based-analytics', impressions: 2400, clicks: 72, slotsAvailable: 3, price: 1000, proratedPrice: 706.52 },
  { id: 4, name: 'Account Data Management', slug: 'account-data-management', impressions: 1500, clicks: 45, slotsAvailable: 3, price: 1000, proratedPrice: 706.52 },
  { id: 5, name: 'Attribution', slug: 'attribution', impressions: 2800, clicks: 84, slotsAvailable: 3, price: 1000, proratedPrice: 706.52 },
  { id: 6, name: 'Conversational Marketing', slug: 'conversational-marketing', impressions: 4100, clicks: 123, slotsAvailable: 3, price: 1000, proratedPrice: 706.52 },
  { id: 7, name: 'Customer Data Platform (CDP)', slug: 'customer-data-platform', impressions: 5200, clicks: 156, slotsAvailable: 3, price: 1000, proratedPrice: 706.52 },
  { id: 8, name: 'Customer Journey Analytics', slug: 'customer-journey-analytics', impressions: 1900, clicks: 57, slotsAvailable: 3, price: 1000, proratedPrice: 706.52 },
  { id: 9, name: 'Customer Journey Mapping', slug: 'customer-journey-mapping', impressions: 2100, clicks: 63, slotsAvailable: 3, price: 1000, proratedPrice: 706.52 },
  { id: 10, name: 'Digital Analytics', slug: 'digital-analytics', impressions: 6800, clicks: 204, slotsAvailable: 3, price: 1000, proratedPrice: 706.52 },
  { id: 11, name: 'Demand Generation', slug: 'demand-generation', impressions: 3600, clicks: 108, slotsAvailable: 2, price: 1500, proratedPrice: 1059.78, lowInventory: true },
  { id: 12, name: 'Marketing Automation', slug: 'marketing-automation', impressions: 8500, clicks: 255, slotsAvailable: 1, price: 2000, proratedPrice: 1413.04, lowInventory: true },
  { id: 13, name: 'Lead Intelligence', slug: 'lead-intelligence', impressions: 4200, clicks: 126, slotsAvailable: 3, price: 1000, proratedPrice: 706.52 },
  { id: 14, name: 'Sales Intelligence', slug: 'sales-intelligence', impressions: 7200, clicks: 216, slotsAvailable: 0, price: 2000, proratedPrice: 1413.04, unavailable: true },
  { id: 15, name: 'Email Tracking', slug: 'email-tracking', impressions: 2600, clicks: 78, slotsAvailable: 3, price: 500, proratedPrice: 353.26 },
  { id: 16, name: 'Website Visitor Identification', slug: 'website-visitor-identification', impressions: 5800, clicks: 174, slotsAvailable: 3, price: 1500, proratedPrice: 1059.78 },
]

export const expandedTopicIds = [2, 3, 4, 5, 6, 7, 8, 9, 10]

export function getCoreCategories() {
  return categories.filter((c) => !expandedTopicIds.includes(c.id))
}

export function getExpandedCategories() {
  return categories.filter((c) => expandedTopicIds.includes(c.id))
}
