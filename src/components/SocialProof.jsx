// Two rows moving in opposite directions (the pattern from ISO Meet's "For
// everyone who creates"): real clients on top, the sports and goals they
// train for underneath.
const PEOPLE = [
  { img: '04', name: 'Zach Y.', role: 'Weekend warrior' },
  { img: '10', name: 'Jeff S.', role: '15 years in construction' },
  { img: '01', name: 'Nick S.', role: 'BJJ world champion' },
  { img: '09', name: 'Liz Y.', role: 'Weekend warrior' },
  { img: '03', name: 'Jacqueline A.', role: 'UFC fighter' },
  { img: '07', name: 'Jodi Y.', role: 'Everyday athlete' },
  { img: '11', name: 'Martin C.', role: 'No Gi world champion' },
  { img: '06', name: 'Nicholas C.', role: 'Weekend warrior' },
  { img: '02', name: 'Danny M.', role: 'World champion' },
  { img: '12', name: 'Mohammed S.', role: 'BJJ competitor' },
  { img: '05', name: 'Gigi M.', role: 'World champion' },
  { img: '08', name: 'Jose P.', role: 'No Gi world champion' },
];

const GOALS = [
  'Jiu-jitsu', 'Back pain', 'Postpartum return to exercise', 'Golf', 'Getting back after surgery', 'MMA',
  'Hyrox', 'Knee pain', 'Surfing', 'Lifting', 'Staying strong at 50',
  'Shoulder injuries', 'Tennis and pickleball', 'Wrestling', 'CrossFit',
  'Neck pain',
];

function Row({ items, render, reverse }) {
  // Rendered twice back-to-back so the loop is seamless.
  return (
    <div className="chip-marquee">
      <div className={`chip-track${reverse ? ' chip-track--rev' : ''}`}>
        {[...items, ...items].map((it, i) => render(it, i))}
      </div>
    </div>
  );
}

export default function SocialProof() {
  return (
    <section id="proof" className="proof" aria-labelledby="proof-head">
      <div className="container">
        <h2 className="proof-head" id="proof-head">
          For anyone training, or getting back to it.
        </h2>
      </div>
      <Row
        items={PEOPLE}
        render={(p, i) => (
          <span className="chip chip--person" key={`${p.img}-${i}`} aria-hidden={i >= PEOPLE.length}>
            <img src={`/social/${p.img}.png`} alt="" />
            <span className="chip-name">{p.name}</span>
            <span className="chip-role">{p.role}</span>
          </span>
        )}
      />
      <Row
        reverse
        items={GOALS}
        render={(g, i) => (
          <span className="chip" key={`${g}-${i}`} aria-hidden={i >= GOALS.length}>
            {g}
          </span>
        )}
      />
    </section>
  );
}
