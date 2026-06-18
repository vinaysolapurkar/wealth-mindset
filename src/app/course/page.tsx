'use client';

import { useState } from 'react';
import { course } from '@/data/courses';
import Link from 'next/link';

export default function CoursePage() {
  const [email, setEmail] = useState('');
  const [enrolled, setEnrolled] = useState(false);

  const handleEnroll = () => {
    if (email) {
      localStorage.setItem('wm_enrolled', JSON.stringify({ email, date: new Date().toISOString() }));
      setEnrolled(true);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-amber-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="inline-block px-4 py-2 bg-amber-500/20 text-amber-400 text-sm font-semibold rounded-full mb-6">
            12-WEEK MASTERCLASS
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
            {course.title}
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            {course.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="text-4xl font-bold text-white">
              ${course.price}
              <span className="text-lg text-gray-400 font-normal ml-2">one-time</span>
            </div>
            <a
              href="#enroll"
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-lg transition-colors shadow-lg shadow-amber-500/25"
            >
              Enroll Now
            </a>
          </div>
          <p className="text-gray-400 mt-4 text-sm">First 2 lessons free • 30-day money-back guarantee</p>
        </div>
      </div>

      {/* What You'll Learn */}
      <div className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-serif font-bold text-center text-gray-900 mb-4">
          What You&apos;ll Learn
        </h2>
        <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
          12 comprehensive lessons covering every principle of wealth creation, from mindset to execution
        </p>

        <div className="grid gap-4">
          {course.lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={lesson.free || enrolled ? `/course/${lesson.id}` : '#enroll'}
              className={`group flex items-center gap-6 p-6 bg-white rounded-xl border transition-all duration-300 ${
                lesson.free || enrolled
                  ? 'border-gray-200 hover:border-amber-500 hover:shadow-lg cursor-pointer'
                  : 'border-gray-100 opacity-75'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 ${
                  lesson.free
                    ? 'bg-green-100 text-green-700'
                    : enrolled
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {lesson.number}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-amber-600 transition-colors">
                    {lesson.title}
                  </h3>
                  {lesson.free && (
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                      FREE
                    </span>
                  )}
                  {!lesson.free && !enrolled && (
                    <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
                <p className="text-gray-500 text-sm mt-1">{lesson.description}</p>
              </div>
              <div className="text-sm text-gray-400 shrink-0">{lesson.duration}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-slate-900 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center text-white mb-12">
            What Students Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah M.',
                role: 'Entrepreneur',
                text: "This course completely transformed my relationship with money. The mastermind principle alone helped me double my business revenue in 6 months.",
                stars: 5,
              },
              {
                name: 'James K.',
                role: 'Software Engineer',
                text: "I've read dozens of wealth books but never had a structured program to apply the principles. The daily practice system is a game-changer.",
                stars: 5,
              },
              {
                name: 'Priya R.',
                role: 'Freelance Designer',
                text: "The fear audit lesson was a breakthrough moment. I realized fear of criticism was holding me back from charging what I'm worth. My income tripled.",
                stars: 5,
              },
            ].map((testimonial, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex mb-4">
                  {Array.from({ length: testimonial.stars }).map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>
                <div>
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enroll Section */}
      <div id="enroll" className="max-w-2xl mx-auto px-4 py-20">
        <div className="bg-white rounded-2xl shadow-xl p-10 text-center">
          {enrolled ? (
            <>
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                Welcome to the Program!
              </h2>
              <p className="text-gray-500 mb-6">
                You now have full access to all 12 lessons. Start with Lesson 1 above.
              </p>
              <Link
                href="/course/desire-burning-ambition"
                className="inline-block px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition-colors"
              >
                Start Lesson 1
              </Link>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                Start Your Wealth Journey
              </h2>
              <p className="text-gray-500 mb-2">Enter your email to enroll (free preview available)</p>
              <p className="text-4xl font-bold text-gray-900 mb-6">
                ${course.price} <span className="text-lg text-gray-400 font-normal">USD</span>
              </p>
              <div className="flex gap-2 max-w-md mx-auto mb-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <button
                  onClick={handleEnroll}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg transition-colors"
                >
                  Enroll Now
                </button>
              </div>
              <p className="text-xs text-gray-400">30-day money-back guarantee • Lifetime access</p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
