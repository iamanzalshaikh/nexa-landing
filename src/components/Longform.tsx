import React from "react";

export default function Longform() {
  return (
    <section className="longform" id="in-depth">
      <div className="container">
        <div className="longform-grid">
          <div className="longform-left">
            <span className="eyebrow">In depth</span>
            <h2>Web development, done the right way.</h2>
            <p>A deeper look at how we build, why our process works, and what you should know before you hire any web development partner — Nexa or otherwise.</p>
          </div>

          <div className="longform-right">
            <h3>What is custom web development?</h3>
            <p>Custom web development is the process of designing, engineering, and deploying a website or web application that is uniquely built for your business — rather than assembled from off-the-shelf templates. At Nexa Solutions, custom development means hand-written code, architecture choices made specifically for your scale and use case, and a design system tailored to your brand and audience. The result is faster, more flexible, and dramatically more conversion-optimized than templated alternatives.</p>

            <h3>Why hire a web development agency over a freelancer?</h3>
            <p>A freelancer is a single point of failure: when they go on vacation, get sick, or land a bigger client, your project stalls. A web development agency like Nexa Solutions gives you a full team — designers, full-stack engineers, DevOps specialists, QA, and a dedicated project lead — for roughly the same effective cost. You also get redundancy, documented processes, and continuity across projects. For anything more complex than a basic brochure site, an agency wins on speed, quality, and risk.</p>

            <h3>How do we ensure quality and security?</h3>
            <p>Every codebase we ship goes through automated linting, type-checking, unit testing, and code review before deployment. We use GitHub Actions for continuous integration and continuous deployment, Cloudflare for DDoS protection and CDN, and AWS or Vercel for production-grade hosting. For sensitive applications — fintech, healthcare, government — we follow OWASP Top 10 security practices, implement SOC 2-aligned access controls, and offer HIPAA-compliant infrastructure when required.</p>

            <h3>What about ongoing support after launch?</h3>
            <p>The launch isn&rsquo;t the finish line. We offer three post-launch tiers: a 30-day free monitoring window (included on every project), monthly maintenance retainers (starting at $1,200/month for security patches, minor updates, and uptime monitoring), and full growth retainers (starting at $4,500/month for ongoing feature development, A/B testing, and conversion-rate optimization). Most of our clients stay on retainer for over a year — by then we know your business inside out and can ship growth experiments faster than any new hire could.</p>

            <h3>How do you measure project success?</h3>
            <p>Vanity metrics are easy. Real metrics are harder. We tie every project to outcomes that matter to your business: demo bookings, signups, conversion rate, time-to-checkout, customer LTV, organic traffic growth, and revenue. Before kickoff, we agree on the success metrics together. After launch, we instrument the site with Google Analytics 4, PostHog, Hotjar, or your existing analytics stack, and report on those metrics monthly. If the numbers don&rsquo;t move, neither does your invoice — we&rsquo;ll keep iterating until they do.</p>

            <h3>Why Nexa Solutions for global clients?</h3>
            <p>We are a premium global studio operating with standard international compliance. Our client-facing team works across flexible shifts for direct daily overlap, all contracts are written in clear, globally standard terms, payments are processed securely in multiple currencies via Stripe, and IP transfer is unconditional. The result is top-tier agency quality with competitive global pricing and fast turnaround. Over 120 clients can vouch for our high-performance model.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
