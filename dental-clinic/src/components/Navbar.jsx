import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* ── Sticky Navbar ── */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#faf6f1]/95 shadow-lg backdrop-blur-md py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* ── Logo ── */}
          <Link to="/" className="group flex items-center gap-2.5">
            {/* Inline tooth SVG */}
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="h-8 w-8 transition-transform duration-300 group-hover:scale-110"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 2C12.5 2 10 4.5 9 7C8 9.5 7 11 5.5 12C4 13 3 15 3 17.5C3 20 4.5 22 6.5 22C8 22 9 21 9.5 19.5C10 18 10.5 16.5 11 16C11.5 15.5 12 16 12.5 18C13 20 13.5 24 14 27C14.3 28.7 15 30 16 30C17 30 17.7 28.7 18 27C18.5 24 19 20 19.5 18C20 16 20.5 15.5 21 16C21.5 16.5 22 18 22.5 19.5C23 21 24 22 25.5 22C27.5 22 29 20 29 17.5C29 15 28 13 26.5 12C25 11 24 9.5 23 7C22 4.5 19.5 2 16 2Z"
                fill="#1a6b5a"
                stroke="#1a6b5a"
                strokeWidth="0.5"
              />
              <path
                d="M16 6C14 6 12.5 7 12 8.5C11.5 10 11 11 10 11.5C10.5 11 11.5 10 12.5 9.5C13.5 9 15 8.5 16 8.5C17 8.5 18.5 9 19.5 9.5C20.5 10 21.5 11 22 11.5C21 11 20.5 10 20 8.5C19.5 7 18 6 16 6Z"
                fill="#faf6f1"
                opacity="0.4"
              />
            </svg>
            <span
              className={`text-2xl font-semibold tracking-tight transition-colors duration-300`}
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              <span className="text-[#1a6b5a]">Denta</span>
              <span className="text-[#c9956b]">Care</span>
            </span>
          </Link>

          {/* ── Desktop Nav Links ── */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300
                    ${
                      isActive(link.path)
                        ? "text-[#1a6b5a]"
                        : "text-[#2d3436]/70 hover:text-[#1a6b5a]"
                    }`}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.name}
                  {/* Active underline indicator */}
                  <span
                    className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#c9956b] transition-all duration-300 ${
                      isActive(link.path) ? "w-6" : "w-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* ── Desktop CTA + Mobile Hamburger ── */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden items-center gap-2 rounded-full bg-[#c9956b] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#b8845c] hover:shadow-lg active:scale-[0.97] lg:inline-flex"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <Phone className="h-4 w-4" />
              Book Consultation
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg text-[#2d3436] transition-colors duration-300 hover:bg-[#1a6b5a]/10 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <X className="h-6 w-6 text-[#faf6f1]" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Full-Screen Overlay ── */}
      <div
        className={`fixed inset-0 z-40 flex flex-col transition-all duration-500 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#1a6b5a]"
          onClick={() => setMobileOpen(false)}
        />

        {/* Content */}
        <div className="relative flex h-full flex-col items-center justify-center gap-2 px-8">
          {/* Mobile nav links */}
          <ul className="flex flex-col items-center gap-1">
            {navLinks.map((link, idx) => (
              <li
                key={link.path}
                className="overflow-hidden"
                style={{
                  transitionDelay: mobileOpen ? `${idx * 80 + 100}ms` : "0ms",
                }}
              >
                <Link
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 text-center text-2xl font-light tracking-wide transition-all duration-500 ${
                    mobileOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  } ${
                    isActive(link.path)
                      ? "text-[#c9956b]"
                      : "text-[#faf6f1]/90 hover:text-[#c9956b]"
                  }`}
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile CTA */}
          <div
            className={`mt-8 transition-all duration-500 ${
              mobileOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
            style={{
              transitionDelay: mobileOpen
                ? `${navLinks.length * 80 + 150}ms`
                : "0ms",
            }}
          >
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#c9956b] px-8 py-3 text-base font-semibold text-[#c9956b] transition-all duration-300 hover:bg-[#c9956b] hover:text-white"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <Phone className="h-4 w-4" />
              Book Consultation
            </Link>
          </div>

          {/* Decorative bottom text */}
          <p
            className={`mt-12 text-center text-sm text-[#faf6f1]/40 transition-all duration-500 ${
              mobileOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
            style={{
              transitionDelay: mobileOpen
                ? `${navLinks.length * 80 + 300}ms`
                : "0ms",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Your smile, our passion
          </p>
        </div>
      </div>
    </>
  );
}
