import { Link } from 'react-router-dom';

const LOGO = '/images/logo.png';

export default function Footer({ settings }) {
  const s = settings || {};
  const phone = s.business?.phone || '07375759846';
  const altPhone = s.business?.altPhone || '';
  const email = s.business?.email || 'info@midlandsmartrepairs.co.uk';
  const serviceArea = s.business?.serviceArea || 'Birmingham, Wolverhampton & the West Midlands';
  const instagram = s.social?.instagram || 'https://www.instagram.com/midlandsmart_repairs';
  const facebook = s.social?.facebook || 'https://www.facebook.com/midlandsmartrepairs/';
  const waNumber = s.whatsapp?.number || '447375759846';
  const waMessage = s.whatsapp?.prefilledMessage || '';

  const hours = s.hours || {};
  const days = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

  return (
    <footer style={{ background: 'var(--dark)', color: 'var(--white)', padding: '72px 0 0' }}>
      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 48px;
          padding-bottom: 64px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .footer-logo { height: 52px; width: auto; margin-bottom: 20px; }
        .footer-tagline {
          color: rgba(255,255,255,0.6);
          font-size: 0.9rem;
          line-height: 1.7;
          margin-bottom: 24px;
          max-width: 280px;
        }
        .footer-social { display: flex; gap: 12px; }
        .footer-social a {
          width: 40px; height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.2);
          display: flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,0.7);
          font-size: 1rem;
          transition: var(--transition);
        }
        .footer-social a:hover {
          background: var(--green);
          border-color: var(--green);
          color: var(--white);
        }
        .footer-heading {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--green-light);
          margin-bottom: 20px;
        }
        .footer-links { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .footer-links a {
          color: rgba(255,255,255,0.65);
          font-size: 0.9rem;
          transition: var(--transition);
        }
        .footer-links a:hover { color: var(--white); }
        .footer-contact-item {
          display: flex; gap: 10px;
          color: rgba(255,255,255,0.65);
          font-size: 0.9rem;
          margin-bottom: 12px;
          line-height: 1.5;
        }
        .footer-contact-item a { color: rgba(255,255,255,0.65); transition: var(--transition); }
        .footer-contact-item a:hover { color: var(--white); }
        .footer-hours-row {
          display: flex; justify-content: space-between;
          font-size: 0.85rem;
          color: rgba(255,255,255,0.6);
          padding: 4px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          text-transform: capitalize;
        }
        .footer-hours-row span:last-child { color: rgba(255,255,255,0.85); }
        .footer-bottom {
          display: flex; align-items: center; justify-content: space-between;
          padding: 24px 0;
          font-size: 0.8rem;
          color: rgba(255,255,255,0.35);
          gap: 16px;
          flex-wrap: wrap;
        }
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <img src={LOGO} alt="Midland Smart Repairs" className="footer-logo" />
            <p className="footer-tagline">
              VBRA-approved mobile SMART repair specialists serving {serviceArea}.
              We bring the bodyshop to your door.
            </p>
            <div className="footer-social">
              <a href={`https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
              <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="footer-heading">Quick Links</p>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <p className="footer-heading">Opening Hours</p>
            {days.map(day => {
              const h = hours[day];
              if (!h) return null;
              return (
                <div key={day} className="footer-hours-row">
                  <span>{day.slice(0,3)}</span>
                  <span>
                    {h.open ? `${h.from} – ${h.to}` : h.note || 'Closed'}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Contact */}
          <div>
            <p className="footer-heading">Contact Us</p>
            <div className="footer-contact-item">
              <span>📞</span>
              <span>
                <a href={`tel:${phone}`}>{phone}</a>
                {altPhone && <><br /><a href={`tel:${altPhone}`}>{altPhone}</a></>}
              </span>
            </div>
            <div className="footer-contact-item">
              <span>✉️</span>
              <a href={`mailto:${email}`}>{email}</a>
            </div>
            <div className="footer-contact-item">
              <span>📍</span>
              <span>{serviceArea}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Midland Smart Repairs. All rights reserved.</p>
          <p>VBRA Approved · Mobile Service · West Midlands</p>
        </div>
      </div>
    </footer>
  );
}
