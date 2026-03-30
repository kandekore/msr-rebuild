import { useState } from 'react';

// 18 repair photos from the original site — pair them as before/after
const items = [
  { id: 1,  category: 'Dent Removal',   label: 'Parking dent repair',        img: '/images/gallery-1.jpg' },
  { id: 2,  category: 'Scratch Repair', label: 'Paint scratch repair',       img: '/images/gallery-2.jpg' },
  { id: 3,  category: 'Bumper Repair',  label: 'Bumper scuff restoration',   img: '/images/gallery-3.jpg' },
  { id: 4,  category: 'Dent Removal',   label: 'Body panel dent removal',    img: '/images/gallery-4.jpg' },
  { id: 5,  category: 'Scratch Repair', label: 'Deep scratch rectification', img: '/images/gallery-5.jpg' },
  { id: 6,  category: 'Alloy Wheels',   label: 'Kerbed alloy wheel repair',  img: '/images/gallery-6.jpg' },
  { id: 7,  category: 'Bumper Repair',  label: 'Rear bumper repair',         img: '/images/gallery-7.jpg' },
  { id: 8,  category: 'Alloy Wheels',   label: 'Alloy wheel refurbishment',  img: '/images/gallery-8.jpg' },
  { id: 9,  category: 'Dent Removal',   label: 'Door ding removal',          img: '/images/gallery-9.jpg' },
  { id: 10, category: 'Scratch Repair', label: 'Paintwork restoration',      img: '/images/gallery-10.jpg' },
  { id: 11, category: 'Bumper Repair',  label: 'Front bumper repair',        img: '/images/gallery-11.jpg' },
  { id: 12, category: 'Dent Removal',   label: 'Bonnet dent repair',         img: '/images/gallery-12.jpg' },
  { id: 13, category: 'Scratch Repair', label: 'Stone chip repair',          img: '/images/gallery-13.jpg' },
  { id: 14, category: 'Alloy Wheels',   label: 'Diamond cut wheel repair',   img: '/images/gallery-14.jpg' },
  { id: 15, category: 'Dent Removal',   label: 'Panel dent restoration',     img: '/images/gallery-15.jpg' },
  { id: 16, category: 'Bumper Repair',  label: 'Scuff and scrape repair',    img: '/images/gallery-16.jpg' },
  { id: 17, category: 'Scratch Repair', label: 'Deep scratch repair',        img: '/images/gallery-17.jpg' },
  { id: 18, category: 'Alloy Wheels',   label: 'Alloy wheel restoration',    img: '/images/gallery-18.jpg' },
];

const categories = ['All', 'Dent Removal', 'Scratch Repair', 'Bumper Repair', 'Alloy Wheels'];

// Placeholder card colours
const colours = ['#1a2e26','#2d6a4f','#40916c','#0e1c17','#1a3a2a','#2a5040'];

export default function Gallery() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? items : items.filter(i => i.category === active);

  return (
    <>
      <style>{`
        .page-hero {
          background: linear-gradient(135deg, var(--dark) 0%, var(--dark-2) 100%);
          padding: 160px 0 80px;
          color: var(--white);
        }
        .filter-bar {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 48px;
        }
        .filter-btn {
          padding: 8px 20px;
          border-radius: 100px;
          border: 2px solid var(--grey-light);
          background: transparent;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--grey);
          transition: var(--transition);
          cursor: pointer;
        }
        .filter-btn:hover, .filter-btn.active {
          background: var(--green);
          border-color: var(--green);
          color: var(--white);
        }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .gallery-card {
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow);
          background: var(--white);
        }
        .gallery-img {
          aspect-ratio: 4/3;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          color: rgba(255,255,255,0.5);
          text-align: center;
          padding: 16px;
          position: relative;
          overflow: hidden;
        }
        .gallery-img-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          aspect-ratio: 4/3;
        }
        .gallery-img-half {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 4px;
          font-size: 0.7rem;
          color: rgba(255,255,255,0.4);
          position: relative;
        }
        .gallery-img-half .half-label {
          position: absolute;
          top: 8px; left: 8px;
          background: rgba(0,0,0,0.5);
          color: white;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 0.65rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .gallery-info {
          padding: 16px 20px;
        }
        .gallery-cat {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--green);
          margin-bottom: 4px;
        }
        .gallery-label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--dark-2);
        }
        .upload-note {
          background: var(--green-pale);
          border: 2px dashed var(--green-light);
          border-radius: var(--radius-lg);
          padding: 48px;
          text-align: center;
          color: var(--green);
          grid-column: 1 / -1;
        }
        @media (max-width: 900px) { .gallery-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 560px) { .gallery-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div className="page-hero">
        <div className="container">
          <p className="section-label">Our Work</p>
          <h1 className="section-title" style={{ color: 'var(--white)', maxWidth: 600 }}>
            Before &amp; After Gallery
          </h1>
          <p className="section-subtitle">
            Real repairs, real results. Every vehicle restored to the standard it deserves.
          </p>
        </div>
      </div>

      <section className="section section--tint">
        <div className="container">
          <div className="filter-bar">
            {categories.map(c => (
              <button
                key={c}
                className={`filter-btn${active === c ? ' active' : ''}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filtered.map((item) => (
              <div key={item.id} className="gallery-card">
                <div style={{ overflow: 'hidden', aspectRatio: '4/3' }}>
                  <img
                    src={item.img}
                    alt={item.label}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  />
                </div>
                <div className="gallery-info">
                  <p className="gallery-cat">{item.category}</p>
                  <p className="gallery-label">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
