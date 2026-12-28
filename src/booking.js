// How people start with HMN AIDE: they buy a $150 first visit and book it at
// one of our locations. There are no free intro calls any more.
//
// Every "Book your visit" button on the site calls openPicker, which opens the
// location pop-up (BookingModal, mounted by Header on every page). Picking a
// location opens that location's paid Calendly event (60 min, Stripe payment
// taken at booking) in Calendly's own pop-up.
//
// Use each event's own link (calendly.com/<profile>/<event>), not a
// calendly.com/d/... share link: those can be paused or expire on their own,
// which is how the booking buttons broke before. `npm run check:booking`, and
// the hourly "Booking link check" workflow, fail if any link stops working.

// Where a Book button goes if JavaScript hasn't run: the pricing page.
export const BOOK_HREF = '/pricing'

export const CONTACT_EMAIL = 'chase@hmnaide.clinic'
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Question about HMN AIDE')}`

// TODO before merging: add each location's paid Calendly link (bookingUrl)
// and, optionally, its street address. Until a link is set, that location's
// button emails Chase instead.
//   name        shown in the pop-up
//   area        city
//   address     street address (optional)
//   bookingUrl  that location's paid Calendly event link
export const LOCATIONS = [
  { id: 'davie', name: 'Davie', area: 'Davie, FL', address: '', bookingUrl: '' },
  { id: 'east-boca', name: 'East Boca', area: 'Boca Raton, FL', address: '', bookingUrl: '' },
  { id: 'west-delray', name: 'West Delray', area: 'Delray Beach, FL', address: '', bookingUrl: '' },
]

const OPEN_EVENT = 'hmn:book'

// onClick for every "Book your visit" button.
export function openPicker(e) {
  if (typeof window === 'undefined') return
  e?.preventDefault()
  window.dispatchEvent(new Event(OPEN_EVENT))
}

export function onPickerOpen(fn) {
  window.addEventListener(OPEN_EVENT, fn)
  return () => window.removeEventListener(OPEN_EVENT, fn)
}

// Calendly brand colour so the booking page matches the site.
export function withBrand(url) {
  if (!url) return url
  const u = new URL(url)
  u.searchParams.set('primary_color', '13a572')
  return u.toString()
}

// Load Calendly's pop-up script only when someone opens the picker, so pages
// don't pay for it on load.
let calendlyLoading = false
export function loadCalendly() {
  if (typeof window === 'undefined' || window.Calendly || calendlyLoading) return
  calendlyLoading = true
  const css = document.createElement('link')
  css.rel = 'stylesheet'
  css.href = 'https://assets.calendly.com/assets/external/widget.css'
  document.head.appendChild(css)
  const js = document.createElement('script')
  js.src = 'https://assets.calendly.com/assets/external/widget.js'
  js.async = true
  document.head.appendChild(js)
}

// Opens a location's Calendly event in Calendly's pop-up. The link keeps a
// real href, so if the script hasn't loaded (slow network, blocked) it still
// works and just opens the booking page in the same tab.
export function openCalendly(e, url) {
  if (!url || typeof window === 'undefined' || !window.Calendly) return false
  e.preventDefault()
  window.Calendly.initPopupWidget({ url: withBrand(url) })
  return true
}

export function locationHref(loc) {
  return loc.bookingUrl
    ? withBrand(loc.bookingUrl)
    : `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`First visit in ${loc.name}`)}`
}
