import { useEffect, useRef, useState } from 'react';
import { LOCATIONS, CONTACT_HREF, onPickerOpen } from '../booking.js';
import { FIRST_VISIT, usd } from '../prices.js';

const OPEN = LOCATIONS.filter((loc) => !loc.soon);
const WIDGET = 'https://assets.calendly.com/assets/external/widget';

const PROBLEMS = {
  closed: 'No open times right now. Email us and we’ll find you a time.',
  error: 'We could not load the times. Please try again or email us.',
};

// Loads Calendly's script once, the first time someone asks for times.
let widget;
function loadWidget() {
  widget ??= new Promise((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = `${WIDGET}.css`;
    const js = document.createElement('script');
    js.src = `${WIDGET}.js`;
    js.onload = resolve;
    js.onerror = () => {
      js.remove();
      css.remove();
      widget = undefined;
      reject(new Error('Calendly did not load'));
    };
    document.head.append(css, js);
  });
  return widget;
}

// The location's Calendly page: pick a time, then pay for it.
function Times({ url }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    window.Calendly.initInlineWidget({ url, parentElement: el });
    return () => el.replaceChildren();
  }, [url]);
  return <div className="book-modal-times" ref={ref} />;
}

// The pop-up every "Book your visit" button opens. Everything happens in it:
// pick a location, pick a time, pay.
export default function BookingModal() {
  const ref = useRef(null);
  const booked = useRef(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  const [times, setTimes] = useState(null); // { url, location } once loaded

  useEffect(() => onPickerOpen(() => ref.current?.showModal()), []);

  // Calendly says when a visit is booked, so the next opening starts fresh.
  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin === 'https://calendly.com' && e.data?.event === 'calendly.event_scheduled') {
        booked.current = true;
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  function onClose() {
    if (!booked.current) return;
    booked.current = false;
    setTimes(null);
  }

  // Click on the dimmed backdrop closes it.
  function onBackdrop(e) {
    if (e.target === ref.current) ref.current.close();
  }

  async function onSubmit(e) {
    e.preventDefault();
    const location = new FormData(e.currentTarget).get('location');
    setBusy(true);
    setProblem('');
    try {
      const [res] = await Promise.all([
        fetch(`/api/times?location=${encodeURIComponent(location)}`),
        loadWidget(),
      ]);
      const data = await res.json();
      if (data.status === 'ready') setTimes(data);
      else setProblem(PROBLEMS[data.status] ?? PROBLEMS.error);
    } catch {
      setProblem(PROBLEMS.error);
    }
    setBusy(false);
  }

  const close = (
    <button
      type="button"
      className="book-modal-close"
      aria-label="Close"
      onClick={() => ref.current.close()}
    >
      &times;
    </button>
  );

  return (
    <dialog
      ref={ref}
      className={times ? 'book-modal book-modal--times' : 'book-modal'}
      onClick={onBackdrop}
      onClose={onClose}
      aria-labelledby="book-modal-title"
    >
      {times ? (
        <div className="book-modal-inner">
          {close}
          <button type="button" className="book-modal-back" onClick={() => setTimes(null)}>
            &larr; Change location
          </button>
          <h2 className="book-modal-title" id="book-modal-title">
            Your first visit in {times.location}
          </h2>
          <Times url={times.url} />
        </div>
      ) : (
        <form className="book-modal-inner" onSubmit={onSubmit}>
          {close}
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
          {problem && <p className="book-modal-problem" role="alert">{problem}</p>}
          <button
            type="submit"
            className="btn-pill btn-pill--primary book-modal-next"
            disabled={busy}
          >
            {busy ? 'Loading times…' : 'See open times'}
          </button>
          <p className="book-modal-alt">
            Questions first? <a href={CONTACT_HREF}>Email us</a>
          </p>
        </form>
      )}
    </dialog>
  );
}
