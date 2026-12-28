import DitherCanvas from './DitherCanvas';
import { BOOK_HREF, openPicker } from '../booking.js'

export default function Hero() {
  return (
    <section className="hero">
      <DitherCanvas />
      <div className="container">
        <span className="label">HMN AIDE · pronounced: human aid</span>
        <h1 className="hero-title">REALLY GOOD<br />RECOVERY.</h1>
        <p className="hero-sub">
          Aches, injuries, and slow recovery don&rsquo;t fix themselves with
          rest. You train your way out. Custom 1:1 strength and mobility
          coaching, for everyday athletes up to world champions.
        </p>
        <div className="hero-ctas">
          <a href={BOOK_HREF} onClick={openPicker} className="link-small link-small--primary">
            Book your visit
          </a>
          <a href="/pricing" className="link-small hero-pricing">
            See pricing →
          </a>
        </div>
        <span className="hero-micro">
          Davie · East Boca · West Delray
        </span>
      </div>
    </section>
  );
}
