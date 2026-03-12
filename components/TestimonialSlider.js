'use client';

import { useState } from 'react';

const testimonials = [
  {
    text: "BNB Accounting has transformed the way we handle our finances. Their VAT consultancy expertise saved us significant time and money during the UAE VAT implementation. Highly professional, responsive, and thorough — they feel like a true extension of our team.",
    author: "Rashid Al Mansouri",
    role: "CEO, Al Mansouri Group",
    initials: "RM",
  },
  {
    text: "We've worked with many accounting firms across the GCC, and BNB stands out for its meticulous attention to detail and deep understanding of UAE corporate tax regulations. Their team's professionalism is on par with the Big Four.",
    author: "Priya Sharma",
    role: "CFO, Nexus Trading LLC",
    initials: "PS",
  },
  {
    text: "From bookkeeping to full-scale business advisory, BNB Accounting has been instrumental in our company's growth. They helped us streamline our payroll operations across three Emirates with absolute precision.",
    author: "James Whitmore",
    role: "Managing Director, Whitmore Consulting",
    initials: "JW",
  },
  {
    text: "The corporate tax advisory provided by BNB was exceptional. They navigated complex cross-border structures with ease and ensured full compliance. I recommend them without reservation to any business operating in Dubai.",
    author: "Maria Gonzalez",
    role: "Finance Director, EuroGulf Industries",
    initials: "MG",
  },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(c => (c + 1) % testimonials.length);

  return (
    <div className="testimonial-slider">
      <div
        className="testimonial-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-slide">
            <div className="testimonial-card">
              <div className="testimonial-quote-mark">&ldquo;</div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initials}</div>
                <div className="testimonial-author-info">
                  <h4>{t.author}</h4>
                  <p>{t.role}</p>
                </div>
                <div className="testimonial-stars">★★★★★</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="slider-controls">
        <button className="slider-btn" onClick={prev} aria-label="Previous">←</button>
        <div className="slider-dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`slider-dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button className="slider-btn" onClick={next} aria-label="Next">→</button>
      </div>
    </div>
  );
}
