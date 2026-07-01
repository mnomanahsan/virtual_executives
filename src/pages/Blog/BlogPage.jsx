import { useState } from "react";
import "./BlogPage.css";

// ─── Data ────────────────────────────────────────────────────────────────────

const CATEGORIES = [
  "All",
  "Development",
  "Design",
  "Marketing",
  "AI & Automation",
  "Business Ops",
  "Remote Work",
];
const IMAGES = {
  featured: "/image/featured.jpeg",
  blog1: "/image/blog1.jpeg",
  blog2: "/image/blog2.jpeg",
  blog3: "/image/blog3.jpeg",
  blog4: "/image/blog4.jpeg",
  blog5: "/image/blog5.jpeg",
  blog6: "/image/blog6.jpeg",
  blog7: "/image/blog7.jpeg",
  blog8: "/image/blog8.jpeg",
  blog9: "/image/blog9.jpeg",
};

const FEATURED = {
  image:
    IMAGES.featured,
  author: "Virtual Executives Team",
  date: "June 15, 2026",
  readTime: "8 min read",
  title: "How to Build a Scalable SaaS Product in 2026",
  excerpt:
    "A step-by-step guide to planning, building and launching a SaaS product that grows with your business. Learn how to leverage executive-level strategy and virtual talent to outpace the competition.",
};

const POSTS = [
  {
    id: 1,
    image: IMAGES.blog1,
    category: "AI & Automation",
    catColor: "#F59E0B",
    date: "May 20, 2026",
    readTime: "6 min read",
    title: "The Future of AI in Executive Decision Making",
    excerpt: "Discover how modern leaders are utilizing generative AI to automate reporting and drive faster strategic pivots.",
  },
  {
    id: 2,
    image: IMAGES.blog2,
    category: "Remote Work",
    catColor: "#8B5CF6",
    date: "May 12, 2026",
    readTime: "5 min read",
    title: "Mastering Asynchronous Leadership",
    excerpt: "How to lead high-performing global teams without endless Zoom meetings and time-zone friction.",
  },
  {
    id: 3,
    image: IMAGES.blog3,
    category: "Marketing",
    catColor: "#10B981",
    date: "May 05, 2026",
    readTime: "7 min read",
    title: "Performance Marketing for B2B Tech",
    excerpt: "Scaling your CAC while maintaining high-quality lead flow through algorithmic optimization.",
  },
  {
    id: 4,
    image: IMAGES.blog4,
    category: "Business Ops",
    catColor: "#EF4444",
    date: "April 28, 2026",
    readTime: "9 min read",
    title: "Optimizing Your Fractional C-Suite",
    excerpt: "A guide to integrating part-time executive leadership into your full-time core team dynamics.",
  },
  {
    id: 5,
    image: IMAGES.blog5,
    category: "Design",
    catColor: "#0051d5",
    date: "April 15, 2026",
    readTime: "4 min read",
    title: "Design Sprints for Virtual Teams",
    excerpt: "How to condense months of product work into five days using collaborative digital whiteboarding tools.",
  },
  {
    id: 6,
    image: IMAGES.blog6,
    category: "Development",
    catColor: "#1e3a8a",
    date: "April 02, 2026",
    readTime: "10 min read",
    title: "Security-First Cloud Infrastructure",
    excerpt: "Why your startup needs an enterprise-grade security posture from day one of development.",
  },
  {
    id: 7,
    image: IMAGES.blog7,
    category: "Remote Work",
    catColor: "#8B5CF6",
    date: "March 25, 2026",
    readTime: "6 min read",
    title: "Building Culture in a Virtual Environment",
    excerpt: "Practical strategies for fostering connection and loyalty without a physical office space.",
  },
  {
    id: 8,
    image: IMAGES.blog8,
    category: "AI & Automation",
    catColor: "#F59E0B",
    date: "March 18, 2026",
    readTime: "8 min read",
    title: "AI-Driven Content Workflows",
    excerpt: "How marketing departments are using AI agents to research, draft, and optimize multi-channel content.",
  },
  {
    id: 9,
    image: IMAGES.blog9,
    category: "Business Ops",
    catColor: "#EF4444",
    date: "March 10, 2026",
    readTime: "12 min read",
    title: "Exit Strategies for Tech Founders",
    excerpt: "Preparing your operations and financial reporting for a successful M&A process in the virtual era.",
  },
];

// ─── SVG Icons ───────────────────────────────────────────────────────────────

const IconArrow = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const IconCalendar = () => (
  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path strokeLinecap="round" d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

const IconClock = () => (
  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" />
    <path strokeLinecap="round" d="M12 7v5l3 3" />
  </svg>
);

const IconPerson = () => (
  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <circle cx="12" cy="8" r="4" />
    <path strokeLinecap="round" d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
);

const IconSearch = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8" />
    <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
  </svg>
);

const IconChevronLeft = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
  </svg>
);

const IconChevronRight = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
  </svg>
);

// ─── Component ───────────────────────────────────────────────────────────────

export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [email, setEmail] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = POSTS.filter((post) => {
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const showFeatured = activeCategory === "All" && !searchQuery;

  return (
    <div className="blogs-page">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero-section">
        <div className="hero-inner">
          {/* Breadcrumb */}
          <ol className="breadcrumb">
            <li><a href="/">Home</a></li>
            <li>
              <svg className="breadcrumb-chevron" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
              </svg>
            </li>
            <li><span className="breadcrumb-active">Blogs</span></li>
          </ol>

          <h1 className="hero-title">Insights &amp; Resources</h1>
          <p className="hero-subtitle">
            Expert insights, tips, and guides to help you build, manage and scale your digital operations.
          </p>

          {/* Search */}
          <div className="search-wrapper">
            <span className="search-icon"><IconSearch /></span>
            <input
              type="text"
              className="search-input"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            />
          </div>
        </div>
      </section>

      {/* ── Filter Tabs ───────────────────────────────────────── */}
      <nav className="filter-bar">
        <div className="filter-inner">
          <div className="filter-list">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? "filter-btn--active" : "filter-btn--inactive"}`}
                onClick={() => { setActiveCategory(cat); setCurrentPage(1); }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Main Content ──────────────────────────────────────── */}
      <main className="main-content">

        {/* Featured Article — image LEFT, content RIGHT */}
        {showFeatured && (
          <article className="featured-article">
            <div className="featured-grid">

              {/* Left: Image */}
              <div className="featured-image-wrap">
                <img src={FEATURED.image} alt={FEATURED.title} />
                <span className="featured-badge">Featured</span>
              </div>

              {/* Right: Text */}
              <div className="featured-body">
                <div className="featured-meta">
                  <span><IconPerson /> By {FEATURED.author}</span>
                  <span><IconCalendar /> {FEATURED.date}</span>
                </div>
                <h2 className="featured-title">{FEATURED.title}</h2>
                <p className="featured-excerpt">{FEATURED.excerpt}</p>
                <div className="featured-footer">
                  <span className="read-time"><IconClock /> {FEATURED.readTime}</span>
                  <a href="#" className="read-more-link">
                    Read More <IconArrow />
                  </a>
                </div>
              </div>

            </div>
          </article>
        )}

        {/* Blog Grid */}
        {filteredPosts.length > 0 ? (
          <div className="blog-grid">
            {filteredPosts.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="card-image-wrap">
                  <img src={post.image} alt={post.title} />
                  <span
                    className="card-category-badge"
                    style={{ background: post.catColor }}
                  >
                    {post.category}
                  </span>
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <span><IconCalendar /> {post.date}</span>
                    <span className="card-meta-dot">•</span>
                    <span><IconClock /> {post.readTime}</span>
                  </div>
                  <h3 className="card-title">{post.title}</h3>
                  <p className="card-excerpt">{post.excerpt}</p>
                  <a href="#" className="card-read-more">
                    Read More <IconArrow />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No articles found for "{searchQuery}".</p>
            <button onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}>
              Clear filters
            </button>
          </div>
        )}

        {/* Pagination */}
        
{filteredPosts.length > 0 && (
  <div className="pagination">
    <button
      className="page-btn"
      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
      disabled={currentPage === 1}
    >
      <IconChevronLeft />
    </button>

    
    {Array.from({ length: 5 }, (_, i) => {
      const pageNumber = currentPage <= 3 ? i + 1 : currentPage - 2 + i;
      return (
        <button
          key={pageNumber}
          className={`page-btn ${currentPage === pageNumber ? "page-btn--active" : ""}`}
          onClick={() => setCurrentPage(pageNumber)}
        >
          {pageNumber}
        </button>
      );
    })}

    <span className="page-dots">...</span>

    <button
      className="page-btn"
      onClick={() => setCurrentPage((p) => p + 1)}
    >
      <IconChevronRight />
    </button>
  </div>
)}
</main>
    

      {/* ── Newsletter ────────────────────────────────────────── */}
      <section className="newsletter-section">
        <div className="newsletter-inner">
          <h2 className="newsletter-title">Subscribe to Our Newsletter</h2>
          <p className="newsletter-subtitle">
            Get the latest insights, tips, and updates directly in your inbox. No spam, just high-value executive intelligence.
          </p>
          <div className="newsletter-form">
            <input
              type="email"
              className="newsletter-input"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              className="newsletter-btn"
              onClick={() => { if (email) { alert("Subscribed!"); setEmail(""); } }}
            >
              Subscribe <IconArrow />
            </button>
          </div>
          <p className="newsletter-fine">
            By subscribing, you agree to our Privacy Policy and Terms of Service.
          </p>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="cta-section">
        <div className="cta-inner">
          <div className="cta-text">
            <h2 className="cta-title">Have a Project in Mind?</h2>
            <p className="cta-subtitle">
              Let's build the right digital team and execution strategy for you. Our experts are ready to turn your vision into operational reality.
            </p>
          </div>
          <div className="cta-buttons">
            <button className="btn-primary">
              Start Your Project <IconArrow />
            </button>
            <button className="btn-outline">
              Explore Services
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
