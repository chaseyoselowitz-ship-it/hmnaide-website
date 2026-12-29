import Stripe from 'stripe'

export const FIRST_VISIT_KIND = 'first_visit'

// The Stripe price is found by this lookup key, so the same code works in a
// sandbox and in live mode.
export const FIRST_VISIT_LOOKUP_KEY = 'first-visit'

export const getStripe = () =>
  new Stripe(process.env.STRIPE_API_KEY, { httpClient: Stripe.createFetchHttpClient() })

export const isFirstVisit = (session) => session.metadata?.kind === FIRST_VISIT_KIND
