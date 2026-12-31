import { useEffect, useRef, useState } from 'react';

// Founder story: Chase's intro video left, story right, credentials underneath.
const CREDS = [
  'Certified Strength & Conditioning Specialist (NSCA)',
  'Doctor of Physical Therapy candidate',
  'B.S. Kinesiology',
  'BJJ brown belt · IBJJF Pan American champion · still competing',
  'Coaches UFC, ADCC, and IBJJF competitors alongside everyday athletes',
];

// Chase's intro video. Plays silently on a loop while it's on screen (phones
// only allow autoplay when muted); the button turns the sound on and starts it
// from the beginning. Nothing downloads until the section is near the screen.
function IntroVideo() {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v || !('IntersectionObserver' in window)) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!reduce || !v.muted) v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    if (v.muted) {
      v.muted = false;
      v.currentTime = 0;
      v.play().catch(() => {});
      setMuted(false);
    } else {
      v.muted = true;
      setMuted(true);
    }
  };

  return (
    <>
      <video
        ref={ref}
        className="about-photo about-video"
        src="/about-chase.mp4"
        poster="/about-chase-poster.jpg"
        width="900"
        height="1600"
        muted
        loop
        playsInline
        preload="none"
        aria-label="Chase Yoselowitz, founder of HMN AIDE, introducing how he coaches"
      />
      <button
        type="button"
        className="about-sound"
        onClick={toggleSound}
        aria-pressed={!muted}
      >
        {muted ? 'Sound on' : 'Mute'}
      </button>
    </>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <div className="about-media about-media--video">
            <IntroVideo />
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
