import { useEffect, useRef, useState } from 'react';
import { LOCATIONS, CONTACT_HREF, onPickerOpen } from '../booking.js';
import { FIRST_VISIT, usd } from '../prices.js';

const OPEN = LOCATIONS.filter((loc) => !loc.soon);

// The pop-up every "Book your visit" button opens. The visitor picks a
// location, then pays on Stripe. Times only open after payment, on /booked.
export default function BookingModal() {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => onPickerOpen(() => ref.current?.showModal()), []);

  // Coming back from Stripe with the back button can restore this page as it
  // was, with the button still busy.
  useEffect(() => {
    const reset = () => setBusy(false);
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  // Click on the dimmed backdrop closes it.
  function onBackdrop(e) {
    if (e.target === ref.current) ref.current.close();
  }

  async function onSubmit(e) {
    e.preventDefault();
    const { location, email } = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ location, email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error, { cause: 'api' });
      window.location.assign(data.url);
    } catch (err) {
      setError(
        err.cause === 'api'
          ? err.message
          : 'We could not open the payment page. Please try again or email us.',
      );
      setBusy(false);
    }
  }

  return (
    <dialog ref={ref} className="book-modal" onClick={onBackdrop} aria-labelledby="book-modal-title">
      <form className="book-modal-inner" onSubmit={onSubmit}>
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
          Choose your location and pay {usd(FIRST_VISIT.price)}. Then pick your time.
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
        <label className="book-modal-email">
          Email
          <input type="email" name="email" autoComplete="email" required />
        </label>
        {error && <p className="book-modal-error" role="alert">{error}</p>}
        <button type="submit" className="btn-pill btn-pill--primary book-modal-pay" disabled={busy}>
          {busy ? 'Opening payment…' : `Pay ${usd(FIRST_VISIT.price)}`}
        </button>
        <p className="book-modal-alt">
          Questions first? <a href={CONTACT_HREF}>Email us</a>
        </p>
      </form>
    </dialog>
  );
}
