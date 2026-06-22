import React, { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const SuccessSection: React.FC = () => {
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

  const { success } = siteContent;

  return (
    <section
      ref={sectionRef}
      id="success"
      className="py-16 md:py-24 px-6 md:px-8 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            data-reveal
            className="text-sm uppercase tracking-wider text-secondary font-semibold mb-3 opacity-0 translate-y-8 transition-all duration-600"
          >
            {success.overline}
          </div>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text mb-6 opacity-0 translate-y-8 transition-all duration-600"
            style={{
              fontFamily: "'Crimson Pro', serif",
              transitionDelay: '100ms',
            }}
          >
            {success.heading}
          </h2>
          <p
            data-reveal
            className="text-lg text-text-muted max-w-3xl mx-auto opacity-0 translate-y-8 transition-all duration-600"
            style={{ transitionDelay: '200ms' }}
          >
            {success.subtext}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {success.stats.map((stat, index) => (
            <div
              key={index}
              data-reveal
              className="bg-surface border-2 border-border rounded-2xl p-8 text-center hover:border-secondary transition-all duration-300 hover:shadow-lg opacity-0 translate-y-8"
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div
                className="text-5xl md:text-6xl font-bold text-primary mb-3"
                style={{ fontFamily: "'Crimson Pro', serif" }}
              >
                {stat.metric}
              </div>
              <div className="text-xl font-semibold text-text mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-text-muted">{stat.detail}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {success.testimonials.map((testimonial, index) => (
            <div
              key={index}
              data-reveal
              className="bg-white border-2 border-border rounded-2xl p-8 hover:border-primary transition-all duration-300 hover:shadow-lg opacity-0 translate-y-8"
              style={{ transitionDelay: `${600 + index * 100}ms` }}
            >
              <Quote className="w-8 h-8 text-secondary mb-4" />
              
              {/* Star Rating */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-secondary fill-secondary"
                  />
                ))}
              </div>

              <p className="text-base text-text-muted leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              <div className="border-t border-border pt-4">
                <div className="font-semibold text-text mb-1">
                  {testimonial.author}
                </div>
                <div className="text-sm text-text-muted">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessSection;
