import React, { useEffect, useRef } from 'react';
import { BookOpen, GraduationCap, Target } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ProgramsSection: React.FC = () => {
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
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const { programs } = siteContent;

  const iconMap = {
    'book-open': BookOpen,
    'graduation-cap': GraduationCap,
    target: Target,
  };

  return (
    <section
      ref={sectionRef}
      id="programs"
      className="py-16 md:py-24 px-6 md:px-8 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            data-reveal
            className="text-sm uppercase tracking-wider text-secondary font-semibold mb-3 opacity-0 translate-y-8 transition-all duration-600"
          >
            {programs.overline}
          </div>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text mb-6 opacity-0 translate-y-8 transition-all duration-600"
            style={{
              fontFamily: "'Crimson Pro', serif",
              transitionDelay: '100ms',
            }}
          >
            {programs.heading}
          </h2>
          <p
            data-reveal
            className="text-lg text-text-muted max-w-3xl mx-auto opacity-0 translate-y-8 transition-all duration-600"
            style={{ transitionDelay: '200ms' }}
          >
            {programs.subtext}
          </p>
        </div>

        {/* Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {programs.items.map((program, index) => {
            const Icon = iconMap[program.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                data-reveal
                className="bg-surface border-2 border-border rounded-2xl p-8 hover:border-primary transition-all duration-300 hover:shadow-lg opacity-0 translate-y-8"
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                <Icon className="w-12 h-12 text-secondary mb-4" />
                <h3
                  className="text-2xl font-bold text-text mb-3"
                  style={{ fontFamily: "'Crimson Pro', serif" }}
                >
                  {program.title}
                </h3>
                <div className="text-sm font-semibold text-primary mb-3">
                  {program.level}
                </div>
                <div className="text-text-muted mb-4 text-sm">
                  {program.subjects}
                </div>
                <p className="text-base text-text-muted leading-relaxed">
                  {program.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Learning Formats Badge */}
        <div className="text-center">
          <div
            data-reveal
            className="inline-block bg-accent text-white px-6 py-3 rounded-full text-sm font-semibold opacity-0 translate-y-8 transition-all duration-600"
            style={{ transitionDelay: '600ms' }}
          >
            {programs.badge}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
