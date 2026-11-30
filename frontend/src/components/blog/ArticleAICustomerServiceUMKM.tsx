import ArticleSynopsis from "./ArticleSynopsis";
import Link from "next/link";
import { Bot, Clock3, Headset, MapPin, MessageCircle, Store, Utensils, type LucideIcon } from "lucide-react";

// Catatan penyuntingan sebelum tayang. Nominal paket PDA di artikel ini saya ambil dari kode halaman paket proyek. Saya sudah memeriksa dokumentasi Flaz untuk saldo USD dan pengaturan API. Status promo di situs produksi belum terverifikasi.

export const UMKM_TOC = [
  {
    "id": "pembuka",
    "title": "Pembuka",
    "number": "★"
  },
  {
    "id": "manfaat-ai-customer-service",
    "title": "1. Kenapa AI Customer Service Berguna Buat UMKM?",
    "number": "01"
  },
  {
    "id": "model-ai-dan-token",
    "title": "2. Model AI Adalah Otaknya. Token Mengukur Pemakaiannya",
    "number": "02"
  },
  {
    "id": "kredit-ai-paket-pda",
    "title": "3. Berapa Kredit Token yang Sudah Termasuk di Paket PDA?",
    "number": "03"
  },
  {
    "id": "flaz-dan-api",
    "title": "4. Beli Akses Model AI di Mana? Salah Satu Pilihannya Flaz.id",
    "number": "04"
  },
  {
    "id": "basecamp-ai",
    "title": "5. Basecamp AI Ada Dua Isinya. Instruksi Kerja dan Dokumen Bisnis",
    "number": "05"
  },
  {
    "id": "n8n-dan-alur-pesanan",
    "title": "6. n8n Jadi Mandor yang Mengatur Kerjanya",
    "number": "06"
  },
  {
    "id": "kesimpulan",
    "title": "Kesimpulan",
    "number": "★"
  },
  {
    "id": "rangkuman",
    "title": "Rangkuman",
    "number": "★"
  },
  {
    "id": "sumber",
    "title": "Sumber",
    "number": "★"
  }
];

const sources = [
  [
    "OpenAI Help Center",
    "Understanding and counting tokens",
    "https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens"
  ],
  [
    "Flaz Cloud",
    "FAQ & Bantuan",
    "https://www.flaz.id/faq"
  ],
  [
    "Flaz Cloud",
    "Harga",
    "https://www.flaz.id/pricing"
  ],
  [
    "Flaz Cloud",
    "AI Gateway",
    "https://ai.flaz.id/"
  ],
  [
    "n8n Docs",
    "Workflow Automation and Integrations",
    "https://docs.n8n.io/"
  ],
  [
    "Paham Digital Agency",
    "Harga Paket",
    "https://pahamdigital.online/layanan/harga-paket/"
  ],
  [
    "Paham Digital Agency",
    "AI Customer Service",
    "https://pahamdigital.online/layanan/ai-customer-service/"
  ]
];

const linkStyle = "break-words text-[#F45B1A] underline underline-offset-4 hover:text-[#FF6A2A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F45B1A]";
const panelStyle = "rounded-2xl border border-white/10 bg-[#17100D] p-4 sm:p-6";
const quoteStyle = "space-y-2 rounded-r-xl border-l-2 border-[#F45B1A]/65 bg-[#17100D] px-4 py-3";
const cardLayout = "min-w-0 space-y-3 rounded-2xl border p-4 text-base @min-[30rem]:p-5";
const cardStyle = `${cardLayout} border-white/10 bg-[#17100D]`;
const benefitTextStyle = "[&>strong]:mb-2 [&>strong]:block [&>strong]:font-geom [&>strong]:leading-snug";

function CardIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="inline-flex size-9 items-center justify-center rounded-lg border border-[#F45B1A]/20 bg-[#F45B1A]/10 text-[#F45B1A]">
      <Icon aria-hidden="true" className="size-5" />
    </span>
  );
}

function Citation({ number }: { number: number }) {
  return <a href={`#sumber-${number}`} aria-label={`Rujukan ${number}`} className={linkStyle}>[{number}]</a>;
}

export function ArticleUMKMSynopsis() {
  return (
    <ArticleSynopsis>
      <p>Saat toko lagi ramai, orang yang biasanya pegang WhatsApp bisa ikut bantu di kasir atau bungkus pesanan. Begitu sempat buka HP, pertanyaan soal harga, stok, dan pengiriman sudah menumpuk. Sebagian pelanggan masih menunggu. Sebagian lagi sudah pesan ke tempat lain.</p>
      <p>Artikel ini membahas bagaimana <strong>AI customer service dan automasi</strong> bisa membantu UMKM menangani situasi itu. Kita juga akan bongkar cara kerjanya dengan bahasa sederhana. Ada model AI sebagai otaknya, token sebagai satuan pemakaian, API sebagai jalan penghubung, <em>basecamp</em> sebagai sumber informasi bisnis, dan n8n sebagai mandor yang mengatur alurnya. Terakhir, kita bahas berapa saldo awal AI yang sudah masuk di paket Paham Digital Agency dan bagaimana pemakaiannya dihitung.</p>
    </ArticleSynopsis>
  );
}

export default function ArticleAICustomerServiceUMKM() {
  return (
    <div className="@container max-w-[72ch] space-y-8 text-base leading-relaxed text-[#D5CBC3] sm:space-y-10 sm:text-lg [&_strong]:text-[#F7F1EB] [&_code]:[overflow-wrap:anywhere]">

      <section id="pertanyaan-besar" className={`scroll-mt-32 space-y-4 ${panelStyle}`}>
        <h2 className="font-geom font-bold text-lg text-[#F45B1A]">Pertanyaan Besar</h2>
        <p className="text-lg sm:text-xl"><strong>Kalau semua orang di toko lagi sibuk, gimana caranya pelanggan yang chat tetap dapat kepastian dan pesanan yang masuk tetap sampai ke admin?</strong></p>
      </section>

      <section id="pembuka" className="scroll-mt-32 space-y-4">
        <h2 className="font-geom font-bold text-2xl leading-tight text-[#F7F1EB] sm:text-[28px]">Pembuka</h2>
        <p>Pernah nggak sih, toko lagi ramai-ramainya sampai orang yang biasanya pegang WhatsApp ikut turun tangan? Satu orang di kasir, satu orang bungkus pesanan, dan pemiliknya ikut bantu di dapur. Begitu antrean reda, barulah ada waktu buka HP.</p>
        <p>Eh, chat udah numpuk.</p>
        <blockquote className="grid grid-cols-1 gap-3 @min-[36rem]:grid-cols-3">
          <div className={cardStyle}>
            <CardIcon icon={MessageCircle} />
            <p>“Kak, masih ada?”</p>
          </div>
          <div className={cardStyle}>
            <CardIcon icon={Utensils} />
            <p>“Hari ini ada menu apa aja, Kak?”</p>
          </div>
          <div className={cardStyle}>
            <CardIcon icon={MapPin} />
            <p>“Kalau kirim ke Kuta Padang, bisa sampai sore?”</p>
          </div>
        </blockquote>
        <p>Kita balas satu-satu. Ada yang masih menunggu, ada yang udah nggak merespons, dan ada juga yang langsung bilang, “Maaf, Kak, tadi udah pesan di tempat lain.”</p>
        <p>Besoknya beda lagi. <strong>Jam dua pagi, cekring. Tujuh pesan masuk.</strong> Ada yang tanya stok, ada yang mau pesan buat besok. Siapa yang selalu siap buka WhatsApp toko jam segitu?</p>
        <p>Pas akhirnya dibuka, satu jam bisa habis buat menjawab pertanyaan yang isinya itu-itu aja. Di tengah itu, ada satu chat penting yang kelewat. Dari sisi pelanggan, yang kelihatan cuma, “Kok tokonya nggak balas-balas, ya?”</p>
        <p>Padahal pelanggan cuma perlu kepastian. Barangnya ada? Bisa pesan? Kapan ada yang bisa bantu? Kalau kelamaan menunggu, rasanya kayak di-PHP-in. <strong>Tenang, PHP yang ini Pemberi Harapan Palsu. PHP yang bahasa pemrograman aman.</strong></p>
        <p>Di sinilah AI customer service mulai terasa gunanya. Ia bisa menangani pertanyaan rutin saat tim sedang sibuk. Automasi lalu memastikan percakapan yang perlu tindakan masuk ke daftar kerja admin, supaya pelanggan nggak harus bertanya lagi, “Kak, yang tadi udah dicek belum?”</p>
      </section>

      <section id="manfaat-ai-customer-service" className="scroll-mt-32 space-y-4">
        <h2 className="font-geom font-bold text-2xl leading-tight text-[#F7F1EB] sm:text-[28px]">1. Kenapa AI Customer Service Berguna Buat UMKM?</h2>
        <div className="grid grid-cols-1 gap-4 @min-[30rem]:grid-cols-2">
          <div className={cardStyle}>
            <CardIcon icon={Store} />
            <p className={benefitTextStyle}><strong>Pelanggan bisa dapat jawaban saat toko lagi ramai.</strong> Bayangin kamu punya kedai makan di Meulaboh. Ketika semua orang sedang mengurus antrean, AI CS bisa mengirim menu, harga, dan cara pesan dari informasi yang sudah disiapkan. Pelanggan bisa mempertimbangkan pesanannya sambil tim tetap fokus pada orang yang datang langsung.</p>
          </div>
          <div className={cardStyle}>
            <CardIcon icon={Clock3} />
            <p className={benefitTextStyle}><strong>Chat di luar jam buka tetap dapat kepastian.</strong> Orang yang chat jam dua pagi mungkin lagi menyusun rencana buat besok. Kalau dia tanya jam operasional, AI bisa langsung menjawab. Kalau dia tanya ketersediaan 30 kotak buat acara, AI bisa mencatat permintaan dan memberi tahu kapan tim akan memastikan kapasitas.</p>
          </div>
          <blockquote className={`${cardLayout} border-[#F45B1A]/30 bg-[#21140F]`}>
            <CardIcon icon={Bot} />
            <p>“Halo, Kak. Toko buka besok pukul 09.00. Kalau mau pesan 30 kotak, boleh kirim pilihan menu dan jam pengambilannya? Tim kami akan cek ketersediaan setelah toko buka.”</p>
          </blockquote>
          <div className={cardStyle}>
            <CardIcon icon={Headset} />
            <p className={benefitTextStyle}><strong>Admin punya waktu untuk menangani chat yang memang butuh perhatian.</strong> Pertanyaan tentang alamat toko bisa dijawab berulang kali dari satu sumber informasi. Komplain pesanan kurang, perubahan alamat kirim, dan permintaan harga khusus tetap perlu seseorang yang bisa memeriksa situasinya dan mengambil keputusan.</p>
          </div>
        </div>
      </section>

      <section id="model-ai-dan-token" className="scroll-mt-32 space-y-4">
        <h2 className="font-geom font-bold text-2xl leading-tight text-[#F7F1EB] sm:text-[28px]">2. Model AI Adalah Otaknya. Token Mengukur Pemakaiannya</h2>
        <p>Dua pelanggan bisa punya maksud yang sama dengan cara bertanya yang berbeda. Yang satu bilang, “Kak, masih bisa order buat sore?” Yang lain bilang, “Kalau ambil jam lima, sempat dibuat?” <strong>Model AI membantu memahami maksud di balik kalimat itu dan menyusun balasan.</strong> Untuk menjawab apakah pesanan benar-benar bisa dibuat sebelum jam lima, model tetap perlu data kapasitas atau konfirmasi admin.</p>
        <p>Nah, memakai model lewat API ada biayanya. Biar gampang, bayangin <strong>token listrik</strong>. Kamu punya saldo, dan semakin banyak pemakaian, semakin banyak saldo yang terpakai. Di AI, <strong>token adalah satuan yang dipakai untuk menghitung teks yang diproses model</strong>. Token bisa berupa potongan kata, kata utuh, atau tanda baca. Pesan pelanggan, instruksi dan informasi bisnis yang dikirim ke model, serta jawaban yang dihasilkan bisa ikut dihitung. <Citation number={1} /></p>
        <p>Itu sebabnya <strong>satu pesan pelanggan tidak sama dengan satu token</strong>. Chat singkat tentang jam buka dan percakapan panjang soal pesanan khusus bisa memakai jumlah token yang berbeda. Tarif juga mengikuti model yang dipilih, dan tarif untuk teks yang masuk bisa berbeda dari tarif untuk jawaban yang dibuat. Kalau mau memperkirakan biaya bulanan, cara paling masuk akal adalah menguji percakapan yang menyerupai chat pelanggan asli, lalu melihat pemakaian di dashboard. <Citation number={1} /></p>
      </section>

      <section id="kredit-ai-paket-pda" className="scroll-mt-32 space-y-4">
        <h2 className="font-geom font-bold text-2xl leading-tight text-[#F7F1EB] sm:text-[28px]">3. Berapa Kredit Token yang Sudah Termasuk di Paket PDA?</h2>
        <p>Untuk bisnis yang mau langsung punya sistemnya, <strong>Paham Digital Agency menyertakan saldo awal AI dalam paket yang mencakup WhatsApp AI Customer Service</strong>. Berikut nominal yang tercantum di rincian paket PDA. <Link href="/layanan/harga-paket/" className={linkStyle}>Lihat rincian paket Paham Digital Agency</Link> <Citation number={6} /></p>
        <div role="region" aria-label="3. Berapa Kredit Token yang Sudah Termasuk di Paket PDA?" tabIndex={0} className="max-w-full overflow-x-auto rounded-xl border border-white/10 bg-[#140E0B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F45B1A]">
          <table className="w-full table-fixed text-left text-sm leading-relaxed sm:text-base">
            <thead className="bg-white/5 text-[#F7F1EB]">
              <tr>
                <th scope="col" className="w-2/5 px-3 py-3 [overflow-wrap:anywhere] sm:px-4">Paket PDA</th>
                <th scope="col" className="px-3 py-3 [overflow-wrap:anywhere] sm:px-4">Saldo awal AI yang termasuk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr>
                <th scope="row" className="px-3 py-3 align-top font-medium [overflow-wrap:anywhere] sm:px-4"><strong>Meugah AI Business Suite</strong></th>
                <td className="px-3 py-3 align-top [overflow-wrap:anywhere] sm:px-4 [&_strong]:text-[#FF6A2A]"><strong>US$26,44</strong></td>
              </tr>
              <tr>
                <th scope="row" className="px-3 py-3 align-top font-medium [overflow-wrap:anywhere] sm:px-4"><strong>Meugah AI Business Elite</strong></th>
                <td className="px-3 py-3 align-top [overflow-wrap:anywhere] sm:px-4 [&_strong]:text-[#FF6A2A]"><strong>US$85,125</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Meugah AI Business Suite</strong> sudah mencakup <strong>kredit AI awal US$26,44</strong>. Rincian paket mencantumkan harga normal <strong>Rp4.500.000</strong> dan harga promo <strong>Rp2.850.000</strong>. Ketersediaan promo mengikuti penawaran yang berlaku. AI CS di paket ini disiapkan untuk menerima chat <strong>24 jam sehari, 7 hari seminggu</strong>, termasuk saat toko tutup. Untuk permintaan yang perlu keputusan manusia, sistem bisa mencatat detailnya dan meneruskannya agar admin bisa menindaklanjuti. <Link href="/layanan/ai-customer-service/" className={linkStyle}>Lihat layanan AI Customer Service PDA</Link> <Citation number={7} /></p>
        <p>Angka <strong>US$26,44</strong> itu adalah <strong>saldo uang untuk pemakaian model</strong>, sehingga jumlah token yang bisa dipakai bergantung pada tarif model serta pola percakapan. Saldo digunakan seiring pemakaian. Setelah habis, pengisian ulang menjadi tanggung jawab pelanggan. <Link href="/layanan/harga-paket/" className={linkStyle}>Lihat ketentuan paket PDA</Link> <Citation number={6} /></p>
      </section>

      <section id="flaz-dan-api" className="scroll-mt-32 space-y-4">
        <h2 className="font-geom font-bold text-2xl leading-tight text-[#F7F1EB] sm:text-[28px]">4. Beli Akses Model AI di Mana? Salah Satu Pilihannya Flaz.id</h2>
        <p>Kalau mau merangkai sistem sendiri, salah satu penyedia akses model yang bisa dipertimbangkan adalah <strong>Flaz.id</strong>. Flaz menyediakan <strong>AI Gateway</strong>, tempat aplikasi bisa mengakses beberapa model melalui satu alamat API. Saldo AI di dashboard ditampilkan dalam <strong>dolar AS (USD)</strong>, dan pemakaian model mengurangi saldo sesuai tarifnya. Daftar model dan tarif bisa dicek di halaman harga atau dashboard Flaz. <Citation number={2} /> <Citation number={3} /></p>
        <h3 id="apa-itu-api" className="scroll-mt-32 font-geom text-xl font-bold text-[#F7F1EB]">Apa itu API?</h3>
        <p><strong>API</strong> adalah cara dua aplikasi saling mengirim permintaan dan menerima jawaban. Bayangin n8n menerima pesan, “Kak, masih buka?” Lewat API, n8n bisa mengirim pesan itu ke model bersama informasi jam buka. Model mengembalikan balasan yang kemudian bisa dikirim n8n ke pelanggan.</p>
        <p>Untuk menghubungkan n8n ke model melalui Flaz, siapkan tiga hal ini. <Citation number={4} /></p>
        <div role="region" aria-label="4. Beli Akses Model AI di Mana? Salah Satu Pilihannya Flaz.id" tabIndex={0} className="max-w-full overflow-x-auto rounded-xl border border-white/10 bg-[#140E0B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F45B1A]">
          <table className="w-full table-fixed text-left text-sm leading-relaxed sm:text-base">
            <thead className="bg-white/5 text-[#F7F1EB]">
              <tr>
                <th scope="col" className="w-2/5 px-3 py-3 [overflow-wrap:anywhere] sm:px-4">Pengaturan</th>
                <th scope="col" className="px-3 py-3 [overflow-wrap:anywhere] sm:px-4">Fungsinya</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr>
                <th scope="row" className="px-3 py-3 align-top font-medium [overflow-wrap:anywhere] sm:px-4"><strong>Base URL</strong> <code>https://ai.flaz.id/v1</code></th>
                <td className="px-3 py-3 align-top [overflow-wrap:anywhere] sm:px-4">Alamat yang dituju n8n saat mengirim permintaan.</td>
              </tr>
              <tr>
                <th scope="row" className="px-3 py-3 align-top font-medium [overflow-wrap:anywhere] sm:px-4"><strong>API key Flaz</strong></th>
                <td className="px-3 py-3 align-top [overflow-wrap:anywhere] sm:px-4">Kunci akses yang memberi izin untuk menggunakan akun API. Simpan di pengaturan kredensial n8n.</td>
              </tr>
              <tr>
                <th scope="row" className="px-3 py-3 align-top font-medium [overflow-wrap:anywhere] sm:px-4"><strong>Model ID</strong></th>
                <td className="px-3 py-3 align-top [overflow-wrap:anywhere] sm:px-4">Nama teknis model yang dipilih dari daftar Flaz.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Di n8n, ketiganya dipakai untuk mengonfigurasi koneksi model yang kompatibel dengan API OpenAI. Tes dulu dengan satu pesan singkat dan pastikan balasannya masuk. Setelah itu, sambungkan koneksi model ke alur WhatsApp, sumber informasi bisnis, dan pencatatan pesanan. <Citation number={4} /></p>
      </section>

      <section id="basecamp-ai" className="scroll-mt-32 space-y-4">
        <h2 className="font-geom font-bold text-2xl leading-tight text-[#F7F1EB] sm:text-[28px]">5. Basecamp AI Ada Dua Isinya. Instruksi Kerja dan Dokumen Bisnis</h2>
        <p>Kadang kita bilang, <strong>“AI-nya harus dilatih dulu.”</strong> Untuk AI CS UMKM, pekerjaan awalnya biasanya menyiapkan <strong>instruksi sistem (<em>system instructions</em>)</strong> dan <strong>dokumen rujukan (<em>knowledge base</em>)</strong>. Dua hal inilah yang kita sebut <em>basecamp</em>.</p>
        <p><strong>Instruksi sistem</strong> mengatur cara AI bekerja dan berbicara. Contohnya:</p>
        <blockquote className={quoteStyle}>
          <p>Kamu asisten virtual Toko Kebab. Sapa pelanggan dengan ramah dan jawab inti pertanyaannya dulu. Kalau stok belum bisa dipastikan, tawarkan bantuan untuk mencatat permintaannya. Teruskan komplain, pembatalan, dan permintaan harga khusus ke admin.</p>
        </blockquote>
        <p><strong>Dokumen rujukan</strong> berisi informasi yang dibutuhkan untuk menjawab. Untuk toko kebab, isinya bisa berupa daftar menu dan harga, jam buka, lokasi, area pengiriman, cara pesan, dan aturan pesanan dalam jumlah besar. Kalau harga berubah minggu ini, tim memperbarui dokumen itu. Untuk stok yang berubah sepanjang hari, hubungkan AI ke catatan stok yang diperbarui atau teruskan pertanyaannya ke admin.</p>
        <p>Nah, di sinilah balasan AI <strong>bisa terasa seperti ngobrol sama orang</strong>. Dia bisa menjawab sesuai cara pelanggan bertanya, pakai sapaan yang wajar, dan meminta detail yang memang masih kurang. Awali dengan identitas yang jelas, misalnya <strong>“Halo, Kak, aku asisten virtual toko. Boleh bantu cek menu atau catat pesanan?”</strong> Dengan begitu, pelanggan tetap nyaman ngobrol dan tahu kapan perlu minta admin manusia.</p>
      </section>

      <section id="n8n-dan-alur-pesanan" className="scroll-mt-32 space-y-4">
        <h2 className="font-geom font-bold text-2xl leading-tight text-[#F7F1EB] sm:text-[28px]">6. n8n Jadi Mandor yang Mengatur Kerjanya</h2>
        <p>Kalau model AI itu otaknya, <strong>n8n bisa jadi mandornya</strong>. Dia menerima pesan, menentukan informasi apa yang perlu disertakan, memanggil model lewat API, lalu mengarahkan hasilnya ke alat yang sesuai. Misalnya, balasan dikirim ke WhatsApp, detail pesanan disimpan di spreadsheet, dan admin menerima notifikasi untuk kasus yang perlu dicek. <Citation number={5} /></p>
        <p>Bayangin pesan ini masuk jam dua pagi:</p>
        <blockquote className={cardStyle}>
          <CardIcon icon={MessageCircle} />
          <p>“Kak, besok bisa pesan 30 kotak kebab buat acara? Ambil jam empat sore.”</p>
        </blockquote>
        <p>Alurnya bisa dibuat begini:</p>
        <ol className="list-decimal space-y-2 rounded-xl border border-white/10 bg-[#17100D] py-3 pr-3 pl-9 marker:font-semibold marker:text-[#F45B1A] sm:pr-5">
          <li className="py-1 pl-1"><strong>Pesan masuk.</strong> n8n mengambil panduan pesanan besar dan mengirimkannya ke model bersama pesan pelanggan.</li>
          <li className="py-1 pl-1"><strong>AI melengkapi detail.</strong> Jumlah dan jam pengambilan sudah jelas, jadi AI cukup menanyakan pilihan menu atau tanggal pasti kalau masih perlu.</li>
          <li className="py-1 pl-1"><strong>Permintaan dicatat.</strong> n8n menyimpan detailnya dengan status <strong>Menunggu Konfirmasi</strong> dan mengirim ringkasan ke admin.</li>
          <li className="py-1 pl-1"><strong>Pelanggan diberi kepastian.</strong> AI memberi tahu bahwa permintaan sudah tercatat dan tim akan mengonfirmasi setelah toko buka.</li>
          <li className="py-1 pl-1"><strong>Admin mengambil keputusan.</strong> Saat mulai kerja, admin mengecek bahan dan jadwal produksi, lalu menghubungi pelanggan.</li>
        </ol>
        <p>Besok paginya pelanggan nggak perlu menjelaskan dari awal. Admin juga nggak harus menggulir semua chat semalam buat mencari pesanan itu. <strong>AI menangani percakapannya. Automasi memastikan percakapan itu berujung pada tindakan.</strong></p>
      </section>

      <section id="kesimpulan" className="scroll-mt-32 space-y-4">
        <h2 className="font-geom font-bold text-2xl leading-tight text-[#F7F1EB] sm:text-[28px]">Kesimpulan</h2>
        <p>Kalau chat masih sedikit, fitur balasan cepat dan pesan di luar jam kerja bisa jadi langkah awal. AI CS mulai layak dicoba ketika tim berulang kali menjawab pertanyaan yang sama, pelanggan sering menunggu di jam ramai, atau sudah ada permintaan yang kelewat karena tidak tercatat.</p>
        <p>Mulainya bisa dari <strong>lima pertanyaan paling sering masuk</strong> dan <strong>satu alur yang sering bikin chat terlewat</strong>. Siapkan dokumennya, tulis instruksi AI, lalu tentukan kapan admin harus mengambil alih. Setelah berjalan, cek hal yang benar-benar terasa di toko. Apakah pelanggan lebih cepat mendapat kepastian? Apakah admin lebih jarang mengetik jawaban yang sama? Apakah pesanan yang masuk malam hari sudah tercatat ketika toko buka?</p>
        <p>Buat UMKM di Meulaboh maupun di kota lain, itu ukuran yang paling gampang dilihat. <strong>Pelanggan yang datang tetap terlayani, pelanggan yang chat tetap dapat jawaban, dan permintaan yang butuh tindakan sampai ke orang yang bisa menanganinya.</strong></p>
      </section>

      <section id="rangkuman" className="scroll-mt-32 space-y-4">
        <h2 className="font-geom font-bold text-2xl leading-tight text-[#F7F1EB] sm:text-[28px]">Rangkuman</h2>
        <div role="region" aria-label="Rangkuman" tabIndex={0} className="max-w-full overflow-x-auto rounded-xl border border-white/10 bg-[#140E0B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F45B1A]">
          <table className="w-full table-fixed text-left text-sm leading-relaxed sm:text-base">
            <thead className="bg-white/5 text-[#F7F1EB]">
              <tr>
                <th scope="col" className="w-2/5 px-3 py-3 [overflow-wrap:anywhere] sm:px-4">Bagian</th>
                <th scope="col" className="px-3 py-3 [overflow-wrap:anywhere] sm:px-4">Perannya</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr>
                <th scope="row" className="px-3 py-3 align-top font-medium [overflow-wrap:anywhere] sm:px-4"><strong>Model AI</strong></th>
                <td className="px-3 py-3 align-top [overflow-wrap:anywhere] sm:px-4">Memahami maksud pelanggan dan menyusun balasan.</td>
              </tr>
              <tr>
                <th scope="row" className="px-3 py-3 align-top font-medium [overflow-wrap:anywhere] sm:px-4"><strong>Token</strong></th>
                <td className="px-3 py-3 align-top [overflow-wrap:anywhere] sm:px-4">Mengukur pemakaian model. Tarif dan jumlah pemakaian menentukan biaya.</td>
              </tr>
              <tr>
                <th scope="row" className="px-3 py-3 align-top font-medium [overflow-wrap:anywhere] sm:px-4"><strong>Flaz.id dan API</strong></th>
                <td className="px-3 py-3 align-top [overflow-wrap:anywhere] sm:px-4">Flaz menyediakan akses model dengan saldo USD. API menghubungkan n8n ke model yang dipilih.</td>
              </tr>
              <tr>
                <th scope="row" className="px-3 py-3 align-top font-medium [overflow-wrap:anywhere] sm:px-4"><strong>Basecamp</strong></th>
                <td className="px-3 py-3 align-top [overflow-wrap:anywhere] sm:px-4">Instruksi sistem mengatur cara AI bekerja. Dokumen bisnis menyediakan fakta yang dirujuk saat menjawab.</td>
              </tr>
              <tr>
                <th scope="row" className="px-3 py-3 align-top font-medium [overflow-wrap:anywhere] sm:px-4"><strong>n8n</strong></th>
                <td className="px-3 py-3 align-top [overflow-wrap:anywhere] sm:px-4">Mengatur alur dari chat masuk, balasan, pencatatan, hingga notifikasi admin.</td>
              </tr>
              <tr>
                <th scope="row" className="px-3 py-3 align-top font-medium [overflow-wrap:anywhere] sm:px-4"><strong>Paket PDA</strong></th>
                <td className="px-3 py-3 align-top [overflow-wrap:anywhere] sm:px-4"><strong>Meugah AI Business Suite</strong> menyertakan kredit awal <strong>US$26,44</strong>. <strong>Meugah AI Business Elite</strong> menyertakan <strong>US$85,125</strong>.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sumber" aria-labelledby="sumber-heading" className={`scroll-mt-32 ${panelStyle}`}>
        <h2 id="sumber-heading" className="font-geom text-2xl font-bold text-[#F7F1EB]">Sumber</h2>
        <ol className="mt-2 divide-y divide-white/10">
          {sources.map(([publisher, title, url], index) => (
            <li key={url} id={`sumber-${index + 1}`} className="scroll-mt-32 py-3 text-sm">
              <a href={url} className={linkStyle}>[{index + 1}] {title}</a>
              <p className="mt-1 text-[#A99A90]">{publisher}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
