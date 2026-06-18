'use client';

import { useState } from 'react';
import { course } from '@/data/courses';
import Link from 'next/link';

export default function CoursePage() {
  const [email, setEmail] = useState('');
  const [enrolled, setEnrolled] = useState(false);

  const handleEnroll = () => {
    if (email) {
      try {
        localStorage.setItem('yfg_enrolled', JSON.stringify({ email, date: new Date().toISOString() }));
      } catch {}
      setEnrolled(true);
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF8F0]">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#78350F] via-[#92400E] to-[#1C1917] pt-28 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #FFF8F0 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-20 left-[10%] w-64 h-64 bg-[#B45309]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-[8%] w-80 h-80 bg-[#6B8F71]/8 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="inline-block px-4 py-2 bg-[#B45309]/20 text-[#D97706] text-xs font-bold rounded-full mb-6 tracking-widest uppercase">
            12-Lesson Program
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold text-[#FFF8F0] mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-playfair, serif)' }}
          >
            {course.title}
          </h1>
          <p className="text-xl text-stone-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            {course.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div
              className="text-4xl font-bold text-white"
              style={{ fontFamily: 'var(--font-playfair, serif)' }}
            >
              ${course.price}
              <span className="text-lg text-stone-400 font-normal ml-2">one-time</span>
            </div>
            <a
              href="#enroll"
              className="px-8 py-4 bg-[#B45309] hover:bg-[#D97706] text-[#FFF8F0] font-bold rounded-full text-lg transition-all duration-200 hover:scale-[1.02] shadow-lg shadow-[#B45309]/30"
            >
              Enroll Now
            </a>
          </div>
          <p className="text-stone-400 mt-4 text-sm">First 2 lessons free · 30-day money-back guarantee</p>
        </div>
      </div>

      {/* What You'll Learn */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2
            className="text-3xl font-bold text-[#1C1917] mb-4"
            style={{ fontFamily: 'var(--font-playfair, serif)' }}
          >
            Your Complete Yoga Journey
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto">
            12 comprehensive lessons covering every dimension of yoga — from foundational philosophy to advanced practice
          </p>
        </div>

        <div className="grid gap-4">
          {course.lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={lesson.free || enrolled ? `/course/${lesson.id}` : '#enroll'}
              className={`group flex items-center gap-6 p-6 bg-white rounded-2xl border transition-all duration-300 ${
                lesson.free || enrolled
                  ? 'border-[#B45309]/15 hover:border-[#B45309]/40 hover:shadow-xl hover:shadow-[#B45309]/8 cursor-pointer hover:-translate-y-0.5'
                  : 'border-stone-100 opacity-70'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center text-lg font-bold shrink-0 transition-colors ${
                  lesson.free
                    ? 'bg-[#6B8F71]/15 text-[#4A6B50]'
                    : enrolled
                    ? 'bg-gradient-to-br from-[#B45309] to-[#92400E] text-[#FFF8F0]'
                    : 'bg-stone-100 text-stone-400'
                }`}
                style={{ fontFamily: 'var(--font-playfair, serif)' }}
              >
                {lesson.free || enrolled ? lesson.number : (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3
                    className="text-lg font-semibold text-[#1C1917] group-hover:text-[#B45309] transition-colors"
                    style={{ fontFamily: 'var(--font-playfair, serif)' }}
                  >
                    {lesson.title}
                  </h3>
                  {lesson.free && (
                    <span className="px-2 py-0.5 bg-[#6B8F71]/15 text-[#4A6B50] text-xs font-bold rounded-full">
                      FREE
                    </span>
                  )}
                </div>
                <p className="text-stone-500 text-sm mt-1">{lesson.description}</p>
              </div>
              <div className="text-sm text-stone-400 shrink-0">{lesson.duration}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-gradient-to-br from-[#78350F] via-[#92400E] to-[#1C1917] py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-3xl font-bold text-center text-[#FFF8F0] mb-12"
            style={{ fontFamily: 'var(--font-playfair, serif)' }}
          >
            What Students Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah M.',
                role: 'Yoga Beginner',
                text: 'This course gave me the confidence to practice daily. The philosophy lessons completely changed how I understand yoga — it\'s not just exercise, it\'s a way of life.',
                stars: 5,
              },
              {
                name: 'James K.',
                role: 'Intermediate Practitioner',
                text: 'The breathwork module alone was worth the entire price. I\'ve been practicing for 3 years but never understood pranayama this clearly. My practice deepened overnight.',
                stars: 5,
              },
              {
                name: 'Priya R.',
                role: 'Wellness Teacher',
                text: 'I recommend this course to all my students as a foundation. The balance between ancient wisdom and modern anatomy is perfect. Beautifully structured.',
                stars: 5,
              },
            ].map((t, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-[#D97706]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-stone-300 mb-4 italic leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <p className="text-[#FFF8F0] font-semibold">{t.name}</p>
                  <p className="text-stone-400 text-sm">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enroll Section */}
      <div id="enroll" className="max-w-2xl mx-auto px-4 sm:px-6 py-20">
        <div className="bg-white rounded-2xl shadow-xl border border-[#B45309]/10 p-10 text-center">
          {enrolled ? (
            <>
              <div className="w-20 h-20 bg-[#6B8F71]/15 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-[#4A6B50]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2
                className="text-3xl font-bold text-[#1C1917] mb-4"
                style={{ fontFamily: 'var(--font-playfair, serif)' }}
              >
                Welcome to the Program!
              </h2>
              <p className="text-stone-500 mb-6">
                You now have full access to all 12 lessons. Begin your journey with Lesson 1.
              </p>
              <Link
                href={`/course/${course.lessons[0].id}`}
                className="inline-block px-8 py-4 bg-[#B45309] hover:bg-[#92400E] text-[#FFF8F0] font-bold rounded-full transition-colors"
              >
                Start Lesson 1 — Free
              </Link>
            </>
          ) : (
            <>
              <h2
                className="text-3xl font-bold text-[#1C1917] mb-4"
                style={{ fontFamily: 'var(--font-playfair, serif)' }}
              >
                Begin Your Yoga Journey
              </h2>
              <p className="text-stone-500 mb-2">Enter your email to enroll</p>
              <p className="text-4xl font-bold text-[#1C1917] mb-6" style={{ fontFamily: 'var(--font-playfair, serif)' }}>
                ${course.price}{' '}
                <span className="text-lg text-stone-400 font-normal">USD</span>
              </p>
              <div className="flex gap-2 max-w-md mx-auto mb-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-3 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#B45309] text-[#1C1917]"
                />
                <button
                  onClick={handleEnroll}
                  className="px-6 py-3 bg-[#B45309] hover:bg-[#92400E] text-[#FFF8F0] font-bold rounded-xl transition-colors whitespace-nowrap"
                >
                  Enroll Now
                </button>
              </div>
              <p className="text-xs text-stone-400">30-day money-back guarantee · Lifetime access</p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
