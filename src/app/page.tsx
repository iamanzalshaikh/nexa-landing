"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import Script from "next/script";
import "./web-dev.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollToPlugin);
}

// Import modular components
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Certified from "@/components/Certified";
import Partners from "@/components/Partners";
import WebsiteTypes from "@/components/WebsiteTypes";
import CtaBand from "@/components/CtaBand";
import CmsSystems from "@/components/CmsSystems";
import QualityPillars from "@/components/QualityPillars";
import USP from "@/components/USP";
import TechStacks from "@/components/TechStacks";
import Team from "@/components/Team";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Longform from "@/components/Longform";
import Comparison from "@/components/Comparison";


import FAQ from "@/components/FAQ";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import LeadPopup from "@/components/LeadPopup";

export default function WebDevelopmentPage() {
  // --- 1. Global Scroll Reveal Intersection Observer ---
  useEffect(() => {
    const revealEls = document.querySelectorAll(
      ".reveal, .wd-reveal, .wd-reveal-left, .wd-reveal-right, .wd-stack-category"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = parseInt(el.dataset.delay || "0", 10);
            setTimeout(() => {
              el.classList.add("visible");
              el.classList.add("wd-visible");
            }, delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // --- 2. Global Lottie Animators Loader ---
  useEffect(() => {
    const initLottieIcons = () => {
      const lottieLib = (window as any).lottie;
      const animationRegistry = (window as any).NEXA_ANIMATIONS || (window as any).whyUsAnimations;

      if (!lottieLib) {
        return;
      }

      document.querySelectorAll(".why-lottie").forEach((iconEl) => {
        const key = iconEl.getAttribute("data-animation-key");
        const path = iconEl.getAttribute("data-animation");
        const animationData = (animationRegistry && key) ? animationRegistry[key] : null;

        if (!path && !animationData) return;

        const options: any = {
          container: iconEl,
          renderer: "svg",
          loop: true,
          autoplay: true,
          rendererSettings: {
            preserveAspectRatio: "xMidYMid meet"
          }
        };

        if (animationData) {
          options.animationData = animationData;
        } else {
          options.path = path;
        }

        try {
          iconEl.innerHTML = "";
          lottieLib.loadAnimation(options);
        } catch (err) {
          console.warn("Lottie load failed on element:", key || path, err);
        }
      });
    };

    if ((window as any).lottie) {
      initLottieIcons();
    } else {
      const checkLottie = setInterval(() => {
        if ((window as any).lottie) {
          initLottieIcons();
          clearInterval(checkLottie);
        }
      }, 200);
      return () => clearInterval(checkLottie);
    }
  }, []);

  // Butter-Smooth Desktop Wheel Inertial Scrolling with GSAP
  useEffect(() => {
    if (typeof window === "undefined") return;

    const scrollSpeed = 140; // Perfectly balanced pixels per wheel tick for a smooth, natural step
    const scrollTime = 0.5;   // Snap response (500ms) to eliminate any perceived delay
    let targetScroll = window.scrollY;

    const handleWheel = (e: WheelEvent) => {
      // Heuristic to detect trackpads (they send small/fractional deltaY and already have native smooth scrolling)
      const isTrackpad = !Number.isInteger(e.deltaY) || (e.deltaMode === 0 && Math.abs(e.deltaY) < 30);
      
      if (isTrackpad) {
        // Let trackpad scroll naturally to preserve native gestures and OS acceleration
        return;
      }

      e.preventDefault();

      // Determine scroll direction
      const direction = e.deltaY > 0 ? 1 : -1;
      
      // Accumulate target from the last calculated target instead of current window.scrollY
      targetScroll = targetScroll + direction * scrollSpeed;

      // Clamp target scroll within page boundaries
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = Math.max(0, Math.min(targetScroll, maxScroll));

      gsap.to(window, {
        duration: scrollTime,
        scrollTo: { y: targetScroll },
        ease: "power2.out", // Responsive quadratic deceleration
        overwrite: "auto"
      });
    };

    // Update targetScroll on manual anchor, trackpad, or scrollbar changes
    let scrollTimeout: any;
    const handleScroll = () => {
      if (!gsap.isTweening(window)) {
        targetScroll = window.scrollY;
      }
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        targetScroll = window.scrollY;
      }, 100);
    };

    // Cancel tween if user manually interacts (clicks, keypresses, touches)
    const handleManualInterrupt = () => {
      if (gsap.isTweening(window)) {
        gsap.killTweensOf(window);
        targetScroll = window.scrollY;
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Only interrupt for scroll-related keys
      const scrollKeys = ["ArrowUp", "ArrowDown", " ", "PageUp", "PageDown", "Home", "End"];
      if (scrollKeys.includes(e.key)) {
        handleManualInterrupt();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousedown", handleManualInterrupt);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("touchstart", handleManualInterrupt);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousedown", handleManualInterrupt);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("touchstart", handleManualInterrupt);
      clearTimeout(scrollTimeout);
    };
  }, []);

  return (
    <>
      {/* CDN Script dependencies */}
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js" strategy="beforeInteractive" />
      <Script src="/animations/why-us-animations.js" strategy="afterInteractive" />

      {/* Navigation Bar */}
      <Navbar />

      {/* Lead capture popup (shows once per session) */}
      <LeadPopup delayMs={5500} />

      <main className="webdev-page">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Certified Agency Section */}
        <Certified />

        {/* Comparison Section */}
        <Comparison />

        {/* 3. Partners Section */}
        <Partners />

        {/* 4. Types of Websites Section */}
        <WebsiteTypes />

        {/* 5. Inline CTA 1 */}
        <CtaBand 
          label="Not sure where to start?"
          title="Let Us Find the Right Fit for Your Business"
          desc="Tell us your idea in 2 minutes. We will assess your goals and recommend the exact type of website that will drive the most impact for your business."
          primaryText="Book a Free Consultation"
          primaryUrl="#book"
          secondaryText="Chat on WhatsApp"
          secondaryUrl="https://wa.me/918077313241"
          isSecondaryExternal={true}
        />

        {/* 6. CMS Platforms visualizer */}
        <CmsSystems />

        {/* 7. Quality Standards Pillars */}
        <QualityPillars />

        {/* 8. Inline CTA 2 */}
        <CtaBand 
          label="Zero Obligation"
          title="Your Website, Built Right -- From Day One"
          desc="Stop settling for templates that look like everyone else. Tell us your vision and get a custom proposal within 24 hours."
          primaryText="Request a Free Proposal"
          primaryUrl="#book"
          secondaryText="Explore Our Work First"
          secondaryUrl="#wd-types"
        />

        {/* 9. Core competitive USPs */}
        <USP />

        {/* 10. Technology Stacks Categories */}
        <TechStacks />

        {/* Process Section */}
        <Process />

        {/* 11. Founder & Team bios */}
        <Team />

        {/* 12. Testimonials Section */}
        <Testimonials />

        {/* 13. Longform Section */}
        <Longform />

        {/* 14. Accodion FAQs */}
        <FAQ />

        {/* 15. Inline CTA 3 */}
        <CtaBand 
          label="Need Assistance?"
          title="Already Have a Tech Stack in Mind?"
          desc="Tell us your preferred platform or framework and we will match it with our best-suited engineer. We speak your language -- whether it is Shopify, WordPress, React, or custom Python."
          primaryText="Discuss Your Stack"
          primaryUrl="#book"
          secondaryText="Get a Technical Consultation"
          secondaryUrl="#book"
        />





        {/* 20. Lead Booking Intake Form */}
        <BookingForm />
      </main>

      {/* Brand Footer */}
      <Footer />

      {/* Quick Action floater pills */}
      <FloatingContact />
    </>
  );
}
