// Homepage FAQ. Written for the questions people in Boca Raton, Delray Beach,
// Davie and the rest of South Florida actually search before booking.
// vite.config.js also writes these into index.html as FAQPage structured
// data, so keep answers plain text.
//   a        paragraphs (the first is the short answer)
//   list     optional bullet points after the first paragraph
//   link     optional { href, text } shown under the answer
import { CONTACT_HREF } from './booking.js'

export const HOME_FAQS = [
  {
    q: 'Where are you located?',
    a: [
      'We coach in person at three South Florida locations: East Boca Raton, West Delray Beach and Davie. That covers southern Palm Beach County and Broward.',
      'If you’d prefer to train at home in South Florida, we can accommodate. Email us to ask.',
    ],
    link: { href: CONTACT_HREF, text: 'Email us' },
  },
  {
    q: 'Who do you work with?',
    a: ['A wider range of people than you’d expect. Most clients are one of these:'],
    list: [
      'People getting back to themselves after surgery or an injury',
      'New moms returning to exercise after pregnancy',
      'Active adults in their 30s, 40s, 50s and beyond who want to stay strong',
      'Jiu-jitsu, MMA and wrestling athletes',
      'Golfers, tennis and pickleball players, surfers, and Hyrox and CrossFit athletes',
      'People who’ve tried online programs or generic gym plans and want results that last',
    ],
  },
  {
    q: 'Can you help me recover after surgery or an injury?',
    a: [
      'Yes, once your surgeon or doctor has cleared you. That’s where most people get stuck: the pain is better, but strength, mobility and confidence aren’t back yet. We rebuild all three with progressive training, week by week.',
      'Not cleared yet? Check with your doctor first, then come back.',
    ],
    link: { href: 'https://hmnaide.substack.com/', text: 'Join the newsletter in the meantime' },
  },
  {
    q: 'Do you help with postpartum return to exercise?',
    a: [
      'Yes. Once your doctor has cleared you to exercise, we start where your body is now and rebuild strength step by step, so you can lift, carry and get back to training without setbacks.',
    ],
  },
  {
    q: 'Do I need to have lifted weights before?',
    a: [
      'No. Some of the best progress we see is with people starting from scratch or coming back after years away. If you’ve never touched a barbell, we’ll teach you. If you’ve lifted for a decade, we’ll meet you where you are.',
    ],
  },
  {
    q: 'How much does it cost?',
    a: [
      'Everyone starts with a $150 first visit: 60 minutes, a full assessment and your first session. After that, choose Weekly 30 ($499 a month), Weekly 60 ($899 a month) or pay as you go ($250 a visit).',
    ],
    link: { href: '/pricing', text: 'See full pricing →' },
  },
]

// Plain-text answer for structured data.
export const faqText = (f) =>
  [f.a[0], f.list && `${f.list.join('; ')}.`, ...f.a.slice(1)]
    .filter(Boolean)
    .join(' ')
