import { Link } from 'react-router-dom';

const services = [
  {
    icon: '🔧',
    title: 'Paintless Dent Removal (PDR)',
    desc: 'Using specialist tools, we carefully massage dents back to their original shape from behind the panel — no filler, no repainting. Ideal for parking dents, hail damage and minor creases.',
    benefit: 'Preserves original paintwork',
  },
  {
    icon: '🎨',
    title: 'Scratch & Paint Rectification',
    desc: 'From superficial surface scratches to deeper keying damage, we use precision colour-matching software to blend a perfect repair. The result is seamless and invisible.',
    benefit: 'Exact colour match guaranteed',
  },
  {
    icon: '🚗',
    title: 'Bumper Scuffs & Scrapes',
    desc: 'Plastic bumpers are vulnerable to scuffs in car parks. We repair, reshape and refinish them to factory standard — saving you hundreds compared to a bodyshop replacement.',
    benefit: 'Factory finish restored',
  },
  {
    icon: '⭕',
    title: 'Alloy Wheel Repair',
    desc: 'Kerbed, gouged or corroded alloys are restored and refinished using specialist lathe equipment and powder coating techniques. We can match your original wheel finish exactly.',
    benefit: 'No need to replace',
  },
  {
    icon: '🛡️',
    title: 'Paint Protection Film & Coatings',
    desc: 'We apply professional-grade protective coatings and clear film to shield your vehicle from stone chips, UV damage and minor abrasions — keeping it looking newer for longer.',
    benefit: 'Long-term protection',
  },
  {
    icon: '✨',
    title: 'Machine Polishing & Detailing',
    desc: 'Remove swirl marks, water spots and oxidation with a professional multi-stage machine polish. Leaves a deep, glass-like finish that dramatically improves your vehicle\'s appearance.',
    benefit: 'Showroom-standard finish',
  },
  {
    icon: '🔩',
    title: 'Cracked Plastic & Trim Repair',
    desc: 'Cracked side skirts, sills, mirror casings and interior trim pieces repaired with specialist plastic welding and refinishing. A cost-effective alternative to panel replacement.',
    benefit: 'Cheaper than replacement',
  },
  {
    icon: '🌟',
    title: 'Vinyl Wrapping',
    desc: 'Working in partnership with our trusted suppliers, we offer full and partial vinyl wrapping services for colour changes, protection and branding — vehicle graphics included.',
    benefit: 'Via trusted partners',
  },
];

export default function Services() {
  return (
    <>
      <style>{`
        .page-hero {
          background: linear-gradient(135deg, var(--dark) 0%, var(--dark-2) 100%);
          padding: 160px 0 80px;
          color: var(--white);
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
        }
        .svc-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 36px 32px;
          box-shadow: var(--shadow);
          border: 1px solid var(--grey-light);
          transition: var(--transition);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .svc-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: var(--green-pale);
        }
        .svc-card-top {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }
        .svc-icon-wrap {
          width: 52px; height: 52px;
          border-radius: var(--radius);
          background: var(--green-pale);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.5rem;
          flex-shrink: 0;
        }
        .svc-card h3 {
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--dark-2);
          margin-bottom: 4px;
        }
        .svc-benefit {
          display: inline-block;
          background: var(--green-pale);
          color: var(--green);
          padding: 2px 10px;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 600;
        }
        .svc-card p {
          font-size: 0.9rem;
          color: var(--grey);
          line-height: 1.7;
        }
        @media (max-width: 768px) {
          .services-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="page-hero">
        <div className="container">
          <p className="section-label">What We Offer</p>
          <h1 className="section-title" style={{ color: 'var(--white)', maxWidth: 600 }}>
            Professional Repair Services
          </h1>
          <p className="section-subtitle">
            Every service delivered to your door by our VBRA-approved technicians using
            industry-leading equipment and materials.
          </p>
        </div>
      </div>

      <section className="section section--tint">
        <div className="container">
          <div className="services-grid">
            {services.map(s => (
              <div key={s.title} className="svc-card">
                <div className="svc-card-top">
                  <div className="svc-icon-wrap">{s.icon}</div>
                  <div>
                    <h3>{s.title}</h3>
                    <span className="svc-benefit">✓ {s.benefit}</span>
                  </div>
                </div>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--green)', textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title" style={{ color: 'var(--white)' }}>Not Sure What You Need?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 32, fontSize: '1.05rem' }}>
            Send us a photo on WhatsApp and we'll advise you on the best course of action and give you a free quote.
          </p>
          <Link to="/contact" className="btn" style={{ background: 'var(--white)', color: 'var(--green)', fontSize: '1rem' }}>
            Get a Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}
