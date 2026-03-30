import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const LOGO = '/images/logo.png';

const DAYS = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

function Toggle({ checked, onChange, label }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
      <div style={{
        position: 'relative', width: 44, height: 24, flexShrink: 0,
      }}>
        <input
          type="checkbox"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
          style={{ opacity: 0, width: 0, height: 0, position: 'absolute' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: checked ? 'var(--green)' : 'rgba(255,255,255,0.15)',
          borderRadius: 12,
          transition: 'background 0.2s',
        }} />
        <div style={{
          position: 'absolute',
          top: 3, left: checked ? 23 : 3,
          width: 18, height: 18,
          background: 'white',
          borderRadius: '50%',
          transition: 'left 0.2s',
        }} />
      </div>
      {label && <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>{label}</span>}
    </label>
  );
}

function Field({ label, helper, children }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <label style={{
        display: 'block', fontSize: '0.8rem', fontWeight: 700,
        letterSpacing: '0.06em', textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.45)', marginBottom: 8,
      }}>{label}</label>
      {children}
      {helper && <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', marginTop: 5 }}>{helper}</p>}
    </div>
  );
}

const inputStyle = {
  width: '100%', padding: '11px 14px',
  background: 'rgba(255,255,255,0.07)',
  border: '2px solid rgba(255,255,255,0.1)',
  borderRadius: 8, color: 'white',
  fontFamily: 'var(--font-body)', fontSize: '0.9rem',
  outline: 'none', transition: 'border-color 0.2s',
};

function Input(props) {
  return (
    <input
      {...props}
      style={inputStyle}
      onFocus={e => e.target.style.borderColor = 'var(--green-light)'}
      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
    />
  );
}

function Textarea(props) {
  return (
    <textarea
      {...props}
      style={{ ...inputStyle, resize: 'vertical', minHeight: 88 }}
      onFocus={e => e.target.style.borderColor = 'var(--green-light)'}
      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
    />
  );
}

function Select({ value, onChange, children }) {
  return (
    <select
      value={value}
      onChange={onChange}
      style={{ ...inputStyle, cursor: 'pointer' }}
      onFocus={e => e.target.style.borderColor = 'var(--green-light)'}
      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
    >
      {children}
    </select>
  );
}

const navItems = [
  { id: 'whatsapp',  label: 'WhatsApp Widget', icon: '💬' },
  { id: 'business',  label: 'Business Info',   icon: '🏢' },
  { id: 'social',    label: 'Social Links',    icon: '🔗' },
  { id: 'hours',     label: 'Opening Hours',   icon: '🕐' },
];

export default function AdminDashboard({ onSettingsChange }) {
  const navigate = useNavigate();
  const [settings, setSettings] = useState(null);
  const [activeSection, setActiveSection] = useState('whatsapp');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const token = localStorage.getItem('msr_token');

  useEffect(() => {
    if (!token) { navigate('/admin/login'); return; }
    fetch('/api/settings')
      .then(r => r.json())
      .then(setSettings)
      .catch(() => navigate('/admin/login'));
  }, []);

  const logout = () => {
    localStorage.removeItem('msr_token');
    navigate('/admin/login');
  };

  const save = async () => {
    setSaving(true);
    setError('');
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(settings),
      });
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          navigate('/admin/login');
          return;
        }
        throw new Error('Save failed');
      }
      const updated = await res.json();
      setSettings(updated);
      if (onSettingsChange) onSettingsChange(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const set = (path, value) => {
    const keys = path.split('.');
    setSettings(prev => {
      const next = structuredClone(prev);
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const setHour = (day, field, value) => {
    setSettings(prev => ({
      ...prev,
      hours: {
        ...prev.hours,
        [day]: { ...prev.hours[day], [field]: value },
      },
    }));
  };

  if (!settings) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-body)' }}>Loading...</div>
      </div>
    );
  }

  const wa = settings.whatsapp || {};
  const biz = settings.business || {};
  const social = settings.social || {};
  const hours = settings.hours || {};

  return (
    <div style={{ minHeight: '100vh', background: 'var(--dark)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column' }}>
      <style>{`
        .admin-header {
          background: var(--dark-2);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding: 0 24px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 50;
        }
        .admin-layout {
          display: flex;
          flex: 1;
        }
        .admin-sidebar {
          width: 240px;
          background: var(--dark-2);
          border-right: 1px solid rgba(255,255,255,0.06);
          padding: 24px 16px;
          flex-shrink: 0;
          position: sticky;
          top: 64px;
          height: calc(100vh - 64px);
          overflow-y: auto;
        }
        .nav-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 14px;
          border-radius: 8px;
          cursor: pointer;
          color: rgba(255,255,255,0.55);
          font-size: 0.875rem;
          font-weight: 500;
          transition: all 0.2s;
          margin-bottom: 4px;
          border: none;
          background: none;
          width: 100%;
          text-align: left;
        }
        .nav-item:hover { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.85); }
        .nav-item.active { background: rgba(82,183,136,0.15); color: var(--green-light); font-weight: 700; }
        .admin-main {
          flex: 1;
          padding: 40px;
          overflow-y: auto;
        }
        .section-card {
          background: var(--dark-2);
          border-radius: 12px;
          padding: 32px;
          border: 1px solid rgba(255,255,255,0.06);
          max-width: 680px;
        }
        .section-title {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--white);
          margin-bottom: 6px;
        }
        .section-desc {
          color: rgba(255,255,255,0.4);
          font-size: 0.85rem;
          margin-bottom: 28px;
          line-height: 1.5;
        }
        .save-bar {
          position: fixed;
          bottom: 32px;
          right: 32px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .save-btn {
          padding: 12px 28px;
          background: var(--green);
          color: white;
          border: none;
          border-radius: 8px;
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: 0 4px 16px rgba(45,106,79,0.4);
        }
        .save-btn:hover:not(:disabled) { background: var(--green-mid); transform: translateY(-1px); }
        .save-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .saved-badge {
          background: rgba(82,183,136,0.2);
          border: 1px solid var(--green-light);
          color: var(--green-light);
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 600;
        }
        .hours-row {
          display: grid;
          grid-template-columns: 110px 44px 1fr;
          align-items: center;
          gap: 16px;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .hours-day {
          color: rgba(255,255,255,0.7);
          font-size: 0.875rem;
          font-weight: 600;
          text-transform: capitalize;
        }
        .hours-times {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .hours-times input[type=time] {
          padding: 8px 10px;
          background: rgba(255,255,255,0.07);
          border: 2px solid rgba(255,255,255,0.1);
          border-radius: 6px;
          color: white;
          font-size: 0.875rem;
          outline: none;
          width: 100px;
        }
        .hours-note-input {
          padding: 8px 10px;
          background: rgba(255,255,255,0.07);
          border: 2px solid rgba(255,255,255,0.1);
          border-radius: 6px;
          color: white;
          font-size: 0.875rem;
          outline: none;
          width: 160px;
        }
        .divider {
          height: 1px;
          background: rgba(255,255,255,0.06);
          margin: 24px 0;
        }
        @media (max-width: 768px) {
          .admin-sidebar { display: none; }
          .admin-main { padding: 24px 16px; }
        }
      `}</style>

      {/* Header */}
      <div className="admin-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <img src={LOGO} alt="MSR" style={{ height: 36 }} />
          <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem' }}>/ Admin</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <a href="/" target="_blank" rel="noopener noreferrer" style={{
            color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 6
          }}>
            View site ↗
          </a>
          <button onClick={logout} style={{
            background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.6)', padding: '7px 16px', borderRadius: 7,
            fontSize: '0.8rem', cursor: 'pointer',
          }}>
            Sign Out
          </button>
        </div>
      </div>

      <div className="admin-layout">
        {/* Sidebar */}
        <nav className="admin-sidebar">
          <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12, padding: '0 14px' }}>
            Settings
          </p>
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item${activeSection === item.id ? ' active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Main */}
        <main className="admin-main">

          {/* WhatsApp Widget */}
          {activeSection === 'whatsapp' && (
            <div className="section-card">
              <h2 className="section-title">WhatsApp Widget</h2>
              <p className="section-desc">
                Configure the floating WhatsApp button that appears on all pages of your website.
              </p>

              <Field label="Show Widget on Website">
                <Toggle
                  checked={wa.enabled ?? true}
                  onChange={v => set('whatsapp.enabled', v)}
                  label="Display the WhatsApp button"
                />
              </Field>

              <div className="divider" />

              <Field
                label="WhatsApp Number"
                helper="Include country code without +. For UK: 07375759846 → 447375759846"
              >
                <Input
                  type="text"
                  value={wa.number || ''}
                  onChange={e => set('whatsapp.number', e.target.value)}
                  placeholder="447375759846"
                />
              </Field>

              <Field label="Button Position">
                <Select
                  value={wa.position || 'bottom-right'}
                  onChange={e => set('whatsapp.position', e.target.value)}
                >
                  <option value="bottom-right">Bottom Right</option>
                  <option value="bottom-left">Bottom Left</option>
                </Select>
              </Field>

              <Field label="Tooltip Text">
                <Input
                  type="text"
                  value={wa.tooltipText || ''}
                  onChange={e => set('whatsapp.tooltipText', e.target.value)}
                  placeholder="Get a free quote on WhatsApp"
                />
              </Field>

              <div className="divider" />

              <Field
                label="Pre-filled Message"
                helper="This message is pre-loaded when a customer opens the WhatsApp chat."
              >
                <Textarea
                  value={wa.prefilledMessage || ''}
                  onChange={e => set('whatsapp.prefilledMessage', e.target.value)}
                  placeholder="Hi, I'd like to get a quote for a repair."
                />
              </Field>

              <Field label="Show Button Outside Business Hours">
                <Toggle
                  checked={wa.showOutsideHours ?? true}
                  onChange={v => set('whatsapp.showOutsideHours', v)}
                  label="Still show the button when you're closed"
                />
              </Field>

              {wa.showOutsideHours && (
                <Field
                  label="Out-of-Hours Message"
                  helper="Shown when the button is clicked outside your opening hours."
                >
                  <Textarea
                    value={wa.outOfHoursMessage || ''}
                    onChange={e => set('whatsapp.outOfHoursMessage', e.target.value)}
                    placeholder="Hi! We're currently closed but leave us a message and we'll get back to you!"
                  />
                </Field>
              )}

              {/* Live preview */}
              <div style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 10,
                padding: 20,
                marginTop: 8,
              }}>
                <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
                  WhatsApp Link Preview
                </p>
                <code style={{
                  display: 'block',
                  background: 'rgba(0,0,0,0.3)',
                  padding: '10px 14px',
                  borderRadius: 6,
                  color: 'var(--green-light)',
                  fontSize: '0.75rem',
                  wordBreak: 'break-all',
                  lineHeight: 1.6,
                }}>
                  {`https://wa.me/${wa.number || '447375759846'}?text=${encodeURIComponent(wa.prefilledMessage || '')}`}
                </code>
              </div>
            </div>
          )}

          {/* Business Info */}
          {activeSection === 'business' && (
            <div className="section-card">
              <h2 className="section-title">Business Information</h2>
              <p className="section-desc">
                These details appear in the footer, contact page and anywhere your business information is displayed.
              </p>

              <Field label="Business Name">
                <Input
                  type="text"
                  value={biz.name || ''}
                  onChange={e => set('business.name', e.target.value)}
                  placeholder="Midland Smart Repairs"
                />
              </Field>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <Field label="Primary Phone">
                  <Input
                    type="tel"
                    value={biz.phone || ''}
                    onChange={e => set('business.phone', e.target.value)}
                    placeholder="07375759846"
                  />
                </Field>
                <Field label="Secondary Phone">
                  <Input
                    type="tel"
                    value={biz.altPhone || ''}
                    onChange={e => set('business.altPhone', e.target.value)}
                    placeholder="07881502266"
                  />
                </Field>
              </div>

              <Field label="Email Address">
                <Input
                  type="email"
                  value={biz.email || ''}
                  onChange={e => set('business.email', e.target.value)}
                  placeholder="info@midlandsmartrepairs.co.uk"
                />
              </Field>

              <Field
                label="Service Area"
                helper="Shown in the footer and about page."
              >
                <Input
                  type="text"
                  value={biz.serviceArea || ''}
                  onChange={e => set('business.serviceArea', e.target.value)}
                  placeholder="Birmingham, Wolverhampton & the West Midlands"
                />
              </Field>
            </div>
          )}

          {/* Social Links */}
          {activeSection === 'social' && (
            <div className="section-card">
              <h2 className="section-title">Social Media Links</h2>
              <p className="section-desc">
                Links shown in the footer and header of your website.
              </p>

              <Field label="Instagram URL">
                <Input
                  type="url"
                  value={social.instagram || ''}
                  onChange={e => set('social.instagram', e.target.value)}
                  placeholder="https://www.instagram.com/midlandsmart_repairs"
                />
              </Field>

              <Field label="Facebook URL">
                <Input
                  type="url"
                  value={social.facebook || ''}
                  onChange={e => set('social.facebook', e.target.value)}
                  placeholder="https://www.facebook.com/midlandsmartrepairs/"
                />
              </Field>
            </div>
          )}

          {/* Hours */}
          {activeSection === 'hours' && (
            <div className="section-card">
              <h2 className="section-title">Opening Hours</h2>
              <p className="section-desc">
                Shown in the footer and contact page. The WhatsApp button can also show a different message outside these hours.
              </p>

              {DAYS.map(day => {
                const h = hours[day] || { open: false, from: '', to: '', note: '' };
                return (
                  <div key={day} className="hours-row">
                    <span className="hours-day">{day}</span>
                    <Toggle
                      checked={h.open}
                      onChange={v => setHour(day, 'open', v)}
                    />
                    <div className="hours-times">
                      {h.open ? (
                        <>
                          <input
                            type="time"
                            value={h.from || ''}
                            onChange={e => setHour(day, 'from', e.target.value)}
                          />
                          <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>to</span>
                          <input
                            type="time"
                            value={h.to || ''}
                            onChange={e => setHour(day, 'to', e.target.value)}
                          />
                        </>
                      ) : (
                        <input
                          className="hours-note-input"
                          type="text"
                          value={h.note || ''}
                          onChange={e => setHour(day, 'note', e.target.value)}
                          placeholder="Closed / Appointment Only"
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {error && (
            <div style={{
              background: 'rgba(220,38,38,0.15)',
              border: '1px solid rgba(220,38,38,0.4)',
              color: '#fca5a5',
              padding: '12px 16px',
              borderRadius: 8,
              fontSize: '0.875rem',
              marginTop: 16,
              maxWidth: 680,
            }}>
              ⚠ {error}
            </div>
          )}
        </main>
      </div>

      {/* Save Bar */}
      <div className="save-bar">
        {saved && <span className="saved-badge">✓ Changes saved</span>}
        <button className="save-btn" onClick={save} disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
