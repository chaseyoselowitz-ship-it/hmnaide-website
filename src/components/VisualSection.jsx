import { CONTACT_HREF } from '../booking.js'
import { FIRST_VISIT, usd } from '../prices.js'

// Closing call to action on the homepage: one headline, the offer in a
// line, one main button to the pricing page (where the first visit is
// booked) and a quieter email link.
export default function VisualSection() {
  return (
    <section className="visual-section" aria-labelledby="closing-cta-head">
      <div className="container">
        <div className="closing-cta">
          <h2 className="closing-cta-title" id="closing-cta-head">
            Start with your first visit.
          </h2>
          <p className="closing-cta-sub">
            60 minutes, one to one, for {usd(FIRST_VISIT.price)}. No membership
            needed.
          </p>
          <div className="closing-cta-actions">
            <a href="/pricing" className="btn-pill btn-pill--primary">
              See pricing and book
            </a>
            <a href={CONTACT_HREF} className="price-email">
              Questions? Email us
            </a>
          </div>
          <p className="closing-cta-locs">Davie · East Boca · West Delray</p>
        </div>
      </div>
    </section>
  );
}
