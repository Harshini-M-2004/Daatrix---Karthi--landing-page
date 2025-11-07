import React, { useEffect, useRef } from "react";
import "./PillarPage.css";
import { FaArrowUp } from "react-icons/fa";
import {
  BsBullseye,
  BsGear,
  BsPeople,
  BsBox,
  BsLaptop,
  BsCurrencyRupee,
} from "react-icons/bs";

const Pillars = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          } else {
            entry.target.classList.remove("show"); // reset animation every scroll
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  return (
    <div className="pillars-section">
      <div className="pillars-header">
        <p className="pillars-badge">Comprehensive Analysis</p>
        <h2 className="pillars-title">The 7 Pillars We Assess</h2>
        <p className="pillars-subtitle">
          We don't just scan your business. We dive deep into what truly drives
          profitability and scale in garment manufacturing.
        </p>
      </div>

      <div className="pillars-grid">
        {[
          {
            icon: <FaArrowUp />,
            title: "Sales, Marketing & Customer Management",
            desc: "Revenue generation, client relationships, and market presence",
          },
          {
            icon: <BsBullseye />,
            title: "Business Strategy & Vision",
            desc: "Long-term direction, competitive positioning, and strategic decision-making",
          },
          {
            icon: <BsGear />,
            title: "Operations & Production Management",
            desc: "Manufacturing efficiency, quality control, and production processes",
          },
          {
            icon: <BsPeople />,
            title: "HR & Organisational Culture",
            desc: "People management, training, performance, and workplace culture",
          },
          {
            icon: <BsBox />,
            title: "Supply Chain & Vendor Management",
            desc: "Sourcing, inventory management, and supplier relationships",
          },
          {
            icon: <BsLaptop />,
            title: "Technology & Digitalisation",
            desc: "Technology adoption, data analytics, and digital systems",
          },
          {
            icon: <BsCurrencyRupee />,
            title: "Financial Management & Cost Control",
            desc: "Profitability, cash flow, and financial discipline",
          },
        ].map((pillar, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="pillar-card"
            style={{ transitionDelay: `${index * 0.15}s` }} // stagger effect
          >
            <div className="pillar-icon">{pillar.icon}</div>
            <h3>{pillar.title}</h3>
            <p>{pillar.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pillars;
