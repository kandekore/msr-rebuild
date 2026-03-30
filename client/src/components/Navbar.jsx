import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

const LOGO = '/images/logo.png';

export default function Navbar({ settings }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const phone = settings?.business?.phone || '07375759846';

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          transition: all 0.3s ease;
          padding: 20px 0;
        }
        .navbar--scrolled {
          background: var(--dark);
          padding: 12px 0;
          box-shadow: 0 2px 20px rgba(0,0,0,0.3);
        }
        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .navbar-logo img {
          height: 64px;
          width: auto;
          filter: none;
        }
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 4px;
          list-style: none;
        }
        .navbar-links a {
          padding: 8px 16px;
          font-size: 0.875rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.85);
          border-radius: var(--radius);
          transition: var(--transition);
        }
        .navbar-links a:hover,
        .navbar-links a.active {
          color: var(--white);
          background: rgba(255,255,255,0.1);
        }
        .navbar-cta {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .navbar-phone {
          color: rgba(255,255,255,0.75);
          font-size: 0.875rem;
          font-weight: 500;
        }
        .navbar-phone a {
          color: var(--green-light);
          font-weight: 700;
        }
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          padding: 4px;
          cursor: pointer;
        }
        .hamburger span {
          display: block;
          width: 24px;
          height: 2px;
          background: var(--white);
          border-radius: 2px;
          transition: var(--transition);
        }
        .mobile-menu {
          display: none;
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: var(--dark);
          z-index: 99;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 32px;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu a {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--white);
          letter-spacing: 0.02em;
        }
        .mobile-menu .close-btn {
          position: absolute;
          top: 24px; right: 24px;
          background: none;
          border: none;
          color: var(--white);
          font-size: 2rem;
          cursor: pointer;
        }
        @media (max-width: 768px) {
          .navbar-links, .navbar-cta { display: none; }
          .hamburger { display: flex; }
        }
      `}</style>

      <div className="container">
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo">
            <img src={LOGO} alt="Midland Smart Repairs" />
          </Link>

          <nav>
            <ul className="navbar-links">
              {['/', '/services', '/about', '/gallery', '/contact'].map((path, i) => (
                <li key={path}>
                  <NavLink to={path} end={path === '/'}>
                    {['Home', 'Services', 'About', 'Gallery', 'Contact'][i]}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar-cta">
            <p className="navbar-phone">
              Call us: <a href={`tel:${phone}`}>{phone}</a>
            </p>
            <Link
              to="/contact"
              className="btn btn-primary"
              style={{ padding: '10px 20px', fontSize: '0.85rem' }}
            >
              Get a Quote
            </Link>
          </div>

          <button
            className="hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <button className="close-btn" onClick={() => setMenuOpen(false)}>×</button>
        {['/', '/services', '/about', '/gallery', '/contact'].map((path, i) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            onClick={() => setMenuOpen(false)}
          >
            {['Home', 'Services', 'About', 'Gallery', 'Contact'][i]}
          </NavLink>
        ))}
      </div>
    </header>
  );
}
