import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowUpRightFromSquare,
  faBars,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';

type Page = 'home' | 'about' | 'shops' | 'faqs' | 'contact';

export default function SiteHeader({ active = 'home' }: { active?: Page }) {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };

    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const home = active === 'home';

  const links = [
    { label: 'Home', href: '/', key: 'home' },
    { label: 'Campus shops', href: '/campus-shops', key: 'shops' },
    { label: 'About', href: '/about', key: 'about' },
    { label: 'FAQs', href: '/faqs', key: 'faqs' },
    { label: 'Contact', href: '/contact', key: 'contact' },
  ];

  return (
    <header className={`header header-floating ${visible ? 'header-visible' : ''}`}>
      <div className="container nav-wrap">
        <a href="/" className="brand" aria-label="Foodys home">
          <span className="brand-mark">
            <span className="brand-mark-inner">f</span>
            <i />
          </span>
          <span>
            foodys<span className="brand-dot">.</span>
          </span>
        </a>

        <nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
          {links.map(link => (
            <a
              key={link.key}
              className={active === link.key ? 'nav-active' : ''}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href={home ? '#download' : '/#download'}>
          Get the app <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
        </a>

        <button
          className="mobile-menu"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <FontAwesomeIcon icon={open ? faXmark : faBars} />
        </button>
      </div>
    </header>
  );
}
