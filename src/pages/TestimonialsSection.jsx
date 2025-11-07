import React, { useEffect, useRef } from "react";
import "./TestimonialsSection.css";

const TestimonialsSection = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          } else {
            entry.target.classList.remove("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="testimonials-section">
      <div className="testimonials-header">
        <span className="tag">Proven Results</span>
        <h2>What Factory Owners Are Saying</h2>
        <p>Real results from garment manufacturers across India</p>
      </div>

      <div className="testimonials-cards">
        <div
          className="testimonial-card hidden"
          ref={(el) => (cardsRef.current[0] = el)}
          style={{ transitionDelay: "0s" }}
        >
          <div className="quote-mark">"</div>
          <p className="testimonial-text">
            The report helped us identify 3 critical bottlenecks we'd been blind
            to for months. We're already seeing improvements in our production
            efficiency.
          </p>
          <hr />
          <h4>Anonymous Factory Owner</h4>
          <span className="location">Tirupur</span>
        </div>

        <div
          className="testimonial-card hidden"
          ref={(el) => (cardsRef.current[1] = el)}
          style={{ transitionDelay: "0.2s" }}
        >
          <div className="quote-mark">"</div>
          <p className="testimonial-text">
            We finally understood where we were leaking money. The expert
            consultation gave me more clarity than any consultant we have hired
            in the past. Worth every rupee.
          </p>
          <hr />
          <h4>Anonymous Operations Manager</h4>
          <span className="location">Bangalore</span>
        </div>

        <div
          className="testimonial-card hidden"
          ref={(el) => (cardsRef.current[2] = el)}
          style={{ transitionDelay: "0.4s" }}
        >
          <div className="quote-mark">"</div>
          <p className="testimonial-text">
            This tool is an eye-opener. Every factory owner should do this. It
            paid for itself within the first month by helping us optimize our
            supply chain.
          </p>
          <hr />
          <h4>Anonymous Garment Manufacturer</h4>
          <span className="location">Ludhiana</span>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
