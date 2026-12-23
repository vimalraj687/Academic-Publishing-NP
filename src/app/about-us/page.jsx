import { Link } from "react-router-dom";
import { ShieldCheck, Settings2, HeartHandshake, TrendingUp, UserCog } from "lucide-react";
import { CtaSection } from "@/components/CtaSection";

export const metadata = {
  title: "About MRI Publication | Academic Publishing Company",
  description:
    "MRI Publication is an India-based academic publishing company founded in 2014 and headquartered in Lucknow, managing 250+ journals worldwide.",
};

const platforms = [
  { name: "Crossref", role: "DOI registration" },
  { name: "DOAJ", role: "Open access indexing" },
  { name: "Google Scholar", role: "Citation discovery" },
  { name: "Index Copernicus", role: "Journal indexing" },
  { name: "J-Gate", role: "e-journal gateway" },
  { name: "iThenticate", role: "Plagiarism screening" },
];

export default function AboutPage() {
  return (
    <>
      {/* ============ PAGE HERO ============ */}
      <section className="relative pt-10 lg:pt-14 pb-16 lg:pb-20 bg-brown-900">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-brown-300">
            <Link to="/" className="hover:text-orange-400 transition-colors">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-white font-medium">About Us</span>
          </nav>
          <span className="mt-5 block text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
            About MRI Publication
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.2rem] font-semibold text-white leading-[1.1] tracking-tight max-w-3xl">
            An Academic Publishing Company Built to Make Scholarly Work{" "}
            <span className="text-orange-400 italic">Visible</span>
          </h1>
          <p className="mt-5 text-lg text-brown-200 leading-relaxed max-w-2xl">
            MRI Publication Pvt. Ltd. has supported journal editors, researchers, academic
            institutions, and independent publishers since 2014 — handling the technical and
            editorial work behind credible, discoverable academic journals.
          </p>
        </div>
      </section>

      {/* ============ OUR STORY ============ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Visual card side */}
            <div className="relative order-last lg:order-first">
              <div className="relative rounded-2xl bg-gradient-to-br from-brown-900 via-[#3b291f] to-orange-700 p-10 h-[380px] flex flex-col justify-between shadow-xl text-white">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
                  Lucknow, India &bull; Global Reach
                </span>
                <div>
                  <div className="font-display text-3xl font-semibold leading-snug">
                    Editorial Rigor Meets Modern Publishing Systems
                  </div>
                  <p className="mt-3 text-sm text-brown-200">
                    Supporting institutions across India, the Middle East, Southeast Asia, and the
                    Netherlands.
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-orange-500 text-white rounded-2xl p-5 shadow-xl">
                <div className="text-2xl font-bold font-display">Since</div>
                <div className="text-4xl font-bold font-display">2014</div>
              </div>
            </div>

            {/* Text */}
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
                Our Story
              </span>
              <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold text-brown-900 leading-tight">
                From a Lucknow Publishing Desk to a Global Editorial Partner
              </h2>
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  MRI Publication started in Lucknow, India, in 2014 with a straightforward goal:
                  give journal editors and researchers a publishing partner who understands both the
                  editorial side of academic work and the technical systems — OJS, DOI registration,
                  JATS XML, indexing — that make a journal credible and discoverable.
                </p>
                <p>
                  Over the years, that scope grew from single-journal support into a full-service
                  publishing operation covering journal launches, OJS hosting and customization,
                  Crossref DOI and membership sponsoring, editorial workflow management, indexing
                  submissions, and academic book publishing.
                </p>
                <p>
                  Today we work with editors and institutions across India, the Middle East, and the
                  Netherlands, and we manage production and indexing for 250+ journals. We stay a
                  service provider our clients keep coming back to — not because of a contract, but
                  because their journals grow with us.
                </p>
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

      {/* ============ MISSION & VALUES ============ */}
      <section className="py-20 lg:py-28 bg-lavender-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
              Mission &amp; Values
            </span>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold text-brown-900 leading-tight">
              What Drives How We Work
            </h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Our mission is simple: remove the technical and administrative friction between good
              research and its publication, so editors can focus on editorial quality and authors
              can focus on their work.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm hover:shadow-md hover:ring-orange-200 transition-all">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-orange-100 text-orange-600">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-brown-900">Ethical Publishing</h3>
              <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                Rigorous plagiarism screening, transparent peer review, and honest guidance — we
                follow ethical publishing practices rather than shortcuts that put a journal&apos;s
                credibility at risk.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm hover:shadow-md hover:ring-orange-200 transition-all">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-orange-100 text-orange-600">
                <Settings2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-brown-900">Technical Precision</h3>
              <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                OJS, DOI metadata, and JATS XML have to be done correctly the first time — we treat
                the technical backbone of a journal with the same care as its editorial content.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm hover:shadow-md hover:ring-orange-200 transition-all">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-orange-100 text-orange-600">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-brown-900">Long-Term Partnership</h3>
              <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                We aim to be the publishing partner a journal keeps for years, not a one-time vendor
                — understanding your editorial vision before recommending solutions.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm hover:shadow-md hover:ring-orange-200 transition-all">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-orange-100 text-orange-600">
                <TrendingUp className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-brown-900">
                Building Indexing-Ready Journals
              </h3>
              <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                We don&apos;t stop at publishing an issue — we help build the editorial consistency,
                quality, and clean metadata that databases like Scopus, Web of Science, DOAJ, and
                PubMed evaluate, positioning your journal to meet their indexing criteria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ LEADERSHIP ============ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
              Leadership
            </span>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold text-brown-900 leading-tight">
              The Person Behind MRI Publication
            </h2>
          </div>
          <div className="mt-10 max-w-3xl">
            <div className="flex flex-col sm:flex-row gap-6 items-start p-8 rounded-2xl bg-lavender-50 ring-1 ring-lavender-200">
              <span className="flex items-center justify-center w-16 h-16 rounded-2xl bg-orange-500 text-white shrink-0">
                <UserCog className="w-8 h-8" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-brown-900">Dr. Pradeep Kumar Tiwari</h3>
                <p className="text-sm font-semibold text-orange-600 mt-0.5">
                  Director, MRI Publication Pvt. Ltd.
                </p>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  Dr. Tiwari leads MRI Publication from its Lucknow headquarters, bringing a
                  background in academic publishing business development built through prior roles
                  at organizations including SAGE Publications India and Globe Publication. That
                  combination of publishing-industry and client-facing experience shapes how MRI
                  Publication approaches every journal it works with — as a long-term editorial and
                  technical partner rather than a one-off vendor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CERTIFICATIONS & PARTNERSHIPS ============ */}
      <section className="py-20 lg:py-28 bg-brown-900 relative overflow-hidden">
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
            <p className="mt-4 text-gray-400 leading-relaxed">
              Every journal we manage is set up to meet the metadata, DOI, and submission
              requirements of the platforms researchers and institutions actually use to find and
              verify published work.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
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

      <CtaSection />
    </>
  );
}
