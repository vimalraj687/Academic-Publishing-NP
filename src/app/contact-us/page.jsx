"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <section className="pt-10 lg:pt-14 pb-16 lg:pb-20 bg-brown-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-brown-300">
            <Link to="/" className="hover:text-orange-400 transition-colors">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-white font-medium">Contact Us</span>
          </nav>
          <span className="mt-5 block text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
            Get in Touch
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-semibold text-white leading-[1.1] tracking-tight max-w-3xl">
            Let&apos;s Discuss Your Journal or Publishing Project
          </h1>
          <p className="mt-5 text-lg text-brown-200 leading-relaxed max-w-2xl">
            Reach out for a free consultation on OJS hosting, Crossref DOI registration, indexing,
            or full-service journal management.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-2xl font-semibold text-brown-900">
              Headquarters &amp; Direct Contact
            </h2>
            <div className="p-6 rounded-2xl bg-lavender-50 ring-1 ring-lavender-200 space-y-4 text-sm text-gray-700">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  303, B Block, Kaanha Residency, Near Pearl Garden, BBD University, Faizabad Road,
                  Lucknow, Uttar Pradesh, India
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-500 shrink-0" aria-hidden="true" />
                <a href="tel:+919696263646" className="font-semibold hover:text-orange-600">
                  +91 9696 263646
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-500 shrink-0" aria-hidden="true" />
                <a href="mailto:info@mripub.com" className="font-semibold hover:text-orange-600">
                  info@mripub.com
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 rounded-2xl bg-orange-50 ring-1 ring-orange-200 text-center">
                <CheckCircle2 className="w-10 h-10 text-orange-500 mx-auto" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-semibold text-brown-900">
                  Thank You for Reaching Out
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Our editorial &amp; technical team will get back to you shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="p-8 rounded-2xl bg-ink-50 ring-1 ring-gray-200 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-brown-900 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Dr. / Prof. / Name"
                      className="w-full px-4 py-2.5 rounded-lg bg-white ring-1 ring-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-brown-900 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@institution.edu"
                      className="w-full px-4 py-2.5 rounded-lg bg-white ring-1 ring-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brown-900 mb-1.5">
                    Service Needed
                  </label>
                  <select className="w-full px-4 py-2.5 rounded-lg bg-white ring-1 ring-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm">
                    <option>Journal Publishing</option>
                    <option>OJS Hosting &amp; Management</option>
                    <option>DOI Services (Crossref)</option>
                    <option>Journal Indexing Services</option>
                    <option>Book Publishing</option>
                    <option>Other / General Consultation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brown-900 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your journal, ISSN, or publishing goals..."
                    className="w-full px-4 py-2.5 rounded-lg bg-white ring-1 ring-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 transition-colors shadow-sm"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
