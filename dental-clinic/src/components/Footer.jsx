import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About Us", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

const services = [
  { name: "General Dentistry", id: "general-dentistry" },
  { name: "Cosmetic Dentistry", id: "cosmetic-dentistry" },
  { name: "Teeth Whitening", id: "teeth-whitening" },
  { name: "Dental Implants", id: "dental-implants" },
  { name: "Orthodontics", id: "orthodontics" },
  { name: "Emergency Care", id: "emergency-care" },
];

const FacebookIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const InstagramIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
);
const TwitterIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);
const LinkedinIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg>
);

const socialLinks = [
  { icon: FacebookIcon, href: "#", label: "Facebook" },
  { icon: InstagramIcon, href: "#", label: "Instagram" },
  { icon: TwitterIcon, href: "#", label: "Twitter" },
  { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f4f42] text-[#f5f0e8]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl font-bold tracking-tight text-white">
                Denta<span className="text-[#a8d5ba]">Care</span>
              </span>
            </Link>
            <p className="text-[#c5c0b8] text-sm leading-relaxed mb-6">
              Providing exceptional dental care with a gentle touch. Your smile
              is our passion, your comfort is our priority.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-colors duration-300 hover:bg-[#a8d5ba] hover:text-[#0f4f42]"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5 relative after:content-[''] after:block after:w-8 after:h-0.5 after:bg-[#a8d5ba] after:mt-2">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-[#c5c0b8] text-sm hover:text-[#a8d5ba] transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5 relative after:content-[''] after:block after:w-8 after:h-0.5 after:bg-[#a8d5ba] after:mt-2">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-[#c5c0b8] text-sm hover:text-[#a8d5ba] transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5 relative after:content-[''] after:block after:w-8 after:h-0.5 after:bg-[#a8d5ba] after:mt-2">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#a8d5ba] mt-0.5 shrink-0" />
                <span className="text-[#c5c0b8] text-sm leading-relaxed">
                  123 Smile Avenue, Downtown Medical District, New York, NY
                  10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#a8d5ba] shrink-0" />
                <a
                  href="tel:+15551234567"
                  className="text-[#c5c0b8] text-sm hover:text-[#a8d5ba] transition-colors duration-300"
                >
                  +1 (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#a8d5ba] shrink-0" />
                <a
                  href="mailto:hello@dentacare.com"
                  className="text-[#c5c0b8] text-sm hover:text-[#a8d5ba] transition-colors duration-300"
                >
                  hello@dentacare.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#a8d5ba] mt-0.5 shrink-0" />
                <div className="text-[#c5c0b8] text-sm leading-relaxed">
                  <p>Mon-Fri: 8AM - 7PM</p>
                  <p>Sat: 9AM - 5PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#c5c0b8] text-sm">
            &copy; 2024 DentaCare Clinic. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy-policy"
              className="text-[#c5c0b8] text-sm hover:text-[#a8d5ba] transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-of-service"
              className="text-[#c5c0b8] text-sm hover:text-[#a8d5ba] transition-colors duration-300"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
