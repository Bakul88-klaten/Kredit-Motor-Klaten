import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HargaTable from '@/components/HargaTable';
import Faq from '@/components/Faq';
import { motors } from '@/data/motors';
import {
  BASE_URL, TANGGAL_HARGA, breadcrumbSchema, faqSchema, hitungAngsuran, jsonLdScript, rp, waLink, type FaqItem,
} from '@/lib/kredit';

const PATH = '/harga-honda-beat-klaten';
const URL_PAGE = `${BASE_URL}${PATH}/`;

const beat = motors.filter((m) => m.series === 'BeAT');
const genio = motors.filter((m) => m.series === 'Genio');
const beatSorted = [...beat].sort((a, b) => a.price - b.price);
const termurah = beatSorted[0];
const termahal = beatSorted[beatSorted.length - 1];
const genioMurah = [...genio].sort((a, b) => a.price - b.price)[0];
const selisih = genioMurah.price - termurah.price;

const DP_LIST = [10, 20, 30, 40];
const TENOR_LIST = [12, 24, 36, 48];

const c20_36 = hitungAngsuran(termurah.price, 20, 36);
const c20_24 = hitungAngsuran(termurah.price, 20, 24);

const description = `Harga Honda BeAT 2026 di Klaten per ${TANGGAL_HARGA}: BeAT Sporty CBS, ISS Deluxe, Smart Key, Street. Lengkap dengan simulasi DP dan angsuran per bulan.`;

export const metadata: Metadata = {
  title: 'Harga Honda BeAT 2026 di Klaten | Semua Varian, DP & Angsuran',
  description,
  keywords:
    'harga honda beat 2026 klaten, harga beat klaten, kredit honda beat klaten, angsuran beat klaten, dp beat klaten, harga beat sporty cbs, harga beat street, harga beat iss deluxe',
  authors: [{ name: 'Rio - Kredit Motor Klaten' }],
  alternates: { canonical: URL_PAGE },
  openGraph: {
    title: 'Harga Honda BeAT 2026 di Klaten | DP & Angsuran',
    description,
    type: 'article',
    locale: 'id_ID',
    siteName: 'Kredit Motor Klaten',
    url: URL_PAGE,
  },
};

const faqs: FaqItem[] = [
  {
    q: 'Berapa harga Honda BeAT 2026 di Klaten?',
    a: `Harga Honda BeAT di Klaten per ${TANGGAL_HARGA} mulai ${rp(termurah.price)} (${termurah.name}) sampai ${rp(termahal.price)} (${termahal.name}). Ada ${beat.length} varian: ${beat.map((m) => m.name).join(', ')}. Harga adalah harga OTR Klaten dan dapat berubah, jadi konfirmasi ke Rio sebelum memesan.`,
  },
  {
    q: 'Varian Honda BeAT mana yang paling murah?',
    a: `Varian termurah adalah ${termurah.name} dengan harga OTR Klaten ${rp(termurah.price)}.`,
  },
  {
    q: 'Berapa DP dan angsuran Honda BeAT?',
    a: `Contoh ${termurah.name} dengan DP 20% (${rp(c20_36.dp)}): estimasi angsuran sekitar ${rp(c20_24.angsuran)} per bulan untuk tenor 24 bulan, atau sekitar ${rp(c20_36.angsuran)} per bulan untuk tenor 36 bulan. DP bisa diatur mulai 10%. Angka ini estimasi, keputusan akhir ada pada leasing.`,
  },
  {
    q: 'Apa beda BeAT CBS, ISS, dan Smart Key?',
    a: 'Secara umum, CBS (Combi Brake System) membuat rem depan dan belakang bekerja bersamaan saat mengerem. ISS (Idling Stop System) mematikan mesin otomatis saat motor berhenti sebentar dan menyalakannya lagi saat gas ditarik. Smart Key adalah kunci pintar tanpa kunci konvensional. Fitur tiap varian bisa berbeda, tanyakan ke Rio untuk detail unit yang Anda incar.',
  },
  {
    q: 'Pilih Honda BeAT atau Genio?',
    a: `Harga Genio mulai ${rp(genioMurah.price)} (${genioMurah.name}), selisih sekitar ${rp(selisih)} dari BeAT termurah. Keduanya skuter matic yang sama-sama terjangkau, jadi pilihan terbaik bergantung pada selera tampilan dan kenyamanan saat dicoba. Kunjungi dealer atau minta Rio mengatur lihat unit.`,
  },
  {
    q: 'Apakah Honda BeAT cocok untuk ojol?',
    a: 'BeAT banyak dipilih karena harganya terjangkau dan ringan di kemacetan. Perbandingan lengkapnya dengan Vario, Scoopy, NMax, dan PCX ada di artikel rekomendasi motor ojol kami.',
  },
];

export default function Page() {
  const graph = [
    breadcrumbSchema([{ name: 'Beranda', path: '/' }, { name: 'Harga Honda BeAT Klaten', path: `${PATH}/` }]),
    {
      '@type': 'Article',
      headline: 'Harga Honda BeAT 2026 di Klaten',
      description,
      inLanguage: 'id-ID',
      mainEntityOfPage: URL_PAGE,
      dateModified: '2026-12-17',
      author: { '@type': 'Person', name: 'Rio', jobTitle: 'Sales Executive Motor', worksFor: { '@type': 'Organization', name: 'Kredit Motor Klaten', url: BASE_URL } },
      publisher: { '@type': 'Organization', name: 'Kredit Motor Klaten', url: BASE_URL },
    },
    faqSchema(faqs),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(graph)} />
      <Header />
      <main>
        <article className="articleWrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link> › <Link href="/daftar-harga-motor-honda-klaten">Daftar Harga Honda</Link> › <span aria-current="page">Harga Honda BeAT</span>
          </nav>
          <div className="articleTag">Harga Motor</div>
          <h1 className="articleTitle">Harga Honda BeAT 2026 di Klaten</h1>
          <div className="articleMeta">Ditulis oleh Rio · Kredit Motor Klaten · Harga diperbarui {TANGGAL_HARGA}</div>

          <div className="articleBody">
            <p>
              Honda BeAT adalah salah satu skuter matic yang paling sering ditanyakan pembeli di Klaten karena harganya terjangkau. Di halaman ini ada <strong>harga semua varian Honda BeAT di Klaten</strong>, contoh DP, dan angsuran per bulan, dihitung dengan rumus yang sama seperti <Link href="/#kalkulator">kalkulator angsuran</Link> kami.
            </p>

            <div className="highlight">
              🛵 <strong>Ringkasan:</strong> {beat.length} varian BeAT, mulai <strong>{rp(termurah.price)}</strong> ({termurah.name}) sampai <strong>{rp(termahal.price)}</strong> ({termahal.name}). Harga OTR Klaten.
            </div>

            <h2>Harga Semua Varian Honda BeAT di Klaten</h2>
            <HargaTable items={beat} brand="Honda" />
            <p><em>DP 20% hanyalah contoh. Harga dan angsuran adalah estimasi dan dapat berubah.</em></p>

            <h2>Simulasi Angsuran {termurah.name}</h2>
            <p>
              Tabel berikut menunjukkan estimasi angsuran per bulan untuk {termurah.name} ({rp(termurah.price)}) pada berbagai kombinasi DP dan tenor. Semakin besar DP dan semakin pendek tenor, semakin kecil total bunga yang dibayar.
            </p>
            <div className="hargaTableWrap">
              <table className="hargaTable">
                <thead>
                  <tr>
                    <th scope="col">DP</th>
                    {TENOR_LIST.map((t) => (<th key={t} scope="col">{t} bln</th>))}
                  </tr>
                </thead>
                <tbody>
                  {DP_LIST.map((dp) => {
                    const first = hitungAngsuran(termurah.price, dp, TENOR_LIST[0]);
                    return (
                      <tr key={dp}>
                        <th scope="row">{dp}% ({rp(first.dp)})</th>
                        {TENOR_LIST.map((t) => (
                          <td key={t}>{rp(hitungAngsuran(termurah.price, dp, t).angsuran)}</td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <h2>Mengenal Varian BeAT: CBS, ISS, dan Smart Key</h2>
            <ul>
              <li><strong>CBS (Combi Brake System):</strong> rem depan dan belakang bekerja bersamaan saat mengerem.</li>
              <li><strong>ISS (Idling Stop System):</strong> mesin mati otomatis saat motor berhenti sebentar, lalu menyala lagi saat gas ditarik.</li>
              <li><strong>Smart Key:</strong> kunci pintar tanpa kunci konvensional.</li>
            </ul>
            <p>Fitur tiap varian bisa berbeda. Untuk detail unit yang Anda incar, tanyakan langsung ke Rio.</p>

            <h2>BeAT atau Genio?</h2>
            <p>
              Genio dijual mulai {rp(genioMurah.price)} ({genioMurah.name}), selisih sekitar {rp(selisih)} dari BeAT termurah. Keduanya sama-sama skuter matic yang terjangkau, jadi pilihan terbaik tergantung selera tampilan dan kenyamanan saat dicoba. Lihat <Link href="/daftar-harga-motor-honda-klaten">daftar harga lengkap motor Honda</Link> untuk perbandingan dengan Scoopy, Vario, dan lainnya.
            </p>
            <HargaTable items={genio} brand="Honda" />

            <h2>Mau Tukar Tambah Motor Lama?</h2>
            <p>
              Punya motor lama yang ingin diganti BeAT baru? Motor lama Yamaha, Honda, atau Suzuki dengan surat lengkap bisa menjadi uang muka. Baca selengkapnya di <Link href="/tukar-tambah-motor-baru-klaten">halaman tukar tambah</Link>.
            </p>

            <h2>Pertanyaan yang Sering Diajukan</h2>
            <Faq items={faqs} />

            <h2>Baca Juga</h2>
            <ul>
              <li><Link href="/daftar-harga-motor-honda-klaten">Daftar harga motor Honda Klaten 2026</Link></li>
              <li><Link href="/artikel/motor-terbaik-ojol-klaten">Rekomendasi motor terbaik untuk ojol di Klaten</Link></li>
              <li><Link href="/artikel/cara-kredit-motor-tidak-ditolak">Cara mengajukan kredit motor agar tidak ditolak</Link></li>
            </ul>
          </div>

          <a href={waLink('Halo Rio, saya tertarik kredit Honda BeAT di Klaten. Mohon simulasi DP dan angsurannya')} target="_blank" rel="noopener noreferrer" className="articleCta">
            <strong>💬 Tanya Simulasi Kredit Honda BeAT</strong>
            Kirim DP dan tenor yang Anda inginkan. Konsultasi gratis dengan Rio!
          </a>
        </article>
      </main>
      <Footer />
    </>
  );
}
