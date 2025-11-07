import React from "react";
import "./ConsultationSlotSection.css";

const ConsultationSlotSection = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section className="consultation-section">
      <div className="consultation-container">
        <div className="consultation-left">
          <div className="icon-circle">
            <span className="clock-icon">⏱️</span>
          </div>
          <div className="consultation-text">
            <h3>Limited Consultation Slots Available</h3>
            <p>
              We offer only{" "}
              <span className="highlight">
                30 free expert consultation calls per month.
              </span>{" "}
              Once they’re gone, only the assessment report will be available.
            </p>
          </div>
        </div>
        <div className="consultation-right">
          <button className="slot-button" onClick={() => scrollToSection("form-section")}>Secure Your Slot Now</button>
        </div>
      </div>
    </section>
  );
};

export default ConsultationSlotSection;
