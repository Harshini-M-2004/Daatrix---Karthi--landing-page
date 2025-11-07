import React, { useEffect, useRef } from "react";
import "./SoundFamilarPage.css";

const challenges = [
  {
    id: 1,
    title: "Razor-Thin Margins",
    description:
      "Even big brand orders don't generate profit. Our margins are so thin, we're barely breaking even on major contracts.",
    color: "#f44336", // red
  },
  {
    id: 2,
    title: "No Access to Expert Advice",
    description:
      "We don't have access to international-level expertise to fix our finances, operations, or marketing. Consultants are too expensive.",
    color: "#ff9800", // orange
  },
  {
    id: 3,
    title: "Constant Firefighting",
    description:
      "Every day is firefighting — no systems, no predictability, no peace of mind. We need structure and clarity.",
    color: "#ffc107", // yellow
  },
];

export default function ChallengesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const cards = entry.target.querySelectorAll(".challenge-card");
          if (entry.isIntersecting) {
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add("visible");
              }, index * 200); // staggered animation
            });
          } else {
            cards.forEach((card) => card.classList.remove("visible"));
          }
        });
      },
      { threshold: 0.3 }
    );

    const section = sectionRef.current;
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section className="challenges-section" ref={sectionRef}>
      <h2 className="challenges-title">Sound Familiar?</h2>
      <p className="challenges-subtitle">
        These are the challenges keeping garment factory owners awake at night
      </p>

      <div className="challenges-container">
        {challenges.map((item) => (
          <div
            key={item.id}
            className="challenge-card"
            style={{ borderColor: item.color }}
          >
            <div
              className="challenge-icon"
              style={{ borderColor: item.color, color: item.color }}
            >
              <span>!</span>
            </div>
            <h3 className="challenge-heading">{item.title}</h3>
            <p className="challenge-text">"{item.description}"</p>
          </div>
        ))}
      </div>

      <div className="bottom-text">
        <h3>
          <strong>Datrix™</strong> was built specifically for you.
        </h3>
        <p>
          A single powerful assessment that gives you clarity, control, and a
          concrete plan.
        </p>
      </div>
    </section>
  );
}
