import { Link } from "react-router-dom";
import { ArrowRight, Phone, Mail } from "lucide-react";

export function CtaSection({
  heading = "Want to Talk to Our Team Directly?",
  description = "Whether you're evaluating a publishing partner or ready to move forward, we're happy to walk through how MRI Publication can support your journal.",
}) {
  return (
    <section className="bg-orange-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 text-white">
              <h2 className="font-display text-3xl lg:text-4xl font-semibold leading-tight">
                {heading}
              </h2>
              <p className="mt-4 text-lg text-orange-50 leading-relaxed max-w-2xl">
                {description}
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-3">
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white text-orange-600 font-bold hover:bg-orange-50 transition-colors shadow-lg"
              >
                Get a Free Consultation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="tel:+919696263646"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-orange-600 text-white font-bold ring-1 ring-orange-400 hover:bg-orange-700 transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                +91 9696 263646
              </a>
              <a
                href="mailto:info@mripub.com"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-orange-100 font-bold hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                info@mripub.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
