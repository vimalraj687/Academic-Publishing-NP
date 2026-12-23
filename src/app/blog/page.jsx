import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CtaSection } from "@/components/CtaSection";

export const metadata = {
  title: "Blog",
  description:
    "Guides and insights on OJS hosting, Crossref DOI registration, JATS XML, and journal indexing.",
};

const posts = [
  {
    title: "Preparing Your Academic Journal for DOAJ & Scopus Indexing",
    category: "Indexing",
    date: "2026",
    excerpt:
      "A practical checklist covering editorial board transparency, peer-review policies, ISSN compliance, and clean OJS metadata.",
  },
  {
    title: "Why Crossref DOI & Reference Linking Matter for Citations",
    category: "DOI & Metadata",
    date: "2026",
    excerpt:
      "How persistent identifiers and XML reference deposits improve discoverability and citation tracking across scholarly databases.",
  },
  {
    title: "Upgrading to OJS 3.x Without Downtime or Broken Links",
    category: "OJS Hosting",
    date: "2026",
    excerpt:
      "Best practices for migrating themes, plugins, and article galleys while preserving Google Scholar indexing.",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="pt-10 lg:pt-14 pb-16 lg:pb-20 bg-brown-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-brown-300">
            <Link to="/" className="hover:text-orange-400 transition-colors">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-white font-medium">Blog</span>
          </nav>
          <span className="mt-5 block text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
            Resources &amp; Insights
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-semibold text-white leading-[1.1] tracking-tight max-w-3xl">
            Academic Publishing Guides &amp; Updates
          </h1>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.title}
              className="p-7 rounded-2xl bg-ink-50 ring-1 ring-gray-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-orange-600">
                  <span>{post.category}</span>
                  <span className="text-gray-400">{post.date}</span>
                </div>
                <h2 className="mt-3 font-display text-xl font-semibold text-brown-900 leading-snug">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{post.excerpt}</p>
              </div>
              <Link
                to="/contact-us"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 hover:text-orange-700"
              >
                Talk to our editors <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
