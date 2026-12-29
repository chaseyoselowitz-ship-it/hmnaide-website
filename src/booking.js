// How people start with HMN AIDE: they buy a $150 first visit, then book it.
//
// Every "Book your visit" button on the site calls openPicker, which opens the
// booking pop-up (BookingModal, mounted by Header on every page):
//   1. choose a location and enter an email
//   2. pay on Stripe (api/checkout.js)
//   3. land on /booked, which shows that location's Calendly times, but only
//      once the payment is confirmed (api/booking.js)
//
// Calendly links must never go in this file or anywhere in src/: that would
// let people book without paying. The server finds them (api/_lib/calendly.js).

// Where a Book button goes if JavaScript hasn't run: the pricing page.
export const BOOK_HREF = '/pricing'

export const CONTACT_EMAIL = 'chase@hmnaide.clinic'
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Question about HMN AIDE')}`

//   id       saved on the Stripe payment
//   name     shown in the pop-up; also names the Calendly event
//   area     city
//   address  street address (optional)
//   soon     true = shown as "Coming soon" and cannot be paid for. Delete it
//            to open the location, once its Calendly event is on.
export const LOCATIONS = [
  { id: 'davie', name: 'Davie', area: 'Davie, FL', address: '' },
  { id: 'east-boca', name: 'East Boca', area: 'Boca Raton, FL', address: '', soon: true },
  { id: 'west-delray', name: 'West Delray', area: 'Delray Beach, FL', address: '', soon: true },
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
