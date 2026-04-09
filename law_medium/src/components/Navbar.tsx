"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiPhone, FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import { siteConfig, navLinks } from "@/data/siteData";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary-900 text-white text-sm py-2 px-4">
        <div className="container-custom flex justify-between items-center">
          <span className="hidden md:block">{siteConfig.hours}</span>
          <div className="flex items-center gap-6 mx-auto md:mx-0">
            <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-1 hover:text-primary-200 transition-colors">
              <FiPhone size={14} />
              <span>MT: {siteConfig.phone}</span>
            </a>
            <a href={`tel:${siteConfig.phoneAlt}`} className="flex items-center gap-1 hover:text-primary-200 transition-colors">
              <FiPhone size={14} />
              <span>AZ: {siteConfig.phoneAlt}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-lg py-3" : "bg-white/95 backdrop-blur-sm py-4"
        }`}
      >
        <div className="container-custom flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M3 6l9-4 9 4v2H3V6z" />
                <path d="M4 8v8h3V8M10 8v8h4V8M17 8v8h3V8" />
                <path d="M2 16h20v2H2z" />
              </svg>
            </div>
            <div>
              <span className="text-lg font-serif font-bold text-dark leading-none block">
                Sterling & Associates
              </span>
              <span className="text-xs text-primary tracking-wider uppercase">Law Group</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${
                    pathname === link.href
                      ? "text-primary bg-primary-50"
                      : "text-gray-700 hover:text-primary hover:bg-primary-50"
                  }`}
                >
                  {link.label}
                  {link.children && <FiChevronDown size={14} className={`transition-transform ${activeDropdown === link.label ? 'rotate-180' : ''}`} />}
                </Link>
                {link.children && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 bg-white shadow-xl rounded-lg py-2 min-w-[240px] animate-fade-in border border-gray-100">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-5 py-2.5 text-sm text-gray-700 hover:text-primary hover:bg-primary-50 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link href="/contact" className="hidden md:inline-flex btn-primary text-sm">
              Free Consultation
            </Link>
            <a
              href={`tel:${siteConfig.phone}`}
              className="lg:hidden w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary hover:bg-primary-100 transition-colors"
            >
              <FiPhone size={18} />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-md flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg animate-fade-in">
            <div className="container-custom py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <Link
                    href={link.href}
                    className={`block px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                      pathname === link.href
                        ? "text-primary bg-primary-50"
                        : "text-gray-700 hover:text-primary hover:bg-primary-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="pl-6 space-y-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-primary-50 rounded-md transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link href="/contact" className="block mt-3 btn-primary text-center text-sm">
                Free Consultation
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
