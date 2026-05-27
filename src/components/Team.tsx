import React from "react";

export default function Team() {
  return (
    <section id="team" className="team">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">The people behind Nexa</span>
          <h2>You hire us. You actually get us.</h2>
          <p>
            No account managers, no offshore handoffs, no anonymous engineers. The team that pitches your project is the team that builds it. Globally distributed studio working across flexible shifts.
          </p>
        </div>

        <div className="team-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)", maxWidth: "800px", margin: "0 auto" }}>
          <div className="team-card">
            <img className="team-image" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=520&auto=format&fit=crop" alt="Founder of Nexa Solutions" loading="lazy" />
            <div className="team-name">[Founder Name]</div>
            <div className="team-role">Founder · Strategy &amp; Engineering</div>
            <p className="team-bio">8+ years building products for startups and enterprises. Leads strategy, scoping, and architectural decisions on every project. Previously at [past company].</p>
          </div>
          <div className="team-card">
            <img className="team-image" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=520&auto=format&fit=crop" alt="Lead Engineer at Nexa Solutions" loading="lazy" />
            <div className="team-name">[Lead Engineer]</div>
            <div className="team-role">Lead Engineer · Full-Stack</div>
            <p className="team-bio">Specializes in React, Next.js, and Node.js. Has shipped over 60 production apps across SaaS, e-commerce, and fintech industries.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
