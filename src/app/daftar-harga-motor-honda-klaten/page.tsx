import type { Metadata } from 'next';
import Link from 'next/link';
import HargaPageView from '@/components/HargaPageView';
import { motors } from '@/data/motors';
import { BASE_URL, TANGGAL_HARGA, hitungAngsuran, rp, type FaqItem } from '@/lib/kredit';

const PATH = '/daftar-harga-motor-honda-klaten';
const SERIES = ['BeAT', 'Genio', 'Scoopy', 'Vario 125', 'Vario 160', 'Stylo 160', 'PCX 160', 'ADV 160'];

const sorted = [...motors].sort((a, b) => a.price - b.price);
const min = sorted[0];
const max = sorted[sorted.length - 1];
const contoh = hitungAngsuran(min.price, 20, 36);

const description = `Daftar harga motor Honda di Klaten ${TANGGAL_HARGA}: BeAT, Genio, Scoopy, Vario, Stylo, PCX, ADV. Harga OTR Klaten lengkap dengan contoh DP dan angsuran per bulan.`;

export const metadata: Metadata = {
  title: 'Daftar Harga Motor Honda Klaten 2026 | Brosur, DP & Angsuran Terbaru',
  description,
  keywords:
    'daftar harga motor honda klaten, harga motor honda klaten 2026, brosur motor honda klaten, pricelist motor honda klaten, harga motor honda terbaru klaten, harga honda beat klaten, harga vario klaten, harga pcx klaten, angsuran motor honda klaten',
  authors: [{ name: 'Rio - Kredit Motor Klaten' }],
  alternates: { canonical: `${BASE_URL}${PATH}/` },
  openGraph: {
    title: 'Daftar Harga Motor Honda Klaten 2026 | DP & Angsuran',
    description,
    type: 'article',
    locale: 'id_ID',
    siteName: 'Kredit Motor Klaten',
    url: `${BASE_URL}${PATH}/`,
  },
};

const faqs: FaqItem[] = [
  {
    q: 'Berapa harga motor Honda di Klaten?',
    a: `Harga motor Honda di Klaten mulai ${rp(min.price)} (Honda ${min.name}) sampai ${rp(max.price)} (Honda ${max.name}), tergantung tipe dan varian. Harga yang tercantum adalah harga OTR Klaten per ${TANGGAL_HARGA} dan dapat berubah, jadi konfirmasi ke Rio sebelum memesan.`,
  },
  {
    q: 'Apa itu harga OTR?',
    a: 'OTR (on the road) adalah harga motor yang siap digunakan di wilayah tertentu, dalam hal ini Klaten. Komponen yang termasuk mengikuti ketentuan dealer dan bisa berbeda, jadi tanyakan rinciannya ke Rio.',
  },
  {
    q: 'Berapa DP minimal kredit motor Honda?',
    a: 'Uang muka (DP) mulai dari 10% harga motor dan bisa dinaikkan sampai 70% untuk menurunkan cicilan. Besaran akhir mengikuti persetujuan leasing.',
  },
  {
    q: 'Berapa angsuran motor Honda per bulan?',
    a: `Contohnya Honda ${min.name} (${rp(min.price)}) dengan DP 20% (${rp(contoh.dp)}) dan tenor 36 bulan, estimasi angsurannya sekitar ${rp(contoh.angsuran)} per bulan. Angsuran tiap motor berbeda. Lihat tabel di atas atau gunakan kalkulator angsuran di beranda.`,
  },
  {
    q: 'Motor Honda apa saja yang tersedia di Klaten?',
    a: `Di Kredit Motor Klaten tersedia seri ${SERIES.join(', ')}. Total ${motors.length} varian, semuanya ada di daftar harga ini.`,
  },
  {
    q: 'Apakah ada brosur atau info promo?',
    a: 'Daftar harga di halaman ini bisa Anda gunakan seperti brosur. Untuk brosur terbaru atau promo yang sedang berjalan, minta langsung ke Rio lewat WhatsApp.',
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
      related={[
        { href: '/harga-honda-beat-klaten', label: 'Harga Honda BeAT 2026 di Klaten' },
        { href: '/daftar-harga-motor-yamaha-klaten', label: 'Daftar harga motor Yamaha Klaten' },
        { href: '/tukar-tambah-motor-baru-klaten', label: 'Tukar tambah motor baru di Klaten' },
        { href: '/artikel/cara-kredit-motor-tidak-ditolak', label: 'Cara mengajukan kredit motor agar tidak ditolak' },
      ]}
      intro={
        <>
          <p>
            Berapa harga motor Honda di Klaten sekarang? Halaman ini memuat <strong>daftar harga motor Honda Klaten</strong> lengkap, dari BeAT sampai ADV 160, beserta contoh uang muka dan angsuran per bulan. Harga yang dipakai sama dengan yang ada di <Link href="/#kalkulator">kalkulator angsuran</Link> kami, jadi angkanya konsisten.
          </p>
          <p>
            Saya Rio, sales motor yang melayani pembeli di Klaten dan sekitarnya. Tabel ini saya susun supaya Anda bisa membandingkan harga dan cicilan sebelum datang ke dealer atau menghubungi saya.
          </p>
        </>
      }
    />
  );
}
