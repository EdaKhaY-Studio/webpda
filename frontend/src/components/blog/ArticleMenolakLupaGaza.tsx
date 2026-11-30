import { Baby, BookOpen, CircleHelp, ClipboardList, ExternalLink, History, MapPin, ShieldCheck, UserRound, UsersRound } from "lucide-react";

export const GAZA_TOC = [
  {
    "id": "sinopsis",
    "title": "Sinopsis",
    "number": "★"
  },
  {
    "id": "pertanyaan-besar",
    "title": "Pertanyaan Besar",
    "number": "★"
  },
  {
    "id": "data-korban",
    "title": "Satu Angka yang Bikin Saya Berhenti Scroll",
    "number": "01"
  },
  {
    "id": "satu-tubuh",
    "title": "Kalau Mata Sakit, Tangan Langsung Bergerak",
    "number": "02"
  },
  {
    "id": "papua",
    "title": "Kenapa Kita Gampang Merasa Ini Bukan Urusan Kita?",
    "number": "03"
  },
  {
    "id": "al-aqsa",
    "title": "Gaza dan Yerusalem Punya Cerita Masing-Masing",
    "number": "04"
  },
  {
    "id": "salahuddin",
    "title": "Gaza pada Masa Salahuddin al-Ayyubi",
    "number": "05"
  },
  {
    "id": "perlindungan-umat",
    "title": "Warga Gaza Butuh Bantuan dan Perlindungan",
    "number": "06"
  },
  {
    "id": "kebijakan-negara-besar",
    "title": "Ibarat Kolam Penuh Lumpur",
    "number": "07"
  },
  {
    "id": "tindakan-nyata",
    "title": "Dari Satu Tubuh ke Tindakan Nyata",
    "number": "08"
  },
  {
    "id": "penutup",
    "title": "Penutup",
    "number": "★"
  },
  {
    "id": "sumber",
    "title": "Sumber",
    "number": "★"
  }
];

const victims = [
  { label: "Laki-laki dewasa", count: 35555, percentage: 47.9, Icon: UserRound },
  { label: "Anak-anak", count: 21976, percentage: 29.6, Icon: Baby },
  { label: "Perempuan dewasa", count: 11301, percentage: 15.2, Icon: UserRound },
  { label: "Lansia", count: 5405, percentage: 7.3, Icon: UsersRound },
];
const totalIdentified = victims.reduce((sum, { count }) => sum + count, 0);
const totalPercentage = victims.reduce((sum, { percentage }) => sum + percentage, 0);
const numberFormat = new Intl.NumberFormat("id-ID");
const panel = "rounded-2xl border border-white/10 bg-[#17100D] p-4 sm:p-6";
const heading = "flex items-baseline gap-2 font-geom text-2xl font-bold leading-tight text-[#F7F1EB] sm:text-[28px]";
const icon = "size-5 shrink-0 self-center text-[#F45B1A]";
const sourceLink = "break-words text-[#F45B1A] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F45B1A]";

function Citation({ number, id }: { number: number; id: string }) {
  return (
    <sup className="ml-1">
      <a id={id} href={`#sumber-${number}`} className={`scroll-mt-32 ${sourceLink}`} aria-label={`Sumber ${number}`}>[{number}]</a>
    </sup>
  );
}

function VictimBreakdown() {
  return (
    <>
      <ul className="grid gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4" aria-label="Rincian korban teridentifikasi">
        {victims.map(({ label, count, percentage, Icon }) => (
          <li key={label} className={`${panel} min-w-0 space-y-2 text-sm`}>
            <Icon className={icon} strokeWidth={1.75} aria-hidden="true" focusable="false" />
            <p className="font-medium text-[#F7F1EB]">{label}</p>
            <p className="font-geom text-2xl font-semibold tabular-nums text-[#F7F1EB]">{numberFormat.format(count)}</p>
            <p className="border-t border-white/10 pt-2 tabular-nums text-[#D5CBC3]">{numberFormat.format(percentage)}%</p>
          </li>
        ))}
      </ul>
      <p className="text-sm text-[#D5CBC3]">
        Rincian persentase dihitung dari {numberFormat.format(totalIdentified)} korban yang sudah diidentifikasi per 7 Oktober 2026.{" "}
        <a href={sources[0].urls[0]} className={sourceLink}>Laporan OCHA</a>
      </p>
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#17100D] focus-visible:outline-2 focus-visible:outline-[#F45B1A]" role="region" aria-label="Tabel rincian korban teridentifikasi" tabIndex={0}>
        <table className="w-full text-left text-sm tabular-nums">
          <caption className="px-3 py-3 text-left text-[#D5CBC3]">Rincian {numberFormat.format(totalIdentified)} korban teridentifikasi per 7 Oktober 2026</caption>
          <thead className="bg-white/5 text-[#F7F1EB]">
            <tr><th scope="col" className="p-3">Kelompok korban teridentifikasi</th><th scope="col" className="p-3">Jumlah</th><th scope="col" className="p-3">Persentase</th></tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {victims.map(({ label, count, percentage }) => (
              <tr key={label}><th scope="row" className="p-3 font-medium">{label}</th><td className="p-3">{numberFormat.format(count)}</td><td className="p-3">{numberFormat.format(percentage)}%</td></tr>
            ))}
          </tbody>
          <tfoot className="border-t border-white/10 text-[#F7F1EB]">
            <tr><th scope="row" className="p-3">Total</th><td className="p-3">{numberFormat.format(totalIdentified)}</td><td className="p-3">{Math.round(totalPercentage)}%</td></tr>
          </tfoot>
        </table>
      </div>
    </>
  );
}

export function ArticleGazaSynopsis() {
  return (
    <section id="sinopsis" className="max-w-[72ch] scroll-mt-32 border-l-2 border-[#F45B1A] pl-5 text-lg leading-relaxed text-[#F7F1EB] sm:text-xl">
      <h2 className="mb-3 font-geom text-sm font-bold uppercase tracking-wider text-[#F45B1A]">Sinopsis</h2>
      <p>Kabar dari Gaza sering lewat di layar kita. Di Tanah Papua, ada juga warga yang harus meninggalkan rumah karena konflik. Dua tempat ini punya sejarah yang berbeda, tapi keduanya bikin saya kepikiran. <strong>Kenapa kita bisa tahu ada orang yang butuh pertolongan, tapi tetap merasa itu urusan orang lain?</strong> Buat saya, salah satu akarnya ada pada sekat yang membatasi cara kita peduli. Lewat hadis tentang satu tubuh, sejarah Gaza dan Al-Aqsa, serta analogi kolam berlumpur, saya ingin membahas gimana kepedulian bisa berubah jadi perlindungan yang nyata. <Citation number={1} id="rujukan-1-1" /><Citation number={2} id="rujukan-2-1" /></p>
    </section>
  );
}

export function ArticleGazaOpening() {
  return (
    <div className="mb-10 space-y-6 text-base leading-relaxed text-[#D5CBC3] sm:text-lg">

      <section id="pertanyaan-besar" className={`scroll-mt-32 space-y-3 ${panel}`}>
        <h2 className="flex items-center gap-2 font-geom text-lg font-bold text-[#F45B1A]">
          <CircleHelp className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" focusable="false" />
          <span>Pertanyaan Besar</span>
        </h2>
        <blockquote className="text-lg font-bold leading-relaxed text-[#F7F1EB] sm:text-xl">Kalau kita mengaku satu tubuh, kenapa penderitaan saudara kita terasa jauh begitu paspornya berbeda?</blockquote>
      </section>

      <section id="data-korban" className={`scroll-mt-32 space-y-4`}>
        <h2 className={heading}><ClipboardList className={icon} strokeWidth={1.75} aria-hidden="true" focusable="false" /><span>Satu Angka yang Bikin Saya Berhenti Scroll</span></h2>
        <div className="grid items-center gap-4 rounded-2xl border border-white/10 bg-[#17100D] p-4 sm:grid-cols-[auto_1fr] sm:p-6">
          <p className="font-geom text-[clamp(2.5rem,9vw,5rem)] font-bold leading-none tabular-nums text-[#F7F1EB]">74.710 orang.</p>
          <p className="border-l-2 border-[#F45B1A]/60 pl-4 text-[#D5CBC3]">Warga Palestina dilaporkan tewas di Jalur Gaza per 18 November 2026.</p>
        </div>
        <p>Itu jumlah warga Palestina yang dilaporkan tewas di Jalur Gaza per <strong>18 November 2026</strong>, menurut laporan OCHA yang mengutip data Kementerian Kesehatan di Gaza. Di layar HP, angka segitu cuma makan satu baris. Buat keluarga yang kehilangan seseorang, satu nama saja sudah cukup untuk mengubah hidup mereka. <Citation number={1} id="rujukan-1-2" /></p>
        <p>Laporan yang sama memuat rincian <strong>74.237 korban tewas yang sudah teridentifikasi per 7 Oktober 2026</strong>. Persentase di bawah dihitung dari kelompok yang sudah teridentifikasi itu. <Citation number={1} id="rujukan-1-3" /></p>
        <VictimBreakdown />
        <p>Hampir tiga dari setiap sepuluh korban yang sudah teridentifikasi adalah anak-anak. Kita bisa membaca angka itu, merasa sedih, lalu lanjut ke unggahan berikutnya. Keluarga mereka masih harus bangun besok dan menjalani hari dengan satu tempat duduk yang kosong. Itu yang saya ingin ingat setiap kali membaca kabar dari Gaza. <Citation number={1} id="rujukan-1-4" /></p>
      </section>

    </div>
  );
}

export default function ArticleMenolakLupaGaza() {
  return (
    <div className="max-w-[72ch] space-y-10 text-base leading-relaxed text-[#D5CBC3] sm:text-lg">
      <section id="satu-tubuh" className={`scroll-mt-32 space-y-4`}>
        <h2 className={heading}><span>Kalau Mata Sakit, Tangan Langsung Bergerak</span></h2>
        <blockquote className={`${panel} border-l-2 border-l-[#F45B1A] text-[#F7F1EB]`}>Rasulullah ﷺ mengumpamakan orang-orang beriman seperti <strong>satu tubuh</strong> dalam kasih sayang dan kepedulian. Kalau satu bagian sakit, seluruh tubuh ikut merasakannya. Gampangnya, kalau mata kemasukan debu, tangan langsung bergerak buat membantu. Tangan nggak perlu menunggu sampai dirinya ikut sakit. <Citation number={3} id="rujukan-3-1" /></blockquote>
        <p>Saya jadi kepikiran. Kalau kabar dari Gaza bikin kita sedih, apa yang terjadi setelah itu? Kita mungkin bisa berbagi kabar yang sudah diperiksa atau ikut membantu sesuai kemampuan. Yang punya jabatan dan wewenang bisa mengambil keputusan yang dampaknya lebih jauh. <strong>Masing-masing punya cara untuk bergerak, sesuai kemampuan dan tanggung jawabnya.</strong></p>
      </section>

      <section id="papua" className={`scroll-mt-32 space-y-4`}>
        <h2 className={heading}><MapPin className={icon} strokeWidth={1.75} aria-hidden="true" focusable="false" /><span>Kenapa Kita Gampang Merasa Ini Bukan Urusan Kita?</span></h2>
        <p>Kabar dari Palestina sering lewat di layar kita. Kita tahu ada warga yang harus mencari tempat aman. Kita tahu mereka butuh makanan, obat, dan perlindungan. Tapi setelah beberapa kali baca kabar yang sama, gampang banget buat berpikir, <em>“Sedih sih, tapi itu jauh. Apa hubungannya sama hidup gue?”</em></p>
        <p>Menurut saya, <strong>di situlah salah satu akar masalahnya. Kita terbiasa peduli sampai batas yang terasa dekat.</strong> Kalau yang kena musibah orang sekampung, kita lebih cepat bergerak. Kalau orangnya beda negara, kita lebih gampang menunggu orang lain yang turun tangan. Padahal, kita hidup di bumi yang sama. Buat saya sebagai seorang Muslim, ada juga ikatan yang bikin kabar itu terasa dekat, yaitu persaudaraan seiman.</p>
        <p>Kalau ada yang tanya, <strong>“Terus Papua gimana?”</strong> saya juga ingin dengar cerita warga Papua. Human Rights Monitor melaporkan pengungsian baru akibat konflik di beberapa wilayah Tanah Papua, termasuk Paniai dan Puncak, pada November 2026. Komnas Perempuan juga menyoroti kekerasan dan kebutuhan memenuhi hak para korban. Apa yang mereka alami? Apa yang mereka butuhkan? Pertanyaan itu tetap layak dibahas ketika berita tentang Gaza sedang ramai. <Citation number={2} id="rujukan-2-2" /><Citation number={4} id="rujukan-4-1" /></p>
        <p>Dalam <em>Nizhamul Islam</em>, Taqiyuddin an-Nabhani mengkritik gagasan bahwa kesamaan wilayah atau kebangsaan harus menjadi ikatan tertinggi. Buat saya, kedekatan dengan orang yang tinggal di negeri sendiri bisa jadi titik awal buat memahami orang yang tinggal jauh. Warga Papua dan warga Palestina sama-sama punya cerita yang layak didengar, dengan sejarah dan persoalan masing-masing. <Citation number={5} id="rujukan-5-1" /></p>
        <h3 id="bergerak-bersama" className="scroll-mt-32 font-geom text-xl font-bold text-[#F7F1EB]">Sekatnya Kelihatan Saat Kita Perlu Bergerak Bareng</h3>
        <p>Ada yang bisa mengirim bantuan. Ada pemerintah yang punya jalur diplomasi. Ada juga orang yang bisa memperjuangkan perlindungan warga. Tapi kalau masing-masing berhenti di batas urusannya sendiri, siapa yang menyatukan semua upaya itu?</p>
        <p><strong>Cara kita mengatur kehidupan bersama sekarang sering membuat umat Islam bergerak sendiri-sendiri.</strong> Kita bisa sama-sama sedih melihat kabar dari Gaza, tapi tetap sulit sepakat tentang apa yang harus dilakukan bersama. Di situlah saya melihat dampak sekat tadi. Ia memengaruhi cara kita melihat saudara sendiri dan cara kita mengambil keputusan saat mereka butuh bantuan.</p>
        <p>Saya juga kepikiran soal ini. Kalau umat Islam bisa lebih kompak, berunding bersama, dan memakai pengaruhnya untuk melindungi orang yang sedang ditindas, posisi tawarnya bisa berubah. <strong>Menurut saya, kemungkinan itu bisa membuat pihak yang diuntungkan oleh keadaan sekarang merasa terusik.</strong> Dan ketika saya bicara soal kejayaan, yang saya bayangkan adalah kemampuan untuk menjaga orang yang rentan dan membuat keputusan bersama yang ada hasilnya.</p>
      </section>

      <section id="al-aqsa" className={`scroll-mt-32 space-y-4`}>
        <h2 className={heading}><span>Gaza dan Yerusalem Punya Cerita Masing-Masing</span></h2>
        <h3 id="al-aqsa-kisah" className="scroll-mt-32 font-geom text-xl font-bold text-[#F7F1EB]">Al-Aqsa dan Kisah Isra Mikraj</h3>
        <p>Banyak dari kita kenal <strong>Masjid Al-Aqsa</strong> dari cerita Isra Mikraj. Dalam Surah Al-Isra ayat 1, perjalanan malam Rasulullah ﷺ disebut bermula dari <strong>Masjidil Haram</strong> dan menuju <strong>Masjid Al-Aqsa</strong>. Al-Aqsa berada di Yerusalem. Dalam riwayat Sahih Muslim, beliau salat dua rakaat di sana sebelum melanjutkan Mikraj, yaitu perjalanan naik ke langit. <Citation number={6} id="rujukan-6-1" /></p>
        <p>Makanya, ketika nama Al-Aqsa muncul di berita, banyak dari kita langsung ingat cerita yang sudah didengar sejak kecil. Ustaz Felix Siauw juga membahas Baitul Maqdis dan krisis Palestina dari sudut pandang dakwah dalam seri <em>Sejarah Baitul Maqdis</em>. <Citation number={7} id="rujukan-7-1" /></p>
      </section>

      <section id="salahuddin" className={`scroll-mt-32 space-y-4`}>
        <h3 className="font-geom text-xl font-bold text-[#F7F1EB]"><History className={icon} strokeWidth={1.75} aria-hidden="true" focusable="false" />Gaza pada Masa Salahuddin al-Ayyubi</h3>
        <ol aria-label="Kronologi Gaza dan Yerusalem pada masa Salahuddin" className="grid gap-4 sm:grid-cols-2">
          <li className="min-w-0 border-l border-[#F45B1A]/45 pl-4 sm:border-l-0 sm:border-t sm:pl-0 sm:pt-4">
            <span className="font-geom font-semibold tabular-nums text-[#F45B1A]">1187</span>
            <p className="mt-2"><strong>Gaza dan Yerusalem adalah dua kota berbeda.</strong> Keduanya punya kisah pada masa Salahuddin al-Ayyubi. Setelah menang di Hattin pada <strong>1187</strong>, Salahuddin bergerak ke barat daya Palestina. Menurut sejarawan Reuven Amitai, Gaza sempat bertahan sebelum menyerah pada September tahun itu. Pada tahun yang sama, Salahuddin juga merebut Yerusalem. <Citation number={8} id="rujukan-8-1" /></p>
          </li>
          <li className="min-w-0 border-l border-[#F45B1A]/45 pl-4 sm:border-l-0 sm:border-t sm:pl-0 sm:pt-4">
            <span className="font-geom font-semibold tabular-nums text-[#F45B1A]">1192</span>
            <p className="mt-2">Gaza kembali diperebutkan dalam Perang Salib Ketiga. Pada <strong>1192</strong>, Salahuddin dan Richard mencapai perjanjian damai yang membuat Gaza berada di luar kendali pasukan Salib. Bagian perundingan ini menarik buat saya. Kita gampang ingat nama tokoh dan tahun kemenangannya. Padahal, keputusan setelah pertempuran juga ikut menentukan bagaimana orang-orang di wilayah itu bisa melanjutkan hidup. <Citation number={8} id="rujukan-8-2" /></p>
          </li>
        </ol>
      </section>

      <section id="perlindungan-umat" className={`scroll-mt-32 space-y-4`}>
        <h2 className={heading}><ShieldCheck className={icon} strokeWidth={1.75} aria-hidden="true" focusable="false" /><span>Warga Gaza Butuh Bantuan dan Perlindungan</span></h2>
        <p>Orang yang terluka butuh obat dan perawatan. Keluarga yang mengungsi butuh makanan, air bersih, dan tempat buat tidur. Tapi coba bayangin kamu sudah pergi dari rumah untuk mencari aman, lalu tempat yang kamu datangi juga terkena serangan. OCHA mendokumentasikan serangan di kawasan berpenduduk di Gaza dengan korban termasuk warga yang sudah mengungsi. <Citation number={9} id="rujukan-9-1" /></p>
        <p>Buat saya, apa yang dialami umat Islam di Gaza adalah <strong>penindasan</strong>. Bantuan harus tetap sampai. Pada saat yang sama, warga juga perlu perlindungan supaya mereka bisa berobat, mencari tempat aman, dan menjalani hari tanpa terus berpindah.</p>
        <p>Di sini pemerintah yang punya wewenang perlu bertindak. Jalur diplomasi perlu dipakai untuk mendorong penghentian serangan dan membuka akses bantuan. Kalau pasukan dilibatkan dengan mandat yang sah, tugas perlindungannya harus dinilai dari apa yang dialami warga. <strong>Apakah keluarga bisa sampai ke tempat aman? Apakah tenaga medis bisa bekerja? Apakah bantuan sampai ke orang yang membutuhkannya?</strong></p>
      </section>

      <section id="kebijakan-negara-besar" className={`scroll-mt-32 space-y-4`}>
        <h2 className={heading}><span>Ibarat Kolam Penuh Lumpur</span></h2>
        <div className={`${panel} space-y-4 border-l-2 border-l-[#F45B1A]`}>
          <p>Bayangin ada orang kesulitan di tengah <strong>kolam penuh lumpur</strong>. Satu orang turun buat menolong, tapi kakinya susah bergerak. Orang kedua datang dari sisi lain. Dia juga kesulitan. Di pinggir kolam, ada yang bawa tali, ada yang siap membantu, tapi semua jalan sendiri-sendiri.</p>
          <p>Orang di tengah tetap harus ditolong saat itu juga. Setelahnya, <strong>lumpur yang bikin semua orang susah bergerak juga perlu dikuras.</strong> Kalau dibiarkan, orang berikutnya akan kesulitan di tempat yang sama.</p>
          <p>Buat saya, lumpurnya adalah cara berpikir dan aturan yang bikin kita berhenti di kalimat, <em>“Itu bukan urusan kita.”</em> Mengurasnya berarti belajar melihat satu masalah sebagai tanggung jawab bersama, lalu memastikan ada pihak yang bisa mengambil keputusan ketika warga perlu perlindungan.</p>
        </div>
      </section>

      <section id="tindakan-nyata" className="scroll-mt-32 space-y-4">
        <h2 className={heading}>Dari Satu Tubuh ke Tindakan Nyata</h2>
        <p>Dalam analogi tadi, <strong>air jernih</strong> menggambarkan tatanan yang, menurut keyakinan saya, perlu berlandaskan <strong>Al-Qur’an dan As-Sunnah</strong>. Di situlah saya sampai pada gagasan <strong>khilafah</strong>, yaitu kepemimpinan bersama umat Islam.</p>
        <p>Saya mendukung gagasan ini karena ingin umat Islam di berbagai penjuru dunia punya pihak yang bisa diandalkan saat mereka ditindas. Buat saya, kepemimpinan bersama harus terlihat dari tindakannya. Siapa yang mengoordinasikan bantuan? Siapa yang membawa kepentingan warga ke meja perundingan? Siapa yang bertanggung jawab kalau perlindungan gagal? Keadilan itu juga harus bisa dirasakan warga yang berbeda agama.</p>
        <p>Kita sering dengar bahwa umat ini seperti satu tubuh. Kalau yang terluka ada di Gaza, saya ingin persaudaraan itu terasa dalam sesuatu yang bisa dipakai orang hari ini. <strong>Jalur yang bisa dilalui petugas medis, tempat aman yang bisa dituju keluarga, dan bantuan yang benar-benar sampai.</strong></p>
      </section>

      <section id="penutup" className={`scroll-mt-32 space-y-4`}>
        <h2 className={heading}><span>Penutup</span></h2>
        <p>Kalau besok ada angka baru dari Gaza, saya nggak mau cuma bilang, “Oh, nambah,” lalu pindah ke video berikutnya. Kalau ada kabar dari Papua, saya juga ingin mendengarkan warganya meski beritanya nggak sedang ramai.</p>
        <p>Kita bisa mulai dengan memeriksa kabar sebelum membagikannya, membantu sesuai kemampuan, dan terus bertanya apa yang sudah dilakukan pihak yang punya wewenang. <strong>Buat saya, menolak lupa berarti tetap bertanya setelah berita lewat. Siapa yang masih menunggu bantuan, dan siapa yang bisa bertindak sekarang?</strong></p>
      </section>

      <section id="sumber" className={`scroll-mt-32 ${panel}`}>
        <h2 className={heading}><BookOpen className={icon} strokeWidth={1.75} aria-hidden="true" focusable="false" /><span>Sumber</span></h2>
        <ol className="mt-3 divide-y divide-white/10">
          {sources.map(({ title, urls, additionalTitles, returnCount }, index) => (
            <li id={`sumber-${index + 1}`} tabIndex={-1} key={title} className="scroll-mt-32 space-y-2 py-4 text-sm">
              <p><span className="mr-2 font-semibold text-[#F7F1EB]">{index + 1}.</span><a href={urls[0]} className={sourceLink}>{title} <ExternalLink className="inline size-4" strokeWidth={1.75} aria-hidden="true" focusable="false" /></a></p>
              {additionalTitles.map((label, linkIndex) => (
                <p key={label}><a className={sourceLink} href={urls[linkIndex + 1]}>{label}</a></p>
              ))}
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {Array.from({ length: returnCount }, (_, backlink) => (
                  <a className={sourceLink} key={backlink} href={`#rujukan-${index + 1}-${backlink + 1}`}>Kembali ke kutipan{ returnCount > 1 ? ` ${backlink + 1}` : ""}</a>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

const sources = [
  {
    "title": "OCHA — Reported Impact Snapshot: Gaza Strip, 18 November 2026",
    "urls": [
      "https://www.ochaopt.org/sites/default/files/Gaza_Reported_Impact_Snapshot_18_November_2026.pdf"
    ],
    "additionalTitles": [],
    "returnCount": 4
  },
  {
    "title": "Human Rights Monitor — Pembaruan Pengungsi Internal di Tanah Papua, November 2026",
    "urls": [
      "https://humanrightsmonitor.org/id/laporan/pembaruan-pengungsi-internal-idp-november-2026-operasi-keamanan-dan-penempatan-pasukan-baru-memicu-gelombang-pengungsian-baru-di-seluruh-papua-barat/"
    ],
    "additionalTitles": [],
    "returnCount": 2
  },
  {
    "title": "Sahih Muslim 2586a — Hadis perumpamaan satu tubuh",
    "urls": [
      "https://sunnah.com/muslim:2586a"
    ],
    "additionalTitles": [],
    "returnCount": 1
  },
  {
    "title": "Komnas Perempuan — Respons atas 25 Tahun Otonomi Khusus Papua",
    "urls": [
      "https://komnasperempuan.go.id/siaran-pers-detail/siaran-pers-komnas-perempuan-merespons-25-tahun-otonomi-khusus-papua"
    ],
    "additionalTitles": [],
    "returnCount": 1
  },
  {
    "title": "Taqiyuddin an-Nabhani — Nizhamul Islam",
    "urls": [
      "https://systemofislam.com/pdf/khilafah/system_of_islam_nidham_islam_taqiuddin_nabhani.pdf"
    ],
    "additionalTitles": [],
    "returnCount": 1
  },
  {
    "title": "Surah Al-Isra ayat 1",
    "urls": [
      "https://quran.com/al-isra/1",
      "https://sunnah.com/muslim:162a"
    ],
    "additionalTitles": [
      "Sahih Muslim 162a — Riwayat Isra Mikraj"
    ],
    "returnCount": 1
  },
  {
    "title": "Felix Siauw — Sejarah Baitul Maqdis, Akar Krisis Palestina",
    "urls": [
      "https://www.youtube.com/watch?v=Gl2uR-FfDes",
      "https://www.youtube.com/watch?v=Urc7hXeIKlk"
    ],
    "additionalTitles": [
      "Solusi Krisis Palestina"
    ],
    "returnCount": 1
  },
  {
    "title": "Reuven Amitai — Gaza in the Frankish and Ayyubid Periods",
    "urls": [
      "https://openscholar.huji.ac.il/sites/default/files/reuven/files/amitai-gaza_in_the_frankish_and_ayyubid_periods.pdf",
      "https://www.tandfonline.com/doi/full/10.1080/14765276.2024.2360549"
    ],
    "additionalTitles": [
      "The Changing Reputation of Saladin in the Latin West"
    ],
    "returnCount": 2
  },
  {
    "title": "OCHA — Humanitarian Situation Report, 13 November 2026",
    "urls": [
      "https://www.ochaopt.org/content/humanitarian-situation-report-13-november-2026"
    ],
    "additionalTitles": [],
    "returnCount": 1
  }
];
