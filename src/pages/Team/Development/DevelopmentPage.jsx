import { useNavigate } from 'react-router-dom';
import './DevelopmentPage.css';

const services = [
  {
    icon: '🖥️',
    title: 'Full-Stack Web',
    desc: 'Architecting robust end-to-end web applications with modern frontend frameworks and scalable backends.',
  },
  {
    icon: '📱',
    title: 'Mobile Apps',
    desc: 'High-performance native and cross-platform mobile experiences for iOS and Android ecosystems.',
  },
  {
    icon: '☁️',
    title: 'Cloud Systems',
    desc: 'Optimized cloud infrastructure management focusing on security, auto-scaling, and cost-efficiency.',
  },
  {
    icon: '🔗',
    title: 'API Design',
    desc: 'Designing seamless integration layers and secure microservices to connect complex enterprise tools.',
  },
];

const experts = [
  {
    name: 'Alex Chen',
    role: 'Lead Architect',
    roleColor: '#3b5bdb',
    tags: ['Node.js', 'Kubernetes', 'Go'],
    img: "/teamimages/Male1.jpeg",
  },
  {
    name: 'Sarah Miller',
    role: 'Senior Frontend Developer',
    roleColor: '#3b5bdb',
    tags: ['React', 'Tailwind CSS', 'TypeScript'],
    img: "/teamimages/fem1.jpeg",
  },
  {
    name: 'Marcus Thorne',
    role: 'Cloud Solutions Engineer',
    roleColor: '#3b5bdb',
    tags: ['AWS', 'Terraform', 'Python'],
    img: "/teamimages/Male2.jpeg",
  },
];

const technologies = [
  { icon: '<>', label: 'React' },
  { icon: '🐍', label: 'Python' },
  { icon: '📱', label: 'Flutter' },
  { icon: 'JS', label: 'Node.js' },
  { icon: '☁️', label: 'AWS' },
];

const caseStudy = {
  tag: 'Case Study',
  title: 'Fintech Platform Scaling',
  desc: 'We rebuilt the core infrastructure for a European fintech giant, improving latency by 45% and enabling a seamless transition to a multi-cloud environment.',
  points: ['99.99% Infrastructure Uptime', 'SOC2 Compliance Standards'],
};

export default function DevelopmentPage() {
  const navigate = useNavigate();

  return (
    <div className="dev-page">

      {/* ── Hero ── */}
      <section className="dev-hero">
        <div className="dev-hero__inner">
          <p className="dev-hero__breadcrumb">
            <span onClick={() => navigate('/')} className="dev-hero__bc-link">Home</span>
            {' › '}
            <span onClick={() => navigate('/team')} className="dev-hero__bc-link">Team</span>
            {' › '}
            <span>Development</span>
          </p>
          <h1 className="dev-hero__title">Development Team</h1>
          <p className="dev-hero__sub">
            Engineering scalable digital solutions for global enterprises. We bridge
            technical complexity with business objectives through elite remote architecture.
          </p>
          <div className="dev-hero__actions">
            <button className="dev-btn-primary" onClick={() => navigate('/contact')}>
              Request a Developer
            </button>
            <button className="dev-btn-outline" onClick={() => navigate('/services')}>
              View Methodology
            </button>
          </div>
        </div>
      </section>

      {/* ── Specialized Services ── */}
      <section className="dev-services">
        <div className="dev-section-eyebrow">EXPERTISE</div>
        <h2 className="dev-section-title">Specialized Services</h2>

        <div className="dev-services__grid">
          {services.map((s) => (
            <div key={s.title} className="dev-service-card">
              <div className="dev-service-card__icon">{s.icon}</div>
              <h3 className="dev-service-card__title">{s.title}</h3>
              <p className="dev-service-card__desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Meet the Experts ── */}
      <section className="dev-experts">
        <div className="dev-section-eyebrow">MEET THE EXPERTS</div>
        <h2 className="dev-section-title dev-section-title--center">
          World-Class Engineers
        </h2>

        <div className="dev-experts__grid">
          {experts.map((e) => (
            <div key={e.name} className="dev-expert-card">
              <div className="dev-expert-card__photo">
                {e.img ? (
                  <img
                    src={e.img}
                    alt={e.name}
                    className="dev-expert-card__img"
                  />
                ) : (
                  <div className="dev-expert-card__photo-placeholder" />
                )}
              </div>
              <div className="dev-expert-card__info">
                <h3 className="dev-expert-card__name">{e.name}</h3>
                <p className="dev-expert-card__role" style={{ color: e.roleColor }}>
                  {e.role}
                </p>
                <div className="dev-expert-card__tags">
                  {e.tags.map((t) => (
                    <span key={t} className="dev-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Core Technologies ── */}
      <section className="dev-tech">
        <p className="dev-tech__eyebrow">OUR CORE TECHNOLOGIES</p>
        <div className="dev-tech__list">
          {technologies.map((t) => (
            <div key={t.label} className="dev-tech__item">
              <div className="dev-tech__item-icon">{t.icon}</div>
              <span className="dev-tech__item-label">{t.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Case Study ── */}
      <section className="dev-case">
        <div className="dev-case__inner">
          <div className="dev-case__content">
            <span className="dev-case__tag">{caseStudy.tag}</span>
            <h2 className="dev-case__title">{caseStudy.title}</h2>
            <p className="dev-case__desc">{caseStudy.desc}</p>
            <ul className="dev-case__points">
              {caseStudy.points.map((p) => (
                <li key={p} className="dev-case__point">
                  <span className="dev-case__check">✓</span> {p}
                </li>
              ))}
            </ul>

          </div>
          <div className="dev-case__image">
            <div className="dev-case__image-placeholder" >
              <img
                src="/teamimages/development.jpeg"
                alt="Fintech Platform Scaling case study"
                className="dev-case__img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="dev-cta">
        <h2 className="dev-cta__title">Ready to Build Your Product?</h2>
        <p className="dev-cta__sub">
          Connect with our lead architects to discuss your technical roadmap
          and resource requirements.
        </p>
        <button className="dev-btn-primary dev-btn-primary--blue" onClick={() => navigate('/contact')}>
          Schedule a Tech Call
        </button>
      </section>

    </div>
  );
}
