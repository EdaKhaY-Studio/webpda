import Link from "next/link";
import { ClipboardList, GitBranch, RefreshCw } from "lucide-react";
import type { ReactNode } from "react";

export const NEON_TOC = [
  { id: "apa-itu-gemini-4-neon", number: "01", title: "Apa Itu Gemini 4 Neon?" },
  { id: "posisi-neon-di-keluarga-gemini-4", number: "02", title: "Kenapa Google Menghadirkan Neon?" },
  { id: "coding-dan-alur-kerja-agen", number: "03", title: "Gemini 4 Neon untuk Coding dan Alur Kerja Agen" },
  { id: "analisis-dokumen-bisnis-dan-sains", number: "04", title: "Kerja Analitis, Dokumen Bisnis, dan Sains" },
  { id: "benchmark-thinking-level-dan-harga-api", number: "05", title: "Benchmark, Thinking Level, dan Biaya API" },
  { id: "faq-gemini-4-neon", number: "06", title: "FAQ Gemini 4 Neon" },
  { id: "kesimpulan", number: "07", title: "Kesimpulan: Google Terus Mencari Titik Seimbang" },
  { id: "rangkuman", number: "08", title: "Rangkuman Pembahasan" },
];

const sources = {
  google: ["Google", "Introducing Gemini 4 Neon", "18 November 2026", "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/"],
  indonesia: ["Google Indonesia", "Memperkenalkan Gemini 4 Neon", "November 2026", "https://blog.google/intl/id-id/products/explore-get-answers/introducing-gemini-4-neon/"],
  card: ["Google DeepMind", "Gemini 4 Neon Model Card", "November 2026", "https://deepmind.google/models/model-cards/gemini-4-neon/"],
  directory: ["Google DeepMind", "Gemini Model Directory", "", "https://deepmind.google/models/gemini/"],
  methods: ["Google DeepMind", "Gemini 4 Neon Model Evaluation", "November 2026", "https://storage.googleapis.com/deepmind-media/gemini/gemini_4_neon_model_evaluation.pdf"],
  api: ["Google AI Studio", "Gemini Developer API pricing — Neon", "Diakses 22 November 2026", "https://aistudio.google.com/docs/pricing#gemini-4-neon"],
  aa: ["Artificial Analysis", "Gemini 4 Neon Intelligence, Performance & Price Analysis", "Diakses 22 November 2026", "https://artificialanalysis.ai/models/gemini-4-neon"],
  coding: ["Artificial Analysis", "Google continues to accelerate its release cadence with Gemini 4 Neon", "18 November 2026", "https://artificialanalysis.ai/articles/gemini-4-neon-intelligence-gain"],
  vals: ["Vals AI", "Vals Index v2.2", "19 November 2026", "https://www.vals.ai/benchmarks/vals_index"],
  arena: ["Arena.ai", "Agent Arena Index", "Diakses 22 November 2026", "https://arena.ai/leaderboard/agent"],
  steering: ["Arena.ai", "Introducing the Agent Arena Index", "18 November 2026", "https://arena.ai/blog/introducing-the-agent-arena-index"],
} as const;

const sourceGroups = [
  { heading: "Sumber Resmi", entries: ["google", "indonesia", "card", "directory", "methods", "api"] },
  { heading: "Analisis & Benchmark Independen", entries: ["aa", "coding", "vals", "arena", "steering"] },
] as const satisfies readonly { heading: string; entries: readonly (keyof typeof sources)[] }[];

const linkStyle = "text-[#F45B1A] underline underline-offset-4 hover:text-[#FF6A2A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F45B1A]";
const headingStyle = "font-geom font-bold text-[#F7F1EB]";

function Source({ name, children }: { name: keyof typeof sources; children?: ReactNode }) {
  const [publisher, , , url] = sources[name];
  return <a href={url} className={linkStyle}>{children ?? publisher}</a>;
}

function Chapter({ index, children }: { index: number; children: ReactNode }) {
  const { id, number, title } = NEON_TOC[index];
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-32 rounded-2xl border border-white/10 bg-[#17100D] p-5 sm:p-7 space-y-4">
      <h2 id={`${id}-heading`} className={`${headingStyle} text-2xl sm:text-[28px] leading-tight`}>
        <span className="text-[#F45B1A]">{number}</span> — {title}
      </h2>
      {children}
    </section>
  );
}

function DataTable({ caption, columns, rows, highlight }: {
  caption: string;
  columns: string[];
  rows: ReactNode[][];
  highlight?: number;
}) {
  return (
    <div role="region" aria-label={caption} tabIndex={0} className="max-w-full overflow-x-auto rounded-xl border border-white/10 bg-[#140E0B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F45B1A]">
      <table className={`w-full text-left text-sm leading-relaxed ${columns.length > 2 ? "min-w-[30rem]" : ""}`}>
        <caption className="px-4 py-3 text-left font-semibold text-[#F7F1EB]">{caption}</caption>
        <thead className="bg-white/5 text-[#F7F1EB]">
          <tr>{columns.map((column) => <th key={column} scope="col" className="px-4 py-2">{column}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([label, ...cells], index) => (
            <tr key={String(label)} className={`border-t border-white/10 ${highlight === index ? "bg-[#F45B1A]/10" : ""}`}>
              <th scope="row" className="px-4 py-3 align-top font-semibold text-[#F7F1EB]">{label}</th>
              {cells.map((cell, column) => <td key={columns[column + 1]} className="px-4 py-3 align-top">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const naraSteps = [
  { title: "Baca situasi", text: "Cocokkan aturan baru dengan jadwal dan laporan tiap pos.", Icon: ClipboardList },
  { title: "Bagi pemeriksaan", text: "Minta tiap pos mengecek dampak sesuai tanggung jawabnya.", Icon: GitBranch },
  { title: "Sesuaikan arahan", text: "Perbarui instruksi setelah petugas mengoreksi daftar akses.", Icon: RefreshCw },
];

const faq = [
  ["Apa itu Gemini 4 Neon?", <>Gemini 4 Neon adalah model AI Google yang diadaptasi dari Carbon untuk coding kompleks, analisis, dan pekerjaan profesional yang sering diulang. Fokusnya menjaga kedalaman pemeriksaan dengan waktu dan biaya yang masuk akal. <Source name="card">Model card</Source>.</>],
  ["Kapan Gemini 4 Neon diperkenalkan?", <>Google mengumumkannya pada 18 November 2026 dan mulai meluncurkan akses melalui sejumlah produk pada hari yang sama. <Source name="google">Pengumuman Google</Source>.</>],
  ["Apa perbedaan Neon, Carbon, dan Hydrogen?", <>Google menempatkan Neon pada pekerjaan rumit yang berulang, Carbon pada proyek tersulit dengan rangkaian langkah panjang, dan Hydrogen pada eksekusi harian yang mengutamakan kecepatan. <Source name="directory">Direktori Gemini</Source>.</>],
  ["Kapan sebaiknya memilih Neon dibandingkan Carbon?", <>Coba Neon ketika tugas seperti memperbarui aturan pendaftaran rutin punya banyak bagian yang saling terkait. Pertimbangkan Carbon jika masalahnya baru, jalur penyelesaiannya belum jelas, dan kamu punya waktu untuk penyelidikan lebih panjang. <Source name="card">Model card</Source>.</>],
  ["Apakah Neon bisa dipakai untuk coding website?", <>Bisa. Dengan akses repositori lewat perangkat pendukung, Neon dapat membantu memetakan dampak perubahan, mengusulkan revisi lintas file, dan menyiapkan pengujian. Developer tetap meninjau perubahan sebelum digabung. <Source name="google">Pengumuman Google</Source>.</>],
  ["Berapa harga Gemini 4 Neon lewat API?", <>Tarif standar Gemini Developer API per 1 juta token adalah US$3 untuk input, US$0,15 untuk cached input, dan US$15 untuk output termasuk token thinking. Tarif diperiksa pada 22 November 2026. <Source name="api">Dokumentasi harga</Source>.</>],
  ["Di mana Neon bisa dicoba oleh pengguna dan developer?", <>Per 22 November 2026, Google mengumumkan akses Gemini app untuk AI Pro dan Ultra. Developer bisa memakai Gemini API berbayar, mencoba model di Google AI Studio dengan Pro atau Ultra, atau memakai Google Antigravity dengan Pro atau Ultra berbayar. Untuk organisasi, Google menyebut Gemini for business via API atau pilihan model, serta Antigravity. <Source name="google">Rincian akses Google</Source>.</>],
  ["Apa arti context window hingga 1 juta token?", <>Masukan dan keluaran berbagi kapasitas hingga 1 juta token, satuan potongan data yang diproses model. Dokumen yang dikirim dan jawaban yang dihasilkan sama-sama memakai ruang itu. Batas keluaran juga mengikuti mode pemrosesan. <Source name="card">Model card</Source>.</>],
  ["Apa keterbatasan Neon dan bagaimana memeriksa hasilnya?", <>Neon bisa menyimpulkan hal yang keliru, mengutip sumber yang salah, atau mengusulkan perubahan kode yang gagal pada kasus tepi. Cocokkan rujukan dengan aslinya, jalankan pengujian, dan batasi akses alat pada tindakan yang diperlukan. Tinjau tindakan penting sebelum dijalankan. <Source name="card">Model card</Source>.</>],
];

export default function ArticleGemini4Neon() {
  return (
    <div className="space-y-7 text-base leading-relaxed text-[#D5CBC3] sm:text-lg [&_code]:text-[#F7F1EB]">
      <section aria-label="Sinopsis Artikel" className="sr-auto space-y-3 rounded-2xl border border-white/10 bg-[#17100D] p-5 sm:p-7">
        <p className="font-geom text-xs font-bold uppercase tracking-wider text-[#F45B1A]">Sinopsis Artikel</p>
        <p>Bayangkan kamu punya seorang spesialis di pusat operasi gedung. Setiap menjelang acara, ia membaca jadwal, memeriksa aturan dari beberapa pos, dan membagikan pekerjaan supaya persiapan tetap berjalan. Ketika aturan masuk berubah, ia tahu bagian mana yang harus diperiksa ulang. Lewat sosok ini, kita bisa memahami Gemini 4 Neon, model Google yang diadaptasi dari Carbon untuk menyeimbangkan kedalaman analisis dan efisiensi pada pekerjaan rumit yang sering dilakukan. Artikel ini membahas perannya di keluarga Gemini 4, contoh penggunaannya, cara membaca hasil pengujiannya, dan biaya API-nya.</p>
      </section>
      <div className="space-y-4">
        <p>Baru kenal Carbon, kemudian Hydrogen, sekarang muncul Neon. Google memang nggak pernah bisa diam, ya?</p>
        <p>Google memperkenalkan Neon pada 18 November 2026 untuk pekerjaan seperti memperbarui formulir, panduan, dan laporan setiap kali satu aturan berubah. Kalau terjadi setiap pekan, waktu pengerjaan, ketelitian, dan biaya mulai terasa. <Source name="indonesia">Pengumuman Google Indonesia</Source>.</p>
      </div>

      <Chapter index={0}>
        <p><strong className="text-[#F7F1EB]">Gemini 4 Neon adalah model AI Google yang diperkenalkan pada 18 November 2026. Google mengadaptasinya dari Gemini 4 Carbon untuk menyeimbangkan kedalaman penalaran dan efisiensi pada pekerjaan kompleks yang sering dilakukan, seperti pengembangan perangkat lunak dan analisis dokumen.</strong> <Source name="card">Model card</Source>.</p>
        <p>Penalaran berarti menghubungkan informasi untuk menentukan langkah berikutnya. Nara, spesialis fiktif di pusat operasi gedung, melakukannya tiap menjelang acara. Suatu hari, aturan akses berubah saat persiapan berjalan. Ia membaca jadwal dan laporan untuk mencari pos yang terdampak. Hasil pengecekan itu menentukan petugas mana yang perlu bergerak dan arahan mana yang harus direvisi.</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {naraSteps.map(({ title, text, Icon }) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-[#140E0B] p-4">
              <Icon aria-hidden="true" className="mb-2 size-5 text-[#F45B1A]" />
              <h3 className={`${headingStyle} text-lg`}>{title}</h3>
              <p className="mt-1 text-sm">{text}</p>
            </div>
          ))}
        </div>
      </Chapter>

      <Chapter index={1}>
        <p>Google menghadirkan Neon untuk pekerjaan yang sudah punya pola, tetapi setiap putaran membawa detail baru yang perlu diperiksa. Di keluarga Gemini 4, posisinya berada di antara penyelidikan panjang dan eksekusi harian yang cepat. <Source name="directory">Direktori Gemini</Source>.</p>
        <DataTable caption="Pembagian kerja di keluarga Gemini 4" columns={["Model", "Peran dalam cerita", "Contoh pekerjaan"]} highlight={3} rows={[
          ["Argon", "Satpam junior terlatih", "Bantuan umum dan pekerjaan standar"],
          ["Carbon", "Satpam senior spesialis atau veteran", "Kasus tersulit yang perlu penyelidikan panjang"],
          ["Hydrogen", "Senior muda yang gesit dan terlatih", "Eksekusi tugas harian dengan cepat"],
          ["Neon", "Nara, spesialis operasional", "Pekerjaan rumit berulang dan koordinasi tugas terkait"],
        ]} />
        <p className="text-sm">Seluruh peran manusia di tabel adalah analogi editorial.</p>
        <p><Link href="/blog/apa-itu-gemini-4-carbon/" className={linkStyle}>Gemini 4 Carbon</Link> memberi Neon fondasi untuk menangani pekerjaan bertahap. <Link href="/blog/apa-itu-gemini-4-hydrogen/" className={linkStyle}>Gemini 4 Hydrogen</Link> memberi tim pilihan ketika banyak pekerjaan harian harus segera selesai. Neon mengisi kebutuhan seperti perubahan aturan acara tadi, ketika pemeriksaan cepat masih harus mencakup beberapa pos. <Source name="card">Model card</Source>.</p>
        <p>Kalau pos-pos itu adalah bagian dari website, bagaimana Neon membantu menelusurinya?</p>
      </Chapter>

      <Chapter index={2}>
        <p>Meminta contoh validasi unggahan cukup dengan satu pertanyaan. Ketika sekolah mengganti syarat pendaftaran, pekerjaannya menyentuh kolom unggah, pesan validasi, halaman panduan, dan pengujian. Di sini model bisa bekerja sebagai agen, yakni sistem yang memakai alat untuk mengerjakan serangkaian langkah menuju satu tujuan.</p>
        <p>Mulai dengan aturan baru, lalu minta agen memetakan file terdampak. Debugging tingkat repositori menelusuri penyebab masalah di beberapa bagian kode. Refactor lintas file merapikan struktur, misalnya memusatkan aturan format berkas agar formulir dan pengujian memakai acuan yang sama. Developer meninjau selisih kode dan mencoba unggahan yang valid, format yang ditolak, serta kondisi ketika berkas belum dipilih.</p>
        <p>Google menyebut Neon dapat berbagi progres dan memadatkan konteks dengan merangkum keputusan penting saat sesi memanjang. Kalau sekolah mengoreksi syaratnya di tengah pengerjaan, developer bisa meminta agen memperbarui daftar perubahan dan memeriksa bagian yang sudah disentuh. <Source name="google">Pengumuman Google</Source>.</p>
        <div className="space-y-2 rounded-2xl border border-[#F45B1A]/35 bg-[#140E0B] p-5">
          <h3 className={`${headingStyle} text-xl`}>Google Antigravity dan Orchestrator</h3>
          <p>Orchestrator adalah kepala operasi dalam analogi seri ini. Dalam alur kerja Google Antigravity, Google menggambarkan Neon dapat mengarahkan subagen Hydrogen secara paralel. Satu subagen meninjau formulir, satu lagi memeriksa panduan. Neon menghimpun temuan untuk diperiksa developer, termasuk bagian yang masih memakai syarat lama. <Source name="google">Alur Antigravity menurut Google</Source>.</p>
        </div>
        <p>Di pengujian agen, <em>harness</em> adalah perangkat yang menjalankan dan menilai agen dalam kondisi tertentu, misalnya dengan menyediakan terminal dan menentukan alat yang boleh dipakai. Skor coding perlu dibaca bersama perangkat yang dipakai saat tes. <Source name="methods">Metodologi DeepMind</Source>.</p>
      </Chapter>

      <Chapter index={3}>
        <p>Untuk laporan usaha bulanan, bayangkan kamu punya spreadsheet penjualan, PDF transaksi, grafik, dan rekaman rapat. Minta Neon menandai selisih antarcatatan, menyebut rujukan sampai ke baris atau halaman, dan memisahkan temuan dari pertanyaan yang masih terbuka. Tim bisa memeriksa apakah lonjakan penjualan benar berasal dari promosi yang disebut di rapat dengan membuka transaksi dan rumus awal. <Source name="google">Pengumuman Google</Source>.</p>
        <p><em>Context window</em> ibarat meja kerja bersama untuk bahan yang masuk dan hasil yang dibuat. Model card menetapkan kapasitas gabungan hingga 1 juta token dan mencantumkan masukan teks, gambar, audio, dan video. Satu token adalah potongan data yang diproses model, misalnya bagian dari kata. <Source name="card">Model card</Source>.</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Output sinkron bawaan hingga 64.000 token.</li>
          <li>Output lewat pemrosesan panjang di latar belakang hingga 1 juta token, dalam batas kapasitas gabungan.</li>
        </ul>
        <p>Pola serupa berlaku saat tim keuangan memeriksa proyeksi, akuntan mencocokkan transaksi, atau peneliti menelusuri dokumen hukum dan pajak. Di sains, Terminal-Bench Science 0.1 menguji tugas riset berbasis terminal. DeepMind melaporkan skor 70,5% dari pengujian sendiri dengan mini-swe-agent vision dan rata-rata lima percobaan per tugas. <Source name="vals">Vals AI</Source> · <Source name="methods">Metodologi DeepMind</Source> · <Source name="card">Hasil DeepMind</Source>.</p>
      </Chapter>

      <Chapter index={4}>
        <p>Skor benchmark menjawab pertanyaan yang berbeda. Menuntaskan tugas lewat terminal menguji penggunaan alat dan hasil akhir. <em>Steerability</em> mengukur kemampuan mengikuti koreksi saat pekerjaan masih berjalan, seperti memperbarui syarat unggah setelah sekolah mengubah arahan. <Source name="steering">Metodologi Arena</Source>.</p>
        <DataTable caption="Hasil Gemini 4 Neon pada edisi November 2026" columns={["Pengujian", "Hasil Neon", "Kondisi atau arti hasil"]} rows={[
          ["Artificial Analysis Intelligence Index v5.0.1", "61 poin", <>Skor gabungan sembilan evaluasi pada <code>xhigh</code>. <Source name="aa" />.</>],
          ["Vals Index v2.2", "70,9%", <>Model card membulatkan 70,87% pada papan 19 November. Pekerjaan keuangan, coding, hukum, dan pajak. <Source name="vals" />.</>],
          ["Agent Arena Index", "1.336 poin", <>Angka peluncuran Google untuk Neon <code>high</code>. Pada pemeriksaan 22 November, Arena menampilkan 1.333 poin sementara. <Source name="google" /> · <Source name="arena">Arena</Source>.</>],
          ["Artificial Analysis Coding Agent Index", "58,6 poin", <>Presisi versi Google. Evaluator menulis 59 untuk <code>xhigh</code> dengan Antigravity CLI. <Source name="google" /> · <Source name="coding" />.</>],
          ["Terminal-Bench 4.1", "65,2%", <>Akurasi disesuaikan untuk kecurangan, Antigravity CLI 1.5.9 pada Neon. <Source name="methods">Metodologi</Source>.</>],
          ["FrontierCode 2.0", "46,2%", <>Skor utama coding di repositori pada <code>high</code>. <Source name="methods">Metodologi</Source>.</>],
          ["HLE-Diamond", "71,3%", <>Soal pengetahuan dan penalaran, hasil Artificial Analysis sebagaimana dicatat DeepMind. <Source name="card">Model card</Source>.</>],
        ]} />
        <DataTable caption="Perbandingan pada tabel model card DeepMind" columns={["Pengujian", "Neon", "Claude Opus 5.5", "GPT-6.2 Sol"]} rows={[
          ["Vals Index v2.2", "70,9%", "70,1%", "66,1%"],
          ["Terminal-Bench 4.1", "65,2%", "65,8%", "61,5%"],
          ["FrontierCode 2.0", "46,2%", "47,3%", "43,8%"],
        ]} />
        <p className="text-sm">Edisi November 2026. Metodologi memakai pengaturan thinking tertinggi kecuali disebut lain. FrontierCode pada Neon memakai <code>high</code>. Terminal-Bench memakai Antigravity CLI 1.5.9 untuk Neon dan hasil papan resmi untuk dua pembanding. <Source name="card">Model card</Source> · <Source name="methods">Metodologi</Source>.</p>
        <p><em>Thinking level</em> mengatur seberapa banyak pemrosesan yang dapat dipakai untuk menalar. Neon menawarkan <code>low</code>, <code>medium</code>, <code>high</code>, dan <code>xhigh</code>. Mulai dari <code>high</code>, pengaturan bawaan, untuk revisi lintas file. Coba <code>xhigh</code> jika hasil awal gagal menjelaskan beberapa ketergantungan. Ukur tambahan waktu dan token terhadap kualitas yang kamu dapat. <Source name="google" /> · <Source name="coding" />.</p>
        <DataTable caption="Tarif standar Gemini Developer API per 1 juta token, diperiksa 22 November 2026" columns={["Jenis token", "Tarif"]} rows={[
          ["Input", "US$3"],
          ["Cached input", "US$0,15"],
          ["Output", "US$15"],
        ]} />
        <p>Input adalah bahan yang dikirim. <em>Cached input</em> adalah bagian masukan yang dipakai kembali dan memenuhi aturan penagihan cache implisit. Output adalah token yang dihasilkan, termasuk token thinking. Tarif ini berlaku untuk API standar berbayar. Akses lewat paket aplikasi mengikuti ketentuan produknya. <Source name="api">Dokumentasi harga Google</Source>.</p>
        <p>Dengan input tanpa cache dan tanpa biaya lain, 20.000 token input × US$3 per juta + 5.000 token output × US$15 per juta = <strong className="text-[#F7F1EB]">US$0,135</strong>. Tarif adalah harga per satuan. Biaya per tugas mengikuti pemakaian nyata, termasuk saat model menerima masukan baru atau perlu mengulang langkah.</p>
      </Chapter>

      <Chapter index={5}>
        {faq.map(([question, answer], index) => (
          <div key={index} className="space-y-2 rounded-xl border border-white/10 bg-[#140E0B] p-4 sm:p-5">
            <h3 className={`${headingStyle} text-lg`}>{question}</h3>
            <p>{answer}</p>
          </div>
        ))}
      </Chapter>

      <Chapter index={6}>
        <p>Ketika aturan masuk berubah, Nara perlu tahu pos mana yang harus mengecek ulang dan kapan arahan baru bisa dikirim. Nilainya terasa karena pekerjaan itu akan datang lagi di acara berikutnya, dengan detail yang bisa berubah. Itu juga alasan Neon menarik untuk tim yang rutin mengerjakan tugas dengan banyak bagian terkait dan tetap perlu analisis mendalam.</p>
        <p>Mulai dari satu pekerjaan berulang. Tetapkan masukan seperti aturan pendaftaran resmi, keluaran seperti daftar file dan usulan perubahan, serta pemeriksaan seperti tes unggahan. Bandingkan kualitas hasil, waktu yang dihemat setelah peninjauan, dan biaya API untuk satu putaran lengkap. Dari situ, kamu bisa menilai apakah Neon cocok untuk tugas yang benar-benar kamu kerjakan.</p>
        <p>Dan sepertinya, Google memang belum berniat untuk diam.</p>
      </Chapter>

      <Chapter index={7}>
        <ol className="list-decimal space-y-2 pl-5 marker:text-[#F45B1A]">
          <li>Google memperkenalkan Gemini 4 Neon pada 18 November 2026.</li>
          <li>Neon menyeimbangkan kedalaman analisis dan efisiensi untuk pekerjaan kompleks berulang.</li>
          <li>Google mengadaptasi Neon dari Gemini 4 Carbon, yang berfokus pada proyek tersulit.</li>
          <li>Hydrogen menangani eksekusi harian. Di Antigravity, Neon dapat mengoordinasikan subagen Hydrogen secara paralel.</li>
          <li>Satu perubahan syarat pendaftaran dapat ditelusuri dari formulir sampai pengujian.</li>
          <li>Analisis dokumen berguna ketika setiap temuan bisa diperiksa kembali ke sumbernya.</li>
          <li>Konteks masukan dan keluaran berbagi kapasitas hingga 1 juta token. Biaya API mengikuti pemakaian setiap jenis token.</li>
          <li>Akses bergantung pada kanal atau paket. Periksa kembali rujukan dan keluaran model sebelum digunakan.</li>
        </ol>
      </Chapter>

      <section id="sumber" aria-labelledby="sumber-heading" className="scroll-mt-32 space-y-5 rounded-2xl border border-white/10 bg-[var(--color-surface)] p-5 sm:p-7">
        <h2 id="sumber-heading" className={`${headingStyle} text-2xl sm:text-[28px] leading-tight`}>Sumber</h2>
        {sourceGroups.map(({ heading, entries }) => (
          <div key={heading}>
            <h3 className={`${headingStyle} text-base sm:text-lg`}>{heading}</h3>
            <ul className="divide-y divide-white/10 text-sm leading-relaxed">
              {entries.map((name) => {
                const [publisher, title, date, url] = sources[name];
                return (
                  <li key={name} className="space-y-1 py-3 [overflow-wrap:anywhere]">
                    <p><a href={url} className={linkStyle}>{title}</a></p>
                    <p className="text-xs leading-relaxed text-[var(--color-muted)] sm:text-sm">
                      {publisher}{date && ` · ${date}`}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
