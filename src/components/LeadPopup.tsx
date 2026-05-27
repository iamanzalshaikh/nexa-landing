"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";

type LeadFields = {
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
};

type Props = {
  delayMs?: number;
};

const STORAGE_KEY = "nexa_lead_popup_dismissed_v1";

export default function LeadPopup({ delayMs = 5500 }: Props) {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const [fields, setFields] = useState<LeadFields>({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const canUseDom = typeof window !== "undefined";
  const isDismissed = useMemo(() => {
    if (!canUseDom) return false;
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  }, [canUseDom]);

  const close = useCallback(
    (remember: boolean) => {
      setOpen(false);
      if (remember && canUseDom) {
        try {
          window.sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          // ignore
        }
      }
      setDismissed(true);
    },
    [canUseDom]
  );

  useEffect(() => {
    if (!canUseDom) return;
    if (isDismissed) return;
    if (dismissed) return;

    const t = window.setTimeout(() => setOpen(true), delayMs);
    return () => window.clearTimeout(t);
  }, [canUseDom, delayMs, dismissed, isDismissed]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, open]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error("Lead popup submit failed:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="nexa-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Book your call"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close(true);
      }}
    >
      <div className="nexa-modal">
        <button className="nexa-modal-close" type="button" onClick={() => close(true)} aria-label="Close">
          <span className="material-icons">close</span>
        </button>

        {!submitted ? (
          <form className="nexa-modal-form" onSubmit={onSubmit}>
            <div className="nexa-modal-eyebrow">Free 30-min strategy call</div>
            <h3 className="nexa-modal-title">Book your call</h3>
            <p className="nexa-modal-desc">Tell us a bit about your project and we’ll send you to the calendar.</p>

            <div className="form-row">
              <label htmlFor="popup-name">Full Name</label>
              <input
                id="popup-name"
                name="name"
                type="text"
                required
                placeholder="Jane Doe"
                value={fields.name}
                onChange={(e) => setFields({ ...fields, name: e.target.value })}
              />
            </div>

            <div className="form-row">
              <label htmlFor="popup-email">Work Email</label>
              <input
                id="popup-email"
                name="email"
                type="email"
                required
                placeholder="jane@company.com"
                value={fields.email}
                onChange={(e) => setFields({ ...fields, email: e.target.value })}
              />
            </div>

            <div className="nexa-modal-grid">
              <div className="form-row">
                <label htmlFor="popup-company">Company</label>
                <input
                  id="popup-company"
                  name="company"
                  type="text"
                  required
                  placeholder="Acme Inc."
                  value={fields.company}
                  onChange={(e) => setFields({ ...fields, company: e.target.value })}
                />
              </div>

              <div className="form-row">
                <label htmlFor="popup-budget">Budget</label>
                <select
                  id="popup-budget"
                  name="budget"
                  required
                  value={fields.budget}
                  onChange={(e) => setFields({ ...fields, budget: e.target.value })}
                >
                  <option value="">Select</option>
                  <option value="5k-15k">$5,000 - $15,000</option>
                  <option value="15k-50k">$15,000 - $50,000</option>
                  <option value="50k+">$50,000+</option>
                  <option value="exploring">Exploring</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <label htmlFor="popup-message">What are you building?</label>
              <textarea
                id="popup-message"
                name="message"
                placeholder="A SaaS dashboard, a Shopify rebuild, a marketing site..."
                value={fields.message}
                onChange={(e) => setFields({ ...fields, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-large form-submit"
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Continue to calendar"} <span className="material-icons">arrow_forward</span>
            </button>

            <div className="nexa-modal-footer">
              <button type="button" className="nexa-modal-link" onClick={() => close(true)}>
                Not now
              </button>
              <button type="button" className="nexa-modal-link" onClick={() => close(true)}>
                Don’t show again (this session)
              </button>
            </div>
          </form>
        ) : (
          <div className="nexa-modal-success">
            <div className="form-success-icon" style={{ margin: "0 auto 14px" }}>
              <span className="material-icons" style={{ fontSize: "32px" }}>
                check_circle
              </span>
            </div>
            <h3 className="nexa-modal-title">Almost there!</h3>
            <p className="nexa-modal-desc">Pick a time that works for you. We’ll confirm by email.</p>
            <a
              href="https://calendly.com/your-nexa-link/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-large"
              style={{ marginTop: "18px", display: "inline-flex", alignItems: "center", gap: "8px" }}
              onClick={() => close(true)}
            >
              Choose a time on Calendly <span className="material-icons">arrow_forward</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

