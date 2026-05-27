import React from "react";

export default function Hero() {
  return (
    <section className="wd-hero">
      <div className="wd-hero-inner">
        <div className="wd-hero-text">
          <h1 className="wd-hero-title">Web Development<br />Agency</h1>
          <p className="wd-hero-sub">
            We develop websites and online stores that turn visitors into customers -- with creativity, technical know-how, and enthusiasm.
          </p>
          <div className="wd-hero-btns">
            <a href="#wd-types" className="wd-btn wd-btn--outline">Learn more</a>
            <a href="#book" className="wd-btn wd-btn--primary">Contact us</a>
          </div>
        </div>

        <div className="wd-hero-visual">
          <div className="wd-hero-laptop-wrap">
            <img src="/images/services/web-dev.png" alt="Web Development -- Nexa Solutions" className="wd-hero-laptop" />
          </div>
        </div>
      </div>
    </section>
  );
}
