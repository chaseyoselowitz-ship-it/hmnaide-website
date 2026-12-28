// Stripe calls this when a first visit is paid. It emails the client their
// booking page, so closing the tab after paying never loses their visit.
import { LOCATIONS } from '../src/booking.js'
import { getStripe, isFirstVisit } from './_lib/stripe.js'

const PAID_EVENTS = ['checkout.session.completed', 'checkout.session.async_payment_succeeded']

export async function POST(request) {
  let event
  try {
    event = await getStripe().webhooks.constructEventAsync(
      await request.text(),
      request.headers.get('stripe-signature'),
      process.env.STRIPE_WEBHOOK_SECRET,
    )
  } catch {
    return new Response('Bad signature', { status: 400 })
  }

  const session = event.data.object
  if (!PAID_EVENTS.includes(event.type) || !isFirstVisit(session) || session.payment_status !== 'paid') {
    return new Response('Ignored')
  }

  const loc = LOCATIONS.find((l) => l.id === session.metadata.location)
  const link = `${new URL(session.success_url).origin}/booked?session_id=${session.id}`
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender: { name: 'HMN AIDE', email: 'chase@hmnaide.clinic' },
      to: [{ email: session.customer_details.email }],
      subject: `Pick a time for your first visit in ${loc.name}`,
      htmlContent: `<p>Your $150 first visit in ${loc.name} is paid.</p><p><a href="${link}">Pick your time here</a>.</p><p>If you already picked a time, you’re all set.</p><p>Chase</p>`,
    }),
  })
  if (!res.ok) {
    // An error makes Stripe try again later.
    console.error(`Booking email failed: Brevo returned ${res.status}`)
    return new Response('Email failed', { status: 500 })
  }
  return new Response('Sent')
}
