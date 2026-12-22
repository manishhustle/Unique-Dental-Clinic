import { useState, useEffect } from 'react';
import { ArrowRight, X, Check } from 'lucide-react';
import { clientConfig } from '../clientConfig';
import { AppLink } from '../lib/router';
import { BLOG_ARTICLES, type BlogArticle } from '../data/siteContent';

export function BlogsPage() {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  const categories = [
    'All',
    ...Array.from(new Set(BLOG_ARTICLES.map((article) => article.category))),
  ];

  const visibleArticles =
    selectedCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === selectedCategory);

  return (
    <div className="bg-[#f7fafc]">
      {/* Header */}
      <section className="bg-[linear-gradient(135deg,#061b2c_0%,#0a3a5f_55%,#0d4d7a_100%)] pb-16 pt-[calc(var(--header-h)+3.5rem)] text-white md:pb-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold text-white md:text-5xl">
              Dental Health Blog
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#dbeafe]">
              Practical guides, preventive tips, and answers from our dental team to
              help you protect your smile every day.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar + Article Grid */}
      <section className="bg-[#f7fafc] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-8">
          <div
            role="tablist"
            aria-label="Filter blog articles by topic"
            className="mb-10 flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C77B7] ${
                    active
                      ? 'bg-[#0f3e55] text-white'
                      : 'border border-[#dbe7f0] bg-white text-[#334155] hover:border-[#1C77B7] hover:text-[#1C77B7]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#dbe7f0] bg-white shadow-[0_4px_16px_rgba(15,62,85,0.05)] transition-all hover:-translate-y-1 hover:border-[#1C77B7]/60"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#e2e8f0]">
                  {failedImages[article.image] ? (
                    <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm font-medium text-[#1C77B7]">
                      {article.category}
                    </div>
                  ) : (
                    <img
                      src={article.image}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [article.image]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748b]">
                    <span className="font-semibold text-[#1C77B7]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h2 className="mt-3 font-display text-xl font-bold leading-snug text-[#0f3e55]">
                    {article.title}
                  </h2>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#334155]">
                    {article.summary}
                  </p>

                  <div className="mt-6 border-t border-[#e8f0f6] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1C77B7] transition-colors hover:text-[#0f3e55]"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Article Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center overflow-y-auto bg-[#061b2c]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="relative my-8 w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#dbe7f0] bg-white px-6 py-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748b]">
                <span className="font-semibold text-[#1C77B7]">
                  {selectedArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0f3e55] hover:bg-[#f2f8fd]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[80vh] overflow-y-auto">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#e2e8f0]">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 md:p-10">
                <h2
                  id="article-modal-title"
                  className="font-display text-2xl font-bold leading-tight text-[#0f3e55] md:text-3xl"
                >
                  {selectedArticle.title}
                </h2>

                <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#334155]">
                  {selectedArticle.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 rounded-xl border border-[#dbe7f0] bg-[#f7fafc] p-6">
                  <h3 className="font-display text-base font-bold text-[#0f3e55]">
                    Key Takeaways
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#334155]">
                    {selectedArticle.takeaways.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1C77B7]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e8f0f6] pt-6">
                  <p className="text-sm text-[#334155]">
                    Have questions for our dental team?
                  </p>
                  <AppLink
                    to={clientConfig.bookingUrl}
                    onClick={() => setSelectedArticle(null)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1C77B7] px-6 py-2.5 text-sm font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#155a8a]"
                  >
                    <span>Book Your Appointment</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </AppLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
