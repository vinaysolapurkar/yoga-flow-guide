'use client';

import { useState, useMemo } from 'react';
import { articles } from '@/data/articles';
import Link from 'next/link';
import Image from 'next/image';

const categories = [
  'All',
  'Beginner Poses',
  'Advanced Poses',
  'Yoga Sequences',
  'Meditation',
  'Breathwork',
  'Yoga Philosophy',
  'Flexibility',
  'Strength',
  'Restorative',
  'Yoga Lifestyle',
];

const categoryColors: Record<string, string> = {
  'Beginner Poses': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Advanced Poses': 'bg-purple-100 text-purple-700 border-purple-200',
  'Yoga Sequences': 'bg-blue-100 text-blue-700 border-blue-200',
  'Meditation': 'bg-violet-100 text-violet-700 border-violet-200',
  'Breathwork': 'bg-cyan-100 text-cyan-700 border-cyan-200',
  'Yoga Philosophy': 'bg-amber-100 text-amber-700 border-amber-200',
  'Flexibility': 'bg-orange-100 text-orange-700 border-orange-200',
  'Strength': 'bg-red-100 text-red-700 border-red-200',
  'Restorative': 'bg-teal-100 text-teal-700 border-teal-200',
  'Yoga Lifestyle': 'bg-lime-100 text-lime-700 border-lime-200',
};

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(12);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch =
        searchQuery === '' ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-[#FFF8F0]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#78350F] via-[#92400E] to-[#1C1917] pt-28 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs font-bold text-[#D97706] tracking-widest uppercase mb-3">
            YogaFlowGuide Library
          </p>
          <h1
            className="text-4xl md:text-6xl font-bold text-[#FFF8F0] mb-4 leading-tight"
            style={{ fontFamily: 'var(--font-playfair, serif)' }}
          >
            Yoga Wisdom Articles
          </h1>
          <p className="text-xl text-stone-300 max-w-2xl mx-auto mb-8">
            {articles.length}+ in-depth articles on poses, sequences, breathwork, meditation, and philosophy
          </p>
          <div className="max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Search articles, poses, topics..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(12);
              }}
              className="w-full px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#B45309] text-base"
            />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6 relative z-10">
        <div className="flex flex-wrap gap-2 justify-center bg-white rounded-2xl shadow-lg shadow-[#B45309]/8 border border-[#B45309]/10 p-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(12);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-[#B45309] text-[#FFF8F0] shadow-sm'
                  : 'bg-[#FEF3E2] text-stone-600 hover:bg-[#B45309]/10 hover:text-[#B45309]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <p className="text-stone-500 text-sm mb-6">
          {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found
          {selectedCategory !== 'All' && ` in "${selectedCategory}"`}
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredArticles.slice(0, visibleCount).map((article) => {
            const badgeClass =
              categoryColors[article.category] ??
              'bg-stone-100 text-stone-600 border-stone-200';
            return (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-[#B45309]/10 hover:border-[#B45309]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#B45309]/8 flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden shrink-0">
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-5 flex flex-col flex-1 gap-3">
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${badgeClass}`}>
                      {article.category}
                    </span>
                    <span className="text-xs text-stone-400">{article.readTime}</span>
                  </div>
                  <h2
                    className="font-semibold text-[#1C1917] leading-snug line-clamp-2 group-hover:text-[#B45309] transition-colors duration-200"
                    style={{ fontFamily: 'var(--font-playfair, serif)', fontSize: '1.05rem' }}
                  >
                    {article.title}
                  </h2>
                  <p className="text-stone-500 text-sm leading-relaxed line-clamp-3 flex-1">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-3 pt-2 border-t border-[#B45309]/10">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#B45309] to-[#92400E] flex items-center justify-center text-[#FFF8F0] font-bold text-xs shrink-0">
                      {article.author.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-stone-600 truncate">{article.author}</p>
                      <p className="text-xs text-stone-400">{formatDate(article.date)}</p>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-[#B45309] flex items-center gap-1">
                      Read
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🧘</p>
            <h3 className="text-xl font-semibold text-stone-700 mb-2">No articles found</h3>
            <p className="text-stone-500">Try a different search term or category</p>
          </div>
        )}

        {visibleCount < filteredArticles.length && (
          <div className="text-center mt-12">
            <button
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="px-8 py-4 bg-[#B45309] hover:bg-[#92400E] text-[#FFF8F0] font-semibold rounded-full transition-colors shadow-lg shadow-[#B45309]/20"
            >
              Load More ({filteredArticles.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
