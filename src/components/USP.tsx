import React from "react";

export default function USP() {
  return (
    <section className="wd-usp" id="wd-usp">
      <div className="wd-usp-inner">
        <div>
          <span className="wd-section-label">Why Choose Nexa</span>
          <h2 className="wd-section-title">What Sets Us<br />Apart From<br />Everyone Else</h2>
          <a href="#book" className="wd-btn wd-btn--primary" style={{ marginTop: "2.5rem" }}>Experience the Difference</a>
        </div>

        <div className="wd-usp-right">
          <div className="wd-usp-card"><h4 className="wd-usp-card-title">Strategy Before Code</h4></div>
          <div className="wd-usp-card"><h4 className="wd-usp-card-title">Full-Stack Capability</h4></div>
          <div className="wd-usp-card"><h4 className="wd-usp-card-title">Any Platform, Any Stack</h4></div>
          <div className="wd-usp-card"><h4 className="wd-usp-card-title">Built for Results</h4></div>
          <div className="wd-usp-card"><h4 className="wd-usp-card-title">Fast Turnarounds</h4></div>
          <div className="wd-usp-card"><h4 className="wd-usp-card-title">Long-Term Partnership</h4></div>
        </div>
      </div>

      <div className="wd-promise-strip">
        <div className="wd-promise-content">
          <p className="wd-promise-text">&quot;We don&apos;t just deliver a website. We deliver a growth asset -- one that works harder for your business every single day.&quot;</p>
          <span className="wd-promise-sub">-- The Nexa Promise</span>
        </div>
      </div>
    </section>
  );
}
