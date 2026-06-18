import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient — warm earthy */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#78350F] via-[#92400E] to-[#1C1917]" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-[#B45309]/8 blur-3xl pointer-events-none" />

      {/* Decorative lotus-inspired pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, #FFF8F0 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-24 left-[10%] w-48 h-48 rounded-full bg-[#B45309]/8 blur-2xl animate-float" />
      <div className="absolute bottom-32 right-[8%] w-64 h-64 rounded-full bg-[#6B8F71]/10 blur-3xl animate-float delay-300" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32 pt-40">
        {/* Pill badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B45309]/15 border border-[#B45309]/30 text-[#FEF3E2] text-xs font-semibold tracking-wider uppercase mb-8 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D97706] animate-pulse" />
          Inspired by Christina Brown's The Yoga Bible
        </div>

        {/* Headline */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] tracking-tight text-[#FFF8F0] mb-6 animate-slide-up"
          style={{ fontFamily: "var(--font-playfair, serif)" }}
        >
          Discover Your{" "}
          <span className="text-terra-gradient">Practice,</span>
          <br />
          Transform Your Life
        </h1>

        {/* Subtext */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-stone-300 leading-relaxed mb-12 animate-slide-up delay-200">
          Your complete path to yoga mastery — from foundational poses to
          advanced practices, breathwork, meditation, and the philosophy that
          makes it all meaningful.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up delay-300">
          <Link
            href="/course"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-[#FFF8F0] bg-[#B45309] hover:bg-[#92400E] transition-all duration-200 hover:scale-[1.02] shadow-lg shadow-[#B45309]/30 animate-pulse-terracotta"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Start Free Course
          </Link>

          <Link
            href="/articles"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-[#FFF8F0] border border-[#FFF8F0]/25 hover:bg-[#FFF8F0]/8 hover:border-[#FFF8F0]/40 transition-all duration-200"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            Explore Articles
          </Link>
        </div>

        {/* Social proof strip */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 animate-fade-in delay-500">
          {[
            { value: "110+", label: "In-Depth Articles" },
            { value: "25K+", label: "Active Practitioners" },
            { value: "12", label: "Course Lessons" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <p
                className="text-2xl font-bold text-[#D97706]"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                {stat.value}
              </p>
              <p className="text-stone-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-500">
        <span className="text-stone-500 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-stone-600 flex items-start justify-center p-1.5">
          <div className="w-0.5 h-2 bg-[#B45309] rounded-full animate-float" />
        </div>
      </div>
    </section>
  );
}
