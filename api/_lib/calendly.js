// Server-only Calendly helpers.
//
// Each location needs one active Calendly event with this exact name:
//   First visit: Davie / First visit: Boca Raton / First visit: Delray Beach
// The event must also collect the $150 through Stripe (set in Calendly).
const API = 'https://api.calendly.com'
const DAY = 24 * 60 * 60 * 1000

async function call(path) {
  const res = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${process.env.CALENDLY_TOKEN}` },
  })
  if (!res.ok) throw new Error(`Calendly ${path.split('?')[0]} returned ${res.status}`)
  return res.json()
}

const eventName = (loc) => `First visit: ${loc.name}`

export async function findEvent(loc) {
  const { resource: me } = await call('/users/me')
  const query = new URLSearchParams({ user: me.uri, active: 'true', count: '100' })
  const { collection } = await call(`/event_types?${query}`)
  return collection.find((e) => e.name.trim().toLowerCase() === eventName(loc).toLowerCase())
}

// Why a location cannot be booked right now, or null if it can. Calendly
// returns open times for 7 days at a time, so this looks at the next 4 weeks.
export async function locationProblem(loc, event) {
  if (!event) return `no active Calendly event named "${eventName(loc)}"`
  // Never let anyone book a first visit for free.
  if (!event.is_paid) return 'the Calendly event does not collect payment'
  const start = Date.now() + 5 * 60 * 1000
  const weeks = await Promise.all(
    [0, 1, 2, 3].map((w) => {
      const query = new URLSearchParams({
        event_type: event.uri,
        start_time: new Date(start + w * 7 * DAY).toISOString(),
        end_time: new Date(start + (w + 1) * 7 * DAY - 1000).toISOString(),
      })
      return call(`/event_type_available_times?${query}`)
    }),
  )
  return weeks.some((w) => w.collection.length) ? null : 'no open times in the next 4 weeks'
}
