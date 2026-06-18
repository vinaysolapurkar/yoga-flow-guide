'use client';

import { useState } from 'react';
import { course } from '@/data/courses';
import Link from 'next/link';

export default function LessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showExercises, setShowExercises] = useState(false);

  // Resolve params promise
  if (!lessonId) {
    params.then((p) => setLessonId(p.lessonId));
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF8F0]">
        <div className="animate-spin w-10 h-10 border-4 border-[#B45309] border-t-transparent rounded-full" />
      </div>
    );
  }

  const lesson = course.lessons.find((l) => l.id === lessonId);
  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF8F0]">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#1C1917] mb-4">Lesson Not Found</h1>
          <Link href="/course" className="text-[#B45309] hover:text-[#92400E] font-medium">
            Back to Course
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = course.lessons.findIndex((l) => l.id === lessonId);
  const prevLesson = currentIndex > 0 ? course.lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < course.lessons.length - 1 ? course.lessons[currentIndex + 1] : null;

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = input.trim();
    setInput('');
    setChatMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: chatMessages.slice(-6),
        }),
      });
      const data = await res.json() as { response: string };
      setChatMessages((prev) => [...prev, { role: 'assistant', content: data.response }]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'I am unable to connect right now. Please try again in a moment. Namaste.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF8F0]">
      {/* Progress Bar */}
      <div className="bg-white border-b border-[#B45309]/10 sticky top-16 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/course" className="text-stone-500 hover:text-[#B45309] text-sm flex items-center gap-1 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Course
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-stone-500 hidden sm:block">
              Lesson {lesson.number} of {course.lessons.length}
            </span>
            <div className="w-32 h-2 bg-[#FEF3E2] rounded-full overflow-hidden border border-[#B45309]/10">
              <div
                className="h-full bg-gradient-to-r from-[#B45309] to-[#D97706] rounded-full transition-all"
                style={{ width: `${(lesson.number / course.lessons.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        {/* Lesson Header */}
        <div className="mb-10">
          <span className="text-xs font-bold text-[#B45309] tracking-widest uppercase">Lesson {lesson.number}</span>
          <h1
            className="text-4xl font-bold text-[#1C1917] mt-2 mb-4 leading-tight"
            style={{ fontFamily: 'var(--font-playfair, serif)' }}
          >
            {lesson.title}
          </h1>
          <p className="text-xl text-stone-500 leading-relaxed">{lesson.description}</p>
          <div className="flex items-center gap-4 mt-4 text-sm text-stone-400">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {lesson.duration}
            </span>
            {lesson.free && (
              <span className="px-2.5 py-0.5 bg-[#6B8F71]/15 text-[#4A6B50] text-xs font-bold rounded-full">
                FREE LESSON
              </span>
            )}
          </div>
        </div>

        {/* Lesson Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#B45309]/10 p-8 md:p-12 mb-8">
          <div
            className="article-body"
            dangerouslySetInnerHTML={{ __html: lesson.content }}
          />
        </div>

        {/* Key Takeaways */}
        <div className="bg-[#FEF3E2] border border-[#B45309]/20 rounded-2xl p-8 mb-8">
          <h3
            className="text-xl font-bold text-[#1C1917] mb-4"
            style={{ fontFamily: 'var(--font-playfair, serif)' }}
          >
            Key Takeaways
          </h3>
          <ul className="space-y-3">
            {lesson.keyTakeaways.map((takeaway, i) => (
              <li key={i} className="flex items-start gap-3">
                <svg className="w-6 h-6 text-[#B45309] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-stone-700">{takeaway}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Exercises */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#B45309]/10 p-8 mb-8">
          <button
            onClick={() => setShowExercises(!showExercises)}
            className="w-full flex items-center justify-between"
          >
            <h3
              className="text-xl font-bold text-[#1C1917]"
              style={{ fontFamily: 'var(--font-playfair, serif)' }}
            >
              Practices & Action Items
            </h3>
            <svg
              className={`w-6 h-6 text-stone-400 transition-transform duration-300 ${showExercises ? 'rotate-180' : ''}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {showExercises && (
            <div className="mt-6 space-y-4">
              {lesson.exercises.map((exercise, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-[#FFF8F0] rounded-xl border border-[#B45309]/10">
                  <div className="w-8 h-8 bg-[#B45309]/15 text-[#B45309] rounded-lg flex items-center justify-center font-bold text-sm shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-stone-700">{exercise}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* AI Yoga Guide Chat */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-[#B45309]/10 mb-8">
          <div className="bg-gradient-to-r from-[#78350F] to-[#92400E] p-6">
            <h3
              className="text-xl font-bold text-[#FFF8F0]"
              style={{ fontFamily: 'var(--font-playfair, serif)' }}
            >
              Ask Your AI Yoga Guide
            </h3>
            <p className="text-stone-300 text-sm mt-1">
              Questions about this lesson? Get personalized yoga guidance.
            </p>
          </div>
          <div className="p-6">
            {chatMessages.length > 0 && (
              <div className="max-h-80 overflow-y-auto mb-4 space-y-4">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-[#B45309] text-[#FFF8F0] rounded-br-sm'
                          : 'bg-[#FEF3E2] text-stone-700 border border-[#B45309]/10 rounded-bl-sm'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-[#FEF3E2] border border-[#B45309]/10 p-4 rounded-2xl rounded-bl-sm">
                      <div className="flex gap-1.5 items-center">
                        {[0, 1, 2].map((i) => (
                          <div
                            key={i}
                            className="w-2 h-2 bg-[#B45309]/60 rounded-full animate-bounce"
                            style={{ animationDelay: `${i * 150}ms` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about this lesson or yoga in general..."
                className="flex-1 px-4 py-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#B45309] text-[#1C1917] placeholder-stone-400 text-sm"
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="px-6 py-3 bg-[#B45309] hover:bg-[#92400E] disabled:opacity-40 disabled:cursor-not-allowed text-[#FFF8F0] font-semibold rounded-xl transition-colors"
              >
                Send
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between gap-4">
          {prevLesson ? (
            <Link
              href={`/course/${prevLesson.id}`}
              className="flex items-center gap-2 px-6 py-3 bg-white rounded-xl border border-[#B45309]/15 hover:border-[#B45309]/40 hover:shadow-md transition-all text-[#1C1917]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <div className="text-left">
                <p className="text-xs text-stone-400">Previous</p>
                <p className="font-semibold text-sm line-clamp-1">{prevLesson.title}</p>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {nextLesson ? (
            <Link
              href={`/course/${nextLesson.id}`}
              className="flex items-center gap-2 px-6 py-3 bg-[#B45309] hover:bg-[#92400E] rounded-xl hover:shadow-md transition-all text-[#FFF8F0]"
            >
              <div className="text-right">
                <p className="text-xs text-[#FEF3E2]/70">Next</p>
                <p className="font-semibold text-sm line-clamp-1">{nextLesson.title}</p>
              </div>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : (
            <Link
              href="/course"
              className="px-6 py-3 bg-[#6B8F71] hover:bg-[#4A6B50] text-white font-semibold rounded-xl transition-colors"
            >
              Complete Course
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
