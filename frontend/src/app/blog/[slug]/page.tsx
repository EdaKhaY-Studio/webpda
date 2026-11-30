import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { AI_CUSTOMER_SERVICE_UMKM_SLUG, BLOG_POSTS, buildWAUrl, MENOLAK_LUPA_GAZA_SLUG, SITE_CONFIG, WEB_APPLICATION_SLUG } from "@/lib/site-config";
import { articleAuthor, articleCanonical } from "@/lib/blog-article";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Calendar,
  CalendarDays,
  Clock,
  Clock3,
  User,
  UserRound,
  MessageSquare,
} from "lucide-react";
import ReadingProgressBar from "@/components/blog/ReadingProgressBar";
import TableOfContents from "@/components/blog/TableOfContents";
import ArticleDomainVsHosting from "@/components/blog/ArticleDomainVsHosting";
import ArticleSeoWebsiteSepi from "@/components/blog/ArticleSeoWebsiteSepi";
import ArticleKenapaBisnisPerluWebsite from "@/components/blog/ArticleKenapaBisnisPerluWebsite";
import ArticleApaItuGeo from "@/components/blog/ArticleApaItuGeo";
import ArticleGemini4Carbon from "@/components/blog/ArticleGemini4Carbon";
import ArticleGemini4Hydrogen from "@/components/blog/ArticleGemini4Hydrogen";
import ArticlePahamDigitalAgency from "@/components/blog/ArticlePahamDigitalAgency";
import ArticleGemini4Neon, { NEON_TOC } from "@/components/blog/ArticleGemini4Neon";
import ArticleFooter from "@/components/blog/ArticleFooter";
import ArticleAICustomerServiceUMKM, { ArticleUMKMSynopsis, UMKM_TOC } from "@/components/blog/ArticleAICustomerServiceUMKM";
import ArticleMenolakLupaGaza, { ArticleGazaOpening, ArticleGazaSynopsis, GAZA_TOC } from "@/components/blog/ArticleMenolakLupaGaza";
import ArticleWebApplication from "@/components/blog/ArticleWebApplication";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  const canonicalUrl = articleCanonical(post.slug);
  const imageUrl = new URL(post.socialImage || post.coverImage || "/images/blog/domain-vs-hosting-cover.jpg", SITE_CONFIG.url).href;

  return {
    title: post.seoTitle || `${post.title} — Paham Digital Agency`,
    description: post.metaDescription || post.excerpt,
    keywords: post.slug === MENOLAK_LUPA_GAZA_SLUG ? null : [post.primaryKeyword, ...(post.additionalKeywords || [])].filter(Boolean),
    alternates: { canonical: canonicalUrl },
    ...(!post.publishedAt && { robots: { index: false, follow: false } }),
    openGraph: {
      title: post.ogTitle || post.title,
      description: post.ogDescription || post.excerpt,
      url: canonicalUrl,
      siteName: "Paham Digital Agency",
      locale: "id_ID",
      type: "article",
      ...(post.publishedAt && { publishedTime: `${post.publishedAt}T08:00:00+07:00` }),
      ...(post.slug === MENOLAK_LUPA_GAZA_SLUG && { modifiedTime: "2026-11-29T08:00:00+07:00" }),
      authors: [articleAuthor(post).name],
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: post.socialImage ? 630 : 675,
          alt: post.coverAlt || post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.ogTitle || post.title,
      description: post.ogDescription || post.excerpt,
      images: [{ url: imageUrl, alt: post.coverAlt || post.title }],
    },
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const TOC_PAHAM_DIGITAL_AGENCY_ITEMS = [
  { id: "01-apa-itu-pda", number: "01", title: "Apa Itu Paham Digital Agency?" },
  { id: "02-cerita-founder-kholid-yagha", number: "02", title: "Dari Meulaboh, Aceh: Cerita Kholid Yagha, Founder PDA yang Memulai di Usia 14 Tahun" },
  { id: "03-layanan-pda", number: "03", title: "Apa Saja Layanan Paham Digital Agency?" },
  { id: "04-bagaimana-teknologi-membantu", number: "04", title: "Bagaimana Teknologi PDA Bisa Membantu Bisnismu?" },
  { id: "05-siapa-partner-pda", number: "05", title: "Siapa yang Bisa Menjadi Partner Paham Digital Agency?" },
  { id: "06-faq", number: "06", title: "FAQ — Pertanyaan yang Sering Ditanyakan" },
  { id: "07-kesimpulan", number: "07", title: "Kesimpulan: Sebuah Digital Agency dari Aceh dengan Cita-Cita untuk Terus Berkembang" },
  { id: "08-rangkuman-pembahasan", number: "08", title: "Rangkuman Pembahasan" },
  { id: "referensi", number: "★", title: "Referensi dan Kanal Resmi" },
];

const TOC_DOMAIN_HOSTING_ITEMS = [
  { id: "01-hosting", number: "01", title: "Hosting — Rumah Tempat Website Tinggal" },
  { id: "02-domain", number: "02", title: "Domain — Alamat Rumahnya" },
  { id: "03-tld", number: "03", title: "Kenapa Ada .COM, .ID, dan .ONLINE?" },
  { id: "04-custom-tld", number: "04", title: "Kenapa Nggak Buat Ekstensi Sendiri?" },
  { id: "05-pilih-ekstensi", number: "05", title: "Jadi, Harus Pakai .COM atau .ID?" },
  { id: "06-gabungan-keduanya", number: "06", title: "Sekarang, Coba Bayangkan Keduanya!" },
  { id: "07-hanya-domain", number: "07", title: "Apa yang Terjadi Kalau Hanya Punya Domain?" },
  { id: "08-tempat-beli", number: "08", title: "Harus Dibeli di Tempat yang Sama?" },
  { id: "09-kebutuhan-bisnis", number: "09", title: "Kenapa Bisnis Membutuhkan Keduanya?" },
  { id: "kesimpulan", number: "★", title: "Kesimpulan & Solusi Bisnis" },
  { id: "rangkuman-pembahasan", number: "★", title: "Rangkuman Pembahasan" },
];

const TOC_SEO_ITEMS = [
  { id: "01-pak-rt-google-search", number: "01", title: "Kenalan dengan Pak RT — Google Search" },
  { id: "02-cara-pak-rt-tahu", number: "02", title: "Kok Pak RT Bisa Tahu Rumah Kita?" },
  { id: "03-apa-itu-seo", number: "03", title: "Apa Itu SEO?" },
  { id: "04-cara-memilih-rekomendasi", number: "04", title: "Bagaimana Pak RT Memilih Rumah?" },
  { id: "05-pengalaman-pengunjung", number: "05", title: "Kalau Rumah Bagus, tapi Isinya Berantakan?" },
  { id: "06-langkah-optimasi", number: "06", title: "Cara Agar Website Muncul di Google: 5 Langkah" },
  { id: "07-mitos-halaman-pertama", number: "07", title: "Apakah SEO Menjamin Halaman Pertama?" },
  { id: "08-website-baru-butuh-waktu", number: "08", title: "Kenapa Website Baru Belum Ramai?" },
  { id: "kesimpulan", number: "★", title: "Kesimpulan & Solusi Bisnis" },
  { id: "rangkuman-pembahasan", number: "★", title: "Rangkuman Pembahasan" },
];

const TOC_GEO_ITEMS = [
  { id: "pendahuluan", number: "01", title: "Dunia Pencarian Sedang Berubah" },
  { id: "apa-itu-geo", number: "02", title: "Apa Itu GEO (Generative Engine Optimization)?" },
  { id: "mengapa-relevan", number: "03", title: "Mengapa GEO Relevan untuk Bisnis?" },
  { id: "analogi-pak-rt", number: "04", title: "Analogi Pak RT dan Tetangga Baru" },
  { id: "bagaimana-ai-menemukan", number: "05", title: "Bagaimana AI Menemukan Informasi Bisnis?" },
  { id: "enam-sumber", number: "06", title: "6 Sumber Informasi Bisnis untuk AI" },
  { id: "cara-optimasi-website", number: "07", title: "Cara Agar Website Dipahami AI (9 Langkah)" },
  { id: "seo-vs-geo", number: "08", title: "Tabel Perbandingan: SEO vs GEO" },
  { id: "mitos-fakta", number: "09", title: "Mitos & Fakta Seputar GEO" },
  { id: "checklist-umkm", number: "10", title: "Checklist Tindakan GEO untuk UMKM" },
  { id: "cara-mengukur", number: "11", title: "Cara Mengukur Hasil GEO" },
  { id: "bisnis-kecil-bisa", number: "12", title: "Peluang Realistis untuk Bisnis Kecil" },
  { id: "kesimpulan", number: "13", title: "Kesimpulan & Pesan Penutup" },
  { id: "rangkuman-pembahasan", number: "★", title: "Rangkuman Pembahasan" },
  { id: "daftar-sumber", number: "14", title: "Daftar Sumber Riset & Rujukan Resmi" },
];

const TOC_KENAPA_BISNIS_PERLU_WEBSITE_ITEMS = [
  { id: "pendahuluan", number: "00", title: "Pendahuluan — Tinggal di Kos-Kosan Komplek A" },
  { id: "01-media-sosial-ngekos", number: "01", title: "Media Sosial Seperti Ngekos di Kompleks" },
  { id: "02-website-toko-sendiri", number: "02", title: "Kenapa Bisnis Perlu Website? Seperti Toko Sendiri" },
  { id: "03-aktivitas-digital-2026", number: "03", title: "Aktivitas Digital Indonesia 2026" },
  { id: "04-google-dan-ai", number: "04", title: "Mencari di Google & Bertanya kepada AI" },
  { id: "05-website-dan-rekomendasi-ai", number: "05", title: "Apakah Otomatis Direkomendasikan AI?" },
  { id: "06-langkah-pemilik-bisnis", number: "06", title: "Apa yang Harus Dilakukan Pemilik Bisnis?" },
  { id: "07-website-sesuai-kebutuhan", number: "07", title: "Website Mengikuti Kebutuhan Bisnis" },
  { id: "kesimpulan", number: "★", title: "Kesimpulan & Fondasi Digital" },
  { id: "rangkuman-pembahasan", number: "★", title: "Rangkuman Pembahasan" },
  { id: "referensi", number: "★", title: "Referensi dan Sumber Data" },
];

const TOC_GEMINI_4_CARBON_ITEMS = [
  { id: "pendahuluan", number: "00", title: "Kisah Dua Petugas Keamanan Komplek" },
  { id: "01-apa-itu-gemini-4-carbon", number: "01", title: "Apa Itu Gemini 4 Carbon?" },
  { id: "02-argon-vs-carbon-satpam", number: "02", title: "Argon & Carbon: Cerita Satpam Komplek" },
  { id: "03-cara-kerja-tugas-kompleks", number: "03", title: "Cara Kerja Carbon pada Tugas Kompleks" },
  { id: "04-agentic-workflow-swarm", number: "04", title: "Agentic Workflow & Fitur /swarm" },
  { id: "05-kemampuan-utama", number: "05", title: "Kemampuan: Coding, Cyber & Sains" },
  { id: "06-perbandingan-benchmark", number: "06", title: "Benchmark: Argon, GPT-6 & Claude" },
  { id: "07-deepseek-grok-qwen", number: "07", title: "Bagaimana DeepSeek, Grok & Qwen?" },
  { id: "08-pembuatan-3d-dan-game", number: "08", title: "Gemini 4 Carbon untuk 3D & Game" },
  { id: "09-evaluasi-game-dev", number: "09", title: "Apakah Selalu Terbaik untuk 3D?" },
  { id: "10-panduan-memilih-model", number: "10", title: "Kapan Memilih Argon atau Carbon?" },
  { id: "11-cara-mengakses", number: "11", title: "Di Mana Bisa Mengakses Carbon?" },
  { id: "12-google-ai-pro-vs-ultra", number: "12", title: "Google AI Pro vs Ultra & Biaya API" },
  { id: "13-apakah-selalu-lebih-baik", number: "13", title: "Apakah Selalu Lebih Baik?" },
  { id: "14-batasan-dan-risiko", number: "14", title: "Batasan dan Risiko Carbon" },
  { id: "15-contoh-prompt", number: "15", title: "Contoh Prompt Gemini 4 Carbon" },
  { id: "16-siapa-yang-cocok", number: "16", title: "Siapa yang Sebaiknya Menggunakan?" },
  { id: "17-kesimpulan", number: "17", title: "Kesimpulan & Pesan Penutup" },
  { id: "rangkuman-pembahasan", number: "18", title: "Rangkuman Pembahasan" },
  { id: "18-faq", number: "19", title: "FAQ Pertanyaan yang Sering Ditanyakan" },
  { id: "referensi", number: "20", title: "Daftar Sumber Resmi & Rujukan Ilmiah" },
];

const TOC_GEMINI_4_HYDROGEN_ITEMS = [
  { id: "pendahuluan", number: "00", title: "Pembukaan: Google, Kita Baru Selesai Membahas Carbon!" },
  { id: "01-apa-itu-gemini-4-hydrogen", number: "01", title: "Apa Itu Gemini 4 Hydrogen?" },
  { id: "02-analogi-satpam", number: "02", title: "Analogi Tiga Satpam: Argon, Hydrogen, Carbon" },
  { id: "03-hubungan-hydrogen-carbon", number: "03", title: "Hubungan Gemini 4 Hydrogen dengan Carbon" },
  { id: "04-orchestrator", number: "04", title: "Orchestrator: Kepala Operasional AI" },
  { id: "05-coding", number: "05", title: "Gemini 4 Hydrogen untuk Coding" },
  { id: "06-kecepatan", number: "06", title: "Seberapa Cepat Gemini 4 Hydrogen?" },
  { id: "07-benchmark", number: "07", title: "Benchmark: Melawan Claude & GPT" },
  { id: "08-thinking-levels", number: "08", title: "Empat Thinking Levels" },
  { id: "09-game-3d-website", number: "09", title: "Pembuatan Game 3D dan Website" },
  { id: "10-hydrogen-vs-carbon", number: "10", title: "Apakah Lebih Baik daripada Carbon?" },
  { id: "11-konteks-1-juta-token", number: "11", title: "Konteks 1 Juta Token & Multimodal" },
  { id: "12-keamanan-sop", number: "12", title: "Keamanan & SOP Satpam Senior Muda" },
  { id: "13-harga-api", number: "13", title: "Harga Gemini 4 Hydrogen API" },
  { id: "14-cara-mengakses", number: "14", title: "Cara Mengakses Gemini 4 Hydrogen" },
  { id: "15-keterbatasan", number: "15", title: "Keterbatasan & Halusinasi AI" },
  { id: "16-contoh-prompt", number: "16", title: "Contoh Prompt Siap Pakai" },
  { id: "17-siapa-yang-cocok", number: "17", title: "Siapa yang Paling Cocok Menggunakan?" },
  { id: "kesimpulan", number: "18", title: "Kesimpulan & Refleksi" },
  { id: "rangkuman-pembahasan", number: "19", title: "Rangkuman Pembahasan (10 Poin)" },
  { id: "faq", number: "20", title: "FAQ Pertanyaan Populer" },
  { id: "referensi", number: "21", title: "Referensi dan Sumber Resmi" },
];

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) notFound();

  const canonicalUrl = articleCanonical(post.slug);
  const imageUrl = new URL(post.coverImage || "/images/blog/domain-vs-hosting-cover.jpg", SITE_CONFIG.url).href;
  const author = articleAuthor(post);

  const isArticle11 = post.slug === WEB_APPLICATION_SLUG;
  const isArticle10 = post.slug === MENOLAK_LUPA_GAZA_SLUG;
  const isArticle09 = post.slug === AI_CUSTOMER_SERVICE_UMKM_SLUG;
  const splitHero = isArticle09 || isArticle11;
  const splitHeroGrid = `grid items-center gap-6 lg:grid-cols-[minmax(0,56fr)_minmax(0,44fr)] ${isArticle11 ? "lg:gap-8" : "lg:gap-10"}`;
  const introGrid = isArticle09 || isArticle10;
  const isArticle08 = post.slug === "apa-itu-gemini-4-neon";
  const emphasizedTitle = isArticle11 ? "Apa Itu Web Aplikasi?" : isArticle10 ? "Menolak Lupa" : "AI Customer Service";
  const [titleBefore, titleAfter] = splitHero || isArticle10 ? post.title.split(emphasizedTitle) : [];
  const [neonTitleBefore, neonTitleAfter] = isArticle08 ? post.title.split("Gemini 4 Neon") : [];
  const isArticle07 = post.slug === "apa-itu-paham-digital-agency";
  const isArticle06 = post.slug === "apa-itu-gemini-4-hydrogen";
  const isArticle05 = post.slug === "apa-itu-gemini-4-carbon";
  const isArticle04 = post.slug === "apa-itu-geo";
  const isArticle03 = post.slug === "kenapa-bisnis-perlu-website";
  const isArticle02 = post.slug === "apa-itu-seo-website-sepi-pengunjung";

  const tocItems = isArticle10
    ? GAZA_TOC
    : isArticle09
    ? UMKM_TOC
    : isArticle08
    ? [...NEON_TOC, { id: "sumber", number: "★", title: "Sumber" }]
    : isArticle07
    ? TOC_PAHAM_DIGITAL_AGENCY_ITEMS
    : isArticle06
    ? TOC_GEMINI_4_HYDROGEN_ITEMS
    : isArticle05
    ? TOC_GEMINI_4_CARBON_ITEMS
    : isArticle04
    ? TOC_GEO_ITEMS
    : isArticle03
    ? TOC_KENAPA_BISNIS_PERLU_WEBSITE_ITEMS
    : isArticle02
    ? TOC_SEO_ITEMS
    : TOC_DOMAIN_HOSTING_ITEMS;

  const waConsultMessage = isArticle09
    ? "Halo Tim Paham Digital! Saya membaca artikel AI Customer Service untuk UMKM dan ingin berdiskusi mengenai automasi chat dan pencatatan pesanan."
    : isArticle08
    ? "Halo Tim Paham Digital! Saya membaca artikel Gemini 4 Neon dan ingin berdiskusi mengenai integrasi AI untuk pekerjaan rutin bisnis saya."
    : isArticle07
    ? "Halo Tim Paham Digital Agency! Saya membaca artikel profil 'Pernah Dengar Paham Digital Agency? Kenalan dengan Digital Agency dari Aceh yang Dirintis Sejak Usia 14 Tahun!' dan ingin berdiskusi mengenai solusi digital untuk bisnis saya."
    : isArticle06
    ? "Halo Tim Paham Digital! Saya membaca artikel 'Gemini 4 Hydrogen Itu Apa? Baru 2 Hari Setelah Carbon, Google Hadirkan AI yang Lebih Gesit!' dan ingin berdiskusi mengenai implementasi AI dan automasi sistem bisnis saya."
    : isArticle05
    ? "Halo Tim Paham Digital! Saya membaca artikel 'Gemini 4 Carbon Itu Apa? Bukan Unsur Kimia! Kenali AI Google yang Bisa Mengerjakan Proyek Kompleks' dan ingin berdiskusi mengenai integrasi AI dan pengembangan sistem bisnis saya."
    : isArticle04
    ? "Halo Tim Paham Digital! Saya membaca artikel 'Apa Itu GEO? Cara Agar Bisnis Lebih Mudah Dikenal dan Direkomendasikan oleh AI' dan ingin berdiskusi mengenai optimasi website dan kehadiran bisnis saya untuk sistem AI."
    : isArticle03
    ? "Halo Tim Paham Digital! Saya membaca artikel 'Kenapa Bisnis Perlu Website? Manfaatnya untuk UMKM di Era AI' dan ingin berdiskusi mengenai pembuatan website bisnis saya."
    : isArticle02
    ? "Halo Tim Paham Digital! Saya membaca artikel SEO 'Cara Agar Website Muncul di Google: Kenali Apa Itu SEO' dan ingin berdiskusi mengenai optimasi dan pembuatan website bisnis saya."
    : "Halo Tim Paham Digital! Saya membaca artikel 'Apa Beda Hosting dan Domain? Kenali Fungsi dan Perbedaannya' di website dan ingin berdiskusi mengenai pembuatan website bisnis saya.";

  const waConsultUrl = buildWAUrl(waConsultMessage);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${canonicalUrl}#article`,
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://pahamdigital.online/#website",
          "name": "Paham Digital Agency",
          "url": "https://pahamdigital.online"
        },
        "headline": post.title,
        "name": post.seoTitle || post.title,
        "description": post.metaDescription || post.excerpt,
        "image": imageUrl,
        ...(post.publishedAt && { "datePublished": `${post.publishedAt}T08:00:00+07:00` }),
        ...(post.publishedAt && { "dateModified": isArticle10 ? "2026-11-29T08:00:00+07:00" : `${post.publishedAt}T08:00:00+07:00` }),
        "inLanguage": "id-ID",
        "articleSection": post.category,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
        "author": {
          "@type": "Person",
          "name": author.name,
          "jobTitle": author.role,
          ...(author.name === "Kholid Yagha" && {
            "url": SITE_CONFIG.url,
            "worksFor": {
              "@type": "Organization",
              "name": SITE_CONFIG.name,
            },
          }),
        },
        "publisher": {
          "@type": "Organization",
          "name": "Paham Digital Agency",
          "url": "https://pahamdigital.online",
          "logo": {
            "@type": "ImageObject",
            "url": "https://pahamdigital.online/paham-logo-512.png",
          },
        },
        "keywords": [post.primaryKeyword, ...(post.additionalKeywords || [])].filter(Boolean).join(", "),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Beranda",
            "item": "https://pahamdigital.online/",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Blog",
            "item": "https://pahamdigital.online/blog/",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": post.title,
            "item": canonicalUrl,
          },
        ],
      },
    ],
  };

  const figCaption = isArticle08
    ? "Tabung pelepasan gas bercahaya dalam ilustrasi editorial Paham Digital Agency."
    : isArticle07
    ? "Poster editorial profil Paham Digital Agency (PDA) dari Meulaboh, Aceh Barat: inovasi digital, website, aplikasi web, AI bisnis, automasi, SEO, dan GEO."
    : isArticle06
    ? "Ilustrasi visual perbandingan tiga model Google AI: Gemini 4 Argon (satpam junior terlatih), Gemini 4 Hydrogen (satpam senior muda yang gesit, 2.5x lebih cepat), dan Gemini 4 Carbon (satpam senior spesialis untuk tugas kompleks)."
    : isArticle05
    ? "Ilustrasi editorial peninjauan kode untuk artikel Gemini 4 Carbon."
    : isArticle04
    ? "Ilustrasi editorial cara jawaban AI menyertakan rujukan."
    : isArticle03
    ? "Ilustrasi editorial sebuah kedai kopi dengan etalase digitalnya."
    : isArticle02
    ? "Ilustrasi editorial pemantauan visibilitas pencarian dan trafik situs."
    : "Ilustrasi editorial hubungan alamat domain dengan server yang menampung situs.";

  const AuthorIcon = isArticle11 ? UserRound : User;
  const DateIcon = isArticle11 ? CalendarDays : Calendar;
  const ReadingTimeIcon = isArticle11 ? Clock3 : Clock;
  const breadcrumbLinkStyle = isArticle11
    ? "inline-flex min-h-11 items-center hover:text-[#F45B1A] motion-safe:transition-colors"
    : "hover:text-[#F45B1A] transition-colors";
  const breadcrumb = (
    <nav aria-label="Breadcrumb" className={`flex items-center gap-2 text-xs text-[#A99A90] sm:text-sm ${isArticle11 ? "mb-4 flex-wrap" : ""}`}>
      <Link href="/" className={breadcrumbLinkStyle}>Beranda</Link>
      <span>/</span>
      <Link href="/blog/" className={breadcrumbLinkStyle}>Blog</Link>
      <span>/</span>
      <span aria-current="page" className="text-[#F7F1EB] font-medium truncate max-w-[200px] sm:max-w-none">
        {isArticle11 ? emphasizedTitle : post.articleNumber ? `Artikel ${post.articleNumber}: ${post.title}` : post.title}
      </span>
    </nav>
  );

  const sidebar = (
    <aside className={introGrid ? "contents lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:block lg:space-y-6" : `top-28 space-y-6 lg:col-span-4 ${isArticle08 ? "lg:sticky" : "sticky"}`}>

      {/* Table of Contents Component */}
      <div className={introGrid ? "order-2 min-w-0" : isArticle08 ? "hidden lg:block" : undefined}>
        <TableOfContents items={tocItems} />
      </div>

      {/* Branded Consultation Card */}
      {!isArticle10 && <div className={`${splitHero ? "order-4 " : ""}p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-[#17100D] to-[#120C09] border border-[#F45B1A]/35 shadow-xl space-y-4 sr-auto`} style={{ "--sr-duration": "900ms", "--sr-delay": "200ms" } as React.CSSProperties}>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F45B1A]/10 border border-[#F45B1A]/20 text-xs font-geom text-[#F45B1A] font-semibold">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>KONSULTASI GRATIS</span>
        </div>

        <h3 className="font-geom font-bold text-xl text-[#F7F1EB] leading-snug">
          {isArticle08
            ? "Mau Menerapkan AI untuk Pekerjaan Berulang?"
            : isArticle07
            ? "Mau Berkonsultasi Solusi Website, AI, atau Sistem Bisnismu?"
            : isArticle06
            ? "Ingin Mengintegrasikan Solusi AI & Automasi ke Bisnis Anda?"
            : isArticle05
            ? "Ingin Mengintegrasikan Solusi AI ke Bisnis Anda?"
            : isArticle04
            ? "Mau Bisnismu Siap Dikenal & Direkomendasikan AI?"
            : isArticle03
            ? "Mau Punya Rumah Digital Sendiri untuk Bisnismu?"
            : isArticle02
            ? "Website Bisnismu Masih Sepi Pengunjung?"
            : "Mau Membangun Website untuk Bisnismu?"}
        </h3>

        <p className="font-outfit text-xs sm:text-sm text-[#A99A90] leading-relaxed">
          {isArticle08
            ? "Paham Digital Agency membantu tim merancang integrasi AI dan automasi yang sesuai dengan alur kerja bisnis."
            : isArticle07
            ? "Paham Digital Agency siap menjadi partner digital bisnismu di Aceh melalui website profesional, aplikasi web, AI customer service, dan automasi sistem."
            : isArticle06
            ? "Paham Digital Agency membantu bisnis merancang website modern, sistem automasi alur kerja, dan integrasi AI cerdas yang cepat, aman, dan efisien."
            : isArticle05
            ? "Paham Digital Agency membantu bisnis merancang website profesional, sistem automasi alur kerja, dan integrasi kecerdasan buatan terapan yang aman dan teruji."
            : isArticle04
            ? "Paham Digital Agency membantu bisnis membangun website profesional berarsitektur semantik yang siap dipahami Google dan sistem pencarian AI generasi baru."
            : isArticle03
            ? "Paham Digital Agency membantu UMKM membangun website profesional yang siap ditemukan di Google dan sistem pencarian AI, bukan sekadar ramai saat viral."
            : isArticle02
            ? "Paham Digital Agency membantu bisnismu membangun website profesional yang cepat, ramah mobile, dan terstruktur rapi untuk mempermudah Google Search mengenali bisnis Anda."
            : "Paham Digital Agency siap membantu bisnis membangun kehadiran digital melalui website profesional, web application, AI Customer Service, dan automasi bisnis."}
        </p>

        <p className="font-geom font-bold text-xs uppercase tracking-wider text-[#F45B1A]">
          Paham Bisnisnya, Otomatiskan Sistemnya.
        </p>

        <a
          href={waConsultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-[#F45B1A] hover:bg-[#FF6A2A] text-white font-outfit font-bold text-sm transition-all shadow-lg shadow-[#F45B1A]/30 active:scale-95"
        >
          <span>Diskusikan Proyek</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>}

    </aside>
  );

  return (
    <>
      {/* ── JSON-LD Structured Data ───────────────────────────────── */}
      {(!isArticle11 || post.publishedAt) && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {/* ── Reading Progress Bar ──────────────────────────────────── */}
      <ReadingProgressBar />

      <article className="bg-[#0B0807] bg-grid-texture min-h-screen text-[#F7F1EB] font-outfit pt-28 sm:pt-32 pb-24">
        
        {/* ── 01. BREADCRUMB NAVIGATION ─────────────────────────────── */}
        {!isArticle11 && (
          <div className="container-site mb-6 sm:mb-8 sr-auto" style={{ "--sr-duration": "850ms" } as React.CSSProperties}>
            {breadcrumb}
          </div>
        )}

        {/* ── 02. ARTICLE HEADER ────────────────────────────────────── */}
        <header className={`container-site mb-10 sm:mb-14 sr-auto ${splitHero ? splitHeroGrid : isArticle10 ? "mx-auto max-w-5xl" : ""}`} style={{ "--sr-duration": "900ms", "--sr-delay": "100ms" } as React.CSSProperties}>
          <div className="min-w-0 max-w-4xl">
            {isArticle11 && breadcrumb}
            {/* Category & Series Pill */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#17100D] border border-white/10 text-xs text-[#A99A90] uppercase tracking-wider font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F45B1A]" />
                <span>{post.category}</span>
              </span>
              {post.articleNumber && (
                <span className="px-3 py-1 rounded-full bg-[#F45B1A]/15 border border-[#F45B1A]/30 text-xs font-geom text-[#F45B1A] font-bold uppercase tracking-wider">
                  ARTIKEL {post.articleNumber}
                </span>
              )}
            </div>

            {/* Title (H1 in Geom) */}
            {splitHero || isArticle10 ? (
              <h1 className="mb-5 font-geom text-[30px] font-bold leading-[1.14] tracking-tight text-[#F7F1EB] sm:text-[40px] lg:text-[46px]">
                {titleBefore}<span className="text-[#F45B1A]">{emphasizedTitle}</span>{titleAfter}
              </h1>
            ) : isArticle08 ? (
              <h1 className="font-geom font-bold text-[32px] sm:text-[44px] lg:text-[52px] text-[#F7F1EB] leading-[1.14] tracking-tight mb-5">
                {neonTitleBefore}<span className="text-[#F45B1A]">Gemini 4 Neon</span>{neonTitleAfter}
              </h1>
            ) : isArticle07 ? (
              <h1 className="font-geom font-bold text-[28px] sm:text-[40px] lg:text-[46px] text-[#F7F1EB] leading-[1.14] tracking-tight mb-5">
                Pernah Dengar Paham Digital Agency?{" "}
                <span className="text-[#F45B1A]">
                  Kenalan dengan Digital Agency dari Aceh yang Dirintis Sejak Usia 14 Tahun!
                </span>
              </h1>
            ) : isArticle06 ? (
              <h1 className="font-geom font-bold text-[28px] sm:text-[40px] lg:text-[46px] text-[#F7F1EB] leading-[1.14] tracking-tight mb-5">
                Gemini 4 Hydrogen Itu Apa?{" "}
                <span className="text-[#F45B1A]">
                  Baru 2 Hari Setelah Carbon, Google Hadirkan AI yang Lebih Gesit!
                </span>
              </h1>
            ) : isArticle05 ? (
              <h1 className="font-geom font-bold text-[28px] sm:text-[40px] lg:text-[46px] text-[#F7F1EB] leading-[1.14] tracking-tight mb-5">
                Gemini 4 Carbon:{" "}
                <span className="text-[#F45B1A]">
                  AI untuk Proyek Kompleks, Bukan Sekadar Chatbot
                </span>
              </h1>
            ) : isArticle04 ? (
              <h1 className="font-geom font-bold text-[30px] sm:text-[42px] lg:text-[50px] text-[#F7F1EB] leading-[1.14] tracking-tight mb-5">
                Apa Itu GEO?{" "}
                <span className="text-[#F45B1A]">
                  Cara Agar Bisnis Lebih Mudah Dikenal dan Direkomendasikan oleh AI
                </span>
              </h1>
            ) : isArticle03 ? (
              <h1 className="font-geom font-bold text-[30px] sm:text-[42px] lg:text-[50px] text-[#F7F1EB] leading-[1.14] tracking-tight mb-5">
                Bisnismu Ada di Media Sosial, Tapi{" "}
                <span className="text-[#F45B1A]">
                  Kenapa Bisnis Perlu Website?
                </span>
              </h1>
            ) : isArticle02 ? (
              <h1 className="font-geom font-bold text-[30px] sm:text-[42px] lg:text-[52px] text-[#F7F1EB] leading-[1.14] tracking-tight mb-5">
                Cara Agar Website Muncul di Google:{" "}
                <span className="text-[#F45B1A]">
                  Kenali Apa Itu SEO!
                </span>
              </h1>
            ) : (
              <h1 className="font-geom font-bold text-[32px] sm:text-[44px] lg:text-[54px] text-[#F7F1EB] leading-[1.12] tracking-tight mb-5">
                Apa Beda Hosting dan Domain?{" "}
                <span className="text-[#F45B1A]">
                  Kenali Fungsi &amp; Perbedaannya
                </span>
              </h1>
            )}

            {/* Subtitle */}
            {!splitHero && !isArticle10 && <p className="font-outfit text-base sm:text-lg lg:text-xl text-[#A99A90] leading-relaxed mb-6 max-w-3xl">
              {post.subtitle || post.excerpt}
            </p>}

            {/* Metadata Bar */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-[#A99A90] pt-5 border-t border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#F45B1A]/20 border border-[#F45B1A]/30 flex items-center justify-center text-[#F45B1A]">
                  <AuthorIcon aria-hidden="true" className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[#F7F1EB] font-bold">{author.name}</span>
                  {author.role && (
                    <span className="text-[#A99A90] text-xs block sm:inline sm:ml-1">
                      ({author.role})
                    </span>
                  )}
                </div>
              </div>

              <span className="hidden sm:inline">·</span>

              <div className="flex items-center gap-1.5">
                {(!isArticle11 || post.publishedAt) && <DateIcon aria-hidden="true" className="w-4 h-4 text-[#F45B1A]" />}
                <span>{post.publishedAt ? formatDate(post.publishedAt) : isArticle11 ? "Draf" : isArticle10 && post.draftedAt ? `Draf · ${formatDate(post.draftedAt)} WIB` : "Menunggu jadwal tayang"}</span>
              </div>

              <span>·</span>

              <div className="flex items-center gap-1.5">
                <ReadingTimeIcon aria-hidden="true" className="w-4 h-4 text-[#F45B1A]" />
                <span>{post.readingTime} menit baca</span>
              </div>
            </div>
          </div>
          {splitHero && (
            <figure>
              <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#17100D]">
                {post.coverImageSmall ? (
                  <picture>
                    <source
                      type="image/webp"
                      srcSet={`${post.coverImageSmall} 640w, ${post.coverImage} 1200w`}
                      sizes="(max-width: 768px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 56px), (max-width: 1319px) calc(44vw - 53px), 525px"
                    />
                    <Image src={post.coverImage} alt={post.coverAlt} width={1200} height={675} loading="eager" fetchPriority="high" className="aspect-video h-auto w-full object-cover" />
                  </picture>
                ) : (
                  <Image src={post.coverImage} alt={post.coverAlt} width={1200} height={675} priority className="aspect-video h-auto w-full object-cover" />
                )}
              </div>
              {isArticle10 && <figcaption className="mt-2 text-sm text-[#A99A90]">Ilustrasi editorial</figcaption>}
            </figure>
          )}
        </header>

        {/* ── 03. EDITORIAL COVER ILLUSTRATION (16:9) ───────────────── */}
        {!splitHero && <div className="container-site mb-12 sm:mb-16 sr-auto" style={{ "--sr-duration": "900ms", "--sr-delay": "150ms" } as React.CSSProperties}>
          <div className="max-w-5xl mx-auto">
            <figure className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/12 bg-[#0B0807] shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
              <Image
                src={post.coverImage || "/images/blog/domain-vs-hosting-cover.jpg"}
                alt={post.coverAlt || post.title}
                width={1200}
                height={675}
                className="w-full h-full object-cover"
                priority={isArticle10}
              />
            </figure>
            <figcaption className="mt-3 text-center text-xs text-[#A99A90] font-outfit">
              {isArticle10 ? "Ilustrasi editorial" : figCaption}
            </figcaption>
          </div>
        </div>}

        {/* ── 04. EDITORIAL BODY & SIDEBAR CONTAINER ────────────────── */}
        {isArticle11 ? <ArticleWebApplication post={post} /> : <div className="container-site">
          <div className={`mx-auto grid max-w-6xl grid-cols-1 items-start lg:grid-cols-12 lg:gap-x-14 ${introGrid ? "gap-y-7 lg:gap-y-10" : "gap-10 lg:gap-14"}`}>
            {introGrid && (
              <div className="order-1 min-w-0 lg:col-span-8 lg:col-start-1 lg:row-start-1">
                {isArticle10 ? <ArticleGazaSynopsis /> : <ArticleUMKMSynopsis />}
              </div>
            )}
            {introGrid && sidebar}
            
            {/* ── Left Column: Editorial Content (Max ~780px) ───────── */}
            <div className={`min-w-0 lg:col-span-8 ${introGrid ? "order-3 lg:col-start-1 lg:row-start-2" : ""}`}>
              {isArticle08 && (
                <div className="mb-7 lg:hidden">
                  <TableOfContents items={tocItems} />
                </div>
              )}
              {isArticle10 ? (
                <>
                  <ArticleGazaOpening />
                  <ArticleMenolakLupaGaza />
                </>
              ) : isArticle09 ? (
                <ArticleAICustomerServiceUMKM />
              ) : isArticle08 ? (
                <ArticleGemini4Neon />
              ) : isArticle07 ? (
                <ArticlePahamDigitalAgency />
              ) : isArticle06 ? (
                <ArticleGemini4Hydrogen />
              ) : isArticle05 ? (
                <ArticleGemini4Carbon />
              ) : isArticle04 ? (
                <ArticleApaItuGeo />
              ) : isArticle03 ? (
                <ArticleKenapaBisnisPerluWebsite />
              ) : isArticle02 ? (
                <ArticleSeoWebsiteSepi />
              ) : (
                <ArticleDomainVsHosting />
              )}
            </div>

            {!introGrid && sidebar}


          </div>
          <div className="mx-auto max-w-6xl">
            <ArticleFooter post={post} />
          </div>
        </div>}
      </article>
    </>
  );
}
