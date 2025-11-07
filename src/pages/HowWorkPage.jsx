import React, { useEffect, useRef } from "react";
import "./HowWorksPage.css";
import { FaArrowRight } from "react-icons/fa";

const HowItWorks = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slide-in");
          } else {
            entry.target.classList.remove("animate-slide-in");
          }
        });
      },
      { threshold: 0.3 }
    );

    const elements = sectionRef.current.querySelectorAll(".howitworks-step");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      number: "01",
      title: "Business Profile",
      description: "Provide basic details about your factory in just 2 minutes",
    },
    {
      number: "02",
      title: "Smart Assessment",
      description:
        "Answer 60 expertly designed diagnostic questions (15–20 minutes)",
    },
    {
      number: "03",
      title: "Instant Analysis",
      description:
        "Get scored against industry benchmarks across all 7 areas",
    },
    {
      number: "04",
      title: "Report + Expert Session",
      description:
        "Receive your detailed report + schedule your 30-minute consultation",
    },
  ];

  return (
    <section className="howitworks-section" ref={sectionRef}>
      <div className="howitworks-header">
        <p className="howitworks-badge">Simple Process</p>
        <h2 className="howitworks-title">How It Works</h2>
        <p className="howitworks-subtitle">
          Get your complete business diagnosis in just 4 simple steps
        </p>
      </div>

      <div className="howitworks-steps">
        {steps.map((step, index) => (
          <div className="howitworks-step" key={index}>
            <div className="step-circle">
              <span>{step.number}</span>
            </div>

            {index < steps.length - 1 && (
              <div className="step-arrow">
                <FaArrowRight />
              </div>
            )}

            <div className="step-content">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
