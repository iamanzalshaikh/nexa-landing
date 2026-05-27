"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Comparison() {
  return (
    <section className="why-comparison-section" id="comparison">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Why Nexa Solutions</span>
          <h2>How we compare to your other options.</h2>
          <p>You have three options when hiring web development talent. Here&rsquo;s an honest breakdown of when each makes sense — and where Nexa fits in.</p>
        </div>

        <motion.div 
          className="why-comparison"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12
              }
            }
          }}
        >
          {/* Option A */}
          <motion.div 
            className="compare-card"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
            }}
            whileHover={{ y: -8, scale: 1.01, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08)", transition: { duration: 0.25, ease: "easeOut" } }}
            style={{ transition: "box-shadow 0.25s ease, transform 0.25s ease, border-color 0.25s ease" }}
          >
            <div className="compare-label">Option A</div>
            <h4>Traditional Agency</h4>
            <ul>
              <li><span className="material-icons cross-icon">remove</span> $50K–$300K+ for custom systems</li>
              <li><span className="material-icons cross-icon">remove</span> 4–8 month timelines, approvals</li>
              <li><span className="material-icons cross-icon">remove</span> Senior strategy, junior execution</li>
              <li><span className="material-icons cross-icon">remove</span> Account managers between you and team</li>
              <li><span className="material-icons cross-icon">remove</span> Great brand, slow turnaround</li>
            </ul>
          </motion.div>
          
          {/* Option B */}
          <motion.div 
            className="compare-card featured"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
            }}
            whileHover={{ y: -8, scale: 1.01, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)", transition: { duration: 0.25, ease: "easeOut" } }}
            style={{ transition: "box-shadow 0.25s ease, transform 0.25s ease, border-color 0.25s ease" }}
          >
            <div className="compare-label">Option B · Best fit</div>
            <h4>Nexa Solutions</h4>
            <ul>
              <li><span className="material-icons check-icon">check_circle</span> $4,500–$50K fixed-scope projects</li>
              <li><span className="material-icons check-icon">check_circle</span> 3–16 week delivery, weekly demos</li>
              <li><span className="material-icons check-icon">check_circle</span> Senior-led, in-house team, no subcontractors</li>
              <li><span className="material-icons check-icon">check_circle</span> Direct Slack access to designers &amp; engineers</li>
              <li><span className="material-icons check-icon">check_circle</span> Flexible timezone overlap, multi-currency invoicing</li>
              <li><span className="material-icons check-icon">check_circle</span> Full IP transfer, NDA-ready, GitHub handoff</li>
            </ul>
          </motion.div>

          {/* Option C */}
          <motion.div 
            className="compare-card"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
            }}
            whileHover={{ y: -8, scale: 1.01, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08)", transition: { duration: 0.25, ease: "easeOut" } }}
            style={{ transition: "box-shadow 0.25s ease, transform 0.25s ease, border-color 0.25s ease" }}
          >
            <div className="compare-label">Option C</div>
            <h4>Freelancer / Upwork</h4>
            <ul>
              <li><span className="material-icons cross-icon">remove</span> $20–$80/hour, hard to forecast</li>
              <li><span className="material-icons cross-icon">remove</span> Solo developer, single point failure</li>
              <li><span className="material-icons cross-icon">remove</span> No design, no QA, no project management</li>
              <li><span className="material-icons cross-icon">remove</span> Communication gaps, timezone struggles</li>
              <li><span className="material-icons cross-icon">remove</span> Cheap up front, costly to fix later</li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
