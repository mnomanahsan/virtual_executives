import { useNavigate } from 'react-router-dom';
import './BusinessOpsPage.css';

const services = [
  {
    id: 'process',
    icon: '📊',
    title: 'Process Optimization',
    desc: 'We dismantle inefficient workflows and rebuild them with a focus on speed and clarity. Our audit-first approach ensures that every step in your chain adds measurable value to the bottom line.',
    points: ['Workflow Automation Implementation', 'Bottleneck Identification & Removal', 'Standard Operating Procedure (SOP) Development'],
    badge: 'High Impact',
    size: 'large',
  },
  {
    id: 'crm',
    icon: '🗄️',
    title: 'CRM Management',
    desc: 'Mastering the data flow of your customer relationships to drive retention and sales.',
    certifiedOn: ['SALESFORCE', 'HUBSPOT'],
    featured: true,
  },
  {
    id: 'audit',
    icon: '📋',
    title: 'Operational Audit',
    desc: 'Comprehensive deep-dives into your current infrastructure to identify hidden costs and security risks.',
    progress: '60+ Audits Completed in 2024',
  },
  {
    id: 'resource',
    icon: '👤',
    title: 'Resource Planning',
    desc: 'Strategic allocation of talent and tools to ensure your team is never overstretched or underutilized.',
    bar: { label: 'Capacity Optimization', value: 75, valueLabel: '75% Efficiency Lift' },
  },
];

const experts = [
  {
    name: 'Michael R.',
    role: 'Ops Manager',
    desc: '12 years of experience in lean manufacturing and digital transformation.',
    img: '/teamimages/Male1.jpeg',
  },
  {
    name: 'Clara D.',
    role: 'CRM Specialist',
    desc: 'Expert in architectural data design and lifecycle marketing automation.',
    img: '/teamimages/fem1.jpeg',
  },
  {
    name: 'David H.',
    role: 'Process Analyst',
    desc: 'Six Sigma Black Belt specialist focused on large-scale agency scaling.',
    img: '/teamimages/Male2.jpeg',
  },
];

const integrations = ['Salesforce', 'Notion', 'Asana', 'Monday.com'];

export default function BusinessOpsPage() {
  const navigate = useNavigate();

  return (
    <div className="bops-page">

      {/* ── Hero ── */}
      <section className="bops-hero">
        <div className="bops-hero__content">
          <p className="bops-hero__breadcrumb">
            <span onClick={() => navigate('/')} className="bops-bc-link">Home</span>
            {' › '}
            <span onClick={() => navigate('/team')} className="bops-bc-link">Team</span>
            {' › '}
            <span>Business Ops</span>
          </p>
          <span className="bops-hero__eyebrow">THE ENGINE OF GROWTH</span>
          <h1 className="bops-hero__title">Business Operations Team</h1>
          <p className="bops-hero__sub">
            Operations experts streamlining processes, CRM, and admin support.
            We architect the invisible structures that allow your vision to
            scale without friction.
          </p>
        </div>
        <div className="bops-hero__card">
          <div className="bops-hero__icon">⚙️</div>
          <p className="bops-hero__card-label">Efficiency Orchestrated</p>
        </div>
      </section>

      {/* ── Specialized Services ── */}
      <section className="bops-services">
        <div className="bops-services__header">
          <h2 className="bops-section-title">Specialized Services</h2>
          <p className="bops-services__sub">Precision-engineered operational excellence for high-stakes environments.</p>
          <button className="bops-link-btn" onClick={() => navigate('/services')}>
            Explore Methodology →
          </button>
        </div>

        <div className="bops-services__grid">
          {/* Process Optimization — large */}
          <div className="bops-service-card bops-service-card--large">
            <div className="bops-service-card__top">
              <div className="bops-service-card__icon">{services[0].icon}</div>
              <span className="bops-impact-badge">{services[0].badge}</span>
            </div>
            <h3 className="bops-service-card__title">{services[0].title}</h3>
            <p className="bops-service-card__desc">{services[0].desc}</p>
            <div className="bops-service-card__points">
              {services[0].points.map((p) => (
                <div key={p} className="bops-check-item">
                  <span className="bops-check">✓</span> {p}
                </div>
              ))}
            </div>
          </div>

          {/* CRM Management — featured dark */}
          <div className="bops-service-card bops-service-card--featured">
            <div className="bops-service-card__icon bops-service-card__icon--white">{services[1].icon}</div>
            <h3 className="bops-service-card__title bops-service-card__title--white">{services[1].title}</h3>
            <p className="bops-service-card__desc bops-service-card__desc--white">{services[1].desc}</p>
            <div className="bops-service-card__footer">
              <span className="bops-cert-label">CERTIFIED ON</span>
              <div className="bops-cert-list">
                {services[1].certifiedOn.map((c) => (
                  <span key={c} className="bops-cert-badge">{c}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Operational Audit */}
          <div className="bops-service-card">
            <div className="bops-service-card__icon">{services[2].icon}</div>
            <h3 className="bops-service-card__title">{services[2].title}</h3>
            <p className="bops-service-card__desc">{services[2].desc}</p>
            <div className="bops-audit-stat">
              <span className="bops-audit-dot" />
              <span>{services[2].progress}</span>
            </div>
          </div>

          {/* Resource Planning */}
          <div className="bops-service-card">
            <div className="bops-service-card__icon">{services[3].icon}</div>
            <h3 className="bops-service-card__title">{services[3].title}</h3>
            <p className="bops-service-card__desc">{services[3].desc}</p>
            <div className="bops-progress">
              <div className="bops-progress__bar">
                <div className="bops-progress__fill" style={{ width: `${services[3].bar.value}%` }} />
              </div>
              <div className="bops-progress__labels">
                <span>{services[3].bar.label}</span>
                <span>{services[3].bar.valueLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Meet the Experts ── */}
      <section className="bops-experts">
        <h2 className="bops-section-title bops-section-title--center">Meet the Experts</h2>
        <p className="bops-experts__sub">
          Elite operators with backgrounds in Tier 1 consulting and high-growth technology firms.
        </p>

        <div className="bops-experts__grid">
          {experts.map((e) => (
            <div key={e.name} className="bops-expert-card">
              <div className="bops-expert-card__photo">
                <img src={e.img} alt={e.name} className="bops-expert-card__img" />
              </div>
              <h3 className="bops-expert-card__name">{e.name}</h3>
              <p className="bops-expert-card__role">{e.role}</p>
              <p className="bops-expert-card__desc">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Integrations ── */}
      <section className="bops-tech">
        <p className="bops-tech__eyebrow">INTEGRATED WITH YOUR ECOSYSTEM</p>
        <div className="bops-tech__list">
          {integrations.map((t) => (
            <div key={t} className="bops-tech__item">
              <div className="bops-tech__item-icon">◈</div>
              <span className="bops-tech__item-label">{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Case Study ── */}
      <section className="bops-case">
        <div className="bops-case__inner">
          <div className="bops-case__content">
            <span className="bops-case__tag">Case Study</span>
            <h2 className="bops-case__title">Streamlining Operations for Global Agency</h2>
            <p className="bops-case__desc">
              A mid-sized global creative agency was struggling with fragmented
              communication and a 20% project delay rate. Our team audited their
              entire stack, migrated them to a unified CRM/Project management
              hybrid, and automated their client onboarding.
            </p>
            <div className="bops-case__stats">
              <div className="bops-case__stat">
                <span className="bops-case__stat-val">45%</span>
                <span className="bops-case__stat-label">Reduction in Admin Time</span>
              </div>
              <div className="bops-case__stat">
                <span className="bops-case__stat-val">ZERO</span>
                <span className="bops-case__stat-label">Missed Deadlines (Post-Launch)</span>
              </div>
            </div>
            <button className="bops-case__btn">Read Full Impact Report</button>
          </div>
          <div className="bops-case__image">
            <img src="/teamimages/dashboard.jpeg" alt="Business Ops Case Study" className="bops-case__img" />
            <div className="bops-case__live-badge">● LIVE DASHBOARD</div>
            <div className="bops-case__chart-grid">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bops-case__chart-bar" style={{ height: `${30 + (i % 4) * 18}%` }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bops-cta">
        <h2 className="bops-cta__title">Ready to scale without the friction?</h2>
        <p className="bops-cta__sub">
          Let's audit your current processes and build the infrastructure your business deserves.
        </p>
        <div className="bops-cta__actions">

          <button className="bops-btn-outline" onClick={() => navigate('/contact')}>Book Strategy Call</button>
        </div>
      </section>

    </div>
  );
}
