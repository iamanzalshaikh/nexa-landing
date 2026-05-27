"use client";

import React, { useState } from "react";

export default function BookingForm() {
  const [bookingFields, setBookingFields] = useState({ name: "", email: "", company: "", budget: "", message: "" });
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingLoading(true);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingFields)
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setBookingSubmitted(true);
      }
    } catch (err) {
      console.error("Booking failed:", err);
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <section id="book" className="cta">
      <div className="container cta-inner">
        <div className="cta-left">
          <span className="eyebrow" style={{ color: "var(--white)" }}>Free 30-min strategy call</span>
          <h2 style={{ marginTop: "24px" }}>Let&rsquo;s talk about your project.</h2>
          <p>Book a no-pressure call with our founder. You&rsquo;ll leave with a clearer plan whether or not we end up working together.</p>
          <ul className="cta-bullets">
            <li><span className="material-icons check-icon">check_circle</span> 30 minutes, scheduled in your local time zone, no slide decks</li>
            <li><span className="material-icons check-icon">check_circle</span> Honest feedback on your current site or product</li>
            <li><span className="material-icons check-icon">check_circle</span> A custom plan with timeline and budget</li>
            <li><span className="material-icons check-icon">check_circle</span> Written proposal within 48 hours if it&rsquo;s a fit</li>
            <li><span className="material-icons check-icon">check_circle</span> Zero obligation -- we only work with the right fit</li>
          </ul>
        </div>

        <div className="cta-form">
          {!bookingSubmitted ? (
            <form id="leadForm" onSubmit={handleBookingSubmit}>
              <h3>Book your call</h3>
              <div className="subtitle">Step 1 of 2 -- Tell us about yourself</div>

              <div className="form-row">
                <label htmlFor="book-name">Full Name</label>
                <input 
                  type="text" 
                  id="book-name" 
                  name="name" 
                  required 
                  placeholder="Jane Doe" 
                  value={bookingFields.name}
                  onChange={(e) => setBookingFields({ ...bookingFields, name: e.target.value })}
                />
              </div>
              <div className="form-row">
                <label htmlFor="book-email">Work Email</label>
                <input 
                  type="email" 
                  id="book-email" 
                  name="email" 
                  required 
                  placeholder="jane@company.com" 
                  value={bookingFields.email}
                  onChange={(e) => setBookingFields({ ...bookingFields, email: e.target.value })}
                />
              </div>
              <div className="form-row">
                <label htmlFor="book-company">Company</label>
                <input 
                  type="text" 
                  id="book-company" 
                  name="company" 
                  required 
                  placeholder="Acme Inc." 
                  value={bookingFields.company}
                  onChange={(e) => setBookingFields({ ...bookingFields, company: e.target.value })}
                />
              </div>
              <div className="form-row">
                <label htmlFor="book-budget">Project Budget (USD)</label>
                <select 
                  id="book-budget" 
                  name="budget" 
                  required
                  value={bookingFields.budget}
                  onChange={(e) => setBookingFields({ ...bookingFields, budget: e.target.value })}
                >
                  <option value="">Select budget range</option>
                  <option value="5k-15k">$5,000 - $15,000</option>
                  <option value="15k-50k">$15,000 - $50,000</option>
                  <option value="50k+">$50,000+</option>
                  <option value="exploring">Just exploring</option>
                </select>
              </div>
              <div className="form-row">
                <label htmlFor="book-message">What are you trying to build?</label>
                <textarea 
                  id="book-message" 
                  name="message" 
                  placeholder="A SaaS dashboard, a Shopify rebuild, a marketing site..."
                  value={bookingFields.message}
                  onChange={(e) => setBookingFields({ ...bookingFields, message: e.target.value })}
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-large form-submit" 
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
                disabled={bookingLoading}
              >
                {bookingLoading ? "Submitting..." : "Continue to calendar"} <span className="material-icons">arrow_forward</span>
              </button>
              <p className="form-note">By submitting, you agree to our privacy policy. We&rsquo;ll never share your information.</p>
              <div className="calendly-alt">Prefer to skip the form? <a href="https://calendly.com/your-nexa-link/30min" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>Book directly on Calendly <span className="material-icons" style={{ fontSize: "14px" }}>arrow_forward</span></a></div>
            </form>
          ) : (
            <div className="form-success show" id="formSuccess">
              <div className="form-success-icon"><span className="material-icons" style={{ fontSize: "32px" }}>check_circle</span></div>
              <h3>Almost there!</h3>
              <p>Pick a time that works for you. We&rsquo;ll follow up by email within an hour to confirm.</p>
              <a href="https://calendly.com/your-nexa-link/30min" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-large" style={{ marginTop: "24px", display: "inline-flex", alignItems: "center", gap: "8px" }}>Choose a time on Calendly <span className="material-icons">arrow_forward</span></a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
