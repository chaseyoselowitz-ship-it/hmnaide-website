// Every price on the site lives here, so the pricing page and the homepage
// preview can never disagree. Source: the HMN AIDE clinic pricing chart.

export const FIRST_VISIT = {
  price: 150,
  length: '60 minutes, one to one',
  // What actually happens in the hour, in order.
  steps: [
    ['Find the cause', 'We test your strength and mobility to find what’s holding you back.'],
    ['Start the work', 'Your first session starts the same hour.'],
    ['Leave with a plan', 'A plan for your body and schedule, and which membership fits.'],
  ],
}

export const PLANS = [
  {
    id: 'weekly-30',
    type: 'Weekly membership',
    name: 'Weekly 30',
    price: 499,
    per: '/ month',
    tagline: 'Keep the progress going',
    about:
      '30 minutes one to one every week. Best once you’ve built a base and want to keep it.',
    rows: [
      ['Visit length', '30 minutes'],
      ['How often', 'Once a week'],
      ['Works out to', 'About $115 a visit'],
      ['Pay 3 months up front', '$1,422 (5% off)'],
      ['Extra visits', '30 min $115 · 60 min $207'],
      ['Commitment', '3 months, then 30 days’ notice to cancel'],
    ],
  },
  {
    id: 'weekly-60',
    type: 'Weekly membership',
    name: 'Weekly 60',
    price: 899,
    per: '/ month',
    recommended: true,
    tagline: 'The full program',
    about:
      'A full hour one to one every week. Every 12 weeks we re-test to see if you’re ready to move to Weekly 30.',
    rows: [
      ['Visit length', '60 minutes'],
      ['How often', 'Once a week'],
      ['Works out to', 'About $207 a visit'],
      ['Pay 3 months up front', '$2,562 (5% off)'],
      ['Extra visits', '30 min $115 · 60 min $207'],
      ['Commitment', '3 months, then 30 days’ notice to cancel'],
    ],
  },
  {
    id: 'pay-as-you-go',
    type: 'No membership',
    name: 'Pay as you go',
    price: 250,
    per: '/ visit',
    tagline: 'No commitment',
    about:
      'A 60-minute visit whenever you want one. No membership and no term, at a higher price per visit.',
    rows: [
      ['Visit length', '60 minutes'],
      ['How often', 'Whenever you book'],
      ['Works out to', '$250 a visit'],
      ['Pay 3 months up front', null],
      ['Extra visits', '$250 each'],
      ['Commitment', 'None'],
    ],
  },
]

export const INCLUDED = [
  'The HMN Aide app to track your progress between visits',
  'A visit every week, including the fifth week in longer months',
  'One make-up visit a month if you’re ill or travelling',
  'Extra visits at the member rate whenever you need them',
  'Pause for up to one month a year instead of cancelling',
  'A progress re-test every 12 weeks on Weekly 60',
  '30-minute visits, which are for members only',
]

export const TERMS = [
  'Pay monthly, or pay 3 months up front and save 5%.',
  'Your membership renews automatically: monthly, or every 3 months if you pay up front.',
  'The first 3 months are required. After that, cancel anytime with 30 days’ notice.',
  'Switch between Weekly 30 and Weekly 60 from your next billing date.',
  'Missed visits don’t roll over, apart from your one make-up visit a month.',
]

// Kept to the questions people search for. vite.config.js also writes these
// into pricing.html as FAQPage structured data, so search engines read them.
export const PRICING_FAQS = [
  {
    q: 'How much does HMN AIDE cost?',
    a: 'Everyone starts with a $150 first visit. After it, choose Weekly 30 ($499 a month), Weekly 60 ($899 a month) or pay as you go ($250 a visit). We recommend a plan at the end of your first visit.',
  },
  {
    q: 'Where are you located?',
    a: 'We have locations in Davie, East Boca (Boca Raton) and West Delray (Delray Beach), Florida. If you’d prefer to train at home in South Florida, we can accommodate. Email us to ask.',
    email: true,
  },
  {
    q: 'How do I book my first visit?',
    a: 'Pick a location, choose a time and pay $150 when you book. No membership is needed to start.',
  },
  {
    q: 'Is there a minimum commitment?',
    a: 'Memberships need 3 months to start, paid monthly or up front for 5% off. They renew automatically, and after the first 3 months you can cancel with 30 days’ notice or pause for up to a month a year.',
  },
]

export const usd = (n) => `$${n.toLocaleString('en-US')}`
