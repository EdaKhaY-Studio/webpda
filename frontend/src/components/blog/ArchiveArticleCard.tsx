import Link from "next/link";
import {
  Clock,
  ArrowRight,
  Globe,
  SearchCheck,
  Monitor,
  Brain,
  Cpu,
  Zap,
  Building2,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

export interface BlogPostItem {
  id: string;
  articleNumber?: string;
  series?: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  draftedAt?: string;
  readingTime: number;
  coverImage?: string;
  coverAlt?: string;
  author: string;
  authorRole?: string;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Article-specific semantic icon mapping
 * Reuses the PDA semantic icon standard across the archive.
 */
function getArticleIcon(slug: string, category?: string): LucideIcon {
  switch (slug) {
    case "domain-vs-hosting":
      return Globe;
    case "apa-itu-seo-website-sepi-pengunjung":
    case "apa-itu-seo":
      return SearchCheck;
    case "kenapa-bisnis-perlu-website":
      return Monitor;
    case "apa-itu-geo":
      return Brain;
    case "apa-itu-gemini-4-carbon":
      return Cpu;
    case "apa-itu-gemini-4-hydrogen":
      return Zap;
    case "apa-itu-paham-digital-agency":
      return Building2;
    default:
      if (category) {
        const cat = category.toLowerCase();
        if (
          cat.includes("seo") ||
          cat.includes("search") ||
          cat.includes("marketing")
        ) {
          return SearchCheck;
        }
        if (cat.includes("ai") || cat.includes("kecerdasan")) {
          return Brain;
        }
        if (cat.includes("web") || cat.includes("aplikasi")) {
          return Monitor;
        }
        if (cat.includes("hosting") || cat.includes("domain")) {
          return Globe;
        }
        if (cat.includes("agency") || cat.includes("profil")) {
          return Building2;
        }
      }
      return BookOpen;
  }
}

/**
 * Permanent Reusable Archive Article Card for Paham Digital Agency
 * Conforms strictly to the 3 x 2 grid system with uniform proportions,
 * 16:9 imagery, and perfectly locked slot heights.
 */
export function ArchiveArticleCard({ post }: { post: BlogPostItem }) {
  const ArticleIcon = getArticleIcon(post.slug, post.category);

  return (
    <Link
      href={`/blog/${post.slug}/`}
      className="block group no-underline h-full select-none"
    >
      <article className="flex flex-col justify-between h-full p-5 sm:p-6 rounded-2xl bg-[#17100D] border border-white/10 group-hover:border-[#F45B1A]/50 transition-all duration-300 ease-out hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.5)] group-hover:shadow-[0_18px_45px_rgba(0,0,0,0.75),0_0_24px_rgba(244,91,26,0.14)]">
        <div>
          {/* Metadata Row ABOVE Thumbnail (Normal Document Flow, fixed 28px height) */}
          <div className="h-7 flex items-center justify-between gap-1.5 mb-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-[#F45B1A] text-white text-[10px] font-bold uppercase tracking-wider font-geom shadow-sm whitespace-nowrap">
                {post.category}
              </span>
              {post.articleNumber && (
                <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#F7F1EB] text-[10px] font-bold uppercase tracking-wider font-geom whitespace-nowrap">
                  ARTIKEL {post.articleNumber}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-[#A99A90] font-outfit shrink-0">
              <Clock className="w-3.5 h-3.5 text-[#F45B1A] shrink-0" />
              <span>{post.readingTime} mnt</span>
            </div>
          </div>

          {/* 16:9 Cover Artwork (Exact Cover Ratio & Border) */}
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/10 bg-[#0B0807] mb-4 shadow-inner group/img">
            {post.coverImage ? (
              <img
                src={post.coverImage}
                alt={post.coverAlt || post.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#21140F] to-[#0B0807]">
                <span className="text-xs font-geom text-[#F45B1A] font-bold">
                  PAHAM DIGITAL
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Publication Date & Author (fixed 20px height) */}
          <div className="h-5 flex items-center gap-1.5 text-xs text-[#A99A90] font-outfit mb-2.5">
            <span>{post.publishedAt ? formatDate(post.publishedAt) : "Menunggu jadwal tayang"}</span>
            <span>·</span>
            <span className="text-[#F7F1EB] truncate">{post.author}</span>
          </div>

          {/* Article Title in Geom (Uniform 56px height block) */}
          <h3 className="font-geom font-bold text-lg sm:text-[19px] text-[#F7F1EB] group-hover:text-[#F45B1A] transition-colors leading-[1.25] line-clamp-2 mb-2.5 h-[48px] sm:h-[52px] flex items-start">
            {post.title}
          </h3>

          {/* Short Synopsis in Outfit (Uniform 60px height block) */}
          <p className="font-outfit text-xs sm:text-sm text-[#A99A90] leading-relaxed line-clamp-3 mb-5 h-[60px] overflow-hidden">
            {post.excerpt}
          </p>
        </div>

        {/* Footer Action Row (Exact 40px height alignment) */}
        <div className="pt-3.5 border-t border-white/10 flex items-center justify-between text-xs mt-auto h-10">
          <div className="flex items-center gap-1.5 text-[#A99A90] font-outfit text-[11px] truncate max-w-[160px]">
            <ArticleIcon className="w-3.5 h-3.5 text-[#F45B1A] shrink-0" />
            <span className="truncate">{post.category}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[#F45B1A] font-bold font-outfit group-hover:translate-x-1 transition-transform shrink-0">
            <span>Baca Artikel</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </article>
    </Link>
  );
}
