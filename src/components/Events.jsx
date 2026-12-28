import Header from './Header';
import Footer from './Footer';
import { EVENTS, EVENT_MINUTES } from '../events.js';

const TZ = 'America/New_York';

// Dates are stored as plain 'YYYY-MM-DD' local days; parse at noon so the
// weekday never slips a day across time zones.
const toDay = (iso) => new Date(`${iso}T12:00:00`);

const fmt = (iso, opts) =>
  toDay(iso).toLocaleDateString('en-US', { timeZone: TZ, ...opts });

function formatTime(hhmm) {
  if (!hhmm) return 'Time TBA';
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return m ? `${h12}:${String(m).padStart(2, '0')} ${suffix}` : `${h12} ${suffix}`;
}

function formatTimes(e) {
  if (!e.time) return 'Time TBA';
  return e.endTime
    ? `${formatTime(e.time)} to ${formatTime(e.endTime)}`
    : formatTime(e.time);
}

function place(e) {
  return e.city ? `${e.venue}, ${e.city}` : e.venue;
}

function directionsUrl(e) {
  const q = [e.venue, e.address, e.city || 'South Florida', 'FL'].filter(Boolean).join(' ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

// Google Calendar "add event" link. Timed events use local wall-clock time
// plus ctz; events without a time become all-day.
function calendarUrl(e) {
  const day = e.date.replaceAll('-', '');
  let dates;
  if (e.time) {
    const toMins = (hhmm) => {
      const [h, m] = hhmm.split(':').map(Number);
      return h * 60 + m;
    };
    const start = toMins(e.time);
    const end = e.endTime ? toMins(e.endTime) : start + EVENT_MINUTES;
    const hhmm = (mins) =>
      `${String(Math.floor(mins / 60)).padStart(2, '0')}${String(mins % 60).padStart(2, '0')}00`;
    dates = `${day}T${hhmm(start)}/${day}T${hhmm(end)}`;
  } else {
    const next = toDay(e.date);
    next.setDate(next.getDate() + 1);
    dates = `${day}/${next.toISOString().slice(0, 10).replaceAll('-', '')}`;
  }
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `HMN AIDE: ${e.title} at ${e.venue}`,
    dates,
    ctz: TZ,
    location: place(e),
    details: `${e.access === 'ticketed' ? 'Mobility with HMN AIDE.' : 'Free mobility workshop with HMN AIDE.'} https://hmnaide.clinic/events`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

function AccessTag({ access }) {
  if (access === 'ticketed') return <span className="event-tag">Ticketed</span>;
  return access === 'members' ? (
    <span className="event-tag">Members only</span>
  ) : (
    <span className="event-tag event-tag--open">Open to all</span>
  );
}

function EventActions({ event }) {
  if (event.access === 'members') {
    return <p className="event-note">For {event.venue} members.</p>;
  }
  return (
    <div className="event-actions">
      {event.access === 'ticketed' && (
        <a
          className="btn-pill btn-pill--primary"
          href={event.ticketUrl}
          target="_blank"
          rel="noreferrer"
        >
          Get tickets
        </a>
      )}
      {event.date && (
        <a
          className={`btn-pill${event.access === 'ticketed' ? '' : ' btn-pill--primary'}`}
          href={calendarUrl(event)}
          target="_blank"
          rel="noreferrer"
        >
          Add to calendar
        </a>
      )}
      <a className="btn-pill" href={directionsUrl(event)} target="_blank" rel="noreferrer">
        Directions
      </a>
    </div>
  );
}

// Upcoming: the post's cover beside the date, venue and actions.
function UpcomingCard({ event }) {
  return (
    <li className="up-card">
      {event.image && (
        <a className="up-media" href={event.post} target="_blank" rel="noreferrer">
          <img src={event.image} alt={`${event.title} at ${event.venue}`} width="800" height="1000" />
        </a>
      )}
      <div className="up-body">
        <p className="up-date">
          {event.date
            ? fmt(event.date, { weekday: 'long', month: 'long', day: 'numeric' })
            : 'Date to be confirmed'}
          <span>{event.date ? formatTimes(event) : ''}</span>
        </p>
        <h3 className="up-title">{event.title}</h3>
        <p className="up-place">
          {event.venue}, {event.city}
        </p>
        <div className="event-meta">
          <AccessTag access={event.access} />
          {event.note && <span>{event.note}</span>}
        </div>
        <EventActions event={event} />
        {event.post && (
          <a className="text-link up-post" href={event.post} target="_blank" rel="noreferrer">
            See the post on Instagram &rarr;
          </a>
        )}
      </div>
    </li>
  );
}

// Past: a grid of Instagram covers, each opening its post.
function PastCard({ event }) {
  return (
    <li>
      <a className="past-card" href={event.post} target="_blank" rel="noreferrer">
        <span className="past-media">
          <img
            src={event.image}
            alt={`${event.title} at ${event.venue}`}
            width="800"
            height="1000"
            loading="lazy"
          />
          {event.reel && (
            <span className="past-reel" aria-label="Reel">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            </span>
          )}
        </span>
        <span className="past-venue">{event.venue}</span>
        <span className="past-meta">
          {event.city} · {fmt(event.date, { month: 'short', year: 'numeric' })}
        </span>
      </a>
    </li>
  );
}

export default function Events() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: TZ });
  const upcoming = EVENTS.filter((e) => !e.date || e.date >= today).sort((a, b) =>
    (a.date || '9999').localeCompare(b.date || '9999'),
  );
  const past = EVENTS.filter((e) => e.date && e.date < today).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  const pastCards = past.filter((e) => e.image && e.post);

  return (
    <>
      <Header />
      <main className="events-page">
        <div className="container">
          <h1 className="sec-title events-title">Upcoming and past workshops</h1>
          <p className="events-intro">
            Mobility workshops at gyms, markets and events across South Florida. Most
            are free and open to all.
          </p>

          <section className="events-block" aria-labelledby="upcoming-head">
            <h2 className="events-h2" id="upcoming-head">
              Upcoming
            </h2>
            {upcoming.length === 0 ? (
              <p className="events-empty">
                New dates are announced on Instagram first. Follow{' '}
                <a href="https://www.instagram.com/hmnaide.clinic">@hmnaide.clinic</a> to hear
                about the next one.
              </p>
            ) : (
              <ul className="up-list">
                {upcoming.map((e) => (
                  <UpcomingCard key={e.id} event={e} />
                ))}
              </ul>
            )}
          </section>

          <section className="events-block" aria-labelledby="past-head">
            <div className="events-h2-row">
              <h2 className="events-h2" id="past-head">
                Past
              </h2>
              <a
                className="text-link"
                href="https://www.instagram.com/hmnaide.clinic"
                target="_blank"
                rel="noreferrer"
              >
                More on Instagram &rarr;
              </a>
            </div>
            <ul className="past-grid">
              {pastCards.map((e) => (
                <PastCard key={e.id} event={e} />
              ))}
            </ul>
          </section>

          <section className="events-host-panel" aria-labelledby="host-head">
            <div>
              <h2 className="events-host-title" id="host-head">
                Host a workshop at your gym
              </h2>
              <p className="events-host-sub">
                For gyms, clubs, markets and teams.
              </p>
            </div>
            <a href="/contact-us" className="btn-pill btn-pill--primary">
              Host a workshop
            </a>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

