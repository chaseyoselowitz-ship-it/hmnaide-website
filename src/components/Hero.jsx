import DitherCanvas from './DitherCanvas';
import { BOOK_HREF, openPicker } from '../booking.js'

// Faces under the buttons: proof right where people decide (borrowed from
// the avatar row under ISO Meet's sign-up).
// Jacque Amorim, Madison Porcelli, Suleyman Göktopal, Vagner Rocha: the
// fighters and champions from the athlete cards. The last three are their
// Instagram profile pictures, cut out onto the studio off-white (#f7f7f7).
const FACES = ['03.png', 'madison-porcelli.jpg', 'suleyman-goktopal.jpg', 'vagner-rocha.jpg'];

export default function Hero() {
  return (
    <section className="hero">
      <DitherCanvas />
      <div className="container">
        <h1 className="hero-title">REALLY GOOD<br />RECOVERY.</h1>
        <p className="hero-sub">
          Aches, injuries, and slow recovery don&rsquo;t fix themselves with
          rest. You train your way out, with custom 1:1 strength and
          mobility coaching.
        </p>
        <div className="hero-ctas">
          <a href={BOOK_HREF} onClick={openPicker} className="btn-pill btn-pill--primary">
            Book your visit
          </a>
          <a href="/pricing" className="btn-pill">
            See pricing
          </a>
        </div>
        <div className="hero-proof">
          <span className="hero-faces" aria-hidden="true">
            {FACES.map((f) => (
              <img key={f} src={`/social/${f}`} alt="" />
            ))}
          </span>
          <span className="hero-proof-text">
            <strong>Trusted by UFC fighters and world champions</strong>
            <span>In person in Davie, Boca Raton and Delray Beach</span>
          </span>
        </div>
      </div>
    </section>
  );
}
