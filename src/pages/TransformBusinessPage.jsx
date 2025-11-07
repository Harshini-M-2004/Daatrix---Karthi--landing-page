import React, { useEffect, useRef } from "react";
import "./TransformBusinessPage.css";

export default function TransformBusinessPage() {
  const beforeRef = useRef(null);
  const afterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("tbp-visible");
          } else {
            entry.target.classList.remove("tbp-visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = [beforeRef.current, afterRef.current];
    elements.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="tbp-container">
      <h1 className="tbp-title">Transform Your Business</h1>
      <p className="tbp-subtitle">See the difference Datrix™ makes</p>

      <div className="tbp-comparison">
        {/* Left Side - Before Datrix */}
        <div ref={beforeRef} className="tbp-before tbp-card">
          <h2 className="tbp-section-title">❌ Before Datrix™</h2>
          <ul className="tbp-list">
            <li>Struggling to spot performance gaps and inefficiencies</li>
            <li>No clarity on where to invest time and money</li>
            <li>Guessing how you compare to competitors</li>
            <li>No expert to guide critical business decisions</li>
            <li>Making decisions based on gut feel, not data</li>
          </ul>
        </div>

        {/* Right Side - After Datrix */}
        <div ref={afterRef} className="tbp-after tbp-card">
          <h2 className="tbp-section-title">✅ After Datrix™</h2>
          <ul className="tbp-list">
            <li>Know exactly what's underperforming and why</li>
            <li>Clear priorities for highest ROI improvements</li>
            <li>Data-driven industry benchmarks at your fingertips</li>
            <li>Speak with a director-level advisor anytime</li>
            <li>Lead with confidence using expert insights</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
