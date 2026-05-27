"use client";

import React, { useState, useEffect, useRef } from "react";

export default function QualityPillars() {
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const pillarsTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = pillarsTrackRef.current;
    if (!track) return;

    const updateDots = () => {
      const pillars = track.querySelectorAll(".wd-pillar") as NodeListOf<HTMLElement>;
      if (!pillars.length) return;
      const cardW = pillars[0].offsetWidth + parseInt(window.getComputedStyle(pillars[0]).marginRight || "0", 10);
      const idx = Math.round(track.scrollLeft / (cardW || 1));
      setActivePillarIndex(idx);
    };

    track.addEventListener("scroll", updateDots, { passive: true });
    return () => track.removeEventListener("scroll", updateDots);
  }, []);

  const handlePillarDotClick = (index: number) => {
    const track = pillarsTrackRef.current;
    if (!track) return;
    const pillars = track.querySelectorAll(".wd-pillar") as NodeListOf<HTMLElement>;
    if (pillars[index]) {
      pillars[index].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    }
  };

  return (
    <section className="wd-quality" id="wd-quality">
      <div className="wd-quality-inner">
        <div className="wd-quality-left">
          <span className="wd-section-label">The Nexa Standard</span>
          <h2 className="wd-section-title">What Makes a Website Truly Exceptional?</h2>
          <p className="wd-section-desc">
            Good-looking is not enough. Every website we build is engineered around six non-negotiable pillars that separate high-performing sites from digital wallpaper.
          </p>
          <a href="#book" className="wd-btn wd-btn--primary" style={{ marginTop: "2rem" }}>Build the Right Way</a>
        </div>

        <div 
          ref={pillarsTrackRef} 
          className="wd-quality-right"
        >
          {/* Pillar 1 */}
          <div className="wd-pillar">
            <div className="wd-pillar-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            </div>
            <div className="wd-pillar-body">
              <div className="wd-pillar-title">Lightning Performance</div>
              <p className="wd-pillar-desc">Sub-2s load times via Core Web Vitals, lazy loading, CDN, and smart caching -- a 1-second delay costs 7% of conversions.</p>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="wd-pillar">
            <div className="wd-pillar-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
            </div>
            <div className="wd-pillar-body">
              <div className="wd-pillar-title">Mobile-First Design</div>
              <p className="wd-pillar-desc">70%+ of traffic is mobile. The phone is the primary canvas -- every tap target, layout, and scroll flow tested on real devices.</p>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="wd-pillar">
            <div className="wd-pillar-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
            </div>
            <div className="wd-pillar-body">
              <div className="wd-pillar-title">Clear User Journey</div>
              <p className="wd-pillar-desc">Every visitor has a question. We map the journey before writing code -- guiding them naturally toward a purchase or booking.</p>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="wd-pillar">
            <div className="wd-pillar-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>
            </div>
            <div className="wd-pillar-body">
              <div className="wd-pillar-title">Strong Visual Identity</div>
              <p className="wd-pillar-desc">Visitors judge your brand in 50 milliseconds. Typography, colour, and spacing that communicate your positioning instantly.</p>
            </div>
          </div>

          {/* Pillar 5 */}
          <div className="wd-pillar">
            <div className="wd-pillar-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <div className="wd-pillar-body">
              <div className="wd-pillar-title">SEO-Optimised Architecture</div>
              <p className="wd-pillar-desc">Semantic HTML5, structured data, clean URLs, and page-speed scores that satisfy Google's algorithms from day one.</p>
            </div>
          </div>

          {/* Pillar 6 */}
          <div className="wd-pillar">
            <div className="wd-pillar-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <div className="wd-pillar-body">
              <div className="wd-pillar-title">Security &amp; Reliability</div>
              <p className="wd-pillar-desc">SSL, input validation, XSS and SQL injection protection built in -- not bolted on. Your site is a business asset, we protect it.</p>
            </div>
          </div>
        </div>

        {/* Mobile Carousel Sync dots */}
        <div className="wd-pillar-dots" aria-hidden="true">
          {[...Array(6)].map((_, i) => (
            <span 
              key={i} 
              className={`wd-pillar-dot ${activePillarIndex === i ? "active" : ""}`}
              onClick={() => handlePillarDotClick(i)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
}
