'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/quality', label: 'Quality & Compliance' },
  { href: '/sustainability', label: 'Sustainability' },
  { href: '/contact', label: 'Contact' },
];
export default function Header() {
  const pathname = usePathname();
  const headerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [navTop, setNavTop] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const setMenu = (next) => {
    if (next && headerRef.current) {
      setNavTop(Math.max(0, headerRef.current.getBoundingClientRect().bottom));
    }
    setOpen(next);
  };
  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    return () => document.body.classList.remove('no-scroll');
  }, [open]);
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('resize', onResize);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
  return (
    <header className={'header' + (scrolled ? ' scrolled' : '')} ref={headerRef}>
      <div className="container">
        <Link href="/" className="logo" aria-label="Tarkhan SCL home">
          <img src="/images/logo.png" alt="Tarkhan SCL" className="logo-img" />
        </Link>

        <nav aria-label="Main">
          <ul
            className={'nav-menu' + (open ? ' active' : '')}
            id="navMenu"
            style={navTop === null ? undefined : { ['--nav-top']: navTop + 'px' }}
          >
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={'nav-link' + (pathname === l.href ? ' active' : '')}
                  onClick={() => setMenu(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="hamburger"
          id="hamburger"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setMenu(!open)}
        >
          <i className={'fas ' + (open ? 'fa-times' : 'fa-bars')}></i>
        </button>
      </div>
    </header>
  );
}
