import { useEffect, useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import { CONTACT_HREF } from '../booking.js';

// Where Stripe sends people after they pay. The server confirms the payment
// before it hands over the Calendly times.
const WIDGET = 'https://assets.calendly.com/assets/external/widget';

let request;
function unlock() {
  request ??= fetch('/api/booking', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      session_id: new URLSearchParams(window.location.search).get('session_id'),
    }),
  })
    .then((res) => res.json())
    .catch(() => ({ status: 'error' }));
  return request;
}

const MESSAGES = {
  loading: ['Checking your payment.', 'This takes a few seconds.'],
  processing: [
    'Your payment is still processing.',
    'Keep this page open. Reload it in a few minutes to pick your time.',
  ],
  invalid: ['We could not find a paid visit.', 'If you paid, email us and we’ll book you in.'],
  error: [
    'We could not load the times.',
    'Your payment is safe. Reload this page, or email us and we’ll book you in.',
  ],
};

function Times({ url }) {
  const ref = useRef(null);
  useEffect(() => {
    const show = () => {
      if (!ref.current || ref.current.childElementCount) return;
      window.Calendly.initInlineWidget({ url, parentElement: ref.current });
    };
    if (window.Calendly) return show();
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = `${WIDGET}.css`;
    const js = document.createElement('script');
    js.src = `${WIDGET}.js`;
    js.onload = show;
    document.head.append(css, js);
    return () => {
      css.remove();
      js.remove();
    };
  }, [url]);
  return <div className="booked-times" ref={ref} />;
}

export default function Booked() {
  const [booking, setBooking] = useState({ status: 'loading' });
  useEffect(() => {
    unlock().then(setBooking);
  }, []);

  const ready = booking.status === 'ready';
  const [title, text] = ready
    ? [
        `You’re paid. Pick your time in ${booking.location}.`,
        'Keep this page open until you pick. If you already picked a time, check your email for the confirmation.',
      ]
    : MESSAGES[booking.status];

  return (
    <>
      <Header />
      <main className="pricing-page">
        <div className="container">
          <section className="price-hero" aria-live="polite">
            <h1 className="price-h2">{title}</h1>
            <p className="price-lede">{text}</p>
          </section>
          {ready && <Times url={booking.url} />}
          <p className="booked-help">
            {ready && (
              <>
                Calendar not showing? <a href={booking.url}>Open it here</a>.{' '}
              </>
            )}
            Need help? <a href={CONTACT_HREF}>Email us</a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
