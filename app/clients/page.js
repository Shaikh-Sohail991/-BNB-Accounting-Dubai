import Link from 'next/link';
import TestimonialSlider from '@/components/TestimonialSlider';

export const metadata = {
  title: 'Clients & Testimonials',
  description: "Discover what BNB Accounting Dubai's clients say and see the industries we proudly serve across the UAE.",
};

const testimonials_static = [
  {
    text: 'BNB Accounting has transformed the way we handle our finances. Their VAT consultancy expertise saved us significant time and money. Highly professional, responsive, and thorough — they feel like a true extension of our team.',
    author: 'Rashid Al Mansouri',
    role: 'CEO, Al Mansouri Group',
    initials: 'RM',
  },
  {
    text: "We've worked with many accounting firms across the GCC, and BNB stands out for its meticulous attention to detail and deep understanding of UAE corporate tax regulations. Their professionalism is on par with the Big Four.",
    author: 'Priya Sharma',
    role: 'CFO, Nexus Trading LLC',
    initials: 'PS',
  },
  {
    text: 'From bookkeeping to full-scale business advisory, BNB Accounting has been instrumental in our growth. They streamlined our payroll operations across three Emirates with absolute precision and zero errors.',
    author: 'James Whitmore',
    role: 'Managing Director, Whitmore Consulting',
    initials: 'JW',
  },
  {
    text: 'The corporate tax advisory provided by BNB was exceptional. They navigated complex cross-border structures with ease and ensured full compliance. I recommend them without reservation.',
    author: 'Maria Gonzalez',
    role: 'Finance Director, EuroGulf Industries',
    initials: 'MG',
  },
];

const industries = [
  { icon: '🏗️', name: 'Real Estate & Construction' },
  { icon: '🏥', name: 'Healthcare & Pharma' },
  { icon: '🛒', name: 'Retail & E-Commerce' },
  { icon: '🏨', name: 'Hospitality & Tourism' },
  { icon: '💻', name: 'Technology & IT' },
  { icon: '🚢', name: 'Logistics & Shipping' },
  { icon: '🎓', name: 'Education & Training' },
  { icon: '⚡', name: 'Energy & Utilities' },
  { icon: '🏦', name: 'Financial Services' },
  { icon: '🍽️', name: 'Food & Beverage' },
  { icon: '✈️', name: 'Aviation & Travel' },
  { icon: '🏭', name: 'Manufacturing' },
];

const caseStudies = [
  {
    company: 'AlNoor Real Estate',
    sector: 'Real Estate',
    challenge: 'Complex VAT obligations across multiple residential and commercial developments with unclear input tax recovery position.',
    result: 'Achieved AED 1.4M in input tax recovery, full FTA compliance, and a streamlined quarterly reporting process that reduced admin time by 60%.',
    icon: '🏗️',
  },
  {
    company: 'TechNexus FZCO',
    sector: 'Technology',
    challenge: 'UAE Corporate Tax registration and qualifying income analysis for a DMCC free zone technology company with international revenue streams.',
    result: 'Secured qualifying free zone person status and structured income streams to maximise zero-rate CT benefits under the new regime.',
    icon: '💻',
  },
  {
    company: 'GulfMed Healthcare',
    sector: 'Healthcare',
    challenge: 'Multi-entity payroll management across 3 clinic branches with WPS compliance requirements and complex end-of-service gratuity calculations.',
    result: 'Fully automated WPS-compliant payroll for 350+ employees with zero FTA penalties and a 40% reduction in HR administration time.',
    icon: '🏥',
  },
];

export default function ClientsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="page-hero-grid" />
        <div className="container">
          <div className="page-hero-content">
            <div className="breadcrumb">
              <Link href="/" className="breadcrumb-item">Home</Link>
              <span className="breadcrumb-separator">›</span>
              <span className="breadcrumb-item active-crumb">Clients</span>
            </div>
            <div className="gold-line" />
            <h1 className="display-lg">Our Clients</h1>
            <p>Trusted by over 500 businesses across the UAE — from ambitious start-ups to established conglomerates.</p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ background: 'var(--navy)', padding: '3.5rem 0' }}>
        <div className="container">
          <div className="clients-stats-bar">
            {[
              { value: '500+', label: 'Businesses Served' },
              { value: '50+', label: 'Industries' },
              { value: '98%', label: 'Retention Rate' },
              { value: '12+', label: 'Years of Excellence' },
            ].map(s => (
              <div key={s.label} className="clients-stat">
                <div className="clients-stat-value">{s.value}</div>
                <div className="clients-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header centered">
            <p className="label-gold">Client Feedback</p>
            <div className="gold-line gold-line-center" />
            <h2 className="display-lg">What Our Clients Say</h2>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      {/* Written Testimonials Grid */}
      <section className="section" style={{ background: 'var(--gray-soft)' }}>
        <div className="container">
          <div className="section-header centered">
            <p className="label-gold">More Reviews</p>
            <div className="gold-line gold-line-center" />
            <h2 className="display-lg">Client Voices</h2>
          </div>
          <div className="testimonial-cards-grid">
            {testimonials_static.map((t, i) => (
              <div key={i} className="testimonial-static-card">
                <div className="testimonial-stars-top">★★★★★</div>
                <p className="testimonial-static-text">&ldquo;{t.text}&rdquo;</p>
                <div className="testimonial-static-author">
                  <div className="testimonial-avatar-sm">{t.initials}</div>
                  <div>
                    <strong>{t.author}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <p className="label-gold">Results That Matter</p>
            <div className="gold-line gold-line-center" />
            <h2 className="display-lg">Client Success Stories</h2>
          </div>
          <div className="case-studies-list">
            {caseStudies.map(cs => (
              <div key={cs.company} className="case-study-card">
                <div className="case-study-icon">{cs.icon}</div>
                <div className="case-study-challenge">
                  <div className="case-study-sector">{cs.sector}</div>
                  <h4>{cs.company}</h4>
                  <p><strong>Challenge: </strong>{cs.challenge}</p>
                </div>
                <div className="case-study-result">
                  <p className="case-study-result-label">Result</p>
                  <p>{cs.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section" style={{ background: 'var(--gray-soft)' }}>
        <div className="container">
          <div className="section-header centered">
            <p className="label-gold">Sector Experience</p>
            <div className="gold-line gold-line-center" />
            <h2 className="display-lg">Industries We Serve</h2>
          </div>
          <div className="industries-grid">
            {industries.map(ind => (
              <div key={ind.name} className="industry-card">
                <div className="industry-icon">{ind.icon}</div>
                <h4>{ind.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-inner">
            <h2 className="display-lg">Join 500+ Satisfied Clients</h2>
            <p>Experience the BNB difference — precision, compliance, and advisory excellence.</p>
            <div className="cta-actions">
              <Link href="/contact" className="btn btn-primary">Start Today →</Link>
              <Link href="/services" className="btn btn-outline">View Services</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
