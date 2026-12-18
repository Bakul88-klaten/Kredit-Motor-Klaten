import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const BASE = 'https://kreditmotorklaten.biz.id';
const URL_PAGE = `${BASE}/tukar-tambah-motor-baru-klaten`;
const WA = 'https://wa.me/628131556592?text=Halo%20Rio%2C%20saya%20mau%20tukar%20tambah%20motor%20lama%20saya%20dengan%20motor%20baru%20di%20Klaten';

export const metadata: Metadata = {
  title: 'Tukar Tambah Motor Baru Klaten | Motor Lama Jadi DP atau Tukar Tambah Cash',
  description:
    'Tukar tambah motor lama Yamaha, Honda, Suzuki dengan motor baru di Klaten. Motor lama bisa jadi uang muka kredit atau tukar tambah cash. Proses di rumah atau dealer. Konsultasi gratis dengan Rio.',
  keywords:
    'tukar tambah motor klaten, tukar tambah motor baru klaten, tukar tambah motor bekas klaten, trade in motor klaten, motor lama jadi dp kredit motor, tukar tambah cash motor klaten, tukar tambah motor yamaha honda suzuki',
  authors: [{ name: 'Rio - Kredit Motor Klaten' }],
  alternates: { canonical: URL_PAGE },
  openGraph: {
    title: 'Tukar Tambah Motor Baru Klaten | Motor Lama Jadi DP',
    description:
      'Motor lama Yamaha, Honda, atau Suzuki bisa jadi uang muka kredit motor baru, atau tukar tambah cash. Proses di rumah atau di dealer.',
    type: 'article',
    locale: 'id_ID',
    siteName: 'Kredit Motor Klaten',
    url: URL_PAGE,
  },
};

const faqs = [
  {
    q: 'Apa itu tukar tambah motor baru?',
    a: 'Tukar tambah adalah skema menyerahkan motor lama Anda untuk ditukar dengan motor baru. Nilai motor lama dihitung, lalu dipakai sebagai uang muka (DP) kredit motor baru, atau dikurangkan dari harga motor baru jika Anda memilih tukar tambah cash.',
  },
  {
    q: 'Motor lama merek apa saja yang bisa ditukar tambah?',
    a: 'Motor lama bermerek Yamaha, Honda, dan Suzuki bisa diajukan tukar tambah. Kelayakan akhir tetap ditentukan dari hasil pengecekan unit dan kelengkapan surat-suratnya.',
  },
  {
    q: 'Surat apa saja yang harus lengkap?',
    a: 'Secara umum disiapkan BPKB, STNK, dan KTP pemilik yang sesuai dengan nama di BPKB. Pastikan juga pajak kendaraan diketahui statusnya. Motor tanpa surat lengkap tidak bisa diproses tukar tambah. Daftar final dapat berbeda mengikuti kebijakan dealer dan leasing, jadi sebaiknya konfirmasi dulu via WhatsApp.',
  },
  {
    q: 'Berapa batas usia motor lama yang bisa ditukar tambah?',
    a: 'Batas usia kendaraan menyesuaikan jenis motornya. Tipe yang masih banyak diminati pasar umumnya lebih mudah diterima dibanding tipe yang sudah jarang dicari. Kirimkan tipe dan tahun motor Anda ke Rio, nanti dicek apakah masih memenuhi syarat.',
  },
  {
    q: 'Bagaimana nilai motor lama saya ditentukan?',
    a: 'Nilai ditentukan dari tipe dan tahun motor, kondisi mesin dan bodi, kelengkapan surat, status pajak, serta harga pasar motor bekas saat itu. Karena itu angka pastinya baru bisa diberikan setelah motor dicek langsung atau dilihat dari foto dan data lengkapnya.',
  },
  {
    q: 'Pengecekan motor dilakukan di mana?',
    a: 'Anda bisa memilih proses di rumah, sehingga motor dicek di lokasi Anda, atau datang langsung ke dealer. Keduanya bisa dilakukan untuk wilayah Klaten dan sekitarnya.',
  },
  {
    q: 'Apa bedanya motor lama jadi DP dengan tukar tambah cash?',
    a: 'Pada skema motor lama jadi DP, nilai motor lama menjadi uang muka dan sisanya dicicil lewat kredit motor baru. Pada tukar tambah cash, nilai motor lama dikurangkan dari harga motor baru dan sisanya dibayar tunai.',
  },
  {
    q: 'Apakah konsultasinya berbayar?',
    a: 'Tidak. Konsultasi dan penjelasan skema tukar tambah gratis dan tanpa kewajiban. Anda baru memutuskan setelah tahu perkiraan nilai motor lama dan simulasi angsurannya.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${BASE}/` },
        { '@type': 'ListItem', position: 2, name: 'Tukar Tambah Motor Baru Klaten', item: URL_PAGE },
      ],
    },
    {
      '@type': 'Service',
      name: 'Tukar Tambah Motor Baru Klaten',
      serviceType: 'Tukar tambah motor bekas dengan motor baru',
      description:
        'Layanan tukar tambah motor lama Yamaha, Honda, dan Suzuki dengan motor baru di Klaten. Motor lama dapat menjadi uang muka kredit motor baru atau tukar tambah cash.',
      areaServed: ['Klaten', 'Delanggu', 'Prambanan', 'Ceper', 'Juwiring'],
      url: URL_PAGE,
      provider: {
        '@type': 'AutoDealer',
        name: 'Kredit Motor Klaten – Rio',
        url: BASE,
        telephone: '+62813-1556-592',
        address: { '@type': 'PostalAddress', addressLocality: 'Klaten', addressRegion: 'Jawa Tengah', addressCountry: 'ID' },
      },
    },
    {
      '@type': 'Article',
      headline: 'Tukar Tambah Motor Baru Klaten',
      description: 'Panduan tukar tambah motor lama dengan motor baru di Klaten: skema, syarat, proses, dan faktor penentu nilai.',
      inLanguage: 'id-ID',
      mainEntityOfPage: URL_PAGE,
      dateModified: '2026-12-16',
      author: { '@type': 'Person', name: 'Rio', jobTitle: 'Sales Executive Motor', worksFor: { '@type': 'Organization', name: 'Kredit Motor Klaten', url: BASE } },
      publisher: { '@type': 'Organization', name: 'Kredit Motor Klaten', url: BASE },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function TukarTambahPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <article className="articleWrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link> › <span aria-current="page">Tukar Tambah Motor Baru Klaten</span>
          </nav>
          <div className="articleTag">Tukar Tambah</div>
          <h1 className="articleTitle">Tukar Tambah Motor Baru Klaten</h1>
          <div className="articleMeta">Ditulis oleh Rio · Kredit Motor Klaten · Diperbarui Desember 2026</div>

          <div className="articleBody">
            <p>
              Ingin ganti motor tapi motor lama masih ada di rumah? Anda tidak perlu menjualnya sendiri dulu. Lewat <strong>tukar tambah motor baru di Klaten</strong>, motor lama Anda bisa langsung dihitung nilainya dan dipakai untuk membeli motor baru. Pilihannya dua: <strong>motor lama menjadi uang muka (DP) kredit motor baru</strong>, atau <strong>tukar tambah cash</strong>.
            </p>

            <div className="highlight">
              🔄 <strong>Inti layanan ini:</strong> motor bekas Anda ditukar menjadi motor baru. Prosesnya bisa dilakukan di rumah Anda atau langsung di dealer.
            </div>

            <h2>Dua Skema Tukar Tambah</h2>
            <h3>1. Motor Lama Jadi DP Kredit Motor Baru</h3>
            <p>
              Nilai motor lama dihitung, lalu dipakai sebagai uang muka. Sisa harga motor baru dicicil lewat kredit dengan tenor yang Anda pilih. Skema ini cocok jika Anda ingin ganti motor tanpa menyiapkan uang muka tunai dalam jumlah besar.
            </p>
            <h3>2. Tukar Tambah Cash</h3>
            <p>
              Nilai motor lama dikurangkan dari harga motor baru, dan selisihnya dibayar tunai. Cocok jika Anda tidak ingin ada cicilan bulanan.
            </p>

            <h2>Motor Lama yang Bisa Ditukar Tambah</h2>
            <p>
              Kami menerima tukar tambah motor lama bermerek <strong>Yamaha, Honda, dan Suzuki</strong>, baik matic, bebek, maupun sport. Motor lama Anda bisa ditukar dengan motor baru pilihan Anda, sesuai kebutuhan dan anggaran.
            </p>

            <h2>Syarat Motor yang Bisa Ditukar Tambah</h2>
            <ul>
              <li><strong>Surat-surat lengkap:</strong> BPKB dan STNK asli, serta KTP pemilik yang sesuai dengan nama di BPKB.</li>
              <li><strong>Usia kendaraan menyesuaikan jenis motor:</strong> tiap tipe punya batas kelayakan berbeda, jadi cukup kirim tipe dan tahun motor Anda untuk dicek.</li>
              <li><strong>Status pajak jelas:</strong> beri tahu kondisi pajak terakhir agar perhitungan nilai lebih akurat.</li>
              <li><strong>Kondisi unit sesuai data:</strong> motor dicek langsung sebelum nilai tukar disepakati.</li>
            </ul>
            <p>
              <em>Catatan:</em> daftar dokumen di atas adalah yang umum diminta. Ketentuan final bisa berbeda mengikuti kebijakan dealer dan leasing, sehingga lebih aman dikonfirmasi dulu lewat WhatsApp.
            </p>

            <h2>Proses Tukar Tambah, Langkah demi Langkah</h2>
            <ol>
              <li><strong>Konsultasi.</strong> Hubungi Rio via WhatsApp, sebutkan tipe, tahun, dan kondisi motor lama serta motor baru yang Anda inginkan.</li>
              <li><strong>Pengecekan unit.</strong> Motor dicek di rumah Anda atau di dealer, termasuk mesin, bodi, dan kelengkapan surat.</li>
              <li><strong>Penentuan nilai.</strong> Nilai motor lama disampaikan kepada Anda sebelum ada keputusan apa pun.</li>
              <li><strong>Pilih skema.</strong> Jadikan nilai itu DP kredit motor baru, atau pilih tukar tambah cash.</li>
              <li><strong>Pengajuan dan serah terima.</strong> Jika memilih kredit, berkas diajukan ke leasing. Setelah disetujui, motor baru diserahkan dan motor lama diproses.</li>
            </ol>

            <h2>Apa yang Menentukan Nilai Motor Lama Anda?</h2>
            <p>Tidak ada angka tetap untuk semua motor. Nilai tukar dipengaruhi hal-hal berikut:</p>
            <ul>
              <li>Tipe dan tahun pembuatan motor</li>
              <li>Kondisi mesin, kaki-kaki, dan bodi</li>
              <li>Kelengkapan serta keaslian surat-surat</li>
              <li>Status pajak kendaraan</li>
              <li>Harga pasar motor bekas pada saat penilaian</li>
            </ul>
            <p>
              Karena itu Rio tidak menjanjikan angka sebelum unit dicek. Anda akan mendapat penjelasan dasar penilaiannya, sehingga bisa membandingkannya dengan tawaran lain.
            </p>

            <h2>Mengapa Tukar Tambah Lewat Rio?</h2>
            <p>
              Saya Rio, sales motor yang melayani pembeli di Klaten dan sekitarnya. Saya menangani kredit motor Honda dan Yamaha, dan tukar tambah adalah pilihan yang paling sering ditanyakan pembeli yang ingin ganti motor tanpa repot menjual unit lama. Prinsip saya sederhana: jelaskan skemanya apa adanya, sebutkan syarat di awal, dan biarkan Anda memutuskan setelah semuanya jelas.
            </p>
            <ul>
              <li>Konsultasi gratis dan tanpa kewajiban</li>
              <li>Pengecekan bisa di rumah Anda atau di dealer</li>
              <li>Pilihan skema: motor lama jadi DP atau tukar tambah cash</li>
              <li>Pendampingan pengajuan kredit sampai motor baru diserahkan</li>
            </ul>

            <h2>Pertanyaan yang Sering Diajukan</h2>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}

            <h2>Baca Juga</h2>
            <ul>
              <li><Link href="/#kalkulator">Hitung simulasi angsuran kredit motor</Link></li>
              <li><Link href="/artikel/cara-kredit-motor-tidak-ditolak">7 cara mengajukan kredit motor agar tidak ditolak</Link></li>
              <li><Link href="/daftar-harga-motor-yamaha-klaten">Daftar harga motor Yamaha Klaten</Link></li>
              <li><Link href="/daftar-harga-motor-honda-klaten">Daftar harga motor Honda Klaten</Link></li>
              <li><Link href="/yamaha">Kredit motor Yamaha Klaten</Link></li>
              <li><Link href="/">Kredit motor Honda Klaten</Link></li>
            </ul>
          </div>

          <a href={WA} target="_blank" rel="noopener noreferrer" className="articleCta">
            <strong>💬 Tanya Nilai Tukar Motor Lama Anda</strong>
            Kirim tipe, tahun, dan foto motor Anda. Konsultasi gratis dengan Rio!
          </a>
        </article>
      </main>
      <Footer />
    </>
  );
}
