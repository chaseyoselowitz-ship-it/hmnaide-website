import Header from './Header';
import Footer from './Footer';
import { TESTIMONIALS } from '../testimonials.js';
import {
  FIRST_VISIT,
  PLANS,
  INCLUDED,
  TERMS,
  PRICING_FAQS,
  usd,
} from '../prices.js';
import {
  LOCATIONS,
  CONTACT_EMAIL,
  CONTACT_HREF,
  openBooking,
  withBrand,
  directionsUrl,
} from '../booking.js';

// Pricing page, built around one action: buy the first visit and book it at
// a location. Order follows the decision a visitor makes:
//   1. every price up front (first visit, then the three plans)
//   2. what membership includes and the terms, in plain words
//   3. pick a location and book (#book), the target of every CTA on the site
//   4. pricing questions, proof, then a last call to book
// Memberships are chosen after the first visit, so plans have no buy button.

const VIDEOS = [
  { name: 'Jeff Smith', file: 'jeff-smith' },
  { name: 'Martin Corvetto', file: 'martin-corvetto' },
  { name: 'Jacque Amorim', file: 'jacqueline-amorim' },
].map((v) => ({ ...v, ...TESTIMONIALS.find((t) => t.name === v.name) }));

const FIRST_VISIT_CTA = `Book your first visit · ${usd(FIRST_VISIT.price)}`;

function BookButton({ children = FIRST_VISIT_CTA }) {
  return (
    <a href="#book" className="btn-pill btn-pill--primary">
      {children}
    </a>
  );
}

function EmailLink({ children = `Questions? Email ${CONTACT_EMAIL}` }) {
  return (
    <a href={CONTACT_HREF} className="price-email">
      {children}
    </a>
  );
}

function LocationCard({ loc }) {
  // Until a location has its Calendly link, the button emails Chase instead
  // of going nowhere.
  const href = loc.bookingUrl
    ? withBrand(loc.bookingUrl)
    : `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`First visit at ${loc.name}`)}`;
  return (
    <li className="loc-card">
      <div className="loc-info">
        <h3 className="loc-name">{loc.name}</h3>
        <p className="loc-area">{loc.area}</p>
        {loc.address && (
          <a className="loc-address" href={directionsUrl(loc)} target="_blank" rel="noreferrer">
            {loc.address} &rarr;
          </a>
        )}
      </div>
      <a
        href={href}
        onClick={(e) => openBooking(e, loc.bookingUrl)}
        className="btn-pill btn-pill--primary loc-book"
      >
        Book in {loc.name}
      </a>
    </li>
  );
}

export default function Pricing() {
  return (
    <>
      <Header />
      <main className="pricing-page">
        <div className="container">
          {/* Intro: the promise, the price to start, and the one action */}
          <section className="price-hero">
            <span className="label">Pricing</span>
            <h1 className="price-title">Every price, up front.</h1>
            <p className="price-lede">
              Start with a first visit, then choose a weekly membership or pay
              as you go. No hidden fees, no surprise bills.
            </p>
            <div className="price-ctas">
              <BookButton />
              <EmailLink />
            </div>
          </section>

          {/* Step 1 */}
          <section className="price-step" aria-labelledby="step-1">
            <p className="price-step-label" id="step-1">Step 1 · Start here</p>
            <div className="first-visit">
              <div className="first-visit-copy">
                <h2 className="first-visit-title">First visit</h2>
                <p className="first-visit-body">
                  {FIRST_VISIT.length}. {FIRST_VISIT.summary}
                </p>
                <ul className="chip-list" aria-label="Included in your first visit">
                  {FIRST_VISIT.includes.map((c) => (
                    <li className="chip" key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="first-visit-buy">
                <p className="first-visit-price">
                  {usd(FIRST_VISIT.price)}
                  <span>one time</span>
                </p>
                <BookButton>Book your first visit</BookButton>
              </div>
            </div>
          </section>

          {/* Step 2 */}
          <section className="price-step" aria-labelledby="step-2">
            <p className="price-step-label" id="step-2">
              Step 2 · Choose how you keep going
            </p>
            <p className="price-step-note">
              You choose after your first visit. Nothing to pick now.
            </p>
            <div className="plan-grid">
              {PLANS.map((p) => (
                <article
                  className={`plan-card${p.recommended ? ' plan-card--rec' : ''}`}
                  key={p.id}
                >
                  {p.recommended && <span className="plan-badge">Recommended</span>}
                  <p className="plan-type">{p.type}</p>
                  <h3 className="plan-name">{p.name}</h3>
                  <p className="plan-price">
                    {usd(p.price)}
                    <span>{p.per}</span>
                  </p>
                  <dl className="plan-rows">
                    {p.rows.map(([k, v]) => (
                      <div className="plan-row" key={k}>
                        <dt>{k}</dt>
                        <dd className={v ? '' : 'plan-na'}>{v ?? 'Not offered'}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </section>

          {/* Included + terms */}
          <section className="price-details" aria-label="Membership details">
            <div className="price-box">
              <h2 className="price-box-title">Every membership includes</h2>
              <ul className="check-list">
                {INCLUDED.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            <div className="price-box">
              <h2 className="price-box-title">Membership terms</h2>
              <ol className="terms-list">
                {TERMS.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            </div>
          </section>

          {/* Book: target of every "Book your first visit" button */}
          <section id="book" className="book border-top" aria-labelledby="book-head">
            <span className="label">Book your first visit · {usd(FIRST_VISIT.price)}</span>
            <h2 className="section-head book-head" id="book-head">
              Pick a location.
            </h2>
            <p className="book-lede">
              Choose a time and pay when you book. 60 minutes, one to one with
              Chase.
            </p>
            <ul className="loc-grid">
              {LOCATIONS.map((l) => (
                <LocationCard loc={l} key={l.id} />
              ))}
            </ul>
            <p className="book-alt">
              Not sure yet? <EmailLink>Email {CONTACT_EMAIL}</EmailLink> and
              Chase will get back to you.
            </p>
          </section>

          {/* Pricing questions */}
          <section className="price-faq border-top" aria-labelledby="faq-head">
            <h2 className="section-head" id="faq-head">Pricing questions.</h2>
            <div className="faq-list">
              {PRICING_FAQS.map((f, i) => (
                <details className="faq-item" key={f.q}>
                  <summary className="faq-q">
                    <span className="faq-n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="faq-qtext">{f.q}</span>
                    <span className="faq-mark" aria-hidden="true" />
                  </summary>
                  <div className="faq-a">
                    <p>{f.a}</p>
                    {f.email && (
                      <a className="faq-capture" href={CONTACT_HREF}>
                        Email {CONTACT_EMAIL}
                      </a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </section>

          <section className="vtest border-top">
            <h2 className="section-head">Hear it from them.</h2>
            <div className="vtest-grid">
              {VIDEOS.map((v) => (
                <figure className="vtest-card" key={v.name}>
                  <video
                    className="vtest-video"
                    src={`/testimonials/${v.file}.mp4`}
                    poster={`/testimonials/${v.file}.jpg`}
                    controls
                    playsInline
                    preload="none"
                    aria-label={`${v.name} video testimonial`}
                  />
                  <figcaption className="vtest-cap">
                    <h3 className="tcard-headline">{v.headline}</h3>
                    <span className="tcard-name">{v.name}</span>
                    <span className="tcard-role">{v.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="price-final border-top">
            <h2 className="price-final-title">Start with one visit.</h2>
            <p className="price-lede">
              {usd(FIRST_VISIT.price)} for a full assessment and your first
              session. No commitment until you’ve met Chase.
            </p>
            <div className="price-ctas">
              <BookButton />
              <EmailLink />
            </div>
          </section>

          <p className="price-fine">
            Per-visit amounts are the monthly price divided by 4.33, the average
            number of weeks in a month. All prices are in US dollars.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
