import { useEffect, useState } from 'react';
import Logo from './Logo';
import BookingModal from './BookingModal';
import { BOOK_HREF, openPicker } from '../booking.js'

// Plain text links and one solid button, the way most well-made sites do it.
// On phones the links move into a full-screen menu.
const LINKS = [
  { href: '/#how', label: 'How it works' },
  { href: '/#results', label: 'Results' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/events', label: 'Workshops' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // The header is fixed and transparent over the hero. Once the page scrolls
  // it gets a dark backing (header.is-scrolled) so it never sits on top of
  // body copy. It turns on past 24px and off below 4px, so small movements
  // near the top can't switch it back and forth.
  useEffect(() => {
    const header = document.querySelector('header');
    const onScroll = () => {
      const limit = header.classList.contains('is-scrolled') ? 4 : 24;
      header.classList.toggle('is-scrolled', window.scrollY > limit);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);

  function book(e) {
    setOpen(false);
    openPicker(e);
  }

  return (
    <>
    <header>
      <a href="/" className="logo-link" aria-label="HMN AIDE home">
        <Logo size={56} variant="white" />
      </a>
      <nav className="nav-links" aria-label="Main">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="nav-link">
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <a href={BOOK_HREF} onClick={book} className="btn-pill btn-pill--primary nav-apply">
          Book your visit
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
      <BookingModal />
    </header>
    <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`}>
      <nav aria-label="Mobile">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
      <a href={BOOK_HREF} onClick={book} className="btn-pill btn-pill--primary mobile-menu-book">
        Book your visit
      </a>
    </div>
    </>
  );
}
