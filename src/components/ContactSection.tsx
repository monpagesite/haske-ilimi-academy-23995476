import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    program: '',
    message: '',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry! We will contact you shortly.');
    setFormData({
      studentName: '',
      parentName: '',
      phone: '',
      email: '',
      program: '',
      message: '',
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const { contact } = siteContent;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-16 md:py-24 px-6 md:px-8 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            data-reveal
            className="text-sm uppercase tracking-wider text-secondary font-semibold mb-3 opacity-0 translate-y-8 transition-all duration-600"
          >
            {contact.overline}
          </div>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text mb-6 opacity-0 translate-y-8 transition-all duration-600"
            style={{
              fontFamily: "'Crimson Pro', serif",
              transitionDelay: '100ms',
            }}
          >
            {contact.heading}
          </h2>
          <p
            data-reveal
            className="text-lg text-text-muted max-w-3xl mx-auto opacity-0 translate-y-8 transition-all duration-600"
            style={{ transitionDelay: '200ms' }}
          >
            {contact.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Contact Info - Left Column (40%) */}
          <div className="md:col-span-2 space-y-8">
            {/* Phone */}
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-600"
              style={{ transitionDelay: '300ms' }}
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-muted mb-1">
                    Phone
                  </div>
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-lg font-semibold text-text hover:text-primary transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-600"
              style={{ transitionDelay: '400ms' }}
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-muted mb-1">
                    Email
                  </div>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-lg font-semibold text-text hover:text-primary transition-colors break-all"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Address */}
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-600"
              style={{ transitionDelay: '500ms' }}
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-muted mb-1">
                    Address
                  </div>
                  <div className="text-lg font-semibold text-text">
                    {contact.address}
                  </div>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div
              data-reveal
              className="bg-surface border-2 border-border rounded-2xl p-6 opacity-0 translate-y-8 transition-all duration-600"
              style={{ transitionDelay: '600ms' }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <Clock className="w-6 h-6 text-secondary" />
                <h3 className="text-lg font-bold text-text">
                  Operating Hours
                </h3>
              </div>
              <div className="space-y-3">
                {contact.hours.map((hour, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center"
                  >
                    <span className="text-text-muted">{hour.days}</span>
                    <span className="font-semibold text-text">{hour.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Enrollment Form - Right Column (60%) */}
          <div
            data-reveal
            className="md:col-span-3 opacity-0 translate-y-8 transition-all duration-600"
            style={{ transitionDelay: '700ms' }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white border-2 border-border rounded-2xl p-8 md:p-10 shadow-sm"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="studentName"
                    className="block text-sm font-semibold text-text mb-2"
                  >
                    {contact.formFields.studentName}
                  </label>
                  <input
                    type="text"
                    id="studentName"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="parentName"
                    className="block text-sm font-semibold text-text mb-2"
                  >
                    {contact.formFields.parentName}
                  </label>
                  <input
                    type="text"
                    id="parentName"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-text mb-2"
                  >
                    {contact.formFields.phone}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-text mb-2"
                  >
                    {contact.formFields.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="program"
                    className="block text-sm font-semibold text-text mb-2"
                  >
                    {contact.formFields.program}
                  </label>
                  <select
                    id="program"
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-border rounded-xl focus:outline-none focus:border-primary transition-colors bg-white"
                  >
                    <option value="">Choose a program...</option>
                    <option value="primary">Primary (1-6)</option>
                    <option value="junior">Junior Secondary (JS1-JS3)</option>
                    <option value="senior">
                      Senior Secondary (SS1-SS3)
                    </option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-text mb-2"
                  >
                    {contact.formFields.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-border rounded-xl focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-6 bg-accent text-white px-8 py-4 rounded-full font-semibold hover:bg-accent/90 transition-all duration-300 hover:shadow-lg"
              >
                {contact.formFields.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
