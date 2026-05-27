"use client";

import React, { useEffect, useRef } from "react";

export default function WhyUsRail() {
  const whyUsRailRef = useRef<HTMLDivElement>(null);
  const whyUsTrackRef = useRef<HTMLDivElement>(null);

  const railState = useRef({
    currentX: 0,
    lastTick: 0,
    isDragging: false,
    isPaused: false,
    dragStartX: 0,
    dragStartXPos: 0,
    whyUsRaf: 0
  });

  const getLoopWidth = () => {
    const track = whyUsTrackRef.current;
    if (!track) return 0;
    return track.scrollWidth / 2;
  };

  useEffect(() => {
    const track = whyUsTrackRef.current;
    const rail = whyUsRailRef.current;
    if (!track || !rail) return;

    const animateWhyUsRail = (ts: number) => {
      if (railState.current.isPaused || railState.current.isDragging) {
        railState.current.lastTick = ts;
        railState.current.whyUsRaf = window.requestAnimationFrame(animateWhyUsRail);
        return;
      }
      if (!railState.current.lastTick) railState.current.lastTick = ts;
      const dt = ts - railState.current.lastTick;
      railState.current.lastTick = ts;

      const loopWidth = getLoopWidth();
      if (loopWidth > 0) {
        railState.current.currentX -= dt * 0.07; // Peppier speed (0.07 px/ms)
        if (railState.current.currentX <= -loopWidth) railState.current.currentX += loopWidth;
        if (railState.current.currentX > 0) railState.current.currentX -= loopWidth;
        track.style.transform = `translate3d(${railState.current.currentX}px, 0, 0) rotate(-0.5deg)`;
      }

      railState.current.whyUsRaf = window.requestAnimationFrame(animateWhyUsRail);
    };

    railState.current.whyUsRaf = window.requestAnimationFrame(animateWhyUsRail);

    // Mouse drag
    const handleMouseDown = (e: MouseEvent) => {
      railState.current.isDragging = true;
      rail.classList.add("dragging");
      railState.current.dragStartX = e.clientX;
      railState.current.dragStartXPos = railState.current.currentX;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!railState.current.isDragging) return;
      const delta = e.clientX - railState.current.dragStartX;
      railState.current.currentX = railState.current.dragStartXPos + delta;

      const loopWidth = getLoopWidth();
      if (railState.current.currentX <= -loopWidth) railState.current.currentX += loopWidth;
      if (railState.current.currentX > 0) railState.current.currentX -= loopWidth;
      track.style.transform = `translate3d(${railState.current.currentX}px, 0, 0) rotate(-0.5deg)`;
    };

    const handleMouseUp = () => {
      if (railState.current.isDragging) {
        railState.current.isDragging = false;
        rail.classList.remove("dragging");
      }
    };

    // Mobile touch
    const handleTouchStart = (e: TouchEvent) => {
      railState.current.isDragging = true;
      rail.classList.add("dragging");
      railState.current.dragStartX = e.touches[0].clientX;
      railState.current.dragStartXPos = railState.current.currentX;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!railState.current.isDragging) return;
      const delta = e.touches[0].clientX - railState.current.dragStartX;
      railState.current.currentX = railState.current.dragStartXPos + delta;

      const loopWidth = getLoopWidth();
      if (railState.current.currentX <= -loopWidth) railState.current.currentX += loopWidth;
      if (railState.current.currentX > 0) railState.current.currentX -= loopWidth;
      track.style.transform = `translate3d(${railState.current.currentX}px, 0, 0) rotate(-0.5deg)`;
    };

    rail.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    rail.addEventListener("touchstart", handleTouchStart, { passive: true });
    rail.addEventListener("touchmove", handleTouchMove, { passive: true });
    rail.addEventListener("touchend", handleMouseUp, { passive: true });
    rail.addEventListener("touchcancel", handleMouseUp, { passive: true });

    return () => {
      window.cancelAnimationFrame(railState.current.whyUsRaf);
      rail.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);

      rail.removeEventListener("touchstart", handleTouchStart);
      rail.removeEventListener("touchmove", handleTouchMove);
      rail.removeEventListener("touchend", handleMouseUp);
      rail.removeEventListener("touchcancel", handleMouseUp);
    };
  }, []);

  const handleRailArrowClick = (direction: "prev" | "next") => {
    const track = whyUsTrackRef.current;
    if (!track) return;
    const card = track.querySelector(".why-card") as HTMLElement;
    const jump = card ? card.offsetWidth + 30 : 400; // card width + gap (30px)

    if (direction === "prev") {
      railState.current.currentX += jump;
      const loopWidth = getLoopWidth();
      if (railState.current.currentX > 0) railState.current.currentX -= loopWidth;
    } else {
      railState.current.currentX -= jump;
      const loopWidth = getLoopWidth();
      if (railState.current.currentX <= -loopWidth) railState.current.currentX += loopWidth;
    }

    track.style.transition = "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)";
    track.style.transform = `translate3d(${railState.current.currentX}px, 0, 0) rotate(-0.5deg)`;
    setTimeout(() => {
      track.style.transition = "";
    }, 500);
  };

  return (
    <section className="wd-why-us-section">
      <div className="container">
        <div className="section-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <span className="eyebrow">Why Web Development?</span>
            <h2>Why Ambitious Brands Choose Nexa</h2>
          </div>
          {/* Custom Carousel Arrows */}
          <div className="carousel-controls" style={{ margin: 0 }}>
            <button 
              type="button" 
              className="carousel-btn prev-btn why-arrow-prev" 
              onClick={() => handleRailArrowClick("prev")}
              onMouseEnter={() => { railState.current.isPaused = true; }}
              onMouseLeave={() => { railState.current.isPaused = false; }}
            >
              <span className="material-icons">arrow_back</span>
            </button>
            <button 
              type="button" 
              className="carousel-btn next-btn why-arrow-next" 
              onClick={() => handleRailArrowClick("next")}
              onMouseEnter={() => { railState.current.isPaused = true; }}
              onMouseLeave={() => { railState.current.isPaused = false; }}
            >
              <span className="material-icons">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      <div 
        ref={whyUsRailRef} 
        className="wd-why-us-rail" 
        id="whyUsRail"
      >
        <div 
          ref={whyUsTrackRef} 
          className="why-us-grid" 
          style={{ transform: "translate3d(0px, 0, 0) rotate(-0.5deg)" }}
        >
          {[1, 2].map((setIndex) => (
            <React.Fragment key={setIndex}>
              <div 
                className="why-card"
                onMouseEnter={() => { railState.current.isPaused = true; }}
                onMouseLeave={() => { railState.current.isPaused = false; }}
                onTouchStart={() => { railState.current.isPaused = true; }}
                onTouchEnd={() => { railState.current.isPaused = false; }}
              >
                <div className="why-lottie" data-animation-key="shield" style={{ width: "64px", height: "64px" }}></div>
                <h4 className="why-card-title">Reliable Quality</h4>
                <p className="why-card-desc">We follow top industry web engineering standards with fully tested responsive visuals, ensuring absolute reliability.</p>
              </div>
              <div 
                className="why-card"
                onMouseEnter={() => { railState.current.isPaused = true; }}
                onMouseLeave={() => { railState.current.isPaused = false; }}
                onTouchStart={() => { railState.current.isPaused = true; }}
                onTouchEnd={() => { railState.current.isPaused = false; }}
              >
                <div className="why-lottie" data-animation-key="clock" style={{ width: "64px", height: "64px" }}></div>
                <h4 className="why-card-title">On-Time Delivery</h4>
                <p className="why-card-desc">We operate in rapid, agile 2-week sprints with transparent tracking and weekly clickable progress milestones.</p>
              </div>
              <div 
                className="why-card"
                onMouseEnter={() => { railState.current.isPaused = true; }}
                onMouseLeave={() => { railState.current.isPaused = false; }}
                onTouchStart={() => { railState.current.isPaused = true; }}
                onTouchEnd={() => { railState.current.isPaused = false; }}
              >
                <div className="why-lottie" data-animation-key="chart" style={{ width: "64px", height: "64px" }}></div>
                <h4 className="why-card-title">Proven Analytics</h4>
                <p className="why-card-desc">Every line of code is structured to perform, improving conversion rates, Core Web Vitals, and Lighthouse scores.</p>
              </div>
              <div 
                className="why-card"
                onMouseEnter={() => { railState.current.isPaused = true; }}
                onMouseLeave={() => { railState.current.isPaused = false; }}
                onTouchStart={() => { railState.current.isPaused = true; }}
                onTouchEnd={() => { railState.current.isPaused = false; }}
              >
                <div className="why-lottie" data-animation-key="settings" style={{ width: "64px", height: "64px" }}></div>
                <h4 className="why-card-title">Scalable Backends</h4>
                <p className="why-card-desc">Custom database architectures built on Node or Python designed to easily scale from 1,000 to millions of requests.</p>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
