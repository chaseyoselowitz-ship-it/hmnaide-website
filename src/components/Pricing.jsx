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
import { BOOK_HREF, CONTACT_HREF, openPicker } from '../booking.js';

// Pricing page, built around one action: book the first visit. Every
// "Book your visit" button opens the location pop-up (BookingModal).
//   1. a short title and one line, like most pricing pages
//   2. the first visit: what happens, the price, the one action
//   3. client video testimonials, early, as proof before the plans
//   4. the three ways to keep training (chosen after visit one, so no buy
//      buttons), then what's included and how membership works
//   5. pricing questions, then a last call to book
// Section titles are plain sentence-case headings, no small-caps eyebrows.

// Each video gets a before-and-after outcome line (the pattern Function and
// Superpower use), written only from what the client says in their quote.
const VIDEOS = [
  {
    name: 'Jeff Smith',
    file: 'jeff-smith',
    outcome: 'Years of construction aches. Now he feels better all around.',
  },
  {
    name: 'Martin Corvetto',
    file: 'martin-corvetto',
    outcome: 'Stingers every week. Now one every six to eight months.',
  },
  {
    name: 'Jacque Amorim',
    file: 'jacqueline-amorim',
    outcome: 'Training 10–12 times a week, with her neck better and faster recovery.',
  },
].map((v) => ({ ...TESTIMONIALS.find((t) => t.name === v.name), ...v }));

function BookButton() {
  return (
    <a href={BOOK_HREF} onClick={openPicker} className="btn-pill btn-pill--primary">
      Book your visit
    </a>
  );
}

function EmailLink() {
  return (
    <a href={CONTACT_HREF} className="price-email">
      Questions? Email us
    </a>
  );
}

export default function Pricing() {
  return (
    <>
      <Header />
      <main className="pricing-page">
        <div className="container">
          {/* Short title and one line, then straight into the offer, the
              way most pricing pages open. */}
          <section className="price-hero">
            <h1 className="price-title">Pricing</h1>
            <p className="price-lede">
              Start with a first visit. Then train every week, or pay as you go.
            </p>
          </section>

          <section className="price-step" aria-labelledby="step-1">
            <div className="first-visit">
              <div className="first-visit-copy">
                {/* The face of who you'll book with, shown not named. */}
                <div className="first-visit-head">
                  <img
                    className="first-visit-avatar"
                    src="/chase-avatar.jpg"
                    alt=""
                    width="56"
                    height="56"
                  />
                  <div>
                    <h2 className="first-visit-title" id="step-1">First visit</h2>
                    <p className="first-visit-body">60 minutes, one to one.</p>
                  </div>
                </div>
                <ol className="visit-steps">
                  {FIRST_VISIT.steps.map(([t, d]) => (
                    <li key={t}>
                      <span className="visit-step-title">{t}</span>
                      <span className="visit-step-body">{d}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="first-visit-buy">
                <p className="first-visit-price">
                  {usd(FIRST_VISIT.price)}
                  <span>one time</span>
                </p>
                <BookButton />
                <p className="first-visit-note">No membership needed to start</p>
              </div>
            </div>
          </section>

          <section className="vtest" aria-labelledby="vtest-head">
            <h2 className="price-h2" id="vtest-head">
              Hear from our clients on their recovery journey
            </h2>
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
                    <h3 className="tcard-headline">{v.outcome}</h3>
                    <span className="vtest-who">
                      <span className="tcard-name">{v.name}</span> · {v.role}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="price-step" aria-labelledby="step-2">
            <h2 className="price-h2" id="step-2">Then, choose how you train</h2>
            <p className="price-step-note">
              You choose after your first visit, once we know what you need.
              Nothing to decide today.
            </p>
            <div className="plan-grid">
              {PLANS.map((p) => (
                <article
                  className={`plan-card${p.recommended ? ' plan-card--rec' : ''}`}
                  key={p.id}
                >
                  {p.recommended && <span className="plan-badge">Recommended</span>}
                  <h3 className="plan-name">{p.name}</h3>
                  <p className="plan-tagline">{p.tagline}</p>
                  <p className="plan-price">
                    {usd(p.price)}
                    <span>{p.per}</span>
                  </p>
                  <p className="plan-about">{p.about}</p>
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

          <section className="price-details" aria-label="Membership details">
            <div className="price-box">
              <h2 className="price-box-title">What’s included in every membership</h2>
              <ul className="check-list">
                {INCLUDED.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            <div className="price-box">
              <h2 className="price-box-title">How membership works</h2>
              <ol className="terms-list">
                {TERMS.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            </div>
          </section>

          <section className="price-faq border-top" aria-labelledby="faq-head">
            <h2 className="section-head" id="faq-head">Questions about pricing.</h2>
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
                        Email us
                      </a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </section>

          <section className="price-final border-top">
            <h2 className="price-final-title">Start with your first visit.</h2>
            <p className="price-lede">
              60 minutes, one to one. You’ll know what’s holding you back, and
              exactly what to do about it.
            </p>
            <div className="price-ctas">
              <BookButton />
              <EmailLink />
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
