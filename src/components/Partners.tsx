import React from "react";

export default function Partners() {
  return (
    <section className="partners-section" style={{ background: "var(--paper)" }}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Technology partners</span>
          <h2>Backed by the platforms your business already runs on.</h2>
          <p>
            We&rsquo;re a verified partner, certified implementer, or trusted affiliate for every major platform modern tech teams depend on. That means faster builds, official support channels, partner pricing, and platform credits passed directly to you.
          </p>
        </div>

        <div className="partners-grid">
          <div className="partner-card">
            <img className="partner-logo" src="/images/partners/aws.svg" alt="AWS" width={48} height={48} />
            <div className="partner-name">AWS</div>
            <div className="partner-desc">Cloud Infrastructure</div>
          </div>
          <div className="partner-card">
            <img className="partner-logo" src="https://cdn.simpleicons.org/stripe/635BFF" alt="Stripe" />
            <div className="partner-name">Stripe</div>
            <div className="partner-desc">Payments · Verified</div>
          </div>
          <div className="partner-card">
            <img className="partner-logo" src="https://cdn.simpleicons.org/razorpay/0A2540" alt="Razorpay" />
            <div className="partner-name">Razorpay</div>
            <div className="partner-desc">Global Payments</div>
          </div>
          <div className="partner-card">
            <img className="partner-logo" src="https://cdn.simpleicons.org/hostinger/673DE6" alt="Hostinger" />
            <div className="partner-name">Hostinger</div>
            <div className="partner-desc">Affiliate Partner</div>
          </div>
          <div className="partner-card">
            <img className="partner-logo" src="https://cdn.simpleicons.org/vercel/000000" alt="Vercel" />
            <div className="partner-name">Vercel</div>
            <div className="partner-desc">Deployment Partner</div>
          </div>
          <div className="partner-card">
            <img className="partner-logo" src="https://cdn.simpleicons.org/shopify/7AB55C" alt="Shopify" />
            <div className="partner-name">Shopify</div>
            <div className="partner-desc">Certified Partner</div>
          </div>
          <div className="partner-card">
            <img className="partner-logo" src="https://cdn.simpleicons.org/cloudflare/F38020" alt="Cloudflare" />
            <div className="partner-name">Cloudflare</div>
            <div className="partner-desc">CDN &amp; Security</div>
          </div>
          <div className="partner-card">
            <img className="partner-logo" src="https://cdn.simpleicons.org/googlecloud/4285F4" alt="Google Cloud" />
            <div className="partner-name">Google Cloud</div>
            <div className="partner-desc">Solution Partner</div>
          </div>
          <div className="partner-card">
            <img className="partner-logo" src="https://cdn.simpleicons.org/supabase/3ECF8E" alt="Supabase" />
            <div className="partner-name">Supabase</div>
            <div className="partner-desc">Database Partner</div>
          </div>
          <div className="partner-card">
            <img className="partner-logo" src="https://cdn.simpleicons.org/wordpress/21759B" alt="WordPress" />
            <div className="partner-name">WordPress</div>
            <div className="partner-desc">Expert Agency</div>
          </div>
        </div>
      </div>
    </section>
  );
}
