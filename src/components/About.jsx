// Founder story: photo left, story right, credentials underneath.
const CREDS = [
  'Certified Strength & Conditioning Specialist (NSCA)',
  'Doctor of Physical Therapy candidate',
  'B.S. Kinesiology',
  'BJJ brown belt · IBJJF Pan American champion · still competing',
  'Coaches UFC, ADCC, and IBJJF competitors alongside everyday athletes',
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <div className="about-media">
            <img
              className="about-photo"
              src="/chase.jpg"
              width="1040"
              height="1300"
              alt="Chase Yoselowitz, founder of HMN AIDE"
            />
          </div>
          <div className="about-copy">
            <p className="about-mission">About HMN AIDE</p>
            <h2 className="sec-title about-title">Built after my own injury.</h2>
            <p className="about-lede">
              Our mission: help you train your way back from injury, then keep
              you strong enough to do what you love.
            </p>
            <p>
              Movement has been my thing my whole life, and martial arts is
              where it all started. In 2022, training for Pan Ams, I hurt my
              back badly and the usual routes didn&rsquo;t help. The
              ER found nothing wrong, gave me pain meds, and sent me home. What
              got me back wasn&rsquo;t rest. It was training: progressive load,
              week after week.
            </p>
            <p>
              Most trainers are afraid of injuries. Most clinics are afraid of
              hard training. HMN AIDE is built in the gap between them: training
              that pushes you, grounded in exercise science.
            </p>
            <p className="about-name">Chase Yoselowitz, CSCS · Founder</p>
            <ul className="about-creds">
              {CREDS.map((c) => (
                <li className="about-cred" key={c}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
