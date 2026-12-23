import { Link, useParams, Navigate } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaSection } from "@/components/CtaSection";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);
  if (!service) return <Navigate to="/" replace />;

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      <section className="pt-10 lg:pt-14 pb-16 lg:pb-20 bg-brown-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-brown-300">
            <Link to="/" className="hover:text-orange-400 transition-colors">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <Link to="/#services" className="hover:text-orange-400 transition-colors">
              Services
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-white font-medium">{service.title}</span>
          </nav>

          <div className="mt-6 flex items-center gap-3">
            <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-orange-500 text-white">
              <ServiceIcon name={service.icon} className="w-6 h-6" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
              {service.category}
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-semibold text-white leading-[1.1] tracking-tight max-w-3xl">
            {service.title}
          </h1>
          <p className="mt-5 text-lg text-brown-200 leading-relaxed max-w-2xl">{service.desc}</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl lg:text-3xl font-semibold text-brown-900">
              What&apos;s Included
            </h2>
            <ul className="mt-6 space-y-4">
              {service.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-xl bg-lavender-50 ring-1 ring-lavender-200"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-orange-500 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-orange-500 text-white font-bold hover:bg-orange-600 transition-colors shadow-sm"
              >
                Request This Service <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-ink-50 ring-1 ring-gray-200">
              <h3 className="font-display text-xl font-semibold text-brown-900">
                Explore Other Services
              </h3>
              <div className="mt-4 space-y-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    to={item.href}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white ring-1 ring-gray-100 hover:ring-orange-200 transition-all group"
                  >
                    <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-colors shrink-0">
                      <ServiceIcon name={item.icon} className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-semibold text-brown-900 group-hover:text-orange-600">
                      {item.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
