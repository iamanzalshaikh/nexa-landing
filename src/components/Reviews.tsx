"use client";

import React, { useRef } from "react";

export default function Reviews() {
  const reviewsGridRef = useRef<HTMLDivElement>(null);

  const handleReviewsArrowClick = (direction: "prev" | "next") => {
    const grid = reviewsGridRef.current;
    if (!grid) return;
    const card = grid.querySelector(".review-card") as HTMLElement;
    const scrollW = card ? card.offsetWidth + 24 : 380;
    
    if (direction === "prev") {
      grid.scrollBy({ left: -scrollW, behavior: "smooth" });
    } else {
      grid.scrollBy({ left: scrollW, behavior: "smooth" });
    }
  };

  return (
    <section className="wd-reviews-section">
      <div className="container">
        <div className="section-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <span className="eyebrow">Customer reviews</span>
            <h2>What our clients say about us.</h2>
          </div>
          {/* Custom Carousel Arrows */}
          <div className="carousel-controls" style={{ margin: 0 }}>
            <button type="button" className="carousel-btn prev-btn reviews-arrow-prev" onClick={() => handleReviewsArrowClick("prev")}>
              <span className="material-icons">arrow_back</span>
            </button>
            <button type="button" className="carousel-btn next-btn reviews-arrow-next" onClick={() => handleReviewsArrowClick("next")}>
              <span className="material-icons">arrow_forward</span>
            </button>
          </div>
        </div>

        <div ref={reviewsGridRef} className="reviews-grid">
          <div className="review-card">
            <div className="review-stars">
              {[...Array(5)].map((_, i) => <span key={i} className="material-icons star-icon">star</span>)}
            </div>
            <p className="review-text">Nexa solutions rebuilt our entire web platform. Absolute top quality, highly structured development, and extremely fast delivery!</p>
            <div className="review-author">
              <strong>CEO · TechCorp</strong>
              <span>Global Client</span>
            </div>
          </div>
          <div className="review-card">
            <div className="review-stars">
              {[...Array(5)].map((_, i) => <span key={i} className="material-icons star-icon">star</span>)}
            </div>
            <p className="review-text">The custom dashboard they built operates with sub-second speeds. Our clients are absolutely wowed. Highly recommend them!</p>
            <div className="review-author">
              <strong>CTO · FinFlow</strong>
              <span>SaaS Partner</span>
            </div>
          </div>
          <div className="review-card">
            <div className="review-stars">
              {[...Array(5)].map((_, i) => <span key={i} className="material-icons star-icon">star</span>)}
            </div>
            <p className="review-text">Weekly demo deliveries and clear communication loops on Slack. We were never left wondering about progress. Exceptionally professional!</p>
            <div className="review-author">
              <strong>Marketing Lead · DTC Goods</strong>
              <span>DTC Brand</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
