import "../styles/faq.css";
import Faqscript from "../data/FaqScript";
import { useState, useRef } from "react";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);
  const ref = useRef([]);

  const handleClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq__Container">
      <div className="faq__header">
        <span>FAQ</span>
        <h2>Frequently Asked Questions</h2>
        <p>
          Find answers to the most common questions about our e-book library.
        </p>
      </div>

      <div className="faq__list">
        {Faqscript.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              className={`faq__content ${isOpen ? "active" : ""}`}
              key={index}
            >
              <div className="question" onClick={() => handleClick(index)}>
                <span>{item.question}</span>

                <span className="faq__icon">{isOpen ? "−" : "+"}</span>
              </div>

              <div
                className="Showanswer"
                ref={(el) => (ref.current[index] = el)}
                style={{
                  height: isOpen
                    ? `${ref.current[index]?.scrollHeight}px`
                    : "0px",
                }}
              >
                <div className="answer">{item.answer}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
