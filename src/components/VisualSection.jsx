import { BOOK_HREF, CONTACT_HREF, openPicker } from '../booking.js'
import { FIRST_VISIT, usd } from '../prices.js'

// Closing call to action: a solid panel set on a fine grid (folk's closing
// block), headline on the left, the action on the right.
export default function VisualSection() {
  return (
    <section className="closing" aria-labelledby="closing-cta-head">
      <div className="container">
        <div className="closing-grid">
          <div className="closing-panel">
            <div>
              <h2 className="closing-title" id="closing-cta-head">
                Start with your first visit.
              </h2>
              <p className="closing-sub">
                60 minutes, one to one, for {usd(FIRST_VISIT.price)}. No
                membership needed. Davie · Boca Raton · Delray Beach
              </p>
            </div>
            <div className="closing-actions">
              <a href={BOOK_HREF} onClick={openPicker} className="btn-pill btn-pill--primary">
                Book your visit
              </a>
              <a href="/pricing" className="text-link">
                See pricing &rarr;
              </a>
              <a href={CONTACT_HREF} className="text-link">
                Questions? Email us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
