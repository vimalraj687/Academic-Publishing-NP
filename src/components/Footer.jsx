import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-brown-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Company */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-xl bg-orange-500 text-white flex items-center justify-center font-display font-bold text-xl">
                M
              </div>
              <div className="leading-tight">
                <span className="block font-display text-xl font-bold text-white tracking-tight">
                  MRI Publication
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-400">
                  Academic Publishing
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm text-gray-400 leading-relaxed max-w-sm">
              End-to-end academic publishing services — journal publishing, OJS hosting, Crossref DOI
              registration, indexing, and editorial management. Trusted by 250+ journals managed across
              India and globally since 2014.
            </p>
            <address className="mt-5 not-italic text-sm text-gray-400 space-y-2">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-orange-400 shrink-0" aria-hidden="true" />
                <span>
                  303, B Block, Kaanha Residency, Near Pearl Garden, BBD University, Faizabad Road,
                  Lucknow, India
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" aria-hidden="true" />
                <a href="tel:+919696263646" className="hover:text-orange-400 transition-colors">
                  +91 9696 263646
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" aria-hidden="true" />
                <a href="mailto:info@mripub.com" className="hover:text-orange-400 transition-colors">
                  info@mripub.com
                </a>
              </p>
            </address>
            <div className="mt-5 flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-orange-500 text-white hover:bg-orange-400 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                  <path d="M15.1 8.2h3.1V4.5c-.5-.1-2.3-.2-4.3-.2-4.3 0-7.2 2.6-7.2 7.4v4.2H2v4.1h4.7v10h4.7v-10h4l.7-4.1h-4.7v-3.8c0-1.2.3-2 2.2-2z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="X (Twitter)"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-orange-500 text-white hover:bg-orange-400 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.9 10.5 21.3 2h-1.8l-6.4 7.4L8 2H2.1l7.8 11.4L2.1 22h1.8l6.8-7.8 5.4 7.8H22zm-2.4 2.8-.8-1.1L4.4 3.3h2.7l5 7.1.8 1.1 6.6 9.3h-2.7z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-orange-500 text-white hover:bg-orange-400 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3zm6.3 0h3.8V11h.1c.5-.9 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6v5.4h-4v-4.8c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5v4.9h-4z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={s.href}
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/about-us" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/partners" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">
                  Our Partners
                </Link>
              </li>
              <li>
                <Link to="/#testimonials" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>© 2026 MRI Publication Private Limited. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/contact-us" className="hover:text-orange-400 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact-us" className="hover:text-orange-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
