import { useNavigate } from 'react-router-dom';
import './AdminSupportPage.css';

const services = [
  {
    id: 'exec-support',
    icon: '🛡️',
    title: 'Executive Support',
    desc: 'Full-scale strategic administrative partnership, including travel arrangements, confidential briefings, and project oversight.',
    points: ['Travel Logistics', 'Strategic Briefings', 'Project Oversight', 'High-Level Liaison'],
    size: 'large',
  },
  {
    id: 'inbox',
    icon: '✉️',
    title: 'Inbox Management',
    desc: 'Achieving Inbox Zero through disciplined triage, draft responses, and critical escalation protocols.',
    progress: { label: 'Efficiency Rating', value: 96 },
  },
  {
    id: 'calendar',
    icon: '📅',
    title: 'Calendar Coordination',
    desc: 'Precision scheduling across multiple time zones, protecting your deep-work hours and priority meetings.',
  },
  {
    id: 'customer',
    icon: '🎧',
    title: 'Customer Care',
    desc: 'White-glove client success and support, ensuring every touchpoint reflects your brand\'s elite standard of excellence.',
    hasImage: true,
  },
];

const experts = [
  {
    name: 'Rachel G.',
    role: 'Senior VA',
    desc: 'Specializing in multi-jurisdictional travel and complex project coordination for Fortune 500 CEOs.',
    img: '/teamimages/fem1.jpeg',
  },
  {
    name: 'Tom B.',
    role: 'Client Success',
    desc: 'Expert in CRM architecture and high-touch relationship management for boutique law firms.',
    img: '/teamimages/Male1.jpeg',
  },
  {
    name: 'Lily A.',
    role: 'Admin Lead',
    desc: 'Workflow automation specialist with a focus on scaling administrative operations for rapid-growth tech teams.',
    img: '/teamimages/fem2.jpeg',
  },
];

const tools = ['Google Workspace', 'Slack', 'Zendesk', 'Calendly'];

export default function AdminSupportPage() {
  const navigate = useNavigate();

  return (
    <div className="admin-page">

      {/* ── Hero ── */}
      <section className="admin-hero">
        <p className="admin-hero__breadcrumb">
          <span onClick={() => navigate('/')} className="admin-bc-link">Home</span>
          {' › '}
          <span onClick={() => navigate('/team')} className="admin-bc-link">Team</span>
          {' › '}
          <span>Admin & Support</span>
        </p>
        <h1 className="admin-hero__title">Admin &amp; Client Support Team</h1>
        <p className="admin-hero__sub">
          Professional virtual assistants managing clients, inboxes, and
          scheduling with high-end corporate precision.
        </p>
      </section>

      {/* ── Specialized Services ── */}
      <section className="admin-services">
        <h2 className="admin-section-title">Specialized Services</h2>
        <p className="admin-services__sub">Comprehensive support architectures tailored for high-level executives.</p>

        <div className="admin-services__grid">
          {/* Executive Support — large */}
          <div className="admin-service-card admin-service-card--large">
            <div className="admin-service-card__icon">{services[0].icon}</div>
            <h3 className="admin-service-card__title">{services[0].title}</h3>
            <p className="admin-service-card__desc">{services[0].desc}</p>
            <div className="admin-service-card__points">
              {services[0].points.map((p) => (
                <div key={p} className="admin-check-item">
                  <span className="admin-check">✓</span> {p}
                </div>
              ))}
            </div>
          </div>

          {/* Inbox Management */}
          <div className="admin-service-card">
            <div className="admin-service-card__icon">{services[1].icon}</div>
            <h3 className="admin-service-card__title">{services[1].title}</h3>
            <p className="admin-service-card__desc">{services[1].desc}</p>
            <div className="admin-progress">
              <div className="admin-progress__bar">
                <div className="admin-progress__fill" style={{ width: `${services[1].progress.value}%` }} />
              </div>
              <span className="admin-progress__label">{services[1].progress.label}</span>
            </div>
          </div>

          {/* Calendar Coordination */}
          <div className="admin-service-card">
            <div className="admin-service-card__icon">{services[2].icon}</div>
            <h3 className="admin-service-card__title">{services[2].title}</h3>
            <p className="admin-service-card__desc">{services[2].desc}</p>
          </div>

          {/* Customer Care — with image */}
          <div className="admin-service-card admin-service-card--image">
            <div className="admin-service-card__icon">{services[3].icon}</div>
            <h3 className="admin-service-card__title">{services[3].title}</h3>
            <p className="admin-service-card__desc">{services[3].desc}</p>
            <div className="admin-service-card__visual">
              <div className="admin-service-card__visual-glow" />
              <div className="admin-mic-icon">🎙️</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Meet the Experts ── */}
      <section className="admin-experts">
        <h2 className="admin-section-title admin-section-title--center">Meet the Experts</h2>
        <p className="admin-experts__sub">The architects of efficiency behind the scenes.</p>

        <div className="admin-experts__grid">
          {experts.map((e, i) => (
            <div key={e.name} className="admin-expert-card">
              <div className="admin-expert-card__photo">
                <span className={`admin-expert-card__tag admin-expert-card__tag--${i}`}>
                  {e.role}
                </span>
                <img src={e.img} alt={e.name} className="admin-expert-card__img" />
              </div>
              <div className="admin-expert-card__info">
                <h3 className="admin-expert-card__name">{e.name}</h3>
                <p className="admin-expert-card__desc">{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Core Tools ── */}
      <section className="admin-tools">
        <h2 className="admin-tools__title">Core Tools</h2>
        <p className="admin-tools__sub">
          We integrate seamlessly with your existing technology stack using industry-leading platforms.
        </p>
        <div className="admin-tools__list">
          {tools.map((t) => (
            <div key={t} className="admin-tools__item">
              <div className="admin-tools__item-icon">◈</div>
              <span className="admin-tools__item-label">{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Case Study ── */}
      <section className="admin-case">
        <div className="admin-case__inner">
          <div className="admin-case__content">
            <span className="admin-case__tag">CASE STUDY</span>
            <h2 className="admin-case__title">
              Managing 24/7 Support for High-Net-Worth Clients
            </h2>
            <p className="admin-case__desc">
              How our dedicated admin team reduced a global wealth management
              firm's internal email volume by 65% while increasing client
              satisfaction scores from 4.2 to 4.9.
            </p>
            <div className="admin-case__stats">
              <div className="admin-case__stat">
                <span className="admin-case__stat-val">65%</span>
                <span className="admin-case__stat-label">Email Reduction</span>
              </div>
              <div className="admin-case__stat">
                <span className="admin-case__stat-val">24/7</span>
                <span className="admin-case__stat-label">Active Coverage</span>
              </div>
            </div>
          </div>
          <div className="admin-case__image">
            <div className="admin-case__chart-overlay">
              <span className="admin-case__chart-val">28.7%</span>
            </div>
            <div className="admin-case__waveform">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="admin-case__wave-bar" style={{ height: `${20 + Math.abs(Math.sin(i)) * 60}%` }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="admin-cta">
        <h2 className="admin-cta__title">Ready to reclaim your time?</h2>
        <p className="admin-cta__sub">
          Our Admin &amp; Support specialists are ready to integrate with your
          workflow and elevate your executive performance.
        </p>
        <button className="admin-btn-primary" onClick={() => navigate('/contact')}>
          Get Premium Support
        </button>
      </section>

    </div>
  );
}