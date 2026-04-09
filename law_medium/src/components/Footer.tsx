import Link from "next/link";
import { FiPhone, FiMail, FiMapPin, FiFacebook, FiLinkedin } from "react-icons/fi";
import { siteConfig, practiceAreas } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      {/* Main Footer */}
      <div className="container-custom section-padding pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M3 6l9-4 9 4v2H3V6z" />
                  <path d="M4 8v8h3V8M10 8v8h4V8M17 8v8h3V8" />
                  <path d="M2 16h20v2H2z" />
                </svg>
              </div>
              <div>
                <span className="font-serif font-bold text-lg leading-none block">Sterling & Associates</span>
                <span className="text-xs text-primary-300 tracking-wider uppercase">Law Group</span>
              </div>
            </div>
            <p className="text-primary-200 text-sm leading-relaxed mb-6">
              Protecting your legal interests with over 30 years of combined experience.
              Trusted by 1000+ clients across Montana and Arizona.
            </p>
            <div className="flex gap-3">
              <a href={siteConfig.social.facebook} className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center hover:bg-primary transition-colors" aria-label="Facebook">
                <FiFacebook size={18} />
              </a>
              <a href={siteConfig.social.linkedin} className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center hover:bg-primary transition-colors" aria-label="LinkedIn">
                <FiLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">Practice Areas</h3>
            <ul className="space-y-3">
              {practiceAreas.map((area) => (
                <li key={area.id}>
                  <Link href={`/services#${area.id}`} className="text-sm text-primary-200 hover:text-white transition-colors">
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm text-primary-200 hover:text-white transition-colors">Our Team</Link></li>
              <li><Link href="/gallery" className="text-sm text-primary-200 hover:text-white transition-colors">Case Results</Link></li>
              <li><Link href="/faq" className="text-sm text-primary-200 hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="text-sm text-primary-200 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/contact" className="text-sm text-primary-200 hover:text-white transition-colors">Free Consultation</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-primary-400 uppercase tracking-wider mb-1">Montana Office</p>
                <div className="flex items-start gap-2">
                  <FiMapPin size={16} className="text-primary-300 mt-0.5 shrink-0" />
                  <p className="text-sm text-primary-200">{siteConfig.address.street}<br/>{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
                </div>
                <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 mt-1 text-sm text-primary-200 hover:text-white transition-colors">
                  <FiPhone size={14} className="text-primary-300" />{siteConfig.phone}
                </a>
              </div>
              <div>
                <p className="text-xs text-primary-400 uppercase tracking-wider mb-1">Arizona Office</p>
                <div className="flex items-start gap-2">
                  <FiMapPin size={16} className="text-primary-300 mt-0.5 shrink-0" />
                  <p className="text-sm text-primary-200">{siteConfig.addressAlt.street}<br/>{siteConfig.addressAlt.city}, {siteConfig.addressAlt.state} {siteConfig.addressAlt.zip}</p>
                </div>
                <a href={`tel:${siteConfig.phoneAlt}`} className="flex items-center gap-2 mt-1 text-sm text-primary-200 hover:text-white transition-colors">
                  <FiPhone size={14} className="text-primary-300" />{siteConfig.phoneAlt}
                </a>
              </div>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-sm text-primary-200 hover:text-white transition-colors">
                <FiMail size={14} className="text-primary-300" />{siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-800">
        <div className="container-custom py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-400">
          <p>&copy; {new Date().getFullYear()} Sterling & Associates Law Group, PLLC. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Disclaimer</Link>
          </div>
          <p className="text-xs">Communication through this website does not establish an attorney-client relationship.</p>
        </div>
      </div>
    </footer>
  );
}
