import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/data/articles";

interface ArticleCardProps {
  article: Article;
  priority?: boolean;
}

const categoryColors: Record<string, string> = {
  "Beginner Poses": "bg-emerald-100 text-emerald-700 border-emerald-200",
  "Advanced Poses": "bg-purple-100 text-purple-700 border-purple-200",
  "Yoga Sequences": "bg-blue-100 text-blue-700 border-blue-200",
  "Meditation": "bg-violet-100 text-violet-700 border-violet-200",
  "Breathwork": "bg-cyan-100 text-cyan-700 border-cyan-200",
  "Yoga Philosophy": "bg-amber-100 text-amber-700 border-amber-200",
  "Flexibility": "bg-orange-100 text-orange-700 border-orange-200",
  "Strength": "bg-red-100 text-red-700 border-red-200",
  "Restorative": "bg-teal-100 text-teal-700 border-teal-200",
  "Yoga Lifestyle": "bg-lime-100 text-lime-700 border-lime-200",
};

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ArticleCard({ article, priority = false }: ArticleCardProps) {
  const badgeClass =
    categoryColors[article.category] ??
    "bg-stone-100 text-stone-600 border-stone-200";

  return (
    <article className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-[#B45309]/10 hover:border-[#B45309]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#B45309]/8">
      {/* Image */}
      <Link href={`/articles/${article.slug}`} className="block overflow-hidden aspect-[16/9] relative shrink-0">
        <Image
          src={article.imageUrl}
          alt={article.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Category badge */}
        <div className="flex items-center justify-between">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${badgeClass}`}
          >
            {article.category}
          </span>
          <span className="text-xs text-stone-400 flex items-center gap-1">
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {article.readTime}
          </span>
        </div>

        {/* Title */}
        <Link href={`/articles/${article.slug}`}>
          <h2
            className="font-semibold text-[#1C1917] leading-snug line-clamp-2 group-hover:text-[#B45309] transition-colors duration-200 cursor-pointer"
            style={{ fontFamily: "var(--font-playfair, serif)", fontSize: "1.05rem" }}
          >
            {article.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <p className="text-stone-500 text-sm leading-relaxed line-clamp-3 flex-1">
          {article.excerpt}
        </p>

        {/* Footer: author + date */}
        <div className="flex items-center gap-3 pt-2 border-t border-[#B45309]/10">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#B45309] to-[#92400E] flex items-center justify-center text-[#FFF8F0] font-bold text-xs shrink-0">
            {article.author.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-stone-600 truncate">{article.author}</p>
            <p className="text-xs text-stone-400">{formatDate(article.date)}</p>
          </div>
          <Link
            href={`/articles/${article.slug}`}
            className="ml-auto shrink-0 text-xs font-medium text-[#B45309] hover:text-[#92400E] transition-colors duration-200 flex items-center gap-1"
          >
            Read
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
