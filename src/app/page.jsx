import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ShieldCheck, Settings2, HeartHandshake, TrendingUp } from "lucide-react";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaSection } from "@/components/CtaSection";

const platforms = [
  { name: "Crossref", role: "DOI registration" },
  { name: "DOAJ", role: "Open access indexing" },
  { name: "Google Scholar", role: "Citation discovery" },
  { name: "Index Copernicus", role: "Journal indexing" },
  { name: "J-Gate", role: "e-journal gateway" },
  { name: "iThenticate", role: "Plagiarism screening" },
];

const testimonials = [
  {
    quote:
      "MRI Publication handled our OJS migration, Crossref DOI setup, and DOAJ readiness without a single missed issue. Their technical team understands academic publishing inside out.",
    author: "Editorial Board",
    org: "International Journal of Applied Sciences",
  },
  {
    quote:
      "From ISSN support to JATS XML and copy-editing, having one reliable partner has saved our editorial office months of administrative overhead.",
    author: "Managing Editor",
    org: "Medical & Health Research Quarterly",
  },
  {
    quote:
      "Their Crossref membership sponsoring and metadata deposit workflow made DOI minting effortless and affordable for our university journals.",
    author: "Director of Publications",
    org: "Academic University Press",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative pt-14 pb-20 lg:pt-20 lg:pb-28 bg-ink-50 dot-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
                Trusted Academic Publishing Partner Since 2014
              </span>
              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-brown-900 leading-[1.1] tracking-tight">
                End-to-End Academic Publishing Built to Make Research{" "}
                <span className="text-orange-500 italic">Visible</span>
              </h1>
              <p className="mt-5 text-lg text-gray-600 leading-relaxed max-w-2xl">
                From OJS hosting and Crossref DOI registration to peer-review management, JATS XML
                typesetting, and global indexing — we manage the technical and editorial backbone
                for 250+ journals worldwide.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-orange-500 text-white font-bold hover:bg-orange-600 transition-colors shadow-md"
                >
                  Get a Free Consultation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-brown-900 font-bold ring-1 ring-gray-200 hover:ring-orange-300 hover:text-orange-600 transition-all"
                >
                  Explore Services
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-brown-900 text-white p-8 shadow-2xl">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                  Why Editors Choose Us
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold">
                  Complete Journal &amp; Book Infrastructure
                </h2>
                <ul className="mt-6 space-y-3.5 text-sm text-brown-200">
                  {[
                    "250+ academic journals managed globally",
                    "Official Crossref DOI & membership sponsoring",
                    "Managed OJS 3.x hosting, upgrades & custom themes",
                    "iThenticate plagiarism screening & JATS XML",
                    "DOAJ, Google Scholar, Scopus & PubMed readiness",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-orange-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 pt-6 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold font-display text-white">50,000+</div>
                    <div className="text-xs text-brown-300">Articles Published</div>
                  </div>
                  <Link
                    to="/about-us"
                    className="text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors inline-flex items-center gap-1"
                  >
                    Our Story <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-16 bg-orange-500 rounded-2xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              <div className="px-6 py-7 text-center border-r border-orange-400">
                <div className="text-3xl lg:text-4xl font-bold text-white">10+</div>
                <div className="mt-1 text-sm text-orange-100">Years of Experience</div>
              </div>
              <div className="px-6 py-7 text-center lg:border-r border-orange-400">
                <div className="text-3xl lg:text-4xl font-bold text-white">250+</div>
                <div className="mt-1 text-sm text-orange-100">Journals Managed</div>
              </div>
              <div className="px-6 py-7 text-center border-r border-orange-400">
                <div className="text-3xl lg:text-4xl font-bold text-white">100+</div>
                <div className="mt-1 text-sm text-orange-100">Satisfied Clients</div>
              </div>
              <div className="px-6 py-7 text-center">
                <div className="text-3xl lg:text-4xl font-bold text-white">50,000+</div>
                <div className="mt-1 text-sm text-orange-100">Articles Published</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section id="services" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
              Our Services
            </span>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold text-brown-900 leading-tight">
              Everything Your Journal or Institution Needs Under One Roof
            </h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              We combine editorial expertise with technical publishing systems so editors can focus
              on scholarship while we handle production, hosting, DOIs, and indexing.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={service.href}
                className="group p-6 rounded-2xl bg-ink-50 ring-1 ring-gray-100 hover:bg-white hover:shadow-lg hover:ring-orange-200 transition-all flex flex-col"
              >
                <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <ServiceIcon name={service.icon} className="w-5 h-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-brown-900 group-hover:text-orange-600 transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed flex-1">
                  {service.desc}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-orange-600">
                  Learn more <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MISSION & VALUES ============ */}
      <section className="py-20 lg:py-28 bg-lavender-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
              How We Work
            </span>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold text-brown-900 leading-tight">
              Built for Long-Term Editorial &amp; Technical Reliability
            </h2>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-orange-100 text-orange-600">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-brown-900">Ethical Publishing</h3>
              <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                Rigorous plagiarism screening, transparent peer review, and honest guidance that
                protect your journal&apos;s credibility.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-orange-100 text-orange-600">
                <Settings2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-brown-900">Technical Precision</h3>
              <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                OJS, DOI metadata, and JATS XML done right the first time — treating technical
                infrastructure with editorial care.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-orange-100 text-orange-600">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-brown-900">Long-Term Partnership</h3>
              <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                We work alongside your editorial board for years, adapting to your journal&apos;s
                growth and indexing milestones.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-orange-100 text-orange-600">
                <TrendingUp className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-brown-900">Indexing-Ready Journals</h3>
              <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                Clean metadata and consistent publishing workflows aligned with Scopus, Web of
                Science, DOAJ, and PubMed criteria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PLATFORMS ============ */}
      <section className="py-20 lg:py-24 bg-brown-900 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, rgba(255,151,44,0.15) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(255,151,44,0.08) 0%, transparent 50%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-400">
              Standards We Work To
            </span>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold text-white leading-tight">
              Indexing &amp; Reference Platforms We Publish Into
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {platforms.map((p) => (
              <div
                key={p.name}
                className="p-5 rounded-2xl bg-white/5 ring-1 ring-white/10 text-center hover:ring-orange-400/50 hover:bg-white/10 transition-all"
              >
                <div className="font-display text-white font-semibold">{p.name}</div>
                <div className="mt-1 text-xs text-gray-400">{p.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section id="testimonials" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
              Testimonials
            </span>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold text-brown-900 leading-tight">
              Trusted by Editors &amp; Institutions Worldwide
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.org}
                className="p-7 rounded-2xl bg-lavender-50 ring-1 ring-lavender-200 flex flex-col justify-between"
              >
                <p className="text-gray-700 leading-relaxed text-sm">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 pt-4 border-t border-lavender-200">
                  <div className="font-bold text-brown-900 text-sm">{t.author}</div>
                  <div className="text-xs text-orange-600 font-medium">{t.org}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
