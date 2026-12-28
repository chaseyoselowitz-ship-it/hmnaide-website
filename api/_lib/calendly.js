// Server-only Calendly helpers. The event links never reach the browser, so
// nobody can open the times without paying first.
//
// Each location needs one active Calendly event with this exact name:
//   First visit: Davie / First visit: East Boca / First visit: West Delray
const API = 'https://api.calendly.com'
const DAY = 24 * 60 * 60 * 1000

async function call(path, body) {
  const res = await fetch(`${API}${path}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      Authorization: `Bearer ${process.env.CALENDLY_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: body && JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`Calendly ${path.split('?')[0]} returned ${res.status}`)
  return res.json()
}

const eventName = (loc) => `First visit: ${loc.name}`

async function findEvent(loc) {
  const { resource: me } = await call('/users/me')
  const query = new URLSearchParams({ user: me.uri, active: 'true', count: '100' })
  const { collection } = await call(`/event_types?${query}`)
  return collection.find((e) => e.name.trim().toLowerCase() === eventName(loc).toLowerCase())
}

// Why a location cannot be booked right now, or null if it can. Calendly
// returns open times for 7 days at a time, so this looks at the next 4 weeks.
export async function locationProblem(loc) {
  const event = await findEvent(loc)
  if (!event) return `no active Calendly event named "${eventName(loc)}"`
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

// A link that works for one booking only.
export async function createSingleUseLink(loc) {
  const event = await findEvent(loc)
  if (!event) throw new Error(`No active Calendly event named "${eventName(loc)}"`)
  const { resource } = await call('/scheduling_links', {
    max_event_count: 1,
    owner: event.uri,
    owner_type: 'EventType',
  })
  return resource.booking_url
}
