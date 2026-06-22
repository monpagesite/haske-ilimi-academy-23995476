import React, { useEffect, useRef } from 'react';
import { Users, UserCheck, Trophy, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const WhyUsSection: React.FC = () => {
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

  const { whyUs } = siteContent;

  const iconMap = {
    users: Users,
    'user-check': UserCheck,
    trophy: Trophy,
    clock: Clock,
  };

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="py-16 md:py-24 px-6 md:px-8 bg-surface"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-16">
          {/* Left Column - Sticky Heading (40%) */}
          <div className="md:col-span-2 md:sticky md:top-24 h-fit">
            <div
              data-reveal
              className="text-sm uppercase tracking-wider text-secondary font-semibold mb-3 opacity-0 translate-y-8 transition-all duration-600"
            >
              {whyUs.overline}
            </div>
            <h2
              data-reveal
              className="text-4xl md:text-5xl font-bold text-text mb-4 opacity-0 translate-y-8 transition-all duration-600"
              style={{
                fontFamily: "'Crimson Pro', serif",
                transitionDelay: '100ms',
              }}
            >
              {whyUs.heading}
            </h2>
            <p
              data-reveal
              className="text-lg text-text-muted opacity-0 translate-y-8 transition-all duration-600"
              style={{ transitionDelay: '200ms' }}
            >
              {whyUs.subtext}
            </p>
          </div>

          {/* Right Column - Feature Blocks (60%) */}
          <div className="md:col-span-3 space-y-6">
            {whyUs.features.map((feature, index) => {
              const Icon = iconMap[feature.icon as keyof typeof iconMap];
              return (
                <div
                  key={index}
                  data-reveal
                  className="bg-white border-l-4 border-primary rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 opacity-0 translate-y-8"
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <Icon className="w-10 h-10 text-secondary mb-4" />
                  <h3
                    className="text-2xl font-bold text-text mb-3"
                    style={{ fontFamily: "'Crimson Pro', serif" }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-base text-text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
