import React, { useEffect, useRef } from "react";
import "./DatrixDifferentPage.css";

const WhyDatrixSection = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 100 && rect.bottom > 100;

        // Add animation when visible
        if (isVisible) {
          card.classList.add("show-card");
        } else {
          // Remove animation when scrolled away (so it re-triggers next time)
          card.classList.remove("show-card");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // run once on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="why-datrix-section">
      <div className="why-datrix-header">
        <span className="why-datrix-badge">Unique Solution</span>
        <h2 className="why-datrix-title">Why Datrix™ is Different</h2>
        <p className="why-datrix-subtitle">
          The only assessment tool built specifically for garment manufacturers
        </p>
      </div>

      <div className="why-datrix-comparison">
        <div
          className="comparison-card left"
          ref={(el) => (cardsRef.current[0] = el)}
        >
          <h3>Traditional Consultants</h3>
          <ul>
            <li>
              <span className="cross">✕</span> Cost lakhs of rupees for multi-month engagements
            </li>
            <li>
              <span className="cross">✕</span> Generic frameworks not specific to garment manufacturing
            </li>
            <li>
              <span className="cross">✕</span> Long wait times for reports and insights
            </li>
            <li>
              <span className="cross">✕</span> No ongoing support after engagement ends
            </li>
          </ul>
        </div>

        <div
          className="comparison-card right"
          ref={(el) => (cardsRef.current[1] = el)}
        >
          <h3>
            Datrix<span className="tm">™</span> Assessment
          </h3>
          <ul>
            <li>
              <span className="check">✔</span> All-inclusive for just ₹15,000 — 95% cost savings
            </li>
            <li>
              <span className="check">✔</span> Built exclusively for garment manufacturing industry
            </li>
            <li>
              <span className="check">✔</span> Instant results — complete in 15-20 minutes
            </li>
            <li>
              <span className="check">✔</span> Expert consultation included to guide implementation
            </li>
          </ul>
        </div>
      </div>

      <div className="why-datrix-highlight">
        <h4>
          This tool can save you lakhs of rupees in missed profits and inefficiencies
        </h4>
        <p>
          Even a 2% efficiency gain pays for the assessment 10x over
        </p>
      </div>
    </section>
  );
};

export default WhyDatrixSection;
