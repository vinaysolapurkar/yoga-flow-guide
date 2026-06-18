import { articles } from '@/data/articles';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: 'Article Not Found' };
  return {
    title: `${article.title} | YogaFlowGuide`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.imageUrl],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedArticles = articles
    .filter((a) => a.category === article.category && a.slug !== article.slug)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-[#FFF8F0]">
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[420px]">
        <Image
          src={article.imageUrl}
          alt={article.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block px-4 py-1.5 bg-[#B45309] text-[#FFF8F0] text-sm font-semibold rounded-full mb-4">
              {article.category}
            </span>
            <h1
              className="text-3xl md:text-5xl font-bold text-[#FFF8F0] mb-4 leading-tight"
              style={{ fontFamily: 'var(--font-playfair, serif)' }}
            >
              {article.title}
            </h1>
            <div className="flex items-center gap-4 text-stone-300 text-sm flex-wrap">
              <span>{article.author}</span>
              <span>·</span>
              <span>{new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-[#B45309]/10 p-8 md:p-12">
          <div
            className="article-body"
            dangerouslySetInnerHTML={{ __html: article.content ?? '' }}
          />

          {/* Tags */}
          <div className="mt-10 pt-6 border-t border-[#B45309]/10">
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-[#FEF3E2] text-[#92400E] text-sm rounded-full border border-[#B45309]/20"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Newsletter CTA */}
          <div className="mt-10 p-8 bg-gradient-to-br from-[#78350F] via-[#92400E] to-[#1C1917] rounded-2xl text-center">
            <h3
              className="text-2xl font-bold text-[#FFF8F0] mb-2"
              style={{ fontFamily: 'var(--font-playfair, serif)' }}
            >
              Deepen Your Practice
            </h3>
            <p className="text-stone-300 mb-6">
              Join 25,000+ practitioners receiving weekly yoga wisdom every Sunday.
            </p>
            <div className="flex max-w-md mx-auto gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
              />
              <button className="px-6 py-3 bg-[#B45309] hover:bg-[#D97706] text-[#FFF8F0] font-semibold rounded-xl transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Back link */}
        <div className="mt-8">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-sm text-[#B45309] hover:text-[#92400E] font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Articles
          </Link>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="mt-12">
            <h2
              className="text-2xl font-bold text-[#1C1917] mb-6"
              style={{ fontFamily: 'var(--font-playfair, serif)' }}
            >
              Related Articles
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  href={`/articles/${related.slug}`}
                  className="group bg-white rounded-xl overflow-hidden border border-[#B45309]/10 hover:border-[#B45309]/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={related.imageUrl}
                      alt={related.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-semibold text-[#B45309] uppercase tracking-wide">
                      {related.category}
                    </span>
                    <h3
                      className="text-base font-semibold text-[#1C1917] mt-1 group-hover:text-[#B45309] transition-colors line-clamp-2"
                      style={{ fontFamily: 'var(--font-playfair, serif)' }}
                    >
                      {related.title}
                    </h3>
                    <p className="text-sm text-stone-400 mt-2">{related.readTime}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
