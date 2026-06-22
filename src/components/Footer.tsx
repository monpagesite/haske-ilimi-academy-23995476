import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const Footer: React.FC = () => {
  const { footer } = siteContent;

  const socialIconMap = {
    facebook: Facebook,
    instagram: Instagram,
    twitter: Twitter,
  };

  return (
    <footer className="bg-text text-white py-16 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">HI</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg leading-none">
                  Haske Ilimi
                </span>
                <span className="text-white/70 text-xs leading-none">
                  Academy
                </span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              {footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {footer.quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-secondary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Subjects */}
          <div>
            <h3 className="text-white font-bold mb-4 text-lg">Subjects</h3>
            <ul className="space-y-3">
              {footer.subjects.map((subject, index) => (
                <li key={index} className="text-white/70 text-sm">
                  {subject}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-4 text-lg">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-secondary flex-shrink-0 mt-1" />
                <a
                  href={`tel:${footer.contact.phone}`}
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  {footer.contact.phone}
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-secondary flex-shrink-0 mt-1" />
                <a
                  href={`mailto:${footer.contact.email}`}
                  className="text-white/70 hover:text-secondary transition-colors text-sm break-all"
                >
                  {footer.contact.email}
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-secondary flex-shrink-0 mt-1" />
                <span className="text-white/70 text-sm">
                  {footer.contact.address}
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              {footer.social.map((social, index) => {
                const Icon =
                  socialIconMap[social.icon as keyof typeof socialIconMap];
                return (
                  <a
                    key={index}
                    href={social.url}
                    aria-label={social.platform}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="text-center text-white/60 text-sm">
            {footer.copyright}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
