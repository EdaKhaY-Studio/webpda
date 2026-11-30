import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  ChartNoAxesCombined,
  ClipboardList,
  Database,
  FilePenLine,
  GraduationCap,
  LayoutTemplate,
  ListChecks,
  Server,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import { articlePath } from "@/lib/blog-article";
import { AI_CUSTOMER_SERVICE_UMKM_SLUG, buildWAUrl, type BLOG_POSTS } from "@/lib/site-config";
import { ArticleSignature, WhatsAppIcon } from "./ArticleFooter";
import ArticleSynopsis from "./ArticleSynopsis";
import TableOfContents from "./TableOfContents";

const sections = {
  definition: { id: "apa-itu-web-aplikasi", title: "Apa itu web aplikasi?" },
  workflow: { id: "cara-kerja", title: "Gimana cara kerjanya?" },
  types: { id: "jenis-web-aplikasi", title: "Jenis web aplikasi, contoh, dan desainnya" },
  design: { id: "desain-web-aplikasi", title: "Desain yang enak dipakai itu kayak gimana?" },
  faq: { id: "faq", title: "Pertanyaan yang sering muncul" },
  conclusion: { id: "kesimpulan", title: "Kesimpulan" },
  consultation: { id: "konsultasi", title: "Mau bikin web app buat bisnismu?" },
  sources: { id: "sumber", title: "Sumber" },
  related: { id: "baca-juga", title: "Baca Juga" },
};

const tocItems = [
  { id: "sinopsis", title: "Sinopsis", number: "★" },
  ...[sections.definition, sections.workflow, sections.types, sections.design, sections.faq].map(
    (section, index) => ({ ...section, number: String(index + 1) }),
  ),
  ...[sections.conclusion, sections.consultation, sections.sources, sections.related].map(
    (section) => ({ ...section, number: "★" }),
  ),
];

const comparisons = [
  { title: "Papan menu", icon: BookOpen, description: "Pelanggan lihat pilihan menu, harga, dan jam buka." },
  { title: "Meja pemesanan", icon: ClipboardList, description: "Pelanggan pilih menu, kirim pesanan, dan dapat konfirmasi." },
];

const workflow = [
  {
    title: "Frontend",
    subtitle: "tampilan yang kamu pakai",
    icon: LayoutTemplate,
    description: "Ini bagian yang kamu lihat di HP. Di situlah kamu milih menu, atur jumlah, dan tekan tombol pesan.",
  },
  {
    title: "Backend",
    subtitle: "bagian yang ngurus pesanan",
    icon: Server,
    description: "Bagian ini menjalankan aturan di belakang layar. Misalnya, waktu kamu kirim pesanan, backend bisa ngecek apakah menu masih ada dan berapa total yang harus dibayar.",
  },
  {
    title: "Database",
    subtitle: "tempat nyimpen catatan",
    icon: Database,
    description: "Di sini aplikasi menyimpan isi pesanan dan statusnya. Kalau kamu buka lagi halaman pesanan, aplikasi bisa ambil status terbaru dari catatan itu.",
  },
];

const appTypes = [
  {
    title: "Toko online dan pemesanan",
    icon: ShoppingCart,
    example: "Kedai kebab yang menerima pesanan lewat web.",
    design: "Foto dan harga gampang dipindai. Tombol tambah jelas, keranjang gampang dibuka, dan total termasuk biaya tambahan kelihatan sebelum konfirmasi.",
  },
  {
    title: "Booking",
    icon: CalendarCheck,
    example: "Booking jadwal potong rambut atau cek tanggal kosong vendor wedding.",
    design: "Kalender membedakan tanggal tersedia dan penuh. Setelah pilih jam, tampilkan ringkasan sebelum pengguna konfirmasi.",
  },
  {
    title: "Formulir dan pendaftaran",
    icon: ListChecks,
    example: "Isi Google Forms buat daftar kegiatan sekolah.",
    design: "Pertanyaan dikelompokkan. Kolom wajib diberi tanda. Kalau format nomor salah, petunjuk muncul di dekat kolomnya.",
  },
  {
    title: "Kasir dan dashboard",
    icon: ChartNoAxesCombined,
    example: "Kasir mencatat dua kebab terjual. Pemilik kedai mengecek rekap dan stok.",
    design: "Layar kasir mengutamakan tombol menu dan total. Dashboard mengutamakan ringkasan, filter tanggal, dan tabel riwayat.",
  },
  {
    title: "Portal sekolah dan absensi",
    icon: GraduationCap,
    example: "Guru mencatat kehadiran kelas dan melihat rekap.",
    design: <>Kelas dan tanggal aktif selalu kelihatan. Saat menyimpan, tampilkan status yang jelas, misalnya <strong>32 kehadiran tersimpan</strong>.</>,
  },
  {
    title: "Editor dan kolaborasi",
    icon: FilePenLine,
    example: "Ngerjain tugas kelompok bareng di Google Docs.",
    design: "Beri ruang luas buat dokumen. Alat edit dan tombol berbagi gampang ditemukan, tapi area ngetiknya tetap lega.",
  },
];

const sources = {
  forms: {
    title: "Google Workspace — Membuat formulir pertama di Google Forms",
    href: "https://support.google.com/a/users/answer/9303071?hl=id",
  },
  docs: {
    title: "Bantuan Google — Cara menggunakan Google Docs",
    href: "https://support.google.com/docs/answer/7068618?hl=id",
  },
  pwa: {
    title: "MDN Web Docs — What is a progressive web app?",
    href: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/What_is_a_progressive_web_app",
  },
};

const relatedArticles = [
  { title: "Kenalan dengan Paham Digital Agency dari Meulaboh", slug: "apa-itu-paham-digital-agency" },
  { title: "Kenapa UMKM Perlu AI Customer Service?", slug: AI_CUSTOMER_SERVICE_UMKM_SLUG },
];

const consultUrl = buildWAUrl("Halo Tim Paham Digital Agency! Saya ingin berdiskusi tentang pembuatan web app untuk bisnis saya.");
const prose = "max-w-[72ch] space-y-4";
const surface = "border border-[var(--color-border)] bg-[var(--color-surface)]";
const card = `min-w-0 space-y-3 rounded-[20px] p-4 sm:p-5 hover:border-[var(--color-border-orange)] motion-safe:transition-colors motion-safe:duration-200 ${surface}`;
const heading = "font-geom font-bold leading-tight text-[var(--color-text)]";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]";
const link = `text-[var(--color-accent)] underline decoration-current/50 underline-offset-4 hover:text-[var(--color-text)] motion-safe:transition-colors motion-safe:duration-200 ${focus}`;

function SectionHeading({ section }: { section: { id: string; title: string } }) {
  return <h2 id={section.id} className={`scroll-mt-32 text-2xl sm:text-[28px] ${heading}`}>{section.title}</h2>;
}

function CardIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-9 items-center justify-center rounded-lg border border-[var(--color-border-orange)] bg-[var(--color-primary)]/10 text-[var(--color-accent)]">
      <Icon aria-hidden="true" className="size-5" />
    </span>
  );
}

export default function ArticleWebApplication({ post }: { post: (typeof BLOG_POSTS)[number] }) {
  return (
    <div className="container-site">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-y-7 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-10">
        <div className="min-w-0 lg:col-span-8 lg:col-start-1 lg:row-start-1">
          <ArticleSynopsis>
            <p>Pernah isi Google Forms, ngetik bareng di Google Docs, atau masukin barang ke keranjang lewat browser? Kamu udah pernah pakai web aplikasi. Di artikel ini, kita pakai contoh kedai kebab buat ngerti cara kerjanya, terus lihat kenapa tampilan aplikasi kasir, booking, dan dashboard punya kebutuhan yang beda-beda.</p>
          </ArticleSynopsis>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">
          <TableOfContents items={tocItems} />
        </aside>

        <div className="min-w-0 space-y-8 text-base leading-relaxed text-[#D5CBC3] sm:space-y-10 sm:text-lg lg:col-span-8 lg:col-start-1 lg:row-start-2 [&_strong]:text-[var(--color-text)]">
          <section aria-labelledby={sections.definition.id} className="space-y-5">
            <div className={prose}>
              <SectionHeading section={sections.definition} />
              <p><strong>Web aplikasi atau aplikasi web adalah aplikasi yang bisa dibuka lewat browser untuk melakukan suatu tugas.</strong> Misalnya, kamu bisa isi formulir, pesan makanan, edit dokumen, atau rekap penjualan langsung dari link.</p>
              <p>Coba bayangin kamu lagi lapar dan buka link kedai kebab. Kamu lihat menu. Kebab sedang ada, fotonya kelihatan enak, harganya juga jelas. Sampai sini, halaman itu kerjanya kayak <strong>papan menu</strong>. Kamu bisa baca apa aja yang dijual dan berapa harganya.</p>
              <p>Terus kamu pilih <strong>dua kebab sedang</strong>, minta salah satunya tanpa saus, dan klik <strong>Pesan</strong>. Totalnya langsung dihitung. Kedai nerima catatanmu. Di layar muncul tulisan <strong>Pesanan diterima</strong>. Nah, bagian itu udah kayak <strong>meja pemesanan</strong>. Kamu bisa ngasih instruksi, sistemnya ngolah, dan kamu dapat hasilnya.</p>
              <p>Satu website bisa punya dua-duanya. Halaman depan kedai bisa ngenalin menu dan jam buka. Di website yang sama, pelanggan bisa masuk ke bagian pemesanan.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {comparisons.map(({ title, description, icon }) => (
                <div key={title} className={card}>
                  <CardIcon icon={icon} />
                  <h3 className={`text-lg ${heading}`}>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby={sections.workflow.id} className="space-y-5">
            <div className={prose}>
              <SectionHeading section={sections.workflow} />
              <p>Di contoh kebab tadi, ada tiga bagian yang gampang dibayangin.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {workflow.map(({ title, subtitle, description, icon }) => (
                <div key={title} className={card}>
                  <CardIcon icon={icon} />
                  <h3 className="font-geom text-[var(--color-text)]"><strong>{title}</strong> — {subtitle}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
            <p className="max-w-[72ch]">Urutannya begini. Kamu kirim pesanan, sistem nyatet, lalu layar kasih kabar balik. Web aplikasi sederhana juga bisa jalan cuma di browser. Misalnya, kalkulator harga bisa langsung ngitung total tanpa menyimpan riwayat.</p>
          </section>

          <section aria-labelledby={sections.types.id} className="space-y-5">
            <div className={prose}>
              <SectionHeading section={sections.types} />
              <p>Cara gampang ngelompokinnya adalah lihat kerjaan yang mau diselesaikan. Toko online dan dashboard, misalnya, bisa ada di satu sistem. Pelanggan pakai yang satu buat belanja, pemilik toko pakai yang lain buat ngurus pesanan.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
              {appTypes.map(({ title, icon, example, design }) => (
                <div key={title} className={card}>
                  <CardIcon icon={icon} />
                  <h3 className={`text-lg sm:text-xl ${heading}`}>{title}</h3>
                  <p><strong>Contoh</strong> — {example}</p>
                  <p><strong>Desain yang cocok</strong> — {design}</p>
                </div>
              ))}
            </div>
            <p className="max-w-[72ch]">Google Forms bisa dipakai untuk membuat formulir, kuis, dan survei. Google Docs memungkinkan orang membuat, mengedit, serta berkolaborasi dalam dokumen yang sama. Rujuk <a href={sources.forms.href} className={link}>panduan Google Forms</a> dan <a href={sources.docs.href} className={link}>panduan Google Docs</a>.</p>
          </section>

          <section aria-labelledby={sections.design.id} className={prose}>
            <SectionHeading section={sections.design} />
            <p>Bayangin lagi antre beli kebab. Dari layar HP, kamu udah pilih menu dan tinggal bayar. Eh, tombol <strong>Lanjut bayar</strong> malah nyempil di balik banner promo. Orang di belakang udah maju, kamu masih nyari tombol.</p>
            <p>Di situ, desain yang bagus bikin langkah berikutnya langsung ketemu. Di layar kasir, tombol <strong>Tambah</strong> harus gampang ditekan. Di dashboard, pemilik bisa lihat total penjualan hari ini begitu buka halaman. Di absensi, guru perlu tahu kelas mana yang lagi dibuka dan apakah datanya udah masuk.</p>
            <p>Grid rounded bisa bikin kartu menu rapi. Warna oranye bisa bantu mata nemuin tombol utama. Kalau semua tombol warnanya oranye, orang malah harus baca satu-satu buat tahu mau pencet yang mana. Animasi kecil juga bisa berguna. Contohnya, angka keranjang berubah setelah barang masuk, jadi kamu tahu tap tadi berhasil.</p>
          </section>

          <section aria-labelledby={sections.faq.id} className="max-w-[72ch] space-y-5">
            <SectionHeading section={sections.faq} />
            <div className="space-y-2">
              <h3 className={`text-lg ${heading}`}>Perlu download aplikasi dari Play Store?</h3>
              <p>Biasanya kamu bisa langsung buka link-nya lewat browser. Ada juga <strong>Progressive Web App (PWA)</strong> yang, pada browser dan perangkat yang mendukung, bisa dipasang seperti aplikasi. Sebagian fitur bisa berjalan offline kalau memang dirancang untuk itu. Cek <a href={sources.pwa.href} className={link}>pengantar PWA dari MDN</a>.</p>
            </div>
            <div className="space-y-2">
              <h3 className={`text-lg ${heading}`}>Apa web aplikasi harus punya akun?</h3>
              <p>Tergantung tugasnya. Kalkulator ongkir bisa dipakai langsung. Dashboard penjualan biasanya perlu login supaya data usaha hanya bisa dilihat oleh orang yang diberi akses.</p>
            </div>
            <div className="space-y-2">
              <h3 className={`text-lg ${heading}`}>Bisnis kecil mulai dari fitur apa?</h3>
              <p>Ambil kerjaan yang paling sering diulang. Kalau tiap sore admin kedai mesti buka chat satu per satu buat nyalin pesanan, mulai dari formulir pemesanan dan daftar pesanan yang masuk. Kalau yang paling sering bikin ribet itu nyari jadwal kosong, mulai dari kalender booking.</p>
            </div>
          </section>

          <section aria-labelledby={sections.conclusion.id} className={prose}>
            <SectionHeading section={sections.conclusion} />
            <p>Kalau kamu masih bingung cara ngenalinnya, ingat kedai kebab tadi. Papan menu ngasih tahu ada apa aja. Meja pemesanan nerima pilihanmu, nyatet pesanan, terus kasih kabar balik. <strong>Web aplikasi itu bagian yang bikin kamu bisa menyelesaikan kerjaan lewat browser.</strong></p>
            <p>Kalau buat usaha atau sekolah, coba pilih satu langkah yang paling makan waktu. Di situlah kamu bisa mulai nentuin fitur yang beneran kepakai.</p>
          </section>

          <section aria-labelledby={sections.consultation.id} className="grid items-center gap-5 rounded-3xl border border-[var(--color-border-orange)] bg-[var(--color-surface)] p-5 sm:p-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8">
            <div className={prose}>
              <SectionHeading section={sections.consultation} />
              <p>Kalau pesanan masih dicatat satu-satu dari chat, jadwal booking sering bentrok, atau rekap jualan baru sempat dibikin malam-malam, coba ceritain alurnya ke kami.</p>
              <p>Di <strong>Paham Digital Agency</strong>, kami bisa bantu bikin <strong>website bisnis</strong> buat ngenalin usahamu, <strong>web app custom</strong> buat ngurus pesanan, booking, atau stok, sampai <strong>AI Customer Service</strong> buat bantu jawab chat pelanggan. Ceritain aja bagian mana yang paling sering bikin repot. Dari situ kita bisa bahas fitur apa yang paling kepakai duluan.</p>
            </div>
            <div className="flex min-w-0 flex-col items-stretch gap-1 sm:items-start lg:items-center">
              <a href={consultUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-center text-sm font-bold text-[var(--color-background)] hover:bg-[var(--color-accent)] motion-safe:transition-colors motion-safe:duration-200 ${focus}`}>
                <WhatsAppIcon className="size-4 shrink-0" /> Konsultasi via WhatsApp
              </a>
              <Link href="/layanan/" className={`group inline-flex min-h-11 items-center justify-center gap-2 py-2 text-center text-sm font-semibold ${link}`}>
                Lihat semua layanan PDA
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
              </Link>
            </div>
          </section>

          <section aria-labelledby={sections.sources.id} className={`space-y-2 rounded-2xl px-4 pt-4 pb-2 sm:px-6 sm:pt-6 ${surface}`}>
            <SectionHeading section={sections.sources} />
            <ul className="text-sm sm:text-base">
              {Object.values(sources).map(({ title, href }) => (
                <li key={href}>
                  <a href={href} className={`inline-flex min-h-11 items-center py-2 ${link}`}>{title}</a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby={sections.related.id} className="space-y-3">
            <SectionHeading section={sections.related} />
            <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {relatedArticles.map(({ title, slug }) => (
                <li key={slug} className="min-w-0">
                  <Link href={articlePath(slug)} className={`group flex h-full min-h-11 items-center justify-between gap-3 rounded-2xl px-4 py-3 font-geom text-sm font-bold text-[var(--color-text)] hover:border-[var(--color-border-orange)] hover:text-[var(--color-accent)] motion-safe:transition-colors motion-safe:duration-200 sm:text-base ${surface} ${focus}`}>
                    {title}
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[var(--color-accent)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <footer aria-label="Penutup artikel" className="mt-8 sm:mt-10">
        <ArticleSignature post={post} share={Boolean(post.publishedAt)} />
      </footer>
    </div>
  );
}
