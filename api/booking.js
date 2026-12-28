// Unlocks the Calendly times, but only for a first visit that is really paid.
// POST { session_id } -> { status, url, location }
import { LOCATIONS } from '../src/booking.js'
import { createSingleUseLink } from './_lib/calendly.js'
import { getStripe, isFirstVisit } from './_lib/stripe.js'

export async function POST(request) {
  const body = await request.json().catch(() => null)
  const id = String(body?.session_id ?? '')
  if (!/^cs_[A-Za-z0-9_]+$/.test(id)) return Response.json({ status: 'invalid' }, { status: 400 })

  try {
    const stripe = getStripe()
    const session = await stripe.checkout.sessions.retrieve(id, {
      expand: ['payment_intent.latest_charge'],
    })
    const loc = LOCATIONS.find((l) => l.id === session.metadata?.location)
    const payment = session.payment_intent
    if (!isFirstVisit(session) || !loc || session.status !== 'complete') {
      return Response.json({ status: 'invalid' }, { status: 403 })
    }
    if (session.payment_status !== 'paid') return Response.json({ status: 'processing' })
    if (payment.latest_charge?.refunded) {
      return Response.json({ status: 'invalid' }, { status: 403 })
    }

    // One payment gets one single-use link. It is saved on the payment, so a
    // page reload gives the same link and not a second visit.
    let url = payment.metadata.booking_url
    if (!url) {
      url = await createSingleUseLink(loc)
      await stripe.paymentIntents.update(payment.id, { metadata: { booking_url: url } })
    }

    const link = new URL(url)
    link.searchParams.set('primary_color', '13a572')
    if (session.customer_details?.name) link.searchParams.set('name', session.customer_details.name)
    if (session.customer_details?.email) link.searchParams.set('email', session.customer_details.email)
    // Calendly's embed shows "+" as a plus sign, so send spaces as %20.
    const href = link.toString().replaceAll('+', '%20')
    return Response.json({ status: 'ready', url: href, location: loc.name })
  } catch (err) {
    if (err.code === 'resource_missing') {
      return Response.json({ status: 'invalid' }, { status: 404 })
    }
    console.error('Booking unlock failed:', err.message)
    return Response.json({ status: 'error' }, { status: 500 })
  }
}
