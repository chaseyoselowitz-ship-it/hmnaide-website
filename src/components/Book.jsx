import { useEffect, useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import { CONTACT_HREF } from '../booking.js';
import { FIRST_VISIT, usd } from '../prices.js';

// /book?location=davie: pick a time, then pay for it on the same screen. Both
// steps happen inside Calendly, which takes the payment through Stripe.
const WIDGET = 'https://assets.calendly.com/assets/external/widget';

let request;
function load() {
  request ??= fetch(`/api/times${window.location.search}`)
    .then((res) => res.json())
    .catch(() => ({ status: 'error' }));
  return request;
}

const MESSAGES = {
  loading: ['Loading the open times.', 'This takes a few seconds.'],
  invalid: ['Choose a location first.', 'Tap “Book your visit” at the top of the page.'],
  closed: ['No open times right now.', 'Email us and we’ll find you a time.'],
  error: ['We could not load the times.', 'Reload this page, or email us and we’ll book you in.'],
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
  return <div className="book-times" ref={ref} />;
}

export default function Book() {
  const [booking, setBooking] = useState({ status: 'loading' });
  useEffect(() => {
    load().then(setBooking);
  }, []);

  const ready = booking.status === 'ready';
  const [title, text] = ready
    ? [
        `Pick your time in ${booking.location}.`,
        `Then pay ${usd(FIRST_VISIT.price)} on the same screen to book it.`,
      ]
    : (MESSAGES[booking.status] ?? MESSAGES.error);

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
          <p className="book-help">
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
