import React from "react";

export default function Certified() {
  return (
    <section className="wd-certified">
      <div className="wd-certified-inner">
        <div className="wd-certified-visual">
          <img src="/images/services/stacks.png" alt="Technology stacks we work with" className="wd-certified-img" />
        </div>

        <div className="wd-certified-text">
          <span className="wd-section-label">Our Technology Partners</span>
          <h2 className="wd-section-title">Your Certified<br />Web Design Agency</h2>
          <p className="wd-certified-desc">
            As specialised partners certified in the latest design and development technologies, we offer you tailor-made solutions that take your online presence to a whole new level.
          </p>
          <p className="wd-certified-desc">
            Our expertise includes responsive design, UX/UI optimisation, and the latest web standards to make your website both visually stunning and highly functional.
          </p>
          <div className="wd-certified-btns">
            <a href="#wd-types" className="wd-btn wd-btn--primary">Explore Our Work</a>
            <a href="#book" className="wd-btn wd-btn--outline">Contact Us</a>
          </div>
        </div>
      </div>
    </section>
  );
}
