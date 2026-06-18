import Hero from "@/components/Hero";
import ArticleCard from "@/components/ArticleCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import { getFeaturedArticles } from "@/data/articles";
import { course } from "@/data/courses";
import Link from "next/link";

export default function Home() {
  const featured = getFeaturedArticles(6);

  return (
    <>
      <Hero />

      {/* Features strip */}
      <section className="bg-[#FEF3E2] border-y border-[#B45309]/10 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: "🧘", label: "110+ Articles", sub: "Poses, philosophy & more" },
              { icon: "📚", label: "12 Lessons", sub: "Beginner to advanced" },
              { icon: "🌿", label: "All Levels", sub: "Everyone is welcome" },
              { icon: "🤝", label: "Community", sub: "Practice together" },
            ].map((f) => (
              <div key={f.label} className="flex flex-col items-center gap-1">
                <span className="text-3xl">{f.icon}</span>
                <p className="font-semibold text-[#1C1917] text-sm">{f.label}</p>
                <p className="text-xs text-stone-500">{f.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-bold text-[#B45309] tracking-widest uppercase mb-2">
              Latest Wisdom
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#1C1917]"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Featured Articles
            </h2>
          </div>
          <Link
            href="/articles"
            className="hidden sm:flex items-center gap-2 text-sm font-semibold text-[#B45309] hover:text-[#92400E] transition-colors"
          >
            View all
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {featured.map((article, i) => (
            <ArticleCard key={article.slug} article={article} priority={i < 3} />
          ))}
        </div>
        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-[#FFF8F0] bg-[#B45309] hover:bg-[#92400E] transition-colors"
          >
            View all articles
          </Link>
        </div>
      </section>

      {/* Course Preview */}
      <section className="bg-gradient-to-br from-[#78350F] via-[#92400E] to-[#1C1917] py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-[#D97706] tracking-widest uppercase mb-3">
            Complete Course
          </p>
          <h2
            className="text-4xl sm:text-5xl font-bold text-[#FFF8F0] mb-5 leading-tight"
            style={{ fontFamily: "var(--font-playfair, serif)" }}
          >
            {course.title}
          </h2>
          <p className="text-lg text-stone-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            {course.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <div className="text-5xl font-bold text-white" style={{ fontFamily: "var(--font-playfair, serif)" }}>
              ${course.price}
              <span className="text-lg text-stone-400 font-normal ml-2">one-time</span>
            </div>
            <Link
              href="/course"
              className="px-8 py-4 bg-[#B45309] hover:bg-[#D97706] text-[#FFF8F0] font-bold rounded-full text-lg transition-all duration-200 hover:scale-[1.02] shadow-lg shadow-[#B45309]/30"
            >
              Enroll Now
            </Link>
          </div>
          <p className="text-stone-400 text-sm">First 2 lessons free · 30-day money-back guarantee</p>

          {/* Lesson list preview */}
          <div className="mt-12 grid sm:grid-cols-2 gap-3 text-left max-w-3xl mx-auto">
            {course.lessons.slice(0, 6).map((lesson) => (
              <div
                key={lesson.id}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10"
              >
                <span className="w-8 h-8 rounded-full bg-[#B45309]/30 text-[#D97706] flex items-center justify-center text-xs font-bold shrink-0">
                  {lesson.number}
                </span>
                <span className="text-stone-300 text-sm">{lesson.title}</span>
                {lesson.free && (
                  <span className="ml-auto shrink-0 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">FREE</span>
                )}
              </div>
            ))}
          </div>
          <Link href="/course" className="inline-block mt-6 text-sm text-stone-400 hover:text-stone-300 underline transition-colors">
            See all {course.lessons.length} lessons →
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSignup />
    </>
  );
}
