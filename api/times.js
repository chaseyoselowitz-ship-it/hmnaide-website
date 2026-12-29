// The Calendly page for one open location. People pick a time there and pay
// for it on the same screen.
// GET ?location=davie -> { status, url, location }
import { LOCATIONS } from '../src/booking.js'
import { findEvent, locationProblem } from './_lib/calendly.js'

export async function GET(request) {
  const id = new URL(request.url).searchParams.get('location')
  const loc = LOCATIONS.find((l) => l.id === id && !l.soon)
  if (!loc) return Response.json({ status: 'invalid' }, { status: 404 })

  try {
    const event = await findEvent(loc)
    const problem = await locationProblem(loc, event)
    if (problem) {
      console.error(`Booking blocked for ${loc.name}: ${problem}`)
      return Response.json({ status: 'closed', location: loc.name })
    }
    const link = new URL(event.scheduling_url)
    link.searchParams.set('primary_color', '13a572')
    // The pop-up's own heading already names the visit.
    link.searchParams.set('hide_event_type_details', '1')
    return Response.json({ status: 'ready', url: link.toString(), location: loc.name })
  } catch (err) {
    console.error('Loading times failed:', err.message)
    return Response.json({ status: 'error' }, { status: 500 })
  }
}
