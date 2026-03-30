import { Link } from 'react-router-dom';

const values = [
  { icon: '🎯', title: 'Precision Technique', desc: 'SMART repair targets only the damaged area — preserving your vehicle\'s original factory finish wherever possible.' },
  { icon: '📍', title: 'Truly Mobile', desc: 'Our fully-equipped workshop vehicle carries everything needed to complete most repairs at any location in the West Midlands.' },
  { icon: '✅', title: 'Certified & Approved', desc: 'VBRA (Vehicle Builders and Repairers Association) approved, with fully trained and certified technicians.' },
  { icon: '💰', title: 'Fair Pricing', desc: 'No bodyshop overheads means we can offer competitive pricing without compromising on quality or materials.' },
  { icon: '⚡', title: 'Same-Day Results', desc: 'Most repairs completed in a single visit. No waiting days or weeks for a bodyshop slot.' },
  { icon: '🔒', title: 'Guaranteed Work', desc: 'Every repair is backed by our quality guarantee. We\'re not happy until you are.' },
];

export default function About({ settings }) {
  const serviceArea = settings?.business?.serviceArea || 'Birmingham, Wolverhampton & the West Midlands';

  return (
    <>
      <style>{`
        .page-hero {
          background: linear-gradient(135deg, var(--dark) 0%, var(--dark-2) 100%);
          padding: 160px 0 80px;
          color: var(--white);
        }
        .value-card {
          display: flex;
          gap: 20px;
          padding: 28px;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow);
          border: 1px solid var(--grey-light);
        }
        .value-icon {
          font-size: 2rem;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .value-card h3 {
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 800;
          margin-bottom: 6px;
          color: var(--dark-2);
        }
        .value-card p {
          font-size: 0.9rem;
          color: var(--grey);
          line-height: 1.65;
        }
        .cert-box {
          background: var(--green-pale);
          border: 2px solid var(--green-light);
          border-radius: var(--radius-lg);
          padding: 32px;
          text-align: center;
        }
        .cert-box h3 {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 900;
          color: var(--green);
          margin-bottom: 8px;
        }
      `}</style>

      <div className="page-hero">
        <div className="container">
          <p className="section-label">Our Story</p>
          <h1 className="section-title" style={{ color: 'var(--white)', maxWidth: 600 }}>
            About Midland Smart Repairs
          </h1>
          <p className="section-subtitle">
            VBRA-approved mobile repair specialists bringing professional bodywork repair
            to homes and workplaces across {serviceArea}.
          </p>
        </div>
      </div>

      {/* Story */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <p className="section-label">Who We Are</p>
              <h2 className="section-title">Skilled, Certified & Mobile</h2>
              <p style={{ color: 'var(--grey)', lineHeight: 1.8, marginBottom: 20 }}>
                Midland Smart Repairs was founded on a simple premise: why should you take time
                out of your day to drop a car at a bodyshop, arrange a courtesy vehicle, and wait
                days for your repair? We use SMART (Small to Medium Area Repair Technique) to bring
                the expertise of a professional bodyshop directly to your door.
              </p>
              <p style={{ color: 'var(--grey)', lineHeight: 1.8, marginBottom: 20 }}>
                Trained, certified and equipped to the highest industry standard, our technicians
                handle everything from minor stone chips to alloy wheel restoration — all without
                you having to move your vehicle. We cover Birmingham, Wolverhampton and the
                surrounding West Midlands area.
              </p>
              <p style={{ color: 'var(--grey)', lineHeight: 1.8 }}>
                All work is fully guaranteed and carried out using industry-approved materials,
                specialist paint formulation software and the latest repair technology.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="cert-box">
                <h3>VBRA Approved</h3>
                <p style={{ color: 'var(--green)', fontWeight: 600, fontSize: '0.9rem' }}>
                  Vehicle Builders and Repairers Association
                </p>
                <p style={{ color: 'var(--grey)', marginTop: 12, fontSize: '0.9rem', lineHeight: 1.6 }}>
                  Our VBRA approval means you can trust that every repair meets rigorous
                  industry standards for quality, technique and materials.
                </p>
              </div>
              <div style={{ background: 'var(--dark-2)', borderRadius: 'var(--radius-lg)', padding: 28, color: 'var(--white)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 800, marginBottom: 12 }}>
                  What is SMART Repair?
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  SMART stands for <strong style={{ color: 'var(--green-light)' }}>Small to Medium Area Repair Technique</strong>.
                  Instead of repainting or replacing an entire panel, we isolate and repair
                  only the damaged area — saving time, money and preserving your original finish.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section--tint">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p className="section-label">Why Choose Us</p>
            <h2 className="section-title">The Midland Smart Repairs Difference</h2>
          </div>
          <div className="grid-3">
            {values.map(v => (
              <div key={v.title} className="value-card">
                <span className="value-icon">{v.icon}</span>
                <div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title">Ready to Book a Repair?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 32px' }}>
            Get in touch today for a free, no-obligation quote.
          </p>
          <Link to="/contact" className="btn btn-primary" style={{ fontSize: '1rem', padding: '16px 32px' }}>
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}
