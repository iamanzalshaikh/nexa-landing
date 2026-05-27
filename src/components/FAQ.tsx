"use client";

import React, { useState } from "react";

export default function FAQ() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqData = [
    { q: "How much does a custom website cost from Nexa Solutions?", a: "Marketing websites typically start at $4,500 and scale up depending on complexity. Custom web applications and SaaS platforms start at $12,000. E-commerce stores on Shopify start around $7,500. We give you a fixed-scope quote." },
    { q: "How do you handle global collaboration across different time zones?", a: "Our team works flexible shifts to guarantee overlap (typically 4-6 hours daily) with clients worldwide. We use Slack, Loom, and Zoom. We process payments securely in major currencies via Stripe. We have served 120+ global clients." },
    { q: "How long does a typical web development project take?", a: "Marketing websites take 3-6 weeks. E-commerce stores take 4-8 weeks. Custom web applications take 8-16 weeks. We have a 98% on-time delivery rate because we scope conservatively and give you weekly visibility into progress." },
    { q: "Do you sign NDAs and offer full IP transfer?", a: "Yes to both. We sign NDAs before any discovery call upon request, and full intellectual property ownership transfers to you on final payment. You own everything we build for you, with no clawbacks." },
    { q: "What technologies and frameworks do you specialize in?", a: "Our stack includes React, Next.js, Vue, Astro, Svelte, Node.js, NestJS, Python (Django/FastAPI), Go, Laravel, PostgreSQL, MySQL, Supabase, Firebase, AWS, Vercel, Cloudflare, Shopify, WooCommerce, and WordPress." },
    { q: "What if we&rsquo;re not happy with the work?", a: "We work in 2-week sprints with weekly demos. If you&rsquo;re not satisfied at the end of any sprint, you can cancel the contract and only pay for completed work. Your risk is capped at one sprint of work." },
    { q: "Do you offer ongoing maintenance and growth retainers?", a: "Yes. After launch, most clients move onto a monthly retainer. Maintenance retainers cover patches and uptime. Growth retainers cover features, A/B testing, and conversion audits." },
    { q: "Can you take over an existing website or web app?", a: "Absolutely. We routinely inherit codebases from previous developers. We start with a code audit, document architecture, fix technical debt, and move into a steady development rhythm." },
    { q: "Do you offer white-label services for digital agencies?", a: "Yes. We partner with twelve agencies globally on a white-label basis. We work under your brand, communicate with your team only, and never reveal Nexa&rsquo;s involvement to your end clients." },
    { q: "How do we get started?", a: "Book a free 30-minute strategy call using the form below. We&rsquo;ll diagnose your problem, scope your project, and send a written proposal within 48 hours." }
  ];

  return (
    <section id="faq">
      <div className="container">
        <div className="section-header" style={{ textAlign: "center", marginLeft: "auto", marginRight: "auto" }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>Common questions</span>
          <h2>Everything you might be wondering.</h2>
          <p style={{ marginLeft: "auto", marginRight: "auto" }}>If your question isn&rsquo;t here, ask us on the strategy call -- no question is too basic.</p>
        </div>

        <div className="faq-list">
          {faqData.map((faq, index) => (
            <div key={index} className={`faq-item ${activeFaq === index ? "open" : ""}`}>
              <button className="faq-question" onClick={() => setActiveFaq(activeFaq === index ? null : index)}>
                <span dangerouslySetInnerHTML={{ __html: faq.q }} />
                <span className="material-icons faq-icon">expand_more</span>
              </button>
              <div className="faq-answer">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
