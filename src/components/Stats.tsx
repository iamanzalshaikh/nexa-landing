"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";

function Counter({ from, to, suffix }: { from: number; to: number; suffix: string }) {
  const [count, setCount] = useState(from);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration: 1.8,
        ease: "easeOut",
        onUpdate(value) {
          setCount(Math.floor(value));
        }
      });
      return () => controls.stop();
    }
  }, [from, to, inView]);

  return (
    <span ref={ref} className="wd-stat-number">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section style={{ background: "var(--paper)", borderTop: "1px solid var(--border)", overflow: "hidden" }}>
      <div className="container">
        <motion.div 
          className="wd-stats-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          <motion.div 
            className="wd-stat-item"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
            }}
          >
            <Counter from={0} to={120} suffix="+" />
            <div className="wd-stat-label">Global Clients Served</div>
          </motion.div>
          <motion.div 
            className="wd-stat-item"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
            }}
          >
            <Counter from={0} to={80} suffix="M+" />
            <div className="wd-stat-label">Raised Venture Capital</div>
          </motion.div>
          <motion.div 
            className="wd-stat-item"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
            }}
          >
            <Counter from={0} to={120} suffix="M+" />
            <div className="wd-stat-label">Attributable Revenue Generated</div>
          </motion.div>
          <motion.div 
            className="wd-stat-item"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
            }}
          >
            <Counter from={0} to={100} suffix="%" />
            <div className="wd-stat-label">Satisfaction Rating</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
