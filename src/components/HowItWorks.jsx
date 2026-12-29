import { BOOK_HREF, openPicker } from '../booking.js'
import { FIRST_VISIT, usd } from '../prices.js'

// The path from this page to training, in three steps (folk's tagged feature
// rows: a small square tag, a title on the left, one line on the right).
const STEPS = [
  {
    tag: 'Book',
    title: 'Book your first visit',
    body: 'Pick Davie, Boca Raton or Delray Beach and a time that suits you.',
    price: `${usd(FIRST_VISIT.price)} for your first visit and assessment`,
  },
  {
    tag: 'Visit',
    title: 'Find the cause, start the work',
    body: '60 minutes, one to one. We test how you move, start training in the same hour, and you leave with a plan.',
  },
  {
    tag: 'Train',
    title: 'Train and track your recovery',
    body: 'Keep going every week on a membership or pay as you go, and see your progress in the HMN Aide app between visits.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section">
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title">How it works</h2>
        </div>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li className="step" key={s.tag}>
              <span className="step-tag">
                <span className="step-tag-n">{i + 1}</span>
                {s.tag}
              </span>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-body">{s.body}</p>
              {s.price && <p className="step-price">{s.price}</p>}
            </li>
          ))}
        </ol>
        <div className="sec-ctas">
          <a href={BOOK_HREF} onClick={openPicker} className="btn-pill btn-pill--primary">
            Book your visit
          </a>
          <a href="/pricing" className="text-link">
            See pricing &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
