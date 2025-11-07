import React, { useEffect, useRef } from "react";
import "./WhatGetPage.css";

export default function WhatGetPage() {
  const itemsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    itemsRef.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="wgp-container">
      <h1 className="wgp-title">What You Get for ₹15,000</h1>
      <p className="wgp-subtitle">
        International-level business intelligence at a fraction of the cost
      </p>

      <div className="wgp-card">
        <div
          className="wgp-item animate-on-scroll"
          ref={(el) => (itemsRef.current[0] = el)}
        >
          <span>✅ 60-Point Comprehensive Diagnostic</span>
          <span className="wgp-price">₹7,000</span>
        </div>

        <div
          className="wgp-item animate-on-scroll"
          ref={(el) => (itemsRef.current[1] = el)}
        >
          <span>✅ 30-Min Expert Consultation Call</span>
          <span className="wgp-price">₹10,000</span>
        </div>

        <div
          className="wgp-item animate-on-scroll"
          ref={(el) => (itemsRef.current[2] = el)}
        >
          <span>✅ Industry Benchmark Comparison</span>
          <span className="wgp-price">₹5,000</span>
        </div>

        <div
          className="wgp-item animate-on-scroll"
          ref={(el) => (itemsRef.current[3] = el)}
        >
          <span>✅ Personalized 90-Day Action Roadmap</span>
          <span className="wgp-price">₹3,000</span>
        </div>

        <hr className="wgp-divider animate-on-scroll" ref={(el) => (itemsRef.current[4] = el)} />

        <div
          className="wgp-total animate-on-scroll"
          ref={(el) => (itemsRef.current[5] = el)}
        >
          <p>
            Total Value: <s>₹25,000+</s>
          </p>
          <h2>
            Your Investment:{" "}
            <span className="wgp-highlight">₹15,000</span>
          </h2>
        </div>

        <div
          className="wgp-bonus animate-on-scroll"
          ref={(el) => (itemsRef.current[6] = el)}
        >
          <p className="wgp-bonus-title">⚡ Limited Time Bonus</p>
          <p>
            Book before <strong>12 November 2025</strong> and get a FREE
            30-minute follow-up consultation in 30 days (worth ₹5,000)
          </p>
        </div>
      </div>
    </div>
  );
}
