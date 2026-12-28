// How people start with HMN AIDE: they buy a $150 first visit and book it at
// one of our locations. There are no free intro calls any more.
//
// Every "Book your first visit" button on the site goes to the location
// picker on the pricing page (BOOK_HREF). Each location there opens its own
// paid Calendly event (60 min, Stripe payment taken at booking).
//
// Use each event's own link (calendly.com/<profile>/<event>), not a
// calendly.com/d/... share link: those can be paused or expire on their own,
// which is how the booking buttons broke before. `npm run check:booking`, and
// the hourly "Booking link check" workflow, fail if any link stops working.

export const BOOK_HREF = '/pricing#book'

export const CONTACT_EMAIL = 'chase@hmnaide.clinic'
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Question about HMN AIDE')}`

// TODO before merging: add each location's street address and paid
// Calendly link (bookingUrl). Until a link is set, that location's button
// emails Chase instead.
//   name        shown on the card and the button ("Book in <name>")
//   area        city
//   address     street address, shown with a directions link (optional)
//   bookingUrl  that location's paid Calendly event link
export const LOCATIONS = [
  { id: 'davie', name: 'Davie', area: 'Davie, FL', address: '', bookingUrl: '' },
  { id: 'east-boca', name: 'East Boca', area: 'Boca Raton, FL', address: '', bookingUrl: '' },
  { id: 'west-delray', name: 'West Delray', area: 'Delray Beach, FL', address: '', bookingUrl: '' },
]

// Calendly brand colour so the booking page matches the site.
export function withBrand(url) {
  if (!url) return url
  const u = new URL(url)
  u.searchParams.set('primary_color', '13a572')
  return u.toString()
}

// Opens a location's Calendly event in a popup. The button keeps a real href,
// so if the Calendly script hasn't loaded (slow network, blocked) the link
// still works and just opens the booking page in the same tab.
export function openBooking(e, url) {
  if (!url || typeof window === 'undefined' || !window.Calendly) return
  e.preventDefault()
  window.Calendly.initPopupWidget({ url: withBrand(url) })
}

export function directionsUrl(loc) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${loc.address} ${loc.area}`)}`
}
