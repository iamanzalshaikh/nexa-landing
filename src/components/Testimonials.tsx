"use client";
 
import React from "react";
import { motion } from "framer-motion";
 
const testimonialsData = [
  {
    stars: 5,
    quote: "Nexa rebuilt our marketing site in 5 weeks and our demo bookings nearly tripled. Best engineering decision we made last year.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=120&auto=format&fit=crop",
    author: "[Client Name]",
    role: "CEO · Helio Analytics"
  },
  {
    stars: 5,
    quote: "We&rsquo;ve worked with three agencies before Nexa. None of them communicated this clearly or shipped this quickly. They feel like part of our team.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=120&auto=format&fit=crop",
    author: "[Client Name]",
    role: "CMO · Brookline & Co."
  },
  {
    stars: 5,
    quote: "Our entire logistics platform -- from Figma to deployed AWS app -- in 12 weeks. The code is clean, documented, and our in-house team picked it up easily.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=120&auto=format&fit=crop",
    author: "[Client Name]",
    role: "CTO · RouteForge"
  },
  {
    stars: 5,
    quote: "Pricing was highly competitive compared to traditional agencies, and the quality matched or beat the best work I&rsquo;ve seen globally.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&auto=format&fit=crop",
    author: "[Client Name]",
    role: "Founder · Verda Wellness"
  },
  {
    stars: 5,
    quote: "They challenged our assumptions in the discovery call, scoped the project conservatively, and shipped a week ahead of schedule. Rare.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=120&auto=format&fit=crop",
    author: "[Client Name]",
    role: "VP Engineering · [SaaS Company]"
  },
  {
    stars: 5,
    quote: "We&rsquo;ve renewed our retainer four quarters in a row. They&rsquo;ve become our default engineering team for anything web-related.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop",
    author: "[Client Name]",
    role: "Founder · [DTC Brand]"
  }
];
 
export default function Testimonials() {
  return (
    <section>
      <div className="container">
        <div className="section-header reveal visible">
          <span className="eyebrow">What clients say</span>
          <h2>Trusted by ambitious founders &amp; operators worldwide.</h2>
          <p>Don&rsquo;t take our word for it. Hear from the founders, CTOs, and marketing leaders we&rsquo;ve shipped with.</p>
        </div>
 
        <div 
          className="testimonial-carousel-container" 
          style={{ 
            position: "relative", 
            overflow: "hidden", 
            width: "100%", 
            padding: "20px 0" 
          }}
        >
          {/* Ambient Edge Fades */}
          <div style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "120px",
            background: "linear-gradient(to right, var(--paper) 0%, transparent 100%)",
            zIndex: 2,
            pointerEvents: "none"
          }} />
          <div style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "120px",
            background: "linear-gradient(to left, var(--paper) 0%, transparent 100%)",
            zIndex: 2,
            pointerEvents: "none"
          }} />
 
          {/* Infinite Framer-Motion Marquee track */}
          <div style={{ display: "flex", width: "max-content", overflow: "hidden" }}>
            <motion.div
              style={{
                display: "flex",
                gap: "24px",
                padding: "10px 0"
              }}
              animate={{
                x: ["0%", "-50%"]
              }}
              transition={{
                ease: "linear",
                duration: 30, // Butter-smooth continuous speed
                repeat: Infinity
              }}
            >
              {[...testimonialsData, ...testimonialsData].map((testimonial, idx) => (
                <div 
                  key={idx} 
                  className="testimonial"
                  style={{
                    flex: "0 0 clamp(320px, 40vw, 420px)",
                    background: "var(--white)",
                    padding: "36px",
                    border: "1px solid var(--gray-200)",
                    borderRadius: "8px",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 4px 20px rgba(15, 23, 42, 0.03)",
                    cursor: "grab"
                  }}
                >
                  <div className="testimonial-stars" style={{ display: "flex", gap: "2px", marginBottom: "16px" }}>
                    {[...Array(testimonial.stars)].map((_, i) => (
                      <span key={i} className="material-icons star-icon" style={{ color: "var(--gold)", fontSize: "18px" }}>star</span>
                    ))}
                  </div>
                  <p className="testimonial-quote" style={{ fontSize: "17px", lineHeight: "1.45", color: "var(--ink)", marginBottom: "24px", flexGrow: 1 }}>
                    <span dangerouslySetInnerHTML={{ __html: testimonial.quote }} />
                  </p>
                  <div className="testimonial-author" style={{ display: "flex", alignItems: "center", gap: "14px", paddingTop: "16px", borderTop: "1px solid var(--gray-200)", marginTop: "auto" }}>
                    <img className="author-avatar" src={testimonial.avatar} alt={testimonial.author} style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover" }} />
                    <div>
                      <div className="author-name" style={{ fontSize: "14.5px", fontWeight: 700 }}>{testimonial.author}</div>
                      <div className="author-title" style={{ fontSize: "11px", color: "var(--gray-700)" }}>{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
