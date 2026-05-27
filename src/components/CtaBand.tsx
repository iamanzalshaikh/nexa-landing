import React from "react";

interface CtaBandProps {
  label: string;
  title: string;
  desc: string;
  primaryText: string;
  primaryUrl: string;
  secondaryText: string;
  secondaryUrl: string;
  isSecondaryExternal?: boolean;
}

export default function CtaBand({
  label,
  title,
  desc,
  primaryText,
  primaryUrl,
  secondaryText,
  secondaryUrl,
  isSecondaryExternal = false,
}: CtaBandProps) {
  return (
    <section className="wd-cta-band">
      <div className="wd-cta-band-inner">
        <div className="wd-cta-band-label">{label}</div>
        <h2 className="wd-cta-band-title">{title}</h2>
        <p className="wd-cta-band-desc">{desc}</p>
        <div className="wd-cta-band-btns">
          <a href={primaryUrl} className="wd-btn wd-btn--white">
            {primaryText}
          </a>
          {isSecondaryExternal ? (
            <a href={secondaryUrl} target="_blank" rel="noopener noreferrer" className="wd-btn wd-btn--ghost-white">
              {secondaryText}
            </a>
          ) : (
            <a href={secondaryUrl} className="wd-btn wd-btn--ghost-white">
              {secondaryText}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
