import React from "react";
import "./WhatDatrixPage.css";
import datrixImage from "../assets/image.jpeg"; // ✅ Correct path (matches your folder structure)

const WhatDatrixPage = () => {
  return (
    <section className="whatDatrix-section">
      <div className="whatDatrix-container">
        <div className="whatDatrix-content">
          <p className="whatDatrix-badge">🌱 The Solution</p>
          <h1 className="whatDatrix-title">What is Datrix™?</h1>
          <p className="whatDatrix-description">
            Datrix™ is a smart, no-fluff business health assessment designed
            exclusively for garment manufacturers. There is literally nothing
            else like this on the market today.
          </p>

          <ul className="whatDatrix-list">
            <li>
              ✅ Identify what's working and what's broken across your entire
              operation
            </li>
            <li>✅ Benchmark your performance against industry standards</li>
            <li>
              ✅ Get instant scoring with traffic-light grading and actionable
              insights
            </li>
            <li>
              ✅ Receive a personalized 1-on-1 strategy session with a seasoned
              director-level expert
            </li>
          </ul>
        </div>

        <div className="whatDatrix-imageWrapper">
          <img
            src={datrixImage}
            alt="Datrix dashboard preview"
            className="whatDatrix-image"
          />
          <div className="whatDatrix-priceCard">
            <p className="whatDatrix-price">₹15,000</p>
            <p className="whatDatrix-priceText">All-Inclusive</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatDatrixPage;
