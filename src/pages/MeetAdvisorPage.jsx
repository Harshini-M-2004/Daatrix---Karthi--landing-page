import React from "react";
import "./MeetAdvisorPage.css";
import advisorImage from "../assets/advisor.jpg"; 

const MeetYourExpertAdvisor = () => {
  return (
    <section className="advisor-section">
      <div className="advisor-container">
        <div className="advisor-image">
          <img src={advisorImage} alt="Expert Advisor" />
        </div>

        <div className="advisor-content">
          <span className="advisor-badge">Expert Guidance Included</span>
          <h2 className="advisor-title">Meet Your Expert Advisor</h2>
          <p className="advisor-description">
            Your 30-minute consultation will be conducted by a{" "}
            <strong>director-level expert with 15+ years of experience</strong>{" "}
            in textile and garment manufacturing operations.
          </p>

          <ul className="advisor-points">
            <li>
              <span className="advisor-icon">🏆</span> Successfully led
              turnarounds for multiple{" "}
              <strong>₹500cr+ operations</strong> across India
            </li>
            <li>
              <span className="advisor-icon">💡</span> Deep expertise in
              production efficiency, cost optimization, and scaling operations
            </li>
            <li>
              <span className="advisor-icon">📘</span> Understands the unique
              challenges of Indian garment manufacturing inside-out
            </li>
          </ul>

          <blockquote className="advisor-quote">
            “This isn’t generic consulting advice. Your expert will interpret
            your specific results and help you design a practical action roadmap
            that fits your factory’s reality.”
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default MeetYourExpertAdvisor;
