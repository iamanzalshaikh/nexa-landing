"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";

const processSteps = [
  {
    num: "01",
    tabLabel: "Discovery Call",
    phase: "WEEK 0",
    title: "Strategy & Diagnostics",
    desc: "A 30-minute diagnostic session with our founder. We dissect your technical problems, audit bottlenecks, surface blind spots, and only proceed if we can deliver clear, measurable ROI.",
    icon: "psychology"
  },
  {
    num: "02",
    tabLabel: "Guaranteed Proposal",
    phase: "WEEK 0–1",
    title: "Guaranteed Blueprint",
    desc: "Within 48 hours, receive a fixed-scope technical blueprint outlining every single deliverable, architecture choices, guaranteed timeline, and milestone payment. Zero surprise bills.",
    icon: "map"
  },
  {
    num: "03",
    tabLabel: "High-Velocity Build",
    phase: "WEEK 1–N",
    title: "High-Velocity Engineering",
    desc: "We build in strict 2-week sprints. Every Monday features a Loom video walkthrough of the code; every Friday features a clickable interactive staging demo. Live Slack and Github channel.",
    icon: "terminal"
  },
  {
    num: "04",
    tabLabel: "Production Launch",
    phase: "LAUNCH WEEK",
    title: "DevOps & Launch Support",
    desc: "We ship to production with absolute DevOps security, perform full intellectual property and code repository transfers to your Github, and run a 30-day post-launch warranty with zero questions asked.",
    icon: "rocket_launch"
  },
  {
    num: "05",
    tabLabel: "Growth Optimization",
    phase: "ONGOING",
    title: "Iterate & Grow Engines",
    desc: "Most clients scale with our ongoing monthly growth retainer. We implement dynamic A/B landing tests, continuous feature updates, and routine performance/SEO audits to maximize checkouts.",
    icon: "trending_up"
  }
];

export default function Process() {
  const [activeProcessStep, setActiveProcessStep] = useState(0);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerOffset = 80;
      gsap.to(window, {
        duration: 1.2,
        scrollTo: { y: targetElement, offsetY: headerOffset },
        ease: "power3.inOut"
      });
    }
  };

  return (
    <section className="process" id="process" style={{ background: "#050505", padding: "120px 0", color: "#fff", position: "relative", overflow: "hidden" }}>
      {/* Subtle grid lines background overlay */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        pointerEvents: "none"
      }} />

      {/* Decorative ambient glowing background circles */}
      <div style={{
        position: "absolute",
        top: "20%",
        right: "-10%",
        width: "600px",
        height: "600px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute",
        bottom: "10%",
        left: "-10%",
        width: "500px",
        height: "500px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div className="container" style={{ position: "relative", zIndex: 3, maxWidth: "1200px" }}>
        {/* Header */}
        <div className="section-header">
          <span className="eyebrow" style={{
            color: "var(--white)",
            border: "1px solid rgba(255,255,255,0.15)",
            background: "rgba(255,255,255,0.05)",
            justifyContent: "center"
          }}>
            How we work
          </span>
          <h2 style={{ color: "#fff" }}>
            A high-impact process engineered for speed.
          </h2>
          <p style={{ color: "var(--gray-400)" }}>
            We eliminate traditional agency bloat. No useless meetings, no layers of account managers. Work directly with the engineers building your vision.
          </p>
        </div>

        {/* Interactive Split Grid */}
        <div className="process-split-layout">
          {/* Left side selector / Tab list */}
          <div className="process-selector-column" style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            position: "sticky",
            top: "120px"
          }}>
            <h3 style={{
              fontSize: "24px",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.02em",
              marginBottom: "12px",
              opacity: 0.95
            }}>
              How we build.
            </h3>
            
            <div className="process-steps-buttons" style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px"
            }}>
              {processSteps.map((step, idx) => {
                const isActive = activeProcessStep === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveProcessStep(idx)}
                    style={{
                      textAlign: "left",
                      background: isActive ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.01)",
                      border: "1px solid",
                      borderColor: isActive ? "rgba(255, 255, 255, 0.15)" : "rgba(255, 255, 255, 0.03)",
                      borderRadius: "14px",
                      padding: "20px 24px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "20px",
                      transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                      width: "100%",
                      position: "relative",
                      overflow: "hidden"
                    }}
                    className="process-tab-button"
                  >
                    {/* Left glowing border overlay for active state */}
                    {isActive && (
                      <motion.div
                        layoutId="activeProcessBorder"
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: "4px",
                          background: "#fff",
                          boxShadow: "0 0 12px rgba(255,255,255,0.6)"
                        }}
                      />
                    )}
                    
                    <span style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "15px",
                      fontWeight: 700,
                      color: isActive ? "#fff" : "rgba(255,255,255,0.3)",
                      transition: "color 0.3s ease",
                      minWidth: "24px"
                    }}>
                      {step.num}
                    </span>
                    
                    <span style={{
                      fontSize: "17px",
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? "#fff" : "rgba(255,255,255,0.45)",
                      transition: "all 0.3s ease",
                      letterSpacing: "-0.015em"
                    }}>
                      {step.tabLabel}
                    </span>

                    {/* Right subtle arrow icon for hover state */}
                    <span className="material-icons" style={{
                      fontSize: "18px",
                      color: isActive ? "#fff" : "rgba(255,255,255,0.15)",
                      marginLeft: "auto",
                      transition: "all 0.3s ease",
                      transform: isActive ? "translateX(0)" : "translateX(-5px)"
                    }}>
                      chevron_right
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right side details card */}
          <div className="process-panel-column">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProcessStep}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background: "rgba(18, 18, 20, 0.65)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "24px",
                  padding: "48px",
                  backdropFilter: "blur(16px)",
                  boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
                  position: "relative",
                  overflow: "hidden"
                }}
                className="process-detail-card"
              >
                {/* Subtle top glow bar */}
                <div style={{
                  position: "absolute",
                  top: 0, left: "10%", right: "10%",
                  height: "1px",
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2) 50%, transparent)"
                }} />

                {/* Header metadata row */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "36px"
                }}>
                  <span style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.5)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    background: "rgba(255,255,255,0.03)",
                    padding: "6px 12px",
                    borderRadius: "6px",
                    letterSpacing: "0.08em"
                  }}>
                    PHASE {processSteps[activeProcessStep].num} · {processSteps[activeProcessStep].phase}
                  </span>
                  
                  <div style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    boxShadow: "0 8px 16px rgba(0,0,0,0.2)"
                  }}>
                    <span className="material-icons" style={{ fontSize: "28px" }}>
                      {processSteps[activeProcessStep].icon}
                    </span>
                  </div>
                </div>

                {/* Content details */}
                <h3 style={{
                  fontSize: "32px",
                  fontWeight: 800,
                  color: "#fff",
                  letterSpacing: "-0.025em",
                  marginBottom: "20px"
                }}>
                  {processSteps[activeProcessStep].title}
                </h3>

                <p style={{
                  fontSize: "18px",
                  color: "var(--gray-300)",
                  lineHeight: "1.75",
                  fontWeight: 500,
                  marginBottom: "40px"
                }}>
                  {processSteps[activeProcessStep].desc}
                </p>

                {/* Feature bullet list to raise visual premium feel */}
                <div style={{
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                  paddingTop: "32px",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "24px"
                }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                    <span className="material-icons" style={{ color: "#fff", fontSize: "20px", marginTop: "2px", opacity: 0.9 }}>check_circle</span>
                    <div>
                      <div style={{ fontSize: "14.5px", fontWeight: 700, color: "#fff" }}>Senior Led</div>
                      <div style={{ fontSize: "13px", color: "var(--gray-500)", marginTop: "4px" }}>Work directly with creators</div>
                    </div>
                  </div>
                  
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                    <span className="material-icons" style={{ color: "#fff", fontSize: "20px", marginTop: "2px", opacity: 0.9 }}>check_circle</span>
                    <div>
                      <div style={{ fontSize: "14.5px", fontWeight: 700, color: "#fff" }}>Fixed Scope</div>
                      <div style={{ fontSize: "13px", color: "var(--gray-500)", marginTop: "4px" }}>Guaranteed cost & timeline</div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                    <span className="material-icons" style={{ color: "#fff", fontSize: "20px", marginTop: "2px", opacity: 0.9 }}>check_circle</span>
                    <div>
                      <div style={{ fontSize: "14.5px", fontWeight: 700, color: "#fff" }}>Full Ownership</div>
                      <div style={{ fontSize: "13px", color: "var(--gray-500)", marginTop: "4px" }}>100% IP & Github transfer</div>
                    </div>
                  </div>
                </div>

                {/* Booking Link / CTA inside card */}
                <div style={{ marginTop: "48px" }}>
                  <a 
                    href="#book" 
                    onClick={(e) => handleAnchorClick(e, "#book")}
                    className="nav-cta"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "16px 28px",
                      fontSize: "15px",
                      fontWeight: 700,
                      textDecoration: "none",
                      background: "#fff",
                      color: "#000",
                      borderRadius: "30px",
                      transition: "transform 0.2s ease, opacity 0.2s ease"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.02)"}
                    onMouseLeave={(e) => e.currentTarget.style.transform = "none"}
                  >
                    {activeProcessStep === 0 ? "Book discovery call" : "Partner with Nexa"} 
                    <span className="material-icons" style={{ fontSize: "16px" }}>arrow_forward</span>
                  </a>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        
      </div> 
    </section>
  );
}
