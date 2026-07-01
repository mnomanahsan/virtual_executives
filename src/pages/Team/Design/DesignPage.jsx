import { useNavigate } from 'react-router-dom';
import './DesignPage.css';

const services = [
  {
    id: 'uiux',
    icon: '▦',
    title: 'UI/UX Design',
    desc: 'Architecting intuitive digital journeys through human-centered design, meticulous wireframing, and interactive prototyping that drives user conversion.',
    tags: ['User Research', 'Wireframing', 'A/B Testing'],
    featured: false,
  },
  {
    id: 'branding',
    icon: '✦',
    title: 'Branding',
    desc: 'Developing comprehensive brand identities that resonate with authority and modern elegance across all touchpoints.',
    tags: [],
    featured: true,
  },
  {
    id: 'illustration',
    icon: '✏️',
    title: 'Illustration',
    desc: 'Custom visual assets that tell your brand\'s unique story through sophisticated, minimalist art directions.',
    tags: [],
    featured: false,
  },
  {
    id: 'design-systems',
    icon: '⚙️',
    title: 'Design Systems',
    desc: 'Building scalable, component-based libraries that ensure visual consistency and development efficiency for enterprise platforms.',
    tags: [],
    featured: false,
  },
];

const experts = [
  {
    name: 'Maya J.',
    role: 'Lead Designer',
    roleColor: '#3b5bdb',
    desc: 'Expert in visual storytelling and high-conversion brand strategies.',
    shape: 'circle',
    img: "/teamimages/fem1.jpeg",
  },
  {
    name: 'Liam S.',
    role: 'UI Architect',
    roleColor: '#3b5bdb',
    desc: 'Specialist in complex design systems and scalable interface logic.',
    shape: 'circle',
    img: "/teamimages/Male1.jpeg",
  },
  {
    name: 'Zoe K.',
    role: 'Brand Strategist',
    roleColor: '#3b5bdb',
    desc: 'Focused on establishing authoritative brand voices for emerging startups.',
    shape: 'circle',
    img: "/teamimages/fem2.jpeg",
  },
];

const techStack = ['Figma', 'Adobe CC', 'Sketch', 'Framer'];

export default function DesignPage() {
  const navigate = useNavigate();

  return (
    <div className="design-page">

      {/* ── Hero ── */}
      <section className="design-hero">
        <div className="design-hero__content">
          <p className="design-hero__breadcrumb">
            <span onClick={() => navigate('/')} className="design-bc-link">Home</span>
            {' › '}
            <span onClick={() => navigate('/team')} className="design-bc-link">Team</span>
            {' › '}
            <span>Design</span>
          </p>
          <h1 className="design-hero__title">Design Team</h1>
          <p className="design-hero__sub">
            Creative designers crafting brands, UI/UX, and visual experiences
            that bridge the gap between traditional corporate excellence and
            modern agility.
          </p>
        </div>
        <div className="design-hero__image-wrap">
          <div className="design-hero__image-placeholder">
            <img src='/teamimages/designn_page.jpeg' alt="Team Design" className='design-hero__image-photo' />
            <div className="design-hero__screen" />
          </div>
          <div className="design-hero__badge">
            <span className="design-hero__badge-num">150+</span>
            <span className="design-hero__badge-label">Global Brands Refreshed</span>
          </div>
        </div>
      </section>

      {/* ── Specialized Services ── */}
      <section className="design-services">
        <h2 className="design-section-title design-section-title--center">
          Specialized Services
        </h2>
        <div className="design-services__divider" />

        <div className="design-services__grid">
          {/* UI/UX — large left card */}
          <div className="design-service-card design-service-card--large">
            <div className="design-service-card__icon">{services[0].icon}</div>
            <h3 className="design-service-card__title">{services[0].title}</h3>
            <p className="design-service-card__desc">{services[0].desc}</p>
            <div className="design-service-card__tags">
              {services[0].tags.map((t) => (
                <span key={t} className="design-tag">{t}</span>
              ))}
            </div>
          </div>

          {/* Branding — dark featured card */}
          <div className="design-service-card design-service-card--featured">
            <div className="design-service-card__icon design-service-card__icon--white">
              {services[1].icon}
            </div>
            <h3 className="design-service-card__title design-service-card__title--white">
              {services[1].title}
            </h3>
            <p className="design-service-card__desc design-service-card__desc--white">
              {services[1].desc}
            </p>
          </div>

          {/* Illustration */}
          <div className="design-service-card">
            <div className="design-service-card__icon">{services[2].icon}</div>
            <h3 className="design-service-card__title">{services[2].title}</h3>
            <p className="design-service-card__desc">{services[2].desc}</p>
          </div>

          {/* Design Systems */}
          <div className="design-service-card">
            <div className="design-service-card__icon">{services[3].icon}</div>
            <h3 className="design-service-card__title">{services[3].title}</h3>
            <p className="design-service-card__desc">{services[3].desc}</p>
          </div>
        </div>
      </section>

      {/* ── Meet the Experts ── */}
      <section className="design-experts">
        <div className="design-experts__header">
          <div>
            <h2 className="design-section-title">Meet the Experts</h2>
            <p className="design-experts__sub">
              The invisible architects behind your next breakthrough.
            </p>
          </div>
          <button className="design-link-btn" onClick={() => navigate('/team')}>
            View All Team →
          </button>
        </div>

        <div className="design-experts__grid">
          {experts.map((e) => (
            <div key={e.name} className="design-expert-card">
              <div className="design-expert-card__photo">
                {e.img ? (
                  <img
                    src={e.img}
                    alt={e.name}
                    className="design-expert-card__img"
                  />
                ) : (
                  <div className="design-expert-card__avatar" />
                )}
              </div>
              <h3 className="design-expert-card__name">{e.name}</h3>
              <p className="design-expert-card__role" style={{ color: e.roleColor }}>
                {e.role}
              </p>
              <p className="design-expert-card__desc">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section className="design-tech">
        <p className="design-tech__eyebrow">OUR TECHNOGRAPHIC STACK</p>
        <div className="design-tech__list">
          {techStack.map((t) => (
            <div key={t} className="design-tech__item">
              <div className="design-tech__item-icon">◈</div>
              <span className="design-tech__item-label">{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Case Study ── */}
      <section className="design-case">
        <div className="design-case__inner">
          <div className="design-case__content">
            <span className="design-case__tag">Featured Case Study</span>
            <h2 className="design-case__title">
              Brand Identity Refresh for FinTech Startup
            </h2>
            <p className="design-case__desc">
              How we transformed a legacy banking interface into a fluid,
              user-centric wealth management platform that secured $50M in
              Series B funding.
            </p>
          </div>
          <div className="design-case__image">
            <div className="design-case__image-placeholder" />
            <img src="/teamimages/design_page.jpeg" alt="Case Study" className="design-case__image-photo" />
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="design-cta">
        <h2 className="design-cta__title">Ready to Elevate Your Digital Presence?</h2>
        <p className="design-cta__sub">
          Connect with our design team today to discuss how we can architect
          your next visual masterpiece.
        </p>
        <div className="design-cta__actions">
          <button
            className="design-btn-primary"
            onClick={() => navigate('/contact')}
          >
            Book a Creative Consultation
          </button>
        </div>
      </section>

    </div>
  );
}
