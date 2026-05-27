// "use client";

// import React, { useState, useEffect, useRef } from "react";

// export default function Cases() {
//   const [activeProjectIndex, setActiveProjectIndex] = useState(0);
//   const projectTrackRef = useRef<HTMLDivElement>(null);
//   const projectNumbersRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const track = projectTrackRef.current;
//     if (!track) return;
//     const projectItems = Array.from(track.querySelectorAll(".project-target")) as HTMLElement[];
//     const numbersTrack = projectNumbersRef.current;
//     if (projectItems.length === 0 || !numbersTrack) return;

//     const numbers = Array.from(numbersTrack.querySelectorAll(".project-number")) as HTMLElement[];

//     const syncProjectDisplay = (index: number) => {
//       const numberHeight = numbers[0] ? numbers[0].offsetHeight : 160;
//       numbers.forEach((num) => num.classList.remove("active"));
//       if (numbers[index]) {
//         numbers[index].classList.add("active");
//       }
//       numbersTrack.style.transform = `translateY(-${index * numberHeight}px)`;
//       projectItems.forEach((item) => item.classList.remove("active"));
//       if (projectItems[index]) {
//         projectItems[index].classList.add("active");
//       }
//       setActiveProjectIndex(index);
//     };

//     const getProjectActivationLine = () => {
//       return window.innerWidth <= 768 ? window.innerHeight * 0.4 : window.innerHeight * 0.52;
//     };

//     const updateActiveProject = () => {
//       const activationLine = getProjectActivationLine();
//       let nextIndex = activeProjectIndex;
//       let closestDistance = Number.POSITIVE_INFINITY;

//       projectItems.forEach((item, index) => {
//         const rect = item.getBoundingClientRect();
//         const itemCenter = rect.top + rect.height / 2;
//         const distance = Math.abs(itemCenter - activationLine);

//         if (distance < closestDistance) {
//           closestDistance = distance;
//           nextIndex = index;
//         }
//       });

//       if (nextIndex !== activeProjectIndex) {
//         syncProjectDisplay(nextIndex);
//       }
//     };

//     let projectTicking = false;
//     const requestProjectSync = () => {
//       if (!projectTicking) {
//         projectTicking = true;
//         window.requestAnimationFrame(() => {
//           updateActiveProject();
//           projectTicking = false;
//         });
//       }
//     };

//     // Initial setup
//     syncProjectDisplay(0);
//     window.addEventListener("scroll", requestProjectSync, { passive: true });
//     window.addEventListener("resize", requestProjectSync);

//     return () => {
//       window.removeEventListener("scroll", requestProjectSync);
//       window.removeEventListener("resize", requestProjectSync);
//     };
//   }, [activeProjectIndex]);

//   return (
//     <section className="wd-projects-scroller" id="wd-projects">
//       <div className="wd-projects-inner">
//         {/* Left Column -- Sticky Content */}
//         <div className="wd-projects-sticky">
//           <div className="wd-project-numbers-wrap">
//             <div ref={projectNumbersRef} className="wd-project-number-track" id="projectNumberTrack">
//               <div className="project-number active">01</div>
//               <div className="project-number">02</div>
//               <div className="project-number">03</div>
//               <div className="project-number">04</div>
//             </div>
//           </div>
//           <div className="wd-project-sticky-text">
//             <span className="wd-section-label">Web Development Cases</span>
//             <h2 className="wd-section-title">High-Performance Cases Shipped Globally</h2>
//           </div>
//         </div>

//         {/* Right Column -- Scrolling Content */}
//         <div ref={projectTrackRef} className="wd-projects-scroll-track">
//           {/* Project 1 */}
//           <div className="wd-project-item project-target active">
//             <div className="wd-project-image">
//               <img src="/images/services/ecommerce.png" alt="Shopify Rebuild" />
//             </div>
//             <h3 className="wd-project-title">Shopify Store Rebuild</h3>
//             <p className="wd-project-desc">We completely redesigned the checkout funnel and mobile layouts for a premier DTC menswear brand, increasing conversion metrics by +62% in Q1 alone.</p>
//             <div className="wd-project-tags">
//               <span className="wd-project-tag">Shopify</span>
//               <span className="wd-project-tag">DTC</span>
//               <span className="wd-project-tag">UX Design</span>
//             </div>
//           </div>

//           {/* Project 2 */}
//           <div className="wd-project-item project-target">
//             <div className="wd-project-image">
//               <img src="/images/services/business.png" alt="SaaS Dashboard" />
//             </div>
//             <h3 className="wd-project-title">Helio Analytics SaaS Dashboard</h3>
//             <p className="wd-project-desc">Rebuilt a template-based corporate interface into a custom high-performance Next.js application, improving demo bookings by nearly 3x.</p>
//             <div className="wd-project-tags">
//               <span className="wd-project-tag">Next.js</span>
//               <span className="wd-project-tag">SaaS</span>
//               <span className="wd-project-tag">Analytics</span>
//             </div>
//           </div>

//           {/* Project 3 */}
//           <div className="wd-project-item project-target">
//             <div className="wd-project-image">
//               <img src="https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?q=80&w=900&auto=format&fit=crop" alt="RouteForge Logistics" />
//             </div>
//             <h3 className="wd-project-title">RouteForge Logistics Control</h3>
//             <p className="wd-project-desc">Architected and deployed a WebSockets-driven vehicle dashboard on AWS, successfully scaling to support over 2,400 active drivers daily.</p>
//             <div className="wd-project-tags">
//               <span className="wd-project-tag">React</span>
//               <span className="wd-project-tag">AWS</span>
//               <span className="wd-project-tag">WebSockets</span>
//             </div>
//           </div>

//           {/* Project 4 */}
//           <div className="wd-project-item project-target">
//             <div className="wd-project-image">
//               <img src="https://images.unsplash.com/photo-1504484488445-70286cd74785?q=80&w=900&auto=format&fit=crop" alt="Verda Wellness" />
//             </div>
//             <h3 className="wd-project-title">Verda Wellness Booking Engine</h3>
//             <p className="wd-project-desc">Built a custom HIPAA-compliant two-sided portal for appointment bookings, integrating secure Stripe Connect payouts.</p>
//             <div className="wd-project-tags">
//               <span className="wd-project-tag">Next.js</span>
//               <span className="wd-project-tag">Stripe</span>
//               <span className="wd-project-tag">HIPAA</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
