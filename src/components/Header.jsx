"use client";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { services } from "@/data/services";
import { ServiceIcon } from "./ServiceIcon";

function BrandLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-display font-bold text-lg shadow-sm">
        M
      </div>
      <div className="leading-tight">
        <span className="block font-display text-lg font-bold text-brown-900 tracking-tight">
          MRI Publication
        </span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-600">
          Academic Publishing
        </span>
      </div>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "shadow-md bg-lavender-100/95 backdrop-blur py-2"
          : "bg-lavender-100 py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center shrink-0">
            <BrandLogo />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            <Link
              to="/"
              className="px-3.5 py-2 rounded-md text-sm font-semibold text-gray-800 hover:text-orange-600 transition-colors"
            >
              Home
            </Link>
            <Link
              to="/about-us"
              className="px-3.5 py-2 rounded-md text-sm font-semibold text-gray-800 hover:text-orange-600 transition-colors"
            >
              About
            </Link>

            {/* Services mega-dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                className="flex items-center gap-1 px-3.5 py-2 rounded-md text-sm font-semibold text-gray-800 hover:text-orange-600 transition-colors"
                aria-expanded={servicesOpen}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[720px]">
                  <div className="bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 p-5 grid grid-cols-2 gap-1">
                    {services.map((s) => (
                      <Link
                        key={s.slug}
                        to={s.href}
                        onClick={() => setServicesOpen(false)}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-orange-50 transition-colors group"
                      >
                        <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-colors shrink-0">
                          <ServiceIcon name={s.icon} className="w-4 h-4" />
                        </span>
                        <span className="text-sm font-semibold text-gray-800 group-hover:text-orange-700">
                          {s.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/partners"
              className="px-3.5 py-2 rounded-md text-sm font-semibold text-gray-800 hover:text-orange-600 transition-colors"
            >
              Our Partners
            </Link>
            <Link
              to="/blog"
              className="px-3.5 py-2 rounded-md text-sm font-semibold text-gray-800 hover:text-orange-600 transition-colors"
            >
              Blog
            </Link>
            <Link
              to="/contact-us"
              className="px-3.5 py-2 rounded-md text-sm font-semibold text-gray-800 hover:text-orange-600 transition-colors"
            >
              Contact Us
            </Link>
          </nav>

          {/* Social + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-500 text-white hover:bg-orange-600 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                <path d="M15.1 8.2h3.1V4.5c-.5-.1-2.3-.2-4.3-.2-4.3 0-7.2 2.6-7.2 7.4v4.2H2v4.1h4.7v10h4.7v-10h4l.7-4.1h-4.7v-3.8c0-1.2.3-2 2.2-2z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="X (Twitter)"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-500 text-white hover:bg-orange-600 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.9 10.5 21.3 2h-1.8l-6.4 7.4L8 2H2.1l7.8 11.4L2.1 22h1.8l6.8-7.8 5.4 7.8H22zm-2.4 2.8-.8-1.1L4.4 3.3h2.7l5 7.1.8 1.1 6.6 9.3h-2.7z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-500 text-white hover:bg-orange-600 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3zm6.3 0h3.8V11h.1c.5-.9 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6v5.4h-4v-4.8c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5v4.9h-4z" />
              </svg>
            </a>
            <Link
              to="/contact-us"
              className="ml-2 px-5 py-2.5 rounded-full bg-orange-500 text-white text-sm font-bold hover:bg-orange-600 transition-colors shadow-sm"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobile((v) => !v)}
            className="lg:hidden p-2 -mr-2 text-gray-800"
            aria-label="Toggle menu"
          >
            {mobile ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobile && (
        <div className="lg:hidden border-t border-lavender-200 bg-lavender-100 max-h-[80vh] overflow-y-auto">
          <nav className="px-4 py-3 space-y-1">
            <Link
              to="/"
              onClick={() => setMobile(false)}
              className="block px-3 py-2.5 rounded-md text-sm font-semibold text-gray-800 hover:bg-lavender-200"
            >
              Home
            </Link>
            <Link
              to="/about-us"
              onClick={() => setMobile(false)}
              className="block px-3 py-2.5 rounded-md text-sm font-semibold text-gray-800 hover:bg-lavender-200"
            >
              About
            </Link>
            <button
              type="button"
              onClick={() => setMobileServicesOpen((v) => !v)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-semibold text-gray-800 hover:bg-lavender-200"
            >
              Services
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {mobileServicesOpen && (
              <div className="pl-3 border-l-2 border-orange-300 ml-3 space-y-0.5">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    to={s.href}
                    onClick={() => setMobile(false)}
                    className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-lavender-200 hover:text-orange-600"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            )}
            <Link
              to="/partners"
              onClick={() => setMobile(false)}
              className="block px-3 py-2.5 rounded-md text-sm font-semibold text-gray-800 hover:bg-lavender-200"
            >
              Our Partners
            </Link>
            <Link
              to="/blog"
              onClick={() => setMobile(false)}
              className="block px-3 py-2.5 rounded-md text-sm font-semibold text-gray-800 hover:bg-lavender-200"
            >
              Blog
            </Link>
            <Link
              to="/contact-us"
              onClick={() => setMobile(false)}
              className="block px-3 py-2.5 rounded-md text-sm font-semibold text-gray-800 hover:bg-lavender-200"
            >
              Contact Us
            </Link>
            <div className="pt-3 mt-2 border-t border-lavender-200 flex flex-col gap-2">
              <a
                href="tel:+919696263646"
                className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-orange-600"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                +91 9696 263646
              </a>
              <Link
                to="/contact-us"
                onClick={() => setMobile(false)}
                className="block text-center px-4 py-2.5 rounded-full bg-orange-500 text-white text-sm font-bold"
              >
                Get Started
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
