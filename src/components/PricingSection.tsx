import React, { useEffect, useRef } from 'react';
import { Check, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const PricingSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const { pricing } = siteContent;

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="py-16 md:py-24 px-6 md:px-8 bg-surface"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            data-reveal
            className="text-sm uppercase tracking-wider text-secondary font-semibold mb-3 opacity-0 translate-y-8 transition-all duration-600"
          >
            {pricing.overline}
          </div>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text mb-6 opacity-0 translate-y-8 transition-all duration-600"
            style={{
              fontFamily: "'Crimson Pro', serif",
              transitionDelay: '100ms',
            }}
          >
            {pricing.heading}
          </h2>
          <p
            data-reveal
            className="text-lg text-text-muted max-w-3xl mx-auto opacity-0 translate-y-8 transition-all duration-600"
            style={{ transitionDelay: '200ms' }}
          >
            {pricing.subtext}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pricing.plans.map((plan, index) => (
            <div
              key={index}
              data-reveal
              className={`bg-white rounded-2xl p-8 transition-all duration-300 opacity-0 translate-y-8 ${
                plan.highlight
                  ? 'border-4 border-primary shadow-xl scale-105 relative'
                  : 'border-2 border-border shadow-sm hover:shadow-lg hover:border-primary'
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-secondary text-white px-4 py-1 rounded-full text-xs font-bold uppercase">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3
                  className="text-2xl font-bold text-text mb-2"
                  style={{ fontFamily: "'Crimson Pro', serif" }}
                >
                  {plan.level}
                </h3>
                <div className="text-sm text-text-muted mb-4">
                  {plan.grades}
                </div>
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-primary">
                    {plan.price}
                  </span>
                  <span className="text-text-muted ml-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-text-muted text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  plan.highlight
                    ? 'bg-accent text-white hover:bg-accent/90 shadow-md hover:shadow-lg'
                    : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
                }`}
              >
                Enroll Now →
              </a>
            </div>
          ))}
        </div>

        {/* Class Schedule */}
        <div
          data-reveal
          className="bg-white border-2 border-border rounded-2xl p-8 md:p-10 opacity-0 translate-y-8 transition-all duration-600"
          style={{ transitionDelay: '600ms' }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <Clock className="w-8 h-8 text-secondary" />
            <h3
              className="text-2xl font-bold text-text"
              style={{ fontFamily: "'Crimson Pro', serif" }}
            >
              {pricing.schedule.title}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pricing.schedule.sessions.map((session, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-surface rounded-xl"
              >
                <div>
                  <div className="font-semibold text-text">{session.day}</div>
                  <div className="text-sm text-text-muted">{session.time}</div>
                </div>
                <div className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-semibold">
                  {session.type}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
