// A statement and a short paragraph side by side (ISO Meet's "Because
// creative work shouldn't be this complicated"), then three pillars in a
// ruled grid.
const TILES = [
  {
    n: '01',
    title: 'Strength',
    body: 'Get strong enough that nothing in your day feels heavy.',
  },
  {
    n: '02',
    title: 'Mobility that lasts',
    body: 'Flexibility built with weights, so it sticks. Stretching alone doesn’t.',
  },
  {
    n: '03',
    title: 'Fits your life',
    body: 'A full plan for normal weeks, a short one for busy weeks. You never fall off.',
  },
];

export default function Approach() {
  return (
    <section id="approach" className="section">
      <div className="container">
        <div className="sec-head sec-head--split">
          <h2 className="sec-title">
            Your body is under-built for what you ask of it.
          </h2>
          <p className="sec-lede">
            That&rsquo;s why the aches keep coming back. Rest and massage calm
            them down for a while. Building strength and mobility with real
            load, week after week, is what keeps them gone.
          </p>
        </div>
        <div className="ruled-grid">
          {TILES.map((t) => (
            <div className="ruled-cell" key={t.title}>
              <span className="ruled-n">{t.n}</span>
              <h3 className="ruled-title">{t.title}</h3>
              <p className="ruled-body">{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
