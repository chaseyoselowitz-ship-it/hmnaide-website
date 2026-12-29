// Which open locations can be booked right now ("soon" ones are skipped). The hourly "Booking link check"
// workflow reads this.
import { LOCATIONS } from '../src/booking.js'
import { findEvent, locationProblem } from './_lib/calendly.js'

export async function GET() {
  const locations = await Promise.all(
    LOCATIONS.filter((loc) => !loc.soon).map(async (loc) => ({
      name: loc.name,
      problem: await findEvent(loc)
        .then((event) => locationProblem(loc, event))
        .catch((err) => err.message),
    })),
  )
  return Response.json({ locations }, { headers: { 'Cache-Control': 's-maxage=300' } })
}
