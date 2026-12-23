import { Link } from "react-router-dom";
import { Globe2, Building2, BookOpen } from "lucide-react";
import { CtaSection } from "@/components/CtaSection";

export const metadata = {
  title: "Our Partners",
  description:
    "Academic institutions, university presses, and independent journal publishers partnering with MRI Publication.",
};

const partnerRegions = [
  {
    region: "India",
    count: "180+ Journals",
    desc: "Universities, medical colleges, and research societies across Uttar Pradesh, Delhi NCR, Maharashtra, and Tamil Nadu.",
  },
  {
    region: "Middle East",
    count: "40+ Journals",
    desc: "Academic publishers and institutional portals in Saudi Arabia and the UAE.",
  },
  {
    region: "Southeast Asia & Europe",
    count: "30+ Journals",
    desc: "Collaborations across Thailand, Cambodia, Laos, Sri Lanka, Bangladesh, and the Netherlands.",
  },
];

export default function PartnersPage() {
  return (
    <>
      <section className="pt-10 lg:pt-14 pb-16 lg:pb-20 bg-brown-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-brown-300">
            <Link to="/" className="hover:text-orange-400 transition-colors">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-white font-medium">Our Partners</span>
          </nav>
          <span className="mt-5 block text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
            Global Network
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-semibold text-white leading-[1.1] tracking-tight max-w-3xl">
            Trusted by Academic Institutions &amp; Publishers Worldwide
          </h1>
          <p className="mt-5 text-lg text-brown-200 leading-relaxed max-w-2xl">
            We partner with university presses, research societies, and independent journal editors
            to build reliable, indexing-ready publishing operations.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {partnerRegions.map((item, idx) => {
              const Icon = idx === 0 ? Building2 : idx === 1 ? Globe2 : BookOpen;
              return (
                <div
                  key={item.region}
                  className="p-7 rounded-2xl bg-lavender-50 ring-1 ring-lavender-200"
                >
                  <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-orange-500 text-white">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="mt-4 text-xs font-bold uppercase tracking-wider text-orange-600">
                    {item.count}
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-brown-900">
                    {item.region}
                  </h2>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
