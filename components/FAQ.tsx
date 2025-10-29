import React from 'react';

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  faqs: FAQItem[];
  className?: string;
  title?: string;
}

const FAQ: React.FC<FAQProps> = ({ faqs, className = '', title = 'Frequently Asked Questions' }) => {
  return (
    <section className={`faq-section ${className}`}>
      <div className="container">
        <h2>{title}</h2>
        {faqs.map((faq, idx) => (
          <details className="faq-item" key={idx}>
            <summary className="faq-question">
              <h3>{faq.question}</h3>
            </summary>
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

export default FAQ; 