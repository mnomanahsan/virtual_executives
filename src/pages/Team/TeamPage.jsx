import { useNavigate } from 'react-router-dom';
import './TeamPage.css';

const divisions = [
  {
    id: 'development',
    icon: '💻',
    title: 'Development Team',
    desc: 'Web/mobile building scalable solutions.',
    tags: ['React', 'Python', 'Flutter'],
    members: 12,
    path: '/team/development',
  },
  {
    id: 'design',
    icon: '🎨',
    title: 'Design Team',
    desc: 'Crafting brands/UI/UX for high growth.',
    tags: ['Figma', 'Adobe', 'Branding'],
    members: 6,
    path: '/team/design',
  },
  {
    id: 'marketing',
    icon: '📈',
    title: 'Marketing Team',
    desc: 'Growth strategists focused on ROI.',
    tags: ['SEO', 'SMM', 'Ads'],
    members: 5,
    path: '/team/marketing',
  },
  {
    id: 'ai-automation',
    icon: '🤖',
    title: 'AI & Automation',
    desc: 'Smart tools and complex chatbots.',
    tags: ['OpenAI', 'LangChain', 'Zapier'],
    members: 4,
    path: '/team/ai-automation',
  },
  {
    id: 'business-ops',
    icon: '⚙️',
    title: 'Business Ops',
    desc: 'Streamlining processes/CRM setups.',
    tags: ['CRM', 'Automation', 'Ops'],
    members: 4,
    path: '/team/business-ops',
  },
  {
    id: 'admin-support',
    icon: '🎧',
    title: 'Admin & Support',
    desc: 'World-class virtual assistants.',
    tags: ['Admin', 'Client Handling'],
    members: 3,
    path: '/team/admin-support',
  },
];

const stats = [
  { value: '15+', label: 'Team Members' },
  { value: '6+', label: 'Countries' },
  { value: '100%', label: 'Remote' },
  { value: '94%', label: 'On-Time Delivery' },
];

const culture = [
  {
    icon: '👥',
    title: 'Collaboration',
    desc: 'Synchronized workflows that transcend physical boundaries.',
  },
  {
    icon: '📈',
    title: 'Growth',
    desc: 'Continuous learning and professional evolution as standard.',
  },
  {
    icon: '⭐',
    title: 'Excellence',
    desc: 'Relentless pursuit of quality in every single deliverable.',
  },
];

export default function TeamPage() {
  const navigate = useNavigate();

  return (
    <div className="team-page">

      {/* ── Hero ── */}
      <section className="team-hero">
        <div className="team-hero__content">
          <p className="team-hero__breadcrumb">Home &rsaquo; Team</p>
          <h1 className="team-hero__heading">
            Meet the Team Behind<br />
            <span className="team-hero__accent">Your Success</span>
          </h1>
          <p className="team-hero__sub">
            Expert professionals across development, design, marketing, AI,
            and operations — all working remotely to deliver excellence.
          </p>
          <button className="team-btn-primary" onClick={() =>  navigate('/contact')}>
            Join Our Team &rarr;
          </button>
        </div>

        <div className="team-hero__image-wrap">
          <div className="team-hero__image-placeholder">
             <img
              src="/teamimages/team-hero.png"
              alt="Our team working together"
              className="team-hero__img"
            />
            <div className="team-hero__silhouettes">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="team-hero__silhouette" />
              ))}
            </div>
          </div>
          <div className="team-hero__badge">
            <span className="team-hero__badge-num">40+</span>
            <span className="team-hero__badge-label">Global Experts</span>
          </div>
        </div>
      </section>

      {/* ── Divisions ── */}
      <section className="team-divisions">
        <div className="team-section-header">
          <h2 className="team-section-title">Our Specialized Divisions</h2>
          <p className="team-section-sub">Domain experts organized to scale your operations.</p>
        </div>

        <div className="team-divisions__grid">
          {divisions.map((div) => (
            <div
              key={div.id}
              className="team-division-card"
              onClick={() => navigate(div.path)}
            >
              <div className="team-division-card__icon">{div.icon}</div>
              <h3 className="team-division-card__title">{div.title}</h3>
              <p className="team-division-card__desc">{div.desc}</p>
              <div className="team-division-card__divider" />
              <div className="team-division-card__tags">
                {div.tags.map((t) => (
                  <span key={t} className="team-tag">{t}</span>
                ))}
              </div>
              <p className="team-division-card__members">{div.members} Members</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats Banner ── */}
      <section className="team-stats">
        {stats.map((s) => (
          <div key={s.label} className="team-stats__item">
            <span className="team-stats__value">{s.value}</span>
            <span className="team-stats__label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* ── Culture ── */}
      <section className="team-culture">
        <div className="team-section-header">
          <h2 className="team-section-title">Our Culture — Remote-First, Results-Driven</h2>
          <p className="team-section-sub">
            We don't just work together; we grow together across borders and time zones.
          </p>
        </div>

        <div className="team-culture__grid">
          {culture.map((c) => (
            <div key={c.title} className="team-culture__card">
              <div className="team-culture__icon">{c.icon}</div>
              <h3 className="team-culture__title">{c.title}</h3>
              <p className="team-culture__desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="team-cta">
        <div className="team-cta__content">
          <h2 className="team-cta__heading">Want to Work With Us?</h2>
          <p className="team-cta__sub">
            We are always looking for visionary talent to join our global network
            of elite professionals.
          </p>
          <div className="team-cta__actions">
            
            <button className="team-btn-primary" onClick={() => navigate('/contact')}>
              Contact Us
            </button>
          </div>
        </div>
        <div className="team-cta__image">
           <img
            src="/teamimages/team-cta.jpg"
            alt="Work with us"
            className="team-cta__img"
          />
        </div>
      </section>

    </div>
  );
}
