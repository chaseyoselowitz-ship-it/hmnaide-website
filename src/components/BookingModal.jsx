import { useEffect, useRef } from 'react';
import {
  LOCATIONS,
  CONTACT_HREF,
  onPickerOpen,
  loadCalendly,
  openCalendly,
  locationHref,
} from '../booking.js';
import { FIRST_VISIT, usd } from '../prices.js';

// The location picker every "Book your visit" button opens. Choosing a
// location hands over to that location's paid Calendly event.
export default function BookingModal() {
  const ref = useRef(null);

  useEffect(
    () =>
      onPickerOpen(() => {
        loadCalendly();
        ref.current?.showModal();
      }),
    [],
  );

  // Click on the dimmed backdrop closes it.
  function onBackdrop(e) {
    if (e.target === ref.current) ref.current.close();
  }

  function onPick(e, loc) {
    if (openCalendly(e, loc.bookingUrl)) ref.current.close();
  }

  return (
    <dialog ref={ref} className="book-modal" onClick={onBackdrop} aria-labelledby="book-modal-title">
      <div className="book-modal-inner">
        <button
          type="button"
          className="book-modal-close"
          aria-label="Close"
          onClick={() => ref.current.close()}
        >
          &times;
        </button>
        <h2 className="book-modal-title" id="book-modal-title">
          Book your first visit
        </h2>
        <p className="book-modal-sub">
          Choose where you’d like to train. Next you’ll pick a time and pay{' '}
          {usd(FIRST_VISIT.price)} to confirm.
        </p>
        <ul className="book-modal-list">
          {LOCATIONS.map((loc) => (
            <li key={loc.id}>
              <a
                className="book-modal-loc"
                href={locationHref(loc)}
                onClick={(e) => onPick(e, loc)}
              >
                <span>
                  <span className="book-modal-loc-name">{loc.name}</span>
                  <span className="book-modal-loc-area">
                    {loc.address ? `${loc.address}, ${loc.area}` : loc.area}
                  </span>
                </span>
                <span className="book-modal-arrow" aria-hidden="true">&rarr;</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="book-modal-alt">
          Questions first? <a href={CONTACT_HREF}>Email us</a>
        </p>
      </div>
    </dialog>
  );
}
