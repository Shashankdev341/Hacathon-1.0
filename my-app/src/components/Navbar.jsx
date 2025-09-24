import React, { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav>
      <div className="logo">🌍 Disaster<span>Safe</span></div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><a href="#home">Home</a></li>
        <li>
          <a href="#disasters">Disasters ▾</a>
          <div className="dropdown">
            <a href="#">🌊 Flood</a>
            <a href="#">🔥 Fire</a>
            <a href="#">🌎 Earthquake</a>
            <a href="#">🌪️ Cyclone</a>
          </div>
        </li>
        <li>
          <a href="#guides">Guides ▾</a>
          <div className="dropdown">
            <a href="#">🏫 Schools</a>
            <a href="#">🎓 Colleges</a>
            <a href="#">🏙️ Public Places</a>
          </div>
        </li>
        <li><a href="#resources">Resources</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </nav>
  );
}
