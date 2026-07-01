import { useNavigate } from 'react-router-dom';
import './MarketingPage.css';

const services = [
  {
    icon: '🔍',
    title: 'SEO & SEM',
    desc: 'Dominate search results with a dual-engine approach blending technical SEO with high-intent paid campaigns.',
    tags: ['Technical Audits', 'Keyword Mastery', 'PPC Optimization'],
  },
  {
    icon: '🎯',
    title: 'Performance Ads',
    desc: 'Precision-targeted campaigns designed for immediate ROI and scalable growth across all major digital channels.',
    tags: ['Meta Ads', 'Google Ads', 'Retargeting'],
  },
  {
    icon: '📲',
    title: 'Social Media Marketing',
    desc: 'Data-driven engagement strategies that turn followers into brand advocates and communities into revenue.',
    tags: ['Content Calendar', 'Community Management', 'Analytics'],
  },
  {
    icon: '✍️',
    title: 'Content Strategy',
    desc: 'The invisible architecture of your brand voice — content ecosystems that educate, entertain, and convert.',
    tags: ['Copywriting', 'Brand Voice', 'SEO Content'],
  },
];

const experts = [
  {
    name: 'Sarah P.',
    role: 'Head of Marketing',
    desc: 'Architecting global growth strategies for Fortune 500 tech firms.',
    initials: 'SP',
    color: '#3b5bdb',
    img: '/teamimages/fem1.jpeg',
  },
  {
    name: 'James L.',
    role: 'SEO Specialist',
    desc: 'Mastering search intent to drive millions in organic traffic annually.',
    initials: 'JL',
    color: '#0d9488',
    img: '/teamimages/Male2.jpeg',
  },
  {
    name: 'Emma W.',
    role: 'Ads Manager',
    desc: 'Optimizing complex ad spends for maximum conversion velocity.',
    initials: 'EW',
    color: '#7c3aed',
    img: '/teamimages/fem2.jpeg',
  },
];

const stats = [
  { value: '200%', label: 'Avg. Organic Growth' },
  { value: '3.5x', label: 'Average ROAS' },
  { value: '50+', label: 'Brands Scaled' },
  { value: '12M+', label: 'Monthly Reach' },
];

const tools = ['Google Analytics', 'SEMrush', 'HubSpot', 'Meta Ads'];

export default function MarketingPage() {
  const navigate = useNavigate();

  return (
    <div className="mkt2-page">

      {/* ── Hero ── */}
      <section className="mkt2-hero">
        <div className="mkt2-hero__left">
          <p className="mkt2-hero__breadcrumb">
            <span onClick={() => navigate('/')} className="mkt2-bc-link">Home</span>
            {' › '}
            <span onClick={() => navigate('/team')} className="mkt2-bc-link">Team</span>
            {' › '}
            <span>Marketing</span>
          </p>
          <span className="mkt2-hero__eyebrow">GROWTH ARCHITECTS</span>
          <h1 className="mkt2-hero__title">
            We Don't Just Run Ads.<br />
            <span className="mkt2-hero__accent">We Build Growth Engines.</span>
          </h1>
          <p className="mkt2-hero__sub">
            Data-backed strategists driving visibility, engagement, and revenue
            through creative precision and relentless optimization.
          </p>
          <div className="mkt2-hero__actions">
            <button className="mkt2-btn-primary" onClick={() => navigate('/contact')}>
              Start Your Growth Journey
            </button>
            <button className="mkt2-btn-outline">View Methodology</button>
          </div>

          {/* Mini stats */}
          <div className="mkt2-hero__stats">
            {stats.map((s) => (
              <div key={s.label} className="mkt2-hero__stat">
                <span className="mkt2-hero__stat-val">{s.value}</span>
                <span className="mkt2-hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mkt2-hero__right">
          <div className="mkt2-hero__image-wrap">
            <img
              src="/teamimages/marketing.jpeg"
              alt="Marketing Team"
              className="mkt2-hero__img"
            />
            <div className="mkt2-hero__image-overlay" />
            {/* Floating badge */}
            <div className="mkt2-hero__float-card">
              <span className="mkt2-hero__float-icon">📈</span>
              <div>
                <p className="mkt2-hero__float-val">+200%</p>
                <p className="mkt2-hero__float-label">Organic Growth</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="mkt2-services">
        <div className="mkt2-services__header">
          <span className="mkt2-eyebrow">WHAT WE DO</span>
          <h2 className="mkt2-section-title">Specialized Services</h2>
          <p className="mkt2-section-sub">Every channel. Every funnel stage. Fully optimized.</p>
        </div>

        <div className="mkt2-services__grid">
          {services.map((s) => (
            <div key={s.title} className="mkt2-service-card">
              <div className="mkt2-service-card__icon">{s.icon}</div>
              <h3 className="mkt2-service-card__title">{s.title}</h3>
              <p className="mkt2-service-card__desc">{s.desc}</p>
              <div className="mkt2-service-card__tags">
                {s.tags.map((t) => (
                  <span key={t} className="mkt2-tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Experts ── */}
      <section className="mkt2-experts">
        <div className="mkt2-experts__header">
          <span className="mkt2-eyebrow">THE TEAM</span>
          <h2 className="mkt2-section-title">Meet the Experts</h2>
          <p className="mkt2-section-sub">
            A collective of specialists dedicated to the art and science of market expansion.
          </p>
        </div>

        <div className="mkt2-experts__grid">
          {experts.map((e) => (
            <div key={e.name} className="mkt2-expert-card">
              <div className="mkt2-expert-card__avatar-wrap">
                <div
                  className="mkt2-expert-card__avatar"
                  style={{ background: `linear-gradient(135deg, ${e.color}33, ${e.color}88)` }}
                >
                  {e.img ? (
                    <img
                      src={e.img}
                      alt={e.name}
                      className="mkt2-expert-card__photo"
                    />
                  ) : (
                    <span className="mkt2-expert-card__initials">
                      {e.initials}
                    </span>
                  )}
                </div>
                <div className="mkt2-expert-card__ring" style={{ borderColor: e.color }} />
              </div>
              <h3 className="mkt2-expert-card__name">{e.name}</h3>
              <p className="mkt2-expert-card__role" style={{ color: e.color }}>{e.role}</p>
              <p className="mkt2-expert-card__desc">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Tools ── */}
      <section className="mkt2-tools">
        <p className="mkt2-tools__eyebrow">OUR TECHNICAL ARSENAL</p>
        <div className="mkt2-tools__list">
          {tools.map((t) => (
            <div key={t} className="mkt2-tools__item">
              <span className="mkt2-tools__dot">◈</span>
              <span>{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Case Study ── */}
      <section className="mkt2-case">
        <div className="mkt2-case__inner">
          <div className="mkt2-case__content">
            <span className="mkt2-case__tag">FEATURED CASE STUDY</span>
            <h2 className="mkt2-case__title">200% Organic Growth for E-commerce App</h2>
            <p className="mkt2-case__desc">
              By restructuring their technical foundation and pivoting to a content-led
              growth model, we transformed a stagnant brand into a market leader within 12 months.
            </p>
            <div className="mkt2-case__stats">
              <div className="mkt2-case__stat">
                <span className="mkt2-case__stat-val">+200%</span>
                <span className="mkt2-case__stat-label">Organic Traffic</span>
              </div>
              <div className="mkt2-case__stat">
                <span className="mkt2-case__stat-val">-45%</span>
                <span className="mkt2-case__stat-label">Acquisition Cost</span>
              </div>
            </div>
          </div>
          <div className="mkt2-case__visual">
            <img
              src="/teamimages/dashboard.jpeg"
              alt="Marketing case study"
              className="mkt2-case__img"
            />
            <div className="mkt2-case__visual-overlay" />
            <div className="mkt2-case__chart-badge">
              <span className="mkt2-case__chart-arrow">↗</span>
              <span className="mkt2-case__chart-text">Growth Trajectory</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mkt2-cta">
        <div className="mkt2-cta__inner">
          <h2 className="mkt2-cta__title">Ready to Scale?</h2>
          <p className="mkt2-cta__sub">
            Connect with our marketing architects to build a custom roadmap for your next phase of growth.
          </p>
          <div className="mkt2-cta__actions">
            <button className="mkt2-btn-white" onClick={() => navigate('/contact')}>
              Start Your Growth Journey
            </button>
            <button className="mkt2-btn-ghost">View Methodology</button>
          </div>
        </div>
      </section>

    </div>
  );
}