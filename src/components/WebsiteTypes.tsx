"use client";

import React, { useState, useRef } from "react";

export default function WebsiteTypes() {
  const [activeTab, setActiveTab] = useState(0);
  const touchCoords = useRef({ startX: 0, startY: 0 });

  const handleTabTouchStart = (e: React.TouchEvent) => {
    touchCoords.current.startX = e.changedTouches[0].clientX;
    touchCoords.current.startY = e.changedTouches[0].clientY;
  };

  const handleTabTouchEnd = (e: React.TouchEvent) => {
    const dx = touchCoords.current.startX - e.changedTouches[0].clientX;
    const dy = touchCoords.current.startY - e.changedTouches[0].clientY;

    // Ignore mostly vertical movements (scrolling)
    if (Math.abs(dy) > Math.abs(dx)) return;
    // Ignore micro movements
    if (Math.abs(dx) < 50) return;

    if (dx > 0 && activeTab < 8) {
      setActiveTab(activeTab + 1);
    } else if (dx < 0 && activeTab > 0) {
      setActiveTab(activeTab - 1);
    }
  };

  return (
    <section className="wd-types" id="wd-types">
      <div className="wd-types-inner">
        <div className="wd-types-header">
          <span className="wd-section-label">What We Build</span>
          <h2 className="wd-section-title">Every Type of Website.<br />Built to Perfection.</h2>
          <p className="wd-section-desc" style={{ margin: "0 auto", textAlign: "center" }}>
            From simple landing pages to complex e-commerce ecosystems -- click any category to explore what we build.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="wd-tab-bar-wrap">
          <div className="wd-tab-bar">
            {[
              "E-Commerce",
              "Business",
              "Portfolio",
              "Landing Pages",
              "SaaS / Apps",
              "Restaurant",
              "Real Estate",
              "Blog",
              "Others"
            ].map((name, index) => (
              <button 
                key={index} 
                className={`wd-tab ${activeTab === index ? "active" : ""}`}
                onClick={() => setActiveTab(index)}
              >
                <span className="wd-tab-num">0{index + 1}</span>
                <span className="wd-tab-name">{name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Panels */}
        <div 
          className="wd-tab-panels"
          onTouchStart={handleTabTouchStart}
          onTouchEnd={handleTabTouchEnd}
        >
          {/* 1. E-Commerce */}
          <div className={`wd-tab-panel ${activeTab === 0 ? "active" : ""}`}>
            <div className="wd-panel-text">
              <h3 className="wd-panel-title">E-Commerce Stores</h3>
              <p className="wd-panel-desc">Online stores built to sell. We design and develop high-converting e-commerce experiences with seamless checkout flows, mobile-first layouts, and backend integrations that keep your inventory, orders, and customers in perfect sync. Whether you are selling 10 products or 10,000 -- we build it to scale.</p>
              <div className="wd-panel-tags">
                <span className="wd-type-tag">Shopify</span>
                <span className="wd-type-tag">WooCommerce</span>
                <span className="wd-type-tag">Custom Cart</span>
                <span className="wd-type-tag">Payment Gateways</span>
              </div>
              <a href="#book" className="wd-btn wd-btn--primary">Build My Store</a>
            </div>
            <div className="wd-panel-image">
              <img src="/images/services/ecommerce.png" alt="E-Commerce" loading="lazy" />
            </div>
          </div>

          {/* 2. Business */}
          <div className={`wd-tab-panel ${activeTab === 1 ? "active" : ""}`}>
            <div className="wd-panel-text">
              <h3 className="wd-panel-title">Business &amp; Corporate Websites</h3>
              <p className="wd-panel-desc">Your website is your 24/7 salesperson. We build authoritative, professional business sites that communicate your value instantly, build trust on first visit, and guide prospects toward a decision. Multi-page structures, service showcases, team pages, and contact systems -- all crafted with intention.</p>
              <div className="wd-panel-tags">
                <span className="wd-type-tag">WordPress</span>
                <span className="wd-type-tag">Custom HTML/CSS</span>
                <span className="wd-type-tag">CMS</span>
                <span className="wd-type-tag">SEO-Ready</span>
              </div>
              <a href="#book" className="wd-btn wd-btn--primary">Get a Business Site</a>
            </div>
            <div className="wd-panel-image">
              <img src="/images/services/business.png" alt="Business Website" loading="lazy" />
            </div>
          </div>

          {/* 3. Portfolio */}
          <div className={`wd-tab-panel ${activeTab === 2 ? "active" : ""}`}>
            <div className="wd-panel-text">
              <h3 className="wd-panel-title">Portfolio &amp; Creative Sites</h3>
              <p className="wd-panel-desc">For creatives, freelancers, agencies, and artists who need their work to do the talking. We build visually stunning portfolio sites with gallery systems, case studies, interactive project showcases, and a personal brand identity that sets you apart in every room.</p>
              <div className="wd-panel-tags">
                <span className="wd-type-tag">React</span>
                <span className="wd-type-tag">GSAP Animations</span>
                <span className="wd-type-tag">Gallery Systems</span>
                <span className="wd-type-tag">Custom Design</span>
              </div>
              <a href="#book" className="wd-btn wd-btn--primary">Showcase My Work</a>
            </div>
            <div className="wd-panel-image">
              <img src="https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800&auto=format&fit=crop" alt="Portfolio Website" loading="lazy" />
            </div>
          </div>

          {/* 4. Landing Pages */}
          <div className={`wd-tab-panel ${activeTab === 3 ? "active" : ""}`}>
            <div className="wd-panel-text">
              <h3 className="wd-panel-title">Landing Pages &amp; Sales Funnels</h3>
              <p className="wd-panel-desc">One page. One goal. Maximum conversions. We engineer high-converting landing pages with persuasive copy structures, clear CTAs, trust signals, and A/B-testable layouts. Built for ad campaigns, product launches, lead generation, and event signups -- every pixel earns its place.</p>
              <div className="wd-panel-tags">
                <span className="wd-type-tag">Conversion-Focused</span>
                <span className="wd-type-tag">A/B Testing Ready</span>
                <span className="wd-type-tag">Fast Load</span>
                <span className="wd-type-tag">Lead Capture</span>
              </div>
              <a href="#book" className="wd-btn wd-btn--primary">Build My Landing Page</a>
            </div>
            <div className="wd-panel-image">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop" alt="Landing Page" loading="lazy" />
            </div>
          </div>

          {/* 5. SaaS / Apps */}
          <div className={`wd-tab-panel ${activeTab === 4 ? "active" : ""}`}>
            <div className="wd-panel-text">
              <h3 className="wd-panel-title">SaaS &amp; Web Applications</h3>
              <p className="wd-panel-desc">Full-stack web applications with user authentication, dashboards, real-time data, APIs, and complex business logic. We build the digital products behind growing SaaS companies -- from the first prototype to production-grade systems that handle thousands of users daily.</p>
              <div className="wd-panel-tags">
                <span className="wd-type-tag">React</span>
                <span className="wd-type-tag">Flask / Python</span>
                <span className="wd-type-tag">REST APIs</span>
                <span className="wd-type-tag">Auth Systems</span>
                <span className="wd-type-tag">Dashboards</span>
              </div>
              <a href="#book" className="wd-btn wd-btn--primary">Build My App</a>
            </div>
            <div className="wd-panel-image">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop" alt="SaaS App" loading="lazy" />
            </div>
          </div>

          {/* 6. Restaurant */}
          <div className={`wd-tab-panel ${activeTab === 5 ? "active" : ""}`}>
            <div className="wd-panel-text">
              <h3 className="wd-panel-title">Restaurant &amp; Local Business</h3>
              <p className="wd-panel-desc">Local businesses deserve world-class digital presence. We build restaurant sites with online menus, table booking systems, and Google Maps integration. For local service businesses, we create Google-optimised sites that dominate local search and turn traffic into loyal customers.</p>
              <div className="wd-panel-tags">
                <span className="wd-type-tag">Online Booking</span>
                <span className="wd-type-tag">Google SEO</span>
                <span className="wd-type-tag">Menu Systems</span>
                <span className="wd-type-tag">Maps Integration</span>
              </div>
              <a href="#book" className="wd-btn wd-btn--primary">Grow My Business</a>
            </div>
            <div className="wd-panel-image">
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format&fit=crop" alt="Restaurant Website" loading="lazy" />
            </div>
          </div>

          {/* 7. Real Estate */}
          <div className={`wd-tab-panel ${activeTab === 6 ? "active" : ""}`}>
            <div className="wd-panel-text">
              <h3 className="wd-panel-title">Real Estate Platforms</h3>
              <p className="wd-panel-desc">Property listing portals, agency websites, and agent platforms built for performance. Filter-heavy search systems, property detail pages, virtual tours, inquiry forms, and CRM integrations that keep leads flowing and agents focused on closing deals.</p>
              <div className="wd-panel-tags">
                <span className="wd-type-tag">Property Listings</span>
                <span className="wd-type-tag">Search &amp; Filter</span>
                <span className="wd-type-tag">CRM Integration</span>
                <span className="wd-type-tag">Lead Management</span>
              </div>
              <a href="#book" className="wd-btn wd-btn--primary">Build My Platform</a>
            </div>
            <div className="wd-panel-image">
              <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop" alt="Real Estate Platform" loading="lazy" />
            </div>
          </div>

          {/* 8. Blog */}
          <div className={`wd-tab-panel ${activeTab === 7 ? "active" : ""}`}>
            <div className="wd-panel-text">
              <h3 className="wd-panel-title">Blogs &amp; Content Platforms</h3>
              <p className="wd-panel-desc">Content-driven websites that build authority and organic traffic at scale. Custom blog platforms, editorial systems, newsletter integrations, category management, and SEO-optimised article structures -- built for publishers and brands that take content seriously.</p>
              <div className="wd-panel-tags">
                <span className="wd-type-tag">WordPress</span>
                <span className="wd-type-tag">Custom CMS</span>
                <span className="wd-type-tag">Newsletter</span>
                <span className="wd-type-tag">SEO Architecture</span>
              </div>
              <a href="#book" className="wd-btn wd-btn--primary">Start Publishing</a>
            </div>
            <div className="wd-panel-image">
              <img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop" alt="Blog Platform" loading="lazy" />
            </div>
          </div>

          {/* 9. Others */}
          <div className={`wd-tab-panel ${activeTab === 8 ? "active" : ""}`}>
            <div className="wd-panel-text">
              <h3 className="wd-panel-title">Custom &amp; Specialized Projects</h3>
              <p className="wd-panel-desc">Beyond categories, we build custom digital solutions tailored to unique business needs. From community platforms and membership sites to marketplace ecosystems and enterprise portals -- if you can imagine it, we can build it.</p>
              <div className="wd-panel-tags">
                <span className="wd-type-tag">Node.js</span>
                <span className="wd-type-tag">Python</span>
                <span className="wd-type-tag">React</span>
                <span className="wd-type-tag">PostgreSQL</span>
                <span className="wd-type-tag">Cloud Deploy</span>
              </div>
              <a href="#book" className="wd-btn wd-btn--primary">Tell Us Your Idea</a>
            </div>
            <div className="wd-panel-image">
              <img src="/images/services/others-section.png" alt="Custom Solutions" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
