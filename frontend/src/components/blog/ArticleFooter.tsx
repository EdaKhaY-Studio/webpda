import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articleAuthor, articlePath, articleWhatsAppShare, recommendedArticles } from "@/lib/blog-article";
import { BLOG_POSTS } from "@/lib/site-config";

const focusStyle = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function ArticleSignature({ post, share = true }: { post: (typeof BLOG_POSTS)[number]; share?: boolean }) {
  const author = articleAuthor(post);

  return (
    <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 sm:flex-row sm:items-center sm:px-5">
      <div className="min-w-0 [overflow-wrap:anywhere]">
        <p className="text-xs text-[var(--color-muted)]">Ditulis oleh</p>
        <p className="font-geom font-bold text-[var(--color-text)]">{author.name}</p>
        {author.role && <p className="text-sm text-[var(--color-muted)]">{author.role}</p>}
      </div>
      {share && (
        <a
          href={articleWhatsAppShare(post)}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-[var(--color-border-orange)] px-4 py-2 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-accent)] motion-safe:transition-[border-color,color] motion-safe:duration-200 ${focusStyle}`}
        >
          <WhatsAppIcon className="size-4 shrink-0 text-[var(--color-primary)]" />
          Bagikan ke WhatsApp
        </a>
      )}
    </div>
  );
}

export default function ArticleFooter({ post }: { post: (typeof BLOG_POSTS)[number] }) {
  const recommendations = recommendedArticles(post, BLOG_POSTS);

  return (
    <footer aria-label="Penutup artikel" className="mt-10 space-y-7 border-t border-[var(--color-border)] pt-6 sm:mt-14 sm:pt-8">
      <ArticleSignature post={post} />

      {recommendations.length > 0 && (
        <section aria-labelledby="jurnal-lain" className="space-y-3">
          <h2 id="jurnal-lain" className="font-geom text-xl font-bold text-[var(--color-text)] sm:text-2xl">Jurnal Lain</h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
            {recommendations.map((article) => (
              <li key={article.slug} className="min-w-0">
                <Link
                  href={articlePath(article.slug)}
                  className={`group flex h-full min-w-0 flex-col gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3 hover:border-[var(--color-primary)]/60 motion-safe:transition-[border-color] motion-safe:duration-200 ${focusStyle}`}
                >
                  {article.coverImage && (
                    <Image
                      src={article.coverImage}
                      alt=""
                      width={480}
                      height={270}
                      className="aspect-video w-full rounded-lg bg-[var(--color-background)] object-cover"
                    />
                  )}
                  <div className="space-y-1 px-1 [overflow-wrap:anywhere]">
                    {article.category && <p className="text-xs text-[var(--color-muted)]">{article.category}</p>}
                    <h3 className="font-geom text-sm font-bold leading-snug text-[var(--color-text)] group-hover:text-[var(--color-accent)] motion-safe:transition-colors motion-safe:duration-200 sm:text-base">
                      {article.title}
                    </h3>
                  </div>
                  <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 px-1 pb-1 text-xs font-semibold text-[var(--color-accent)]">
                    Baca Artikel <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </footer>
  );
}
