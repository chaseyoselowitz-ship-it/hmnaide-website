// Real clients on a moving row (the pattern from ISO Meet's "For everyone who
// creates"), then what people come in for, laid out still.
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

// What people come in for. Shown as a still, wrapping list so it can be read
// at a glance (a moving row was hard to read and couldn't be stopped on phones).
const GOALS = [
  {
    label: 'Aches and injuries',
    items: [
      'Back pain', 'Neck pain', 'Knee pain', 'Shoulder injuries',
      'Getting back after surgery', 'Postpartum return to exercise',
    ],
  },
  {
    label: 'Sports and goals',
    items: [
      'Jiu-jitsu', 'MMA', 'Wrestling', 'Golf', 'Tennis and pickleball',
      'Surfing', 'Hyrox', 'CrossFit', 'Lifting', 'Staying strong at 50',
    ],
  },
];

function Row({ items, render }) {
  // Rendered twice back-to-back so the loop is seamless.
  return (
    <div className="chip-marquee">
      <div className="chip-track">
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
      <div className="container">
        <div className="goal-groups">
          {GOALS.map((g) => (
            <div className="goal-group" key={g.label}>
              <h3 className="goal-label">{g.label}</h3>
              <ul className="goal-list">
                {g.items.map((it) => (
                  <li className="chip" key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
