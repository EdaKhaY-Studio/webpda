import { SITE_CONFIG } from "./site-config";

interface ArticleIdentity {
  id?: string;
  slug: string;
  category?: string;
}

interface PublishedArticle extends ArticleIdentity {
  publishedAt: string;
}

const publicationDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Jakarta",
});

export function articlePath(slug: string) {
  return `/blog/${encodeURIComponent(slug)}/`;
}

export function articleCanonical(slug: string) {
  return new URL(articlePath(slug), SITE_CONFIG.url).href;
}

export function compareBlogPostDates(
  first: { publishedAt: string; draftedAt?: string },
  second: { publishedAt: string; draftedAt?: string },
) {
  return (second.publishedAt || second.draftedAt || "").localeCompare(first.publishedAt || first.draftedAt || "");
}

export function articleWhatsAppShare({ title, slug, shareHook }: { title: string; slug: string; shareHook?: string }) {
  const message = `${shareHook?.trim() || "Lagi cari bacaan buat nambah wawasan? Yuk, cek ini."}\n\n*${title}*\nBaca di ${SITE_CONFIG.name}\n\n${articleCanonical(slug)}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function articleAuthor({ author, authorRole }: { author?: string; authorRole?: string }) {
  const name = author?.trim() || "Kholid Yagha";
  const role = authorRole?.trim() || (name === "Kholid Yagha" ? "Founder Paham Digital Agency" : undefined);
  return { name, role };
}

export function recommendedArticles<T extends PublishedArticle>(
  current: ArticleIdentity,
  articles: readonly T[],
  today = publicationDate.format(new Date()),
) {
  const ranked = articles
    .filter(({ publishedAt }) => /^\d{4}-\d{2}-\d{2}$/.test(publishedAt) && publishedAt <= today)
    .sort((first, second) => {
      const firstMatches = Boolean(current.category && first.category === current.category);
      const secondMatches = Boolean(current.category && second.category === current.category);
      return Number(secondMatches) - Number(firstMatches) || second.publishedAt.localeCompare(first.publishedAt);
    });

  const routes = new Set([articlePath(current.slug)]);
  const ids = new Set(current.id ? [current.id] : []);
  const recommendations: T[] = [];

  for (const article of ranked) {
    const route = articlePath(article.slug);
    if (routes.has(route) || (article.id && ids.has(article.id))) continue;

    routes.add(route);
    if (article.id) ids.add(article.id);
    recommendations.push(article);
    if (recommendations.length === 3) break;
  }

  return recommendations;
}
