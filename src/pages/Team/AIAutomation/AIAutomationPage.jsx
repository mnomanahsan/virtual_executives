import { useNavigate } from 'react-router-dom';
import './AIAutomationPage.css';

const services = [
  {
    id: 'llm',
    icon: '🧠',
    title: 'LLM Integration',
    desc: 'Customizing and deploying large language models tailored to your proprietary data, ensuring secure and high-performance intelligence at scale.',
    hasImage: true,
  },
  {
    id: 'workflow',
    icon: '✨',
    title: 'Workflow Automation',
    desc: 'Connecting disparate systems into a unified, autonomous engine that eliminates manual friction.',
    points: ['Zero-touch data entry', 'Automated reporting'],
  },
  {
    id: 'chatbots',
    icon: '💬',
    title: 'Custom Chatbots',
    desc: 'Natural language interfaces that handle complex inquiries with the nuance of your brand\'s voice.',
  },
  {
    id: 'agents',
    icon: '🤖',
    title: 'AI Agents',
    desc: 'Autonomous agents that don\'t just answer questions—they perform tasks, research, and execute decisions based on your logic.',
    badge: 'AUTONOMOUS SYSTEMS',
  },
];

const experts = [
  {
    name: 'Dr. Alan T.',
    role: 'AI Lead',
    desc: 'Former Senior Researcher at DeepMind, specializing in LLM optimization and agentic reasoning.',
    img: '/teamimages/Male1.jpeg',
  },
  {
    name: 'Sophia M.',
    role: 'Automation Engineer',
    desc: 'Architect of cross-platform connectivity, Sophia bridges the gap between legacy systems and modern APIs.',
    img: '/teamimages/fem1.jpeg',
  },
  {
    name: 'Kevin J.',
    role: 'ML Ops',
    desc: 'Ensuring model reliability and deployment speed, Kevin scales intelligence from prototype to production.',
    img: '/teamimages/Male2.jpeg',
  },
];

const technologies = ['OpenAI', 'LangChain', 'Zapier', 'Python'];

export default function AIAutomationPage() {
  const navigate = useNavigate();

  return (
    <div className="ai-page">

      {/* ── Hero ── */}
      <section className="ai-hero">
        <p className="ai-hero__breadcrumb">
          <span onClick={() => navigate('/')} className="ai-bc-link">Home</span>
          {' › '}
          <span onClick={() => navigate('/team')} className="ai-bc-link">Team</span>
          {' › '}
          <span>AI & Automation</span>
        </p>
        <div className="ai-hero__banner">
          <h1 className="ai-hero__title">AI &amp; Automation Team</h1>
          <p className="ai-hero__sub">
            AI engineers building smart tools, chatbots, and automation workflows
            to scale your operational excellence.
          </p>
        </div>
      </section>

      {/* ── Specialized AI Services ── */}
      <section className="ai-services">
        <p className="ai-services__eyebrow">OUR CAPABILITIES</p>
        <h2 className="ai-section-title">Specialized AI Services</h2>

        <div className="ai-services__grid">
          {/* LLM Integration — large with image */}
          <div className="ai-service-card ai-service-card--large">
            <div className="ai-service-card__icon ai-service-card__icon--blue">{services[0].icon}</div>
            <h3 className="ai-service-card__title">{services[0].title}</h3>
            <p className="ai-service-card__desc">{services[0].desc}</p>
            <div className="ai-service-card__visual">
              <div className="ai-service-card__neural" />
              <img src="/teamimages/AI_automationPage.jpg" alt="LLM Integration" className="ai-service-card__img" />
            </div>
          </div>

          {/* Workflow Automation — featured purple */}
          <div className="ai-service-card ai-service-card--featured">
            <div className="ai-service-card__icon ai-service-card__icon--white">{services[1].icon}</div>
            <h3 className="ai-service-card__title ai-service-card__title--white">{services[1].title}</h3>
            <p className="ai-service-card__desc ai-service-card__desc--white">{services[1].desc}</p>
            <div className="ai-service-card__points">
              {services[1].points.map((p) => (
                <div key={p} className="ai-check-item">
                  <span className="ai-check">✓</span> {p}
                </div>
              ))}
            </div>
          </div>

          {/* Custom Chatbots */}
          <div className="ai-service-card">
            <div className="ai-service-card__icon ai-service-card__icon--blue">{services[2].icon}</div>
            <h3 className="ai-service-card__title">{services[2].title}</h3>
            <p className="ai-service-card__desc">{services[2].desc}</p>
          </div>

          {/* AI Agents — with badge */}
          <div className="ai-service-card ai-service-card--badge">
            <div className="ai-service-card__icon ai-service-card__icon--blue">{services[3].icon}</div>
            <h3 className="ai-service-card__title">{services[3].title}</h3>
            <p className="ai-service-card__desc">{services[3].desc}</p>
            <span className="ai-system-badge">{services[3].badge}</span>
          </div>
        </div>
      </section>

      {/* ── Meet the Experts ── */}
      <section className="ai-experts">
        <h2 className="ai-section-title ai-section-title--center">Meet the Experts</h2>
        <p className="ai-experts__sub">
          The architects behind the invisible infrastructure that powers modern business.
        </p>

        <div className="ai-experts__grid">
          {experts.map((e, i) => (
            <div key={e.name} className="ai-expert-card">
              <div className="ai-expert-card__photo">

                <span className="ai-expert-card__tag">
                  {i === 0 ? 'AI Lead' : i === 1 ? 'Automation Engineer' : 'ML Ops'}
                </span>

                <div className="ai-expert-card__avatar">
                  <img
                    src={e.img}
                    alt={e.name}
                    className="ai-expert-card__img"
                  />
                </div>


              </div>
              <div className="ai-expert-card__info">
                <h3 className="ai-expert-card__name">{e.name}</h3>
                <p className="ai-expert-card__desc">{e.desc}</p>
                <div className="ai-expert-card__icons">
                  <span className="ai-expert-icon">@</span>
                  <span className="ai-expert-icon">in</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section >

      {/* ── Core Technologies ── */}
      <section section className="ai-tech" >
        <p className="ai-tech__eyebrow">CORE TECHNOLOGIES</p>
        <div className="ai-tech__list">
          {technologies.map((t) => (
            <div key={t} className="ai-tech__item">
              <div className="ai-tech__item-icon">◈</div>
              <span className="ai-tech__item-label">{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Case Study ── */}
      < section className="ai-case" >
        <div className="ai-case__inner">
          <div className="ai-case__content">
            <span className="ai-case__tag">CASE STUDY</span>
            <h2 className="ai-case__title">
              Automating Customer Support for SaaS Platform
            </h2>
            <p className="ai-case__desc">
              We reduced ticket response times by 84% using a custom-tuned
              LLM agent that integrates directly with Zendesk and Slack.
            </p>
            <div className="ai-case__stats">
              <div className="ai-case__stat">
                <span className="ai-case__stat-val">-84%</span>
                <span className="ai-case__stat-label">Response Time</span>
              </div>
              <div className="ai-case__stat">
                <span className="ai-case__stat-val">+120k</span>
                <span className="ai-case__stat-label">Saved Annually</span>
              </div>
            </div>
            <button className="ai-case__link">View Full Story →</button>
          </div>
          <div className="ai-case__image">
            <div className="ai-case__image-placeholder">
              <div className="ai-case__chart" />
            </div>
          </div>
        </div>
      </ section>

      {/* ── CTA ── */}
      <section section className="ai-cta" >
        <h2 className="ai-cta__title">Ready to work smarter?</h2>
        <p className="ai-cta__sub">
          Schedule a discovery call with our AI Architects to audit your current workflows.
        </p>
        <button className="ai-btn-primary" onClick={() => navigate('/contact')}>
          Automate Your Workflow
        </button>
      </section>

    </div >
  );
}
