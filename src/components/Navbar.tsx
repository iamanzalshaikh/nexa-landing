"use client";

import React, { useState, useEffect } from "react";
import { gsap } from "gsap";

export default function Navbar() {
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Smooth scroll for anchor links using GSAP
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    
    if (targetId === "body" || targetId === "#" || targetId === "/") {
      gsap.to(window, {
        duration: 1.2,
        scrollTo: { y: 0 },
        ease: "power3.inOut"
      });
      setMobileMenuOpen(false);
      return;
    }

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerOffset = 80;
      gsap.to(window, {
        duration: 1.2,
        scrollTo: { y: targetElement, offsetY: headerOffset },
        ease: "power3.inOut"
      });
    }
    setMobileMenuOpen(false);
  };

  // Navbar Scroll Float Effect
  useEffect(() => {
    const handleScroll = () => {
      setNavbarScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close Mobile Menu on resize or ESC
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <nav className={`navbar ${navbarScrolled ? "scrolled" : ""} ${mobileMenuOpen ? "open" : ""}`} id="navbar">
      <a href="#" className="logo" onClick={(e) => handleAnchorClick(e, "body")}>
        <img src="/images/logo/logo.png" alt="Nexa Solutions Logo" style={{ width: "48px", height: "48px", objectFit: "contain", display: "block" }} />
        <span className="logo-name">Nexa Solutions</span>
      </a>
      
      <ul className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
        <li><a href="#wd-types" onClick={(e) => handleAnchorClick(e, "#wd-types")}>What We Build</a></li>
        <li><a href="#process" onClick={(e) => handleAnchorClick(e, "#process")}>How We Work</a></li>
        <li><a href="#comparison" onClick={(e) => handleAnchorClick(e, "#comparison")}>Comparison</a></li>
        <li><a href="#wd-quality" onClick={(e) => handleAnchorClick(e, "#wd-quality")}>Our Standards</a></li>
        <li><a href="#wd-stacks" onClick={(e) => handleAnchorClick(e, "#wd-stacks")}>Tech Stack</a></li>
        <li><a href="#in-depth" onClick={(e) => handleAnchorClick(e, "#in-depth")}>In-Depth</a></li>
        <li><a href="#faq" onClick={(e) => handleAnchorClick(e, "#faq")}>FAQ</a></li>
        <li><a href="#book" className="nav-cta" onClick={(e) => handleAnchorClick(e, "#book")}>Book a Call</a></li>
      </ul>
      
      <button 
        className={`hamburger ${mobileMenuOpen ? "open" : ""}`} 
        id="hamburgerBtn" 
        aria-label="Toggle navigation" 
        aria-expanded={mobileMenuOpen ? "true" : "false"}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}
