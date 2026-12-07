import React, { useMemo, useState } from "react";

const PERKS = [
  {
    icon: "fa-plane",
    title: "Annual Travel Credits",
    desc: "A yearly travel allowance to explore the destinations we sell — no exceptions, no fine print.",
  },
  {
    icon: "fa-passport",
    title: "Visa & Documentation Support",
    desc: "End-to-end visa assistance and travel paperwork help for every trip you take, on us.",
  },
  {
    icon: "fa-heart-pulse",
    title: "Health & Travel Insurance",
    desc: "Medical and travel insurance cover for you and your immediate family, wherever you're posted.",
  },
  {
    icon: "fa-graduation-cap",
    title: "IATA & Industry Certifications",
    desc: "Sponsored certifications, ticketing courses, and conference passes to grow your travel-trade expertise.",
  },
  {
    icon: "fa-umbrella-beach",
    title: "Flexible Leave",
    desc: "Take the time you need to travel, rest, and recharge — we trust you to manage it.",
  },
  {
    icon: "fa-users",
    title: "Small, Close-Knit Teams",
    desc: "Flat structure, direct ownership, and colleagues who love this industry as much as you do.",
  },
];

const ACHIEVEMENTS = [
  {
    icon: "fa-award",
    year: "Since 2014",
    title: "IATA Accredited Agency",
    desc: "Certified by the International Air Transport Association for global ticketing and fare compliance.",
  },
  {
    icon: "fa-certificate",
    year: "2019",
    title: "ISO 9001:2015 Certified",
    desc: "Independently audited for quality management across every booking and travel operation.",
  },
  {
    icon: "fa-star",
    year: "2021–2025",
    title: "TripAdvisor Travellers' Choice",
    desc: "Awarded five years running for consistently outstanding traveller satisfaction scores.",
  },
  {
    icon: "fa-landmark",
    year: "Since 2015",
    title: "Ministry of Tourism Approved",
    desc: "Government-approved outbound and inbound tour operator, renewed every licensing cycle.",
  },
  {
    icon: "fa-leaf",
    year: "2022",
    title: "Sustainable Travel Certified",
    desc: "Audited for responsible-tourism practices across our partner hotels and ground operators.",
  },
  {
    icon: "fa-trophy",
    year: "2023",
    title: "Best Travel Agency — South Asia",
    desc: "Recognised at the Global Tourism Excellence Awards for itinerary quality and service.",
  },
];

const POSITIONS = [
  {
    id: "p1",
    title: "Senior Travel Consultant",
    dept: "Sales & Consulting",
    location: "Mumbai · On-site",
    type: "Full-time",
  },
  {
    id: "p2",
    title: "Corporate Travel Sales Executive",
    dept: "Sales & Consulting",
    location: "Coimbatore · Hybrid",
    type: "Full-time",
  },
  {
    id: "p3",
    title: "Tour Operations Executive",
    dept: "Operations",
    location: "Coimbatore · On-site",
    type: "Full-time",
  },
  {
    id: "p4",
    title: "Visa & Documentation Specialist",
    dept: "Operations",
    location: "Mumbai · On-site",
    type: "Full-time",
  },
  {
    id: "p5",
    title: "Group Tour Coordinator",
    dept: "Operations",
    location: "Coimbatore · On-site",
    type: "Full-time",
  },
  {
    id: "p6",
    title: "Destination Partnerships Manager",
    dept: "Destination Management",
    location: "Dubai · On-site",
    type: "Full-time",
  },
  {
    id: "p7",
    title: "Holiday Package Designer",
    dept: "Destination Management",
    location: "Remote",
    type: "Full-time",
  },
  {
    id: "p8",
    title: "Performance Marketing Specialist — Travel",
    dept: "Marketing",
    location: "Mumbai · Hybrid",
    type: "Full-time",
  },
  {
    id: "p9",
    title: "Content & SEO Writer — Travel",
    dept: "Marketing",
    location: "Remote",
    type: "Contract",
  },
  {
    id: "p10",
    title: "Customer Experience Associate",
    dept: "Customer Experience",
    location: "Coimbatore · On-site",
    type: "Full-time",
  },
];

const DEPARTMENTS = ["All", ...new Set(POSITIONS.map((p) => p.dept))];

export default function CareerContent() {
  const [activeDept, setActiveDept] = useState("All");

  const filteredPositions = useMemo(() => {
    if (activeDept === "All") return POSITIONS;
    return POSITIONS.filter((p) => p.dept === activeDept);
  }, [activeDept]);

  return (
    <>
      {/* ============ PERKS ============ */}
      <section className="career-section" id="culture">
        <div className="career-section-inner">
          <p className="eyebrow">Why Join Us</p>
          <h2>A team that travels as much as it talks about travel</h2>
          <div className="perks-grid">
            {PERKS.map((perk) => (
              <div className="perk-card" key={perk.title}>
                <div className="perk-icon">
                  <i className={`fa-solid ${perk.icon}`}></i>
                </div>
                <h3>{perk.title}</h3>
                <p>{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ACHIEVEMENTS & CERTIFICATIONS ============ */}
      <section className="career-section alt" id="achievements">
        <div className="career-section-inner">
          <p className="eyebrow">Recognition</p>
          <h2>Achievements &amp; certifications that back every itinerary</h2>
          <div className="achievements-grid">
            {ACHIEVEMENTS.map((a) => (
              <div className="achievement-card" key={a.title}>
                <span className="achievement-year">{a.year}</span>
                <div className="achievement-icon">
                  <i className={`fa-solid ${a.icon}`}></i>
                </div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ OPEN POSITIONS ============ */}
      <section className="career-section" id="openings">
        <div className="career-section-inner">
          <p className="eyebrow">Open Roles</p>
          <h2>Find your next trip — the career kind</h2>

          <div className="dept-filter">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                className={`dept-pill ${activeDept === dept ? "active" : ""}`}
                onClick={() => setActiveDept(dept)}
              >
                {dept}
              </button>
            ))}
          </div>

          <div className="positions-list">
            {filteredPositions.map((job) => (
              <div className="position-card" key={job.id}>
                <div className="position-info">
                  <h3>{job.title}</h3>
                  <div className="position-meta">
                    <span>
                      <i className="fa-solid fa-building"></i> {job.dept}
                    </span>
                    <span>
                      <i className="fa-solid fa-location-dot"></i>{" "}
                      {job.location}
                    </span>
                    <span>
                      <i className="fa-solid fa-clock"></i> {job.type}
                    </span>
                  </div>
                </div>
                <a href="/contact/" className="btn-primary sm">
                  Apply <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            ))}

            {filteredPositions.length === 0 && (
              <p className="no-positions">
                No open roles in this department right now — check back soon.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="career-cta">
        <div className="career-cta-inner">
          <h2>Don't see the right role?</h2>
          <p>
            We're always happy to hear from good people who love this
            industry. Send us your resume and tell us where you'd fit in.
          </p>
          <a href="mailto:careers@gst.com" className="btn-primary">
            Email Your Resume <i className="fa-solid fa-paper-plane"></i>
          </a>
        </div>
      </section>
    </>
  );
}