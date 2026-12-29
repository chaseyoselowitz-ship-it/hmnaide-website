// Starts the $150 first-visit payment. It is the only thing sold on the site.
// POST { email, location } -> { url } of the Stripe payment page.
import { LOCATIONS } from '../src/booking.js'
import { FIRST_VISIT } from '../src/prices.js'
import { locationProblem } from './_lib/calendly.js'
import {
  FIRST_VISIT_KIND,
  FIRST_VISIT_LOOKUP_KEY,
  getStripe,
  isFirstVisit,
} from './_lib/stripe.js'

const fail = (status, error) => Response.json({ error }, { status })

export async function POST(request) {
  const body = await request.json().catch(() => null)
  const email = String(body?.email ?? '').trim().toLowerCase()
  const loc = LOCATIONS.find((l) => l.id === body?.location && !l.soon)
  if (!loc) return fail(400, 'Please choose a location.')
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail(400, 'Please enter a valid email.')
  }

  try {
    // Never take money for a location that has no times to book.
    const problem = await locationProblem(loc)
    if (problem) {
      console.error(`Checkout blocked for ${loc.name}: ${problem}`)
      return fail(409, `${loc.name} has no open times right now. Try another location or email us.`)
    }

    const stripe = getStripe()

    // One first visit per person.
    const past = stripe.checkout.sessions.list({
      customer_details: { email },
      status: 'complete',
      limit: 100,
    })
    for await (const s of past) {
      if (isFirstVisit(s)) {
        return fail(
          409,
          'This email has already been used for a first visit. If you still need to pick a time, email us.',
        )
      }
    }

    const { data: prices } = await stripe.prices.list({
      lookup_keys: [FIRST_VISIT_LOOKUP_KEY],
      active: true,
    })
    const price = prices[0]
    // The charge must always match the price shown on the page.
    if (!price || price.unit_amount !== FIRST_VISIT.price * 100 || price.currency !== 'usd') {
      throw new Error(`Stripe price "${FIRST_VISIT_LOOKUP_KEY}" is missing or does not match the site`)
    }

    const { origin } = new URL(request.url)
    const metadata = { kind: FIRST_VISIT_KIND, location: loc.id, location_name: loc.name }
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: price.id, quantity: 1 }],
      customer_email: email,
      customer_creation: 'always',
      metadata,
      payment_intent_data: { description: `First visit: ${loc.name}`, metadata },
      custom_text: {
        submit: { message: `Your visit is in ${loc.name}. You’ll pick your time right after you pay.` },
      },
      success_url: `${origin}/booked?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/pricing`,
      integration_identifier: 'hmnaide_first_visit_kqvzmwtb',
    })
    return Response.json({ url: session.url })
  } catch (err) {
    console.error('Checkout failed:', err.message)
    return fail(500, 'Something went wrong, and you have not been charged. Please try again or email us.')
  }
}
