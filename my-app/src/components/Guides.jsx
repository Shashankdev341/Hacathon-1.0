import React from "react";

const guidesData = [
  { title: "🏫 Schools", desc: "Evacuation drills, safe assembly zones, and first-aid training for students." },
  { title: "🎓 Colleges", desc: "Emergency committees, awareness campaigns, and shelter-in-place strategies." },
  { title: "🏙️ Public Places", desc: "Emergency exits, communication protocols, and quick response training." },
];

export default function Guides() {
  return (
    <section id="guides">
      <h2>Guides & Preparedness</h2>
      <div className="timeline">
        {guidesData.map((guide, index) => (
          <div className={`guide-container ${index % 2 === 0 ? "left" : "right"}`} key={index}>
            <div className="guide-box">
              <h3>{guide.title}</h3>
              <p>{guide.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
