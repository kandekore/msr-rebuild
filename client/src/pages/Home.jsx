import { Link } from 'react-router-dom';

const HERO_BG = '/images/hero-bg.jpg';

const services = [
  { icon: '🔧', title: 'Dent Removal', desc: 'Paintless dent removal (PDR) restores your bodywork without repainting, preserving your vehicle\'s original finish.' },
  { icon: '🎨', title: 'Scratch & Paint Repair', desc: 'From light surface scratches to deeper paint damage, we match your exact colour using specialist paint formulation software.' },
  { icon: '🚗', title: 'Bumper Scuffs', desc: 'Scuffs and scrapes to plastic bumpers repaired and refinished to factory standard on the same day.' },
  { icon: '⭕', title: 'Alloy Wheel Repair', desc: 'Kerbed, scuffed or cracked alloys restored and refinished without removing them from the vehicle.' },
  { icon: '🛡️', title: 'Paint Protection', desc: 'Protect your vehicle\'s finish with professional-grade paint protection coatings and film.' },
  { icon: '✨', title: 'Machine Polishing', desc: 'Remove swirl marks, haze and minor imperfections with a full machine polish, leaving a deep, lasting shine.' },
];

const trustPoints = [
  { label: 'VBRA Approved', sub: 'Fully certified' },
  { label: 'Same-Day Service', sub: 'No waiting around' },
  { label: 'Mobile Workshop', sub: 'We come to you' },
  { label: 'All Work Guaranteed', sub: 'Quality assured' },
];

export default function Home({ settings }) {
  const phone = settings?.business?.phone || '07375759846';
  const waNumber = settings?.whatsapp?.number || '447375759846';
  const waMessage = settings?.whatsapp?.prefilledMessage || 'Hi, I\'d like to get a quote for a repair.';

  return (
    <>
      <style>{`
        /* ── Hero ────────────────────────────────────────────── */
        .hero {
          min-height: 100vh;
          background: url('${HERO_BG}') center/cover no-repeat;
          position: relative;
          display: flex;
          align-items: center;
          padding-top: 88px;
        }
        .hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(10,20,16,0.88) 0%,
            rgba(14,28,23,0.75) 55%,
            rgba(45,106,79,0.45) 100%
          );
        }
        .hero-content {
          position: relative;
          max-width: 720px;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(82,183,136,0.15);
          border: 1px solid rgba(82,183,136,0.35);
          color: var(--green-light);
          padding: 6px 16px;
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 28px;
        }
        .hero-title {
          font-family: var(--font-heading);
          font-size: clamp(2.4rem, 6vw, 4.25rem);
          font-weight: 900;
          color: var(--white);
          line-height: 1.08;
          margin-bottom: 24px;
        }
        .hero-title span { color: var(--green-light); }
        .hero-sub {
          font-size: 1.15rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.7;
          margin-bottom: 40px;
          max-width: 560px;
        }
        .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }
        .hero-scroll {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: rgba(255,255,255,0.4);
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          animation: bounce 2s ease-in-out infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }

        /* ── Trust Bar ──────────────────────────────────────── */
        .trust-bar {
          background: var(--green);
          padding: 20px 0;
        }
        .trust-bar-inner {
          display: flex;
          justify-content: space-around;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .trust-item {
          text-align: center;
          color: var(--white);
        }
        .trust-item strong {
          display: block;
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 800;
        }
        .trust-item span {
          font-size: 0.8rem;
          opacity: 0.75;
        }

        /* ── Services Grid ──────────────────────────────────── */
        .service-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 32px 28px;
          box-shadow: var(--shadow);
          border: 1px solid var(--grey-light);
          transition: var(--transition);
        }
        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: var(--green-pale);
        }
        .service-icon {
          font-size: 2.25rem;
          margin-bottom: 16px;
          display: block;
        }
        .service-card h3 {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 800;
          margin-bottom: 10px;
          color: var(--dark-2);
        }
        .service-card p {
          font-size: 0.9rem;
          color: var(--grey);
          line-height: 1.65;
        }

        /* ── About Strip ─────────────────────────────────────── */
        .about-img-wrapper {
          border-radius: var(--radius-lg);
          overflow: hidden;
          aspect-ratio: 4/3;
          background: linear-gradient(135deg, var(--dark-2), var(--green));
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .about-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-top: 32px;
        }
        .stat-box {
          background: var(--off-white);
          border-radius: var(--radius);
          padding: 20px;
          text-align: center;
        }
        .stat-box strong {
          display: block;
          font-family: var(--font-heading);
          font-size: 1.75rem;
          font-weight: 900;
          color: var(--green);
        }
        .stat-box span {
          font-size: 0.8rem;
          color: var(--grey);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* ── How It Works ─────────────────────────────────────── */
        .step-card {
          text-align: center;
          padding: 40px 24px;
          position: relative;
        }
        .step-number {
          width: 56px; height: 56px;
          border-radius: 50%;
          background: var(--green);
          color: var(--white);
          font-family: var(--font-heading);
          font-size: 1.4rem;
          font-weight: 900;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }
        .step-card h3 {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 800;
          margin-bottom: 10px;
          color: var(--white);
        }
        .step-card p {
          font-size: 0.9rem;
          color: rgba(255,255,255,0.6);
          line-height: 1.65;
        }

        /* ── CTA Strip ────────────────────────────────────────── */
        .cta-strip {
          background: linear-gradient(135deg, var(--dark-2), var(--green));
          padding: 80px 0;
          text-align: center;
        }
        .cta-strip h2 {
          font-family: var(--font-heading);
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          font-weight: 900;
          color: var(--white);
          margin-bottom: 16px;
        }
        .cta-strip p {
          color: rgba(255,255,255,0.7);
          margin-bottom: 36px;
          font-size: 1.05rem;
        }
        .cta-actions { display: flex; justify-content: center; gap: 16px; flex-wrap: wrap; }
        .btn-whatsapp {
          background: #25D366;
          color: white;
          border-color: #25D366;
          padding: 14px 28px;
        }
        .btn-whatsapp:hover {
          background: #1da851;
          border-color: #1da851;
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(37,211,102,0.35);
        }
      `}</style>

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span>✓</span> VBRA Approved · Mobile Service
            </div>
            <h1 className="hero-title">
              Professional Repairs,<br />
              <span>Brought to Your Door</span>
            </h1>
            <p className="hero-sub">
              West Midlands' trusted mobile SMART repair specialists. Dents, scratches,
              bumper scuffs and alloy wheel repairs — fixed on your driveway, same day.
            </p>
            <div className="hero-actions">
              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp Us Now
              </a>
              <Link to="/services" className="btn btn-outline">View Our Services</Link>
            </div>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="trust-bar">
        <div className="container">
          <div className="trust-bar-inner">
            {trustPoints.map(t => (
              <div key={t.label} className="trust-item">
                <strong>{t.label}</strong>
                <span>{t.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <section className="section section--tint">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p className="section-label">What We Fix</p>
            <h2 className="section-title">Our Repair Services</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Every repair carried out using industry-approved techniques and matched paint formulations — all at your location.
            </p>
          </div>
          <div className="grid-3">
            {services.map(s => (
              <div key={s.title} className="service-card">
                <span className="service-icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/services" className="btn btn-ghost">See All Services →</Link>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <p className="section-label">Who We Are</p>
              <h2 className="section-title">The Bodyshop That Comes to You</h2>
              <p style={{ color: 'var(--grey)', lineHeight: 1.75, marginBottom: 20, fontSize: '1.02rem' }}>
                Midland Smart Repairs is a VBRA-approved mobile repair service covering Birmingham,
                Wolverhampton and the wider West Midlands. We use SMART (Small to Medium Area Repair
                Technique) to fix only the damaged area of your vehicle — faster, cheaper and less
                disruptive than a traditional bodyshop.
              </p>
              <p style={{ color: 'var(--grey)', lineHeight: 1.75, marginBottom: 32, fontSize: '1.02rem' }}>
                Our state-of-the-art mobile workshop means you never have to leave your home or
                workplace. We carry everything needed to complete most repairs in a single visit.
              </p>
              <Link to="/about" className="btn btn-primary">Learn More About Us →</Link>
              <div className="about-stats">
                {[
                  { n: '500+', l: 'Repairs Completed' },
                  { n: '5★', l: 'Customer Rating' },
                  { n: 'VBRA', l: 'Approved' },
                  { n: '1 Day', l: 'Most Repairs' },
                ].map(s => (
                  <div key={s.l} className="stat-box">
                    <strong>{s.n}</strong>
                    <span>{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-img-wrapper">
              <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', padding: 32 }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" style={{ marginBottom: 16, opacity: 0.3 }}><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
                <p style={{ fontSize: '0.85rem' }}>Add your workshop / van image here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section section--dark">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p className="section-label">The Process</p>
            <h2 className="section-title" style={{ color: 'var(--white)' }}>How It Works</h2>
          </div>
          <div className="grid-3">
            {[
              { n: '1', t: 'Get in Touch', d: 'WhatsApp us a photo of the damage. We\'ll give you a fast, no-obligation quote — usually within the hour.' },
              { n: '2', t: 'Book a Visit', d: 'Choose a time and location that suits you. We come to your home, workplace or anywhere convenient.' },
              { n: '3', t: 'Repair & Drive Away', d: 'Our mobile technician completes the repair on-site. Most jobs are finished the same day.' },
            ].map(s => (
              <div key={s.n} className="step-card">
                <div className="step-number">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-strip">
        <div className="container">
          <h2>Ready to Get Your Vehicle Looking Its Best?</h2>
          <p>Send us a photo of the damage on WhatsApp and get a quote in minutes.</p>
          <div className="cta-actions">
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp a Photo Now
            </a>
            <a href={`tel:${phone}`} className="btn btn-outline">
              📞 Call {phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
