import { BOOK_HREF, CONTACT_HREF, openPicker } from '../booking.js'
import { FIRST_VISIT, usd } from '../prices.js'
import { HOME_FAQS } from '../faqs.js'

// Questions on the left, the first-visit offer pinned on the right as you
// read (ISO Meet pairs its FAQ with the sign-up form the same way).
export default function FAQ() {
  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">Common questions</h2>
        </div>
        <div className="faq-layout">
        <div className="faq-list">
          {HOME_FAQS.map((f, i) => (
            <details className="faq-item" key={f.q}>
              <summary className="faq-q">
                <span className="faq-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="faq-qtext">{f.q}</span>
                <span className="faq-mark" aria-hidden="true" />
              </summary>
              <div className="faq-a">
                <p>{f.a[0]}</p>
                {f.list && (
                  <ul className="faq-bullets">
                    {f.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
                {f.a.slice(1).map((line) => (
                  <p key={line}>{line}</p>
                ))}
                {f.link && (
                  <a className="faq-capture" href={f.link.href}>
                    {f.link.text}
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
        <aside className="faq-offer" aria-label="First visit">
          <div className="faq-offer-card">
            <h3 className="faq-offer-title">First visit</h3>
            <p className="faq-offer-price">
              {usd(FIRST_VISIT.price)}
              <span>one time</span>
            </p>
            <p className="faq-offer-body">
              60 minutes, one to one. Find the cause, start the work, leave
              with a plan.
            </p>
            <a href={BOOK_HREF} onClick={openPicker} className="btn-pill btn-pill--primary">
              Book your visit
            </a>
            <a href={CONTACT_HREF} className="text-link faq-offer-email">
              Questions? Email us
            </a>
          </div>
        </aside>
        </div>
      </div>
    </section>
  );
}
