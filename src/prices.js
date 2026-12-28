// Every price on the site lives here, so the pricing page and the homepage
// preview can never disagree. Source: the HMN AIDE clinic pricing chart.

export const FIRST_VISIT = {
  price: 150,
  length: '60 minutes, one to one',
  summary:
    'A full assessment, your first session the same day, and a clear plan for what comes next.',
  includes: ['60 minutes', 'Full assessment', 'Same-day session', 'Your plan'],
}

export const PLANS = [
  {
    id: 'weekly-30',
    type: 'Weekly membership',
    name: 'Weekly 30',
    price: 499,
    per: '/ month',
    rows: [
      ['Visit length', '30 minutes'],
      ['How often', 'Every week, same day and time'],
      ['Works out to', 'About $115 a visit'],
      ['Pay 3 months up front', '$1,422 (5% off)'],
      ['Extra visits', '30 min $115 · 60 min $207'],
      ['Commitment', '3 months, then month to month'],
    ],
  },
  {
    id: 'weekly-60',
    type: 'Weekly membership',
    name: 'Weekly 60',
    price: 899,
    per: '/ month',
    recommended: true,
    rows: [
      ['Visit length', '60 minutes'],
      ['How often', 'Every week, same day and time'],
      ['Works out to', 'About $207 a visit'],
      ['Pay 3 months up front', '$2,562 (5% off)'],
      ['Extra visits', '30 min $115 · 60 min $207'],
      ['Commitment', '3 months, then month to month'],
    ],
  },
  {
    id: 'pay-as-you-go',
    type: 'No membership',
    name: 'Pay as you go',
    price: 250,
    per: '/ visit',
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
  'A standing weekly slot, booked when you join',
  'A visit every week, including the fifth week in longer months',
  'One make-up visit a month if you’re ill or travelling',
  'Extra visits at the member rate whenever you need them',
  'Pause for up to one month a year instead of cancelling',
  'A free 60-minute progress re-assessment every 12 weeks on Weekly 30',
  '30-minute visits, which are for members only',
]

export const TERMS = [
  'Your first term is 3 months, paid monthly or up front.',
  'After that it’s month to month. Cancel with 30 days’ notice.',
  'Switch between Weekly 30 and Weekly 60 from your next billing date.',
  'Missed visits don’t roll over, apart from your one make-up visit a month.',
]

export const PRICING_FAQS = [
  {
    q: 'Is there a free consultation call?',
    a: 'No. Everyone starts with a paid first visit, because a real assessment tells us far more than a phone call can. It’s 60 minutes, includes your first session, and you leave with a plan. If you have a question before booking, email Chase.',
    email: true,
  },
  {
    q: 'What happens at my first visit?',
    a: 'We test how you move, find what’s holding you back, and start working on it the same day. You leave with a clear plan for what comes next.',
  },
  {
    q: 'Do I have to pick a plan before my first visit?',
    a: 'No. Book the first visit only. At the end of it you choose a weekly membership or pay as you go, knowing exactly what the plan involves.',
  },
  {
    q: 'Which plan is right for me?',
    a: 'Weekly 60 is what we recommend for most people: a full hour every week. Weekly 30 suits people who want a shorter weekly visit. Pay as you go has no commitment, at a higher price per visit.',
  },
  {
    q: 'Can I cancel or pause?',
    a: 'Memberships start with a 3-month term. After that they’re month to month, and you can cancel with 30 days’ notice. Instead of cancelling, you can pause for up to one month a year.',
  },
  {
    q: 'What if I miss a visit?',
    a: 'Missed visits don’t roll over, but every membership includes one make-up visit a month if you’re ill or travelling.',
  },
  {
    q: 'Can I switch plans?',
    a: 'Yes. Switch between Weekly 30 and Weekly 60 from your next billing date.',
  },
  {
    q: 'How do you work out the per-visit price?',
    a: 'It’s the monthly price divided by 4.33, the average number of weeks in a month. You get a visit every week, including the fifth week in longer months.',
  },
]

export const usd = (n) => `$${n.toLocaleString('en-US')}`
