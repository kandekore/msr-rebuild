import { useState } from 'react';

export default function Contact({ settings }) {
  const s = settings || {};
  const phone = s.business?.phone || '07375759846';
  const altPhone = s.business?.altPhone || '';
  const email = s.business?.email || 'info@midlandsmartrepairs.co.uk';
  const serviceArea = s.business?.serviceArea || 'Birmingham, Wolverhampton & the West Midlands';
  const waNumber = s.whatsapp?.number || '447375759846';
  const waMessage = s.whatsapp?.prefilledMessage || 'Hi, I\'d like to get a quote for a repair.';
  const hours = s.hours || {};

  const days = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '', service: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // In production, wire this to a backend email endpoint or service like EmailJS
    await new Promise(r => setTimeout(r, 1000));
    setStatus('sent');
    setForm({ name: '', phone: '', email: '', message: '', service: '' });
  };

  return (
    <>
      <style>{`
        .page-hero {
          background: linear-gradient(135deg, var(--dark) 0%, var(--dark-2) 100%);
          padding: 160px 0 80px;
          color: var(--white);
        }
        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 64px;
          align-items: start;
        }
        .contact-info-item {
          display: flex;
          gap: 16px;
          padding: 20px 0;
          border-bottom: 1px solid var(--grey-light);
        }
        .contact-info-item:last-child { border-bottom: none; }
        .contact-icon {
          width: 44px; height: 44px;
          border-radius: var(--radius);
          background: var(--green-pale);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.2rem;
          flex-shrink: 0;
        }
        .contact-info-item h4 {
          font-weight: 700;
          font-size: 0.85rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--grey);
          margin-bottom: 4px;
        }
        .contact-info-item p, .contact-info-item a {
          color: var(--dark-2);
          font-weight: 500;
          font-size: 0.95rem;
          line-height: 1.5;
        }
        .contact-info-item a:hover { color: var(--green); }
        .wa-card {
          background: var(--dark-2);
          border-radius: var(--radius-lg);
          padding: 28px;
          display: flex;
          align-items: center;
          gap: 20px;
          text-decoration: none;
          margin-top: 24px;
          transition: var(--transition);
          border: 2px solid transparent;
        }
        .wa-card:hover {
          border-color: #25D366;
          transform: translateY(-2px);
        }
        .wa-icon {
          width: 52px; height: 52px;
          border-radius: 50%;
          background: #25D366;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .wa-card-text strong {
          display: block;
          color: var(--white);
          font-weight: 700;
          font-size: 1rem;
          margin-bottom: 4px;
        }
        .wa-card-text span {
          color: rgba(255,255,255,0.5);
          font-size: 0.85rem;
        }
        .hours-table { width: 100%; }
        .hours-row {
          display: flex; justify-content: space-between;
          font-size: 0.85rem;
          padding: 5px 0;
          border-bottom: 1px solid var(--grey-light);
          text-transform: capitalize;
        }
        .hours-row .day { color: var(--grey); }
        .hours-row .time { font-weight: 600; color: var(--dark-2); }

        /* Form */
        .form-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 40px;
          box-shadow: var(--shadow);
          border: 1px solid var(--grey-light);
        }
        .form-card h2 {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 8px;
          color: var(--dark-2);
        }
        .form-card .sub {
          color: var(--grey);
          font-size: 0.9rem;
          margin-bottom: 28px;
        }
        .form-group { margin-bottom: 20px; }
        .form-group label {
          display: block;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--dark-2);
          margin-bottom: 6px;
        }
        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid var(--grey-light);
          border-radius: var(--radius);
          font-family: var(--font-body);
          font-size: 0.95rem;
          color: var(--text);
          background: var(--white);
          transition: var(--transition);
          outline: none;
        }
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: var(--green);
        }
        .form-group textarea { resize: vertical; min-height: 120px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .submit-btn {
          width: 100%;
          padding: 16px;
          background: var(--green);
          color: var(--white);
          border: none;
          border-radius: var(--radius);
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 800;
          transition: var(--transition);
          letter-spacing: 0.03em;
        }
        .submit-btn:hover:not(:disabled) {
          background: var(--green-mid);
          transform: translateY(-1px);
        }
        .submit-btn:disabled { opacity: 0.7; cursor: not-allowed; }
        .form-success {
          background: var(--green-pale);
          border: 2px solid var(--green-light);
          border-radius: var(--radius);
          padding: 20px;
          text-align: center;
          color: var(--green);
          font-weight: 600;
          margin-top: 20px;
        }
        @media (max-width: 900px) {
          .contact-layout { grid-template-columns: 1fr; }
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="page-hero">
        <div className="container">
          <p className="section-label">Get in Touch</p>
          <h1 className="section-title" style={{ color: 'var(--white)', maxWidth: 600 }}>
            Request a Free Quote
          </h1>
          <p className="section-subtitle">
            Send us a message or WhatsApp us a photo of the damage for a fast, no-obligation quote.
          </p>
        </div>
      </div>

      <section className="section section--tint">
        <div className="container">
          <div className="contact-layout">

            {/* Left: Info */}
            <div>
              <div className="contact-info-item">
                <div className="contact-icon">📞</div>
                <div>
                  <h4>Phone</h4>
                  <p>
                    <a href={`tel:${phone}`}>{phone}</a>
                    {altPhone && <><br /><a href={`tel:${altPhone}`}>{altPhone}</a></>}
                  </p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon">✉️</div>
                <div>
                  <h4>Email</h4>
                  <a href={`mailto:${email}`}>{email}</a>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h4>Service Area</h4>
                  <p>{serviceArea}</p>
                </div>
              </div>

              {/* Hours */}
              <div style={{ marginTop: 28 }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 800, marginBottom: 12, color: 'var(--dark-2)' }}>
                  Opening Hours
                </h3>
                <div className="hours-table">
                  {days.map(day => {
                    const h = hours[day];
                    if (!h) return null;
                    return (
                      <div key={day} className="hours-row">
                        <span className="day">{day.charAt(0).toUpperCase() + day.slice(1)}</span>
                        <span className="time">
                          {h.open ? `${h.from} – ${h.to}` : h.note || 'Closed'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* WhatsApp card */}
              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-card"
              >
                <div className="wa-icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                <div className="wa-card-text">
                  <strong>Fastest Response via WhatsApp</strong>
                  <span>Send a photo of the damage for an instant quote</span>
                </div>
              </a>
            </div>

            {/* Right: Form */}
            <div className="form-card">
              <h2>Send Us a Message</h2>
              <p className="sub">We'll get back to you as soon as possible — usually same day.</p>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="John Smith"
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="07700 900000"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="john@example.com"
                  />
                </div>
                <div className="form-group">
                  <label>Type of Repair</label>
                  <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                    <option value="">Select a service...</option>
                    <option>Dent Removal (PDR)</option>
                    <option>Scratch / Paint Repair</option>
                    <option>Bumper Scuff / Scrape</option>
                    <option>Alloy Wheel Repair</option>
                    <option>Paint Protection</option>
                    <option>Machine Polishing</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Tell Us About the Damage *</label>
                  <textarea
                    required
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Describe the damage, your vehicle make/model, and your preferred location for the repair..."
                  />
                </div>
                <button type="submit" className="submit-btn" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                {status === 'sent' && (
                  <div className="form-success">
                    ✓ Message sent! We'll be in touch shortly.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
