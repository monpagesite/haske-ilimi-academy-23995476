import React, { useEffect, useRef } from 'react';
import { Users, Award, Trophy } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const HeroSection: React.FC = () => {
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

  const { hero } = siteContent;

  const iconMap = {
    users: Users,
    award: Award,
    trophy: Trophy,
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center py-20 md:py-32 px-6 md:px-8 overflow-hidden"
      style={{
        background: 'radial-gradient(circle at top right, rgba(193,120,23,0.08), transparent 70%), #FAF7F2',
      }}
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-16 items-center">
          {/* Left Column - 60% */}
          <div className="md:col-span-3">
            {/* Badge */}
            <div
              data-reveal
              className="inline-block bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold mb-6 opacity-0 translate-y-8 transition-all duration-600"
              style={{ transitionDelay: '0ms' }}
            >
              {hero.badge}
            </div>

            {/* Headline */}
            <h1
              data-reveal
              className="text-5xl md:text-7xl font-bold text-primary leading-tight tracking-tight mb-6 opacity-0 translate-y-8 transition-all duration-600"
              style={{
                fontFamily: "'Crimson Pro', serif",
                transitionDelay: '150ms',
              }}
            >
              {hero.headline.before}
              <span className="text-secondary">{hero.headline.highlight}</span>
              {hero.headline.after}
            </h1>

            {/* Subtext */}
            <p
              data-reveal
              className="text-lg md:text-xl text-text-muted max-w-2xl leading-relaxed mb-8 opacity-0 translate-y-8 transition-all duration-600"
              style={{ transitionDelay: '300ms' }}
            >
              {hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div
              data-reveal
              className="flex flex-col sm:flex-row gap-4 opacity-0 translate-y-8 transition-all duration-600"
              style={{ transitionDelay: '450ms' }}
            >
              <a
                href="#programs"
                className="bg-accent text-white hover:bg-accent/90 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-lg text-center"
              >
                {hero.cta.primary}
              </a>
              <a
                href="tel:080-2345-6789"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 text-center"
              >
                {hero.cta.secondary}
              </a>
            </div>
          </div>

          {/* Right Column - 40% Achievement Badges */}
          <div className="md:col-span-2 hidden md:block">
            <div className="space-y-6">
              {hero.stats.map((stat, index) => {
                const Icon = iconMap[stat.icon as keyof typeof iconMap];
                return (
                  <div
                    key={index}
                    data-reveal
                    className="bg-surface border-2 border-border rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 opacity-0 translate-y-8"
                    style={{
                      transitionDelay: `${600 + index * 100}ms`,
                      transform: `translateY(${index * 20}px)`,
                    }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-secondary" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-primary mb-1">
                          {stat.value}
                        </div>
                        <div className="text-sm text-text-muted font-semibold">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
