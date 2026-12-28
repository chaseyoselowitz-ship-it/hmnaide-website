import { BOOK_HREF } from '../booking.js'

export default function VisualSection() {
  return (
    <section className="visual-section">
      <div className="visual-stack">
        <p className="visual-tagline">
          Really good recovery is the kind you built in advance.
        </p>
        <a href={BOOK_HREF} className="circle-trigger circle-trigger--cta">
          Book
        </a>
      </div>
    </section>
  );
}
