import { useEffect, useRef } from 'react';
import { LOCATIONS, CONTACT_HREF, onPickerOpen } from '../booking.js';
import { FIRST_VISIT, usd } from '../prices.js';

const OPEN = LOCATIONS.filter((loc) => !loc.soon);

// The pop-up every "Book your visit" button opens. The visitor picks a
// location, then goes to /book to pick a time and pay.
export default function BookingModal() {
  const ref = useRef(null);

  useEffect(() => onPickerOpen(() => ref.current?.showModal()), []);

  // Click on the dimmed backdrop closes it.
  function onBackdrop(e) {
    if (e.target === ref.current) ref.current.close();
  }

  return (
    <dialog ref={ref} className="book-modal" onClick={onBackdrop} aria-labelledby="book-modal-title">
      <form className="book-modal-inner" action="/book">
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
          Choose your location and pick a time. Then pay {usd(FIRST_VISIT.price)} to book it.
        </p>
        <fieldset className="book-modal-list">
          <legend className="book-modal-legend">Location</legend>
          {LOCATIONS.map((loc) => (
            <label className="book-modal-loc" key={loc.id}>
              <span>
                <span className="book-modal-loc-name">{loc.name}</span>
                <span className="book-modal-loc-area">
                  {loc.soon
                    ? 'Coming soon'
                    : loc.address
                      ? `${loc.address}, ${loc.area}`
                      : loc.area}
                </span>
              </span>
              <input
                type="radio"
                name="location"
                value={loc.id}
                required
                disabled={loc.soon}
                defaultChecked={OPEN.length === 1 && loc === OPEN[0]}
              />
            </label>
          ))}
        </fieldset>
        <button type="submit" className="btn-pill btn-pill--primary book-modal-next">
          See open times
        </button>
        <p className="book-modal-alt">
          Questions first? <a href={CONTACT_HREF}>Email us</a>
        </p>
      </form>
    </dialog>
  );
}
