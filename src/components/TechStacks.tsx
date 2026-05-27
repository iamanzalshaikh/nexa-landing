import React from "react";

export default function TechStacks() {
  return (
    <section className="wd-stacks" id="wd-stacks">
      <div className="wd-stacks-header">
        <span className="wd-section-label">Our Technology Arsenal</span>
        <h2 className="wd-section-title">We Work in Every Stack</h2>
        <p className="wd-section-desc" style={{ margin: "0 auto", textAlign: "center" }}>
          No platform lock-in, no single-technology bias. We choose the right tool for your project -- from plug-and-play CMS solutions to fully custom-engineered systems.
        </p>
      </div>

      <div className="wd-stacks-categories">
        {/* Category 1 */}
        <div className="wd-stack-category wd-reveal wd-delay-1" data-delay="100">
          <div className="wd-stack-cat-label">CMS &amp; E-Commerce Platforms</div>
          <div className="wd-stack-cards">
            <div className="wd-stack-card">
              <div className="wd-stack-logo"><img src="https://cdn.simpleicons.org/shopify/96BF48" alt="Shopify Logo" /></div>
              <div className="wd-stack-name">Shopify</div>
              <p className="wd-stack-text">The gold standard for scalable online stores.</p>
              <div className="wd-stack-badges">
                <span className="wd-stack-badge">E-Commerce</span>
                <span className="wd-stack-badge">Shopify Plus</span>
              </div>
            </div>
            <div className="wd-stack-card">
              <div className="wd-stack-logo"><img src="https://cdn.simpleicons.org/wordpress/21759B" alt="WordPress Logo" /></div>
              <div className="wd-stack-name">WordPress</div>
              <p className="wd-stack-text">Powerful CMS for blogs and corporate sites.</p>
              <div className="wd-stack-badges">
                <span className="wd-stack-badge">CMS</span>
                <span className="wd-stack-badge">Themes</span>
              </div>
            </div>
            <div className="wd-stack-card">
              <div className="wd-stack-logo"><img src="https://cdn.simpleicons.org/hostinger/673DE6" alt="Hostinger Logo" /></div>
              <div className="wd-stack-name">Hostinger</div>
              <p className="wd-stack-text">Fast, reliable hosting for modern web projects.</p>
              <div className="wd-stack-badges">
                <span className="wd-stack-badge">Hosting</span>
                <span className="wd-stack-badge">Deployment</span>
              </div>
            </div>
            <div className="wd-stack-card">
              <div className="wd-stack-logo"><img src="/images/logo/woocommerce.png" alt="WooCommerce Logo" /></div>
              <div className="wd-stack-name">WooCommerce</div>
              <p className="wd-stack-text">Flexible e-commerce solutions built on WordPress.</p>
              <div className="wd-stack-badges">
                <span className="wd-stack-badge">E-Commerce</span>
                <span className="wd-stack-badge">Open Source</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category 2 */}
        <div className="wd-stack-category wd-reveal wd-delay-2" data-delay="200">
          <div className="wd-stack-cat-label">Frontend Technologies</div>
          <div className="wd-stack-cards">
            <div className="wd-stack-card">
              <div className="wd-stack-logo"><img src="https://cdn.simpleicons.org/react/61DAFB" alt="React Logo" /></div>
              <div className="wd-stack-name">React</div>
              <p className="wd-stack-text">Dynamic UIs for complex, high-performance apps.</p>
              <div className="wd-stack-badges">
                <span className="wd-stack-badge">UI Library</span>
                <span className="wd-stack-badge">SaaS</span>
              </div>
            </div>
            <div className="wd-stack-card">
              <div className="wd-stack-logo"><img src="https://cdn.simpleicons.org/nextdotjs/000000" alt="Next.js Logo" /></div>
              <div className="wd-stack-name">Next.js</div>
              <p className="wd-stack-text">The ultimate React framework for SEO and speed.</p>
              <div className="wd-stack-badges">
                <span className="wd-stack-badge">SSR</span>
                <span className="wd-stack-badge">Static Sites</span>
              </div>
            </div>
            <div className="wd-stack-card">
              <div className="wd-stack-logo"><img src="https://cdn.simpleicons.org/html5/E34F26" alt="HTML5 Logo" /></div>
              <div className="wd-stack-name">HTML5 / CSS3 / JS</div>
              <p className="wd-stack-text">Clean, performant, and framework-free code.</p>
              <div className="wd-stack-badges">
                <span className="wd-stack-badge">Core Web</span>
                <span className="wd-stack-badge">Fast</span>
              </div>
            </div>
            <div className="wd-stack-card">
              <div className="wd-stack-logo"><img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" alt="Tailwind CSS Logo" /></div>
              <div className="wd-stack-name">Tailwind CSS</div>
              <p className="wd-stack-text">Utility-first styling for modern custom designs.</p>
              <div className="wd-stack-badges">
                <span className="wd-stack-badge">CSS</span>
                <span className="wd-stack-badge">Responsive</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category 3 */}
        <div className="wd-stack-category wd-reveal wd-delay-3" data-delay="300">
          <div className="wd-stack-cat-label">Backend &amp; Server Technologies</div>
          <div className="wd-stack-cards">
            <div className="wd-stack-card">
              <div className="wd-stack-logo"><img src="https://cdn.simpleicons.org/python/3776AB" alt="Python Logo" /></div>
              <div className="wd-stack-name">Python / Flask</div>
              <p className="wd-stack-text">Flexible backend for custom apps and REST APIs.</p>
              <div className="wd-stack-badges">
                <span className="wd-stack-badge">Python</span>
                <span className="wd-stack-badge">Backend</span>
              </div>
            </div>
            <div className="wd-stack-card">
              <div className="wd-stack-logo"><img src="https://cdn.simpleicons.org/nodedotjs/339933" alt="Node.js Logo" /></div>
              <div className="wd-stack-name">Node.js / Express</div>
              <p className="wd-stack-text">Fast runtime for real-time and scalable systems.</p>
              <div className="wd-stack-badges">
                <span className="wd-stack-badge">Node.js</span>
                <span className="wd-stack-badge">WebSockets</span>
              </div>
            </div>
            <div className="wd-stack-card">
              <div className="wd-stack-logo"><img src="https://cdn.simpleicons.org/postgresql/4169E1" alt="PostgreSQL Logo" /></div>
              <div className="wd-stack-name">PostgreSQL / MySQL</div>
              <p className="wd-stack-text">Secure, scalable data storage solutions.</p>
              <div className="wd-stack-badges">
                <span className="wd-stack-badge">Database</span>
                <span className="wd-stack-badge">SQL</span>
              </div>
            </div>
            <div className="wd-stack-card">
              <div className="wd-stack-logo"><img src="https://www.vectorlogo.zone/logos/amazon_aws/amazon_aws-icon.svg" alt="AWS Logo" /></div>
              <div className="wd-stack-name">Cloud Deployment</div>
              <p className="wd-stack-text">Global infrastructure for your application.</p>
              <div className="wd-stack-badges">
                <span className="wd-stack-badge">Cloud</span>
                <span className="wd-stack-badge">AWS / GCP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
