import { FIRST_VISIT, PLANS, usd } from '../prices.js';
import { BOOK_HREF } from '../booking.js';

// Homepage pricing, high on the page so nobody has to hunt for it: the first
// visit plus the three ways to keep going, with the full details one click away.
export default function PricingPreview() {
  return (
    <section id="pricing" className="section section--tint">
      <div className="container">
        <span className="label">Pricing</span>
        <h2 className="section-head">Every price, up front.</h2>
        <div className="ptease-grid">
          <article className="ptease-card ptease-card--first">
            <span className="ptease-when">Start here</span>
            <h3 className="ptease-name">First visit</h3>
            <p className="ptease-price">{usd(FIRST_VISIT.price)}</p>
            <p className="ptease-detail">60 min · assessment + first session</p>
          </article>
          {PLANS.map((p) => (
            <article className="ptease-card" key={p.id}>
              <span className="ptease-when">{p.recommended ? 'Then · recommended' : 'Then'}</span>
              <h3 className="ptease-name">{p.name}</h3>
              <p className="ptease-price">
                {usd(p.price)}
                <span>{p.per}</span>
              </p>
              <p className="ptease-detail">{p.rows[2][1]}</p>
            </article>
          ))}
        </div>
        <div className="ptease-ctas">
          <a href={BOOK_HREF} className="btn-pill btn-pill--primary">
            Book your first visit · {usd(FIRST_VISIT.price)}
          </a>
          <a href="/pricing" className="btn-pill">
            See full pricing
          </a>
        </div>
      </div>
    </section>
  );
}
