import React, { useState } from "react";
import "./FrequentyAskedPage.css";

const faqs = [
  {
    question: "Is this assessment right for small or medium-sized factories?",
    answer:
      "Yes, it’s designed to help both small and medium-sized factories improve efficiency and make data-driven decisions."
  },
  {
    question: "What exactly will I get in the report?",
    answer:
      "You’ll receive a detailed, easy-to-read report with actionable insights and performance recommendations tailored to your needs."
  },
  {
    question: "Who is the expert I will speak with?",
    answer:
      "You’ll be connected with one of our industry experts who specializes in your particular manufacturing sector."
  },
  {
    question: "What if I already have consultants?",
    answer:
      "Our assessment complements your consultants’ work by providing clear metrics and new perspectives on your processes."
  },
  {
    question: "How long does the assessment take?",
    answer:
      "Most assessments are completed within 2–5 business days, depending on the factory size and data availability."
  },
  {
    question: "Can I share the report with my team?",
    answer:
      "Yes, you can freely share the report internally — it’s designed to be understood by all levels of your organization."
  },
  {
    question: "Do I need technical skills to understand the report?",
    answer:
      "Not at all. The report uses simple language and visual summaries that make it easy to interpret without technical expertise."
  }
];

const FrequentyAskedPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-container">
      <div className="faq-header">
        <span className="faq-tag">Common Questions</span>
        <h2 className="faq-heading">Frequently Asked Questions</h2>
        <p className="faq-subtitle">
          Everything you need to know about Datrix™
        </p>
      </div>

      <div className="faq-box">
        {faqs.map((faq, index) => (
          <div
            className={`faq-item ${openIndex === index ? "open" : ""}`}
            key={index}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              <span>{faq.question}</span>
              <span className={`faq-arrow ${openIndex === index ? "rotate" : ""}`}>
                &#9662;
              </span>
            </div>
            <div
              className="faq-answer"
              style={{
                maxHeight: openIndex === index ? "200px" : "0",
                opacity: openIndex === index ? "1" : "0"
              }}
            >
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FrequentyAskedPage;
