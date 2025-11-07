import React from "react";
import "./HeroPage.css";
import heroImage from "../assets/heroImage.jpg"; // make sure this path is correct

const HeroPage = () => {
  // Scroll back to Navbar section smoothly
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      id="hero-section" // this lets navbar button scroll here
      className="hero-container"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <div className="hero-badge">Exclusive for Garment Manufacturers</div>

          <h1 className="hero-title">
            Is Your Garment Factory <br /> Leaving Lakhs on the Table?
          </h1>

          <p className="hero-subtitle">
            Uncover hidden inefficiencies across 7 critical business areas — and
            get a growth roadmap from a director-level industry expert.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn" onClick={() => scrollToSection("form-section")}>
              Start Your Assessment →
            </button>
            <button className="secondary-btn" onClick={() => scrollToSection("how-it-works")}>
              How It Works
            </button>
          </div>

          <div className="hero-footer">
            <span>🕒 15–20 Minutes</span>
            <span>🔒 100% Confidential</span>
            <span>👨‍🏫 Expert-Led</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroPage;
