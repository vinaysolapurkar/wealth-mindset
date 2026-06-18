import Link from "next/link";
import Hero from "@/components/Hero";
import ArticleCard from "@/components/ArticleCard";
import CourseCard, { type Lesson } from "@/components/CourseCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import { getFeaturedArticles } from "@/data/articles";

// ─── Static data ──────────────────────────────────────────────────────────────

const previewLessons: Lesson[] = [
  {
    id: "01-desire",
    number: 1,
    title: "The Starting Point of All Achievement: Desire",
    description:
      "Every fortune begins with a burning, obsessive desire. Learn how to transmute wishes into a white-hot intention the universe cannot ignore.",
    duration: "22 min",
    locked: false,
  },
  {
    id: "02-faith",
    number: 2,
    title: "Faith: Visualising and Believing in the Attainment of Desire",
    description:
      "Faith is a state of mind that can be induced by auto-suggestion. Discover the exact mental conditioning technique used by the world's top earners.",
    duration: "18 min",
    locked: false,
  },
  {
    id: "03-autosuggestion",
    number: 3,
    title: "Auto-Suggestion: The Medium for Influencing the Subconscious Mind",
    description:
      "Your subconscious mind does not distinguish between real and imagined experience. Programme it deliberately and watch your external world conform.",
    duration: "15 min",
    locked: true,
  },
  {
    id: "04-knowledge",
    number: 4,
    title: "Specialized Knowledge: Personal Experiences or Observations",
    description:
      "General knowledge is almost worthless in the accumulation of wealth. Identify the one high-value skill set the market will pay you a premium for.",
    duration: "20 min",
    locked: true,
  },
  {
    id: "05-imagination",
    number: 5,
    title: "Imagination: The Workshop of the Mind",
    description:
      "All plans are created first in the imagination. Master both synthetic and creative imagination to engineer solutions where others see dead ends.",
    duration: "17 min",
    locked: true,
  },
];

const testimonials = [
  {
    quote:
      "I read Think and Grow Rich three times but never truly applied it until WealthMindset broke it down into weekly principles. Within 90 days I had negotiated a 40 % raise and launched my first side income stream.",
    author: "Rebecca Osei",
    role: "Marketing Director, Lagos",
    avatar: "R",
    rating: 5,
  },
  {
    quote:
      "The AI mentor is genuinely remarkable. I can ask nuanced questions about applying Hill's principles to my specific business problems and receive thoughtful, actionable guidance at 2 a.m. when inspiration strikes.",
    author: "David Sørensen",
    role: "Entrepreneur, Copenhagen",
    avatar: "D",
    rating: 5,
  },
  {
    quote:
      "I was sceptical — there is so much noise in the personal finance space. WealthMindset is different. The articles are scholarly yet readable, and the course is the most practical wealth education I have encountered.",
    author: "Priya Menon",
    role: "Software Engineer & Investor, Bangalore",
    avatar: "P",
    rating: 5,
  },
];

const stats = [
  { value: "10M+", label: "Monthly Readers", icon: "📖" },
  { value: "500+", label: "In-Depth Articles", icon: "✍️" },
  { value: "50K+", label: "Active Students", icon: "🎓" },
  { value: "95%", label: "Satisfaction Rate", icon: "⭐" },
];

// ─── Page component ───────────────────────────────────────────────────────────

export default function HomePage() {
  const articles = getFeaturedArticles(6);

  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Stats bar */}
      <section className="bg-[#0a1120] border-y border-[#D4AF37]/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p
                  className="text-3xl font-bold text-[#D4AF37] mb-1"
                  style={{ fontFamily: "var(--font-playfair, serif)" }}
                >
                  {s.value}
                </p>
                <p className="text-slate-400 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured articles */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-3">
                Wealth Library
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-white"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                Latest Principles
              </h2>
            </div>
            <Link
              href="/articles"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-[#D4AF37] hover:text-[#F0D060] transition-colors"
            >
              View all articles
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, i) => (
              <ArticleCard key={article.slug} article={article} priority={i < 3} />
            ))}
          </div>

          <div className="sm:hidden mt-8 text-center">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#D4AF37] hover:text-[#F0D060] transition-colors"
            >
              View all articles
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Course preview */}
      <section className="py-20 bg-gradient-to-b from-[#0a1120] to-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: copy */}
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-3">
                Free Course
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                The 13 Principles of
                <br />
                <span className="text-gold-gradient">Think and Grow Rich</span>
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                A modern, structured walkthrough of Napoleon Hill&apos;s 13 wealth
                principles. Each lesson is distilled into actionable frameworks
                you can apply immediately — whether you are building a business,
                climbing a career, or achieving financial independence.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                {[
                  { icon: "🎯", text: "13 in-depth lessons" },
                  { icon: "⚡", text: "Self-paced" },
                  { icon: "💎", text: "Completely free" },
                ].map((f) => (
                  <div
                    key={f.text}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E293B] border border-[#D4AF37]/15 text-sm text-slate-300"
                  >
                    <span>{f.icon}</span>
                    {f.text}
                  </div>
                ))}
              </div>

              <Link
                href="/course"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D4AF37] hover:bg-[#F0D060] text-[#0F172A] font-semibold transition-all duration-200 hover:scale-[1.02]"
              >
                Enrol Free Today
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Right: lesson list */}
            <div className="flex flex-col gap-3">
              {previewLessons.map((lesson) => (
                <CourseCard key={lesson.id} lesson={lesson} />
              ))}
              <div className="glass-card rounded-2xl px-5 py-4 text-center text-slate-400 text-sm border-dashed">
                + 8 more lessons unlocked as you progress
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-3">
              Success Stories
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-white"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              What Wealth Builders Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 flex flex-col gap-4 hover:border-[#D4AF37]/25 transition-colors duration-300"
              >
                {/* Stars */}
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <svg
                      key={j}
                      className="w-4 h-4 text-[#D4AF37] fill-current"
                      viewBox="0 0 20 20"
                      aria-hidden
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-slate-300 text-sm leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3 pt-2 border-t border-[#D4AF37]/10">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#A88A20] flex items-center justify-center text-[#0F172A] font-bold text-sm shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.author}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSignup />
    </>
  );
}
