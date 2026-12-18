import type { Metadata } from 'next';
import Link from 'next/link';
import HargaPageView from '@/components/HargaPageView';
import { yamahaMotors } from '@/data/yamaha';
import { BASE_URL, TANGGAL_HARGA, hitungAngsuran, rp, type FaqItem } from '@/lib/kredit';

const PATH = '/daftar-harga-motor-yamaha-klaten';
const SERIES = ['Mio', 'FreeGo', 'Filano', 'Aerox', 'NMax', 'Lexi', 'XMax'];

const sorted = [...yamahaMotors].sort((a, b) => a.price - b.price);
const min = sorted[0];
const max = sorted[sorted.length - 1];
const contoh = hitungAngsuran(min.price, 20, 36);

const description = `Daftar harga motor Yamaha di Klaten ${TANGGAL_HARGA}: Mio, FreeGo, Filano, Aerox, NMax, Lexi, XMax. Harga OTR Klaten lengkap dengan contoh DP dan angsuran per bulan.`;

export const metadata: Metadata = {
  title: 'Daftar Harga Motor Yamaha Klaten 2026 | Brosur, DP & Angsuran Terbaru',
  description,
  keywords:
    'daftar harga motor yamaha klaten, harga motor yamaha klaten 2026, brosur motor yamaha klaten, pricelist yamaha klaten, harga nmax klaten, harga aerox klaten, harga mio klaten, angsuran motor yamaha klaten',
  authors: [{ name: 'Rio - Kredit Motor Klaten' }],
  alternates: { canonical: `${BASE_URL}${PATH}` },
  openGraph: {
    title: 'Daftar Harga Motor Yamaha Klaten 2026 | DP & Angsuran',
    description,
    type: 'article',
    locale: 'id_ID',
    siteName: 'Kredit Motor Klaten',
    url: `${BASE_URL}${PATH}`,
  },
};

const faqs: FaqItem[] = [
  {
    q: 'Berapa harga motor Yamaha di Klaten?',
    a: `Harga motor Yamaha di Klaten mulai ${rp(min.price)} (Yamaha ${min.name}) sampai ${rp(max.price)} (Yamaha ${max.name}), tergantung tipe dan varian. Harga yang tercantum adalah harga OTR Klaten per ${TANGGAL_HARGA} dan dapat berubah, jadi konfirmasi ke Rio sebelum memesan.`,
  },
  {
    q: 'Apa itu harga OTR?',
    a: 'OTR (on the road) adalah harga motor yang siap digunakan di wilayah tertentu, dalam hal ini Klaten. Komponen yang termasuk mengikuti ketentuan dealer dan bisa berbeda, jadi tanyakan rinciannya ke Rio.',
  },
  {
    q: 'Berapa DP minimal kredit motor Yamaha?',
    a: 'Uang muka (DP) mulai dari 10% harga motor dan bisa dinaikkan sampai 70% untuk menurunkan cicilan. Besaran akhir mengikuti persetujuan leasing.',
  },
  {
    q: 'Berapa angsuran motor Yamaha per bulan?',
    a: `Contohnya Yamaha ${min.name} (${rp(min.price)}) dengan DP 20% (${rp(contoh.dp)}) dan tenor 36 bulan, estimasi angsurannya sekitar ${rp(contoh.angsuran)} per bulan. Angsuran tiap motor berbeda. Lihat tabel di atas atau gunakan kalkulator angsuran di halaman Yamaha.`,
  },
  {
    q: 'Motor Yamaha apa saja yang tersedia di Klaten?',
    a: `Di Kredit Motor Klaten tersedia seri ${SERIES.join(', ')}. Total ${yamahaMotors.length} varian, semuanya ada di daftar harga ini.`,
  },
  {
    q: 'Apakah ada brosur atau info promo?',
    a: 'Daftar harga di halaman ini bisa Anda gunakan seperti brosur. Untuk brosur terbaru atau promo yang sedang berjalan, minta langsung ke Rio lewat WhatsApp.',
  },
  {
    q: 'Bisa tukar tambah motor lama dengan motor baru?',
    a: 'Bisa. Motor lama Yamaha, Honda, atau Suzuki dengan surat-surat lengkap bisa menjadi uang muka kredit motor baru atau tukar tambah cash. Proses bisa di rumah Anda atau di dealer.',
  },
];

export default function Page() {
  return (
    <HargaPageView
      brand="Yamaha"
      path={PATH}
      h1="Daftar Harga Motor Yamaha Klaten 2026"
      crumb="Daftar Harga Motor Yamaha Klaten"
      description={description}
      items={yamahaMotors}
      seriesOrder={SERIES}
      faqs={faqs}
      homeHref="/yamaha"
      homeLabel="Kredit Motor Yamaha"
      calcHref="/yamaha#kalkulator"
      calcText="di halaman Yamaha"
      waText="Halo Rio, saya mau minta brosur dan simulasi kredit motor Yamaha di Klaten"
      related={[
        { href: '/yamaha', label: 'Kredit motor Yamaha Klaten + kalkulator angsuran' },
        { href: '/tukar-tambah-motor-baru-klaten', label: 'Tukar tambah motor baru di Klaten' },
        { href: '/artikel/bengkel-yamaha-klaten', label: 'Daftar bengkel resmi Yamaha (YSS) di Klaten' },
        { href: '/artikel/cara-kredit-motor-tidak-ditolak', label: 'Cara mengajukan kredit motor agar tidak ditolak' },
      ]}
      intro={
        <>
          <p>
            Berapa harga motor Yamaha di Klaten sekarang? Halaman ini memuat <strong>daftar harga motor Yamaha Klaten</strong> lengkap, dari Mio sampai XMax, beserta contoh uang muka dan angsuran per bulan. Harga yang dipakai sama dengan yang ada di <Link href="/yamaha#kalkulator">kalkulator angsuran Yamaha</Link> kami, jadi angkanya konsisten.
          </p>
          <p>
            Saya Rio, sales motor yang melayani pembeli di Klaten dan sekitarnya. Tabel ini saya susun supaya Anda bisa membandingkan harga dan cicilan sebelum datang ke dealer atau menghubungi saya.
          </p>
        </>
      }
    />
  );
}
