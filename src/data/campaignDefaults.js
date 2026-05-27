export const clicksDefaults = {
  dailyBudget: 50,
  monthlyMax: 1500,
  cpcBid: 3.50,
  cpcRange: { min: 1.50, max: 5.00 },
  ctaOptions: [
    { value: 'visit_website', label: 'Visit Website' },
    { value: 'free_trial', label: 'Try for Free' },
    { value: 'book_demo', label: 'Book a Demo' },
  ],
  destinationUrl: 'https://www.acme-inc.com',
}

export const promosDefaults = {
  quarterLabel: 'Q3 2026',
  quarterStart: 'Jul 1',
  quarterEnd: 'Sep 30',
  proratedStart: 'May 27',
  proratedEnd: 'Jul 31',
  ctaText: 'Visit Website',
  destinationUrl: 'https://www.acme-inc.com',
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatNumber(num) {
  return new Intl.NumberFormat('en-US').format(num)
}
