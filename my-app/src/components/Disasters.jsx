import React from "react";

const disastersData = [
  { emoji: "🌊", title: "Floods", desc: "Precautions and safety tips to stay safe during floods." },
  { emoji: "🔥", title: "Fires", desc: "How to react quickly and minimize fire hazards." },
  { emoji: "🌎", title: "Earthquakes", desc: "Drop, Cover, Hold On – learn earthquake drills." },
  { emoji: "🌪️", title: "Cyclones", desc: "Emergency measures and evacuation planning tips." },
];

export default function Disasters() {
  return (
    <section id="disasters">
      <h2>Types of Disasters</h2>
      <div className="cards">
        {disastersData.map((item, index) => (
          <div className="disaster-card" key={index}>
            <span>{item.emoji}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
