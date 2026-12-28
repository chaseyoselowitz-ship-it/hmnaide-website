import { TESTIMONIALS } from '../testimonials.js';

// One client on video, then a list of quotes with a face and a name on the
// right of each (folk's "Loved by closers" rows).
const FEATURED = 'Jacque Amorim';

export default function Testimonials() {
  const featured = TESTIMONIALS.find((t) => t.name === FEATURED);
  const rest = TESTIMONIALS.filter((t) => t.name !== FEATURED);
  return (
    <section id="results" className="section">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">What clients say</h2>
        </div>
        <div className="results">
          <figure className="results-video">
            <video
              src={`/testimonials/${featured.video}.mp4`}
              poster={`/testimonials/${featured.video}.jpg`}
              controls
              playsInline
              preload="none"
              aria-label={`${featured.name} video testimonial`}
            />
            <figcaption>
              <span className="results-video-head">{featured.headline}</span>
              <span className="quote-who">
                {featured.name} · {featured.role}
              </span>
            </figcaption>
          </figure>
          <ul className="quote-list">
            {rest.map((t) => (
              <li className="quote-row" key={t.name}>
                <blockquote className="quote-text">&ldquo;{t.quote}&rdquo;</blockquote>
                <div className="quote-person">
                  <img src={`/social/${t.img}.png`} alt="" />
                  <span>
                    <span className="quote-name">{t.name}</span>
                    <span className="quote-role">{t.role}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
