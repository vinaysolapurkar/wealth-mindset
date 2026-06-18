import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/data/articles";

interface ArticleCardProps {
  article: Article;
  priority?: boolean;
}

const categoryColors: Record<string, string> = {
  Mindset: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Psychology: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Strategy: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  Education: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  Finance: "bg-rose-500/20 text-rose-300 border-rose-500/30",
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
    "bg-slate-500/20 text-slate-300 border-slate-500/30";

  return (
    <article className="group relative flex flex-col bg-[#1E293B] rounded-2xl overflow-hidden border border-[#D4AF37]/10 hover:border-[#D4AF37]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#D4AF37]/5">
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
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
          <span className="text-xs text-slate-500 flex items-center gap-1">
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
          <h2 className="font-semibold text-white leading-snug line-clamp-2 group-hover:text-[#D4AF37] transition-colors duration-200 cursor-pointer"
            style={{ fontFamily: "var(--font-playfair, serif)", fontSize: "1.05rem" }}>
            {article.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 flex-1">
          {article.excerpt}
        </p>

        {/* Footer: author + date */}
        <div className="flex items-center gap-3 pt-2 border-t border-[#D4AF37]/10">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#A88A20] flex items-center justify-center text-[#0F172A] font-bold text-xs shrink-0">
            {article.author.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-300 truncate">{article.author}</p>
            <p className="text-xs text-slate-500">{formatDate(article.date)}</p>
          </div>
          <Link
            href={`/articles/${article.slug}`}
            className="ml-auto shrink-0 text-xs font-medium text-[#D4AF37] hover:text-[#F0D060] transition-colors duration-200 flex items-center gap-1"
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
