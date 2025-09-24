import React from "react";

export default function Home() {
  return (
    <section id="home">
      <video autoPlay muted loop playsInline className="bg-video">
        <source src="Earth.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="home-content">
        <h1>Stay prepared and Stay Safe 🌍</h1>
        <p>Learn how to react during natural disasters and connect with NGOs instantly.</p>
      </div>
    </section>
  );
}
