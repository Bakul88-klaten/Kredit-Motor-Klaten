import type { Metadata } from 'next';
import Link from 'next/link';
import HargaPageView from '@/components/HargaPageView';
import BrosurTable from '@/components/BrosurTable';
import { motors } from '@/data/motors';
import { brosurHonda } from '@/data/brosur';
import { BASE_URL, TANGGAL_HARGA, rp, type FaqItem } from '@/lib/kredit';

const PATH = '/daftar-harga-motor-honda-klaten';
const SERIES = ['BeAT', 'Genio', 'Scoopy', 'Vario 125', 'Vario 160', 'Stylo 160', 'PCX 160', 'ADV 160'];

const sorted = [...motors].sort((a, b) => a.price - b.price);
const min = sorted[0];
const max = sorted[sorted.length - 1];

// DP bayar terendah di brosur
let dpMin = { dp: Infinity, name: '' };
for (const m of motors) {
  for (const o of brosurHonda[m.id]?.opsi ?? []) {
    if (o.dp < dpMin.dp) dpMin = { dp: o.dp, name: m.name };
  }
}
const contoh = brosurHonda[min.id].opsi[0];

const description = `Daftar harga motor Honda di Klaten 2026 sesuai brosur terbaru: BeAT, Genio, Scoopy, Vario, Stylo, PCX, ADV. Harga OTR, DP bayar, dan angsuran tenor 29, 35, 47 bulan.`;

export const metadata: Metadata = {
  title: 'Daftar Harga Motor Honda Klaten 2026 | Brosur, DP & Angsuran Terbaru',
  description,
  keywords:
    'daftar harga motor honda klaten, harga motor honda klaten 2026, brosur motor honda klaten, pricelist motor honda klaten, harga motor honda terbaru klaten, harga honda beat klaten, harga vario klaten, harga pcx klaten, angsuran motor honda klaten',
  authors: [{ name: 'Rio - Kredit Motor Klaten' }],
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: {
    title: 'Daftar Harga Motor Honda Klaten 2026 | DP & Angsuran',
    description,
    type: 'article',
    locale: 'id_ID',
    siteName: 'Kredit Motor Klaten',
    url: `${BASE_URL}${PATH}`,
  },
};

const faqs: FaqItem[] = [
  {
    q: 'Berapa harga motor Honda di Klaten?',
    a: `Harga motor Honda di Klaten mulai ${rp(min.price)} (Honda ${min.name}) sampai ${rp(max.price)} (Honda ${max.name}), tergantung tipe dan varian. Harga yang tercantum adalah harga OTR Klaten sesuai brosur terbaru (${TANGGAL_HARGA}) dan dapat berubah, jadi konfirmasi ke Rio sebelum memesan.`,
  },
  {
    q: 'Apa itu harga OTR?',
    a: 'OTR (on the road) adalah harga motor yang siap digunakan di wilayah tertentu, dalam hal ini Klaten. Komponen yang termasuk mengikuti ketentuan dealer dan bisa berbeda, jadi tanyakan rinciannya ke Rio.',
  },
  {
    q: 'Berapa DP kredit motor Honda di Klaten?',
    a: `Pada brosur terbaru, DP bayar mulai ${rp(dpMin.dp)} (Honda ${dpMin.name}) dan berbeda untuk tiap tipe. Setiap motor punya tiga pilihan DP, dan DP yang lebih besar membuat angsuran lebih ringan. Besaran akhir mengikuti persetujuan leasing dan periode promo.`,
  },
  {
    q: 'Berapa angsuran motor Honda per bulan?',
    a: `Contohnya Honda ${min.name} (OTR ${rp(min.price)}) dengan DP ${rp(contoh.dp)}: angsuran ${rp(contoh.a29)} per bulan untuk tenor 29 bulan, ${rp(contoh.a35)} untuk tenor 35 bulan, atau ${rp(contoh.a47)} untuk tenor 47 bulan. Angka tiap motor berbeda, lihat tabel di atas.`,
  },
  {
    q: 'Tenor berapa saja yang tersedia?',
    a: 'Tabel brosur memuat tenor 29, 35, dan 47 bulan. Untuk tenor lain atau simulasi DP yang berbeda, tanyakan langsung ke Rio.',
  },
  {
    q: 'Motor Honda apa saja yang tersedia di Klaten?',
    a: `Tersedia seri ${SERIES.join(', ')}. Total ${motors.length} varian, semuanya ada di daftar harga ini.`,
  },
  {
    q: 'Apakah ada brosur atau info promo?',
    a: 'Tabel di halaman ini mengikuti brosur terbaru. DP dan promo berlaku sesuai periode brosur dan dapat berubah, jadi konfirmasi ke Rio sebelum memesan. Untuk brosur atau promo terbaru, minta langsung lewat WhatsApp.',
  },
  {
    q: 'Bisa tukar tambah motor lama dengan motor Honda baru?',
    a: 'Bisa. Motor lama Yamaha, Honda, atau Suzuki dengan surat-surat lengkap bisa menjadi uang muka kredit motor baru atau tukar tambah cash. Proses bisa di rumah Anda atau di dealer.',
  },
];

export default function Page() {
  return (
    <HargaPageView
      brand="Honda"
      path={PATH}
      h1="Daftar Harga Motor Honda Klaten 2026"
      crumb="Daftar Harga Motor Honda Klaten"
      description={description}
      items={motors}
      seriesOrder={SERIES}
      faqs={faqs}
      waText="Halo Rio, saya mau minta brosur dan simulasi kredit motor Honda di Klaten"
      homeHref="/"
      homeLabel="Beranda"
      calcHref="/#kalkulator"
      calcText="di beranda"
      renderTable={(list) => <BrosurTable items={list} />}
      related={[
        { href: '/harga-honda-beat-klaten', label: 'Harga Honda BeAT 2026 di Klaten' },
        { href: '/artikel/motor-terbaik-ojol-klaten', label: 'Rekomendasi motor terbaik untuk ojol di Klaten' },
        { href: '/artikel/bengkel-honda-klaten', label: 'Daftar bengkel resmi Honda (AHASS) di Klaten' },
        { href: '/tukar-tambah-motor-baru-klaten', label: 'Tukar tambah motor baru di Klaten' },
        { href: '/artikel/cara-kredit-motor-tidak-ditolak', label: 'Cara mengajukan kredit motor agar tidak ditolak' },
      ]}
      howTo={
        <>
          <ul>
            <li><strong>Harga OTR Klaten</strong> adalah harga on the road, yaitu harga motor siap pakai di wilayah Klaten. Rincian komponennya mengikuti ketentuan dealer, jadi tanyakan ke Rio bila perlu detail.</li>
            <li><strong>DP Bayar</strong> adalah uang muka yang tertera pada brosur. Setiap tipe punya tiga pilihan DP, dan semakin besar DP semakin ringan angsurannya.</li>
            <li><strong>29 / 35 / 47 bln</strong> adalah tenor dalam bulan. Angka di bawahnya adalah angsuran per bulan.</li>
            <li>Angka di tabel mengikuti brosur. <Link href="/#kalkulator">Kalkulator angsuran</Link> memberi estimasi untuk DP dan tenor bebas, sehingga hasilnya bisa sedikit berbeda dari brosur.</li>
            <li>DP dan promo berlaku sesuai periode brosur dan dapat berubah. Keputusan akhir ada pada leasing.</li>
          </ul>
        </>
      }
      intro={
        <>
          <p>
            Berapa harga motor Honda di Klaten sekarang? Halaman ini memuat <strong>daftar harga motor Honda Klaten 2026</strong> sesuai brosur terbaru: dari BeAT sampai ADV 160, lengkap dengan pilihan DP bayar dan angsuran per bulan untuk tenor 29, 35, dan 47 bulan.
          </p>
          <p>
            Saya Rio, sales motor yang melayani pembeli di Klaten dan sekitarnya. Tabel ini saya susun supaya Anda bisa membandingkan harga dan cicilan sebelum datang ke dealer atau menghubungi saya.
          </p>
        </>
      }
    />
  );
}
