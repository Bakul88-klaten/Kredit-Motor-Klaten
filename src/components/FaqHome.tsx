import Link from 'next/link';
import Faq from '@/components/Faq';
import { motors } from '@/data/motors';
import { yamahaMotors } from '@/data/yamaha';
import { brosurHonda } from '@/data/brosur';
import { TANGGAL_HARGA, faqSchema, jsonLdScript, rp, type FaqItem } from '@/lib/kredit';

const hondaSorted = [...motors].sort((a, b) => a.price - b.price);
const hMin = hondaSorted[0];
const hMax = hondaSorted[hondaSorted.length - 1];
const yamahaSorted = [...yamahaMotors].sort((a, b) => a.price - b.price);
const yMin = yamahaSorted[0];
const yMax = yamahaSorted[yamahaSorted.length - 1];
const beat = motors.filter((m) => m.series === 'BeAT').sort((a, b) => a.price - b.price);
const contoh = brosurHonda[hMin.id].opsi[0];
const seriesHonda = Array.from(new Set(motors.map((m) => m.series)));

const faqs: FaqItem[] = [
  {
    q: 'Berapa harga motor Honda di Klaten?',
    a: `Harga motor Honda di Klaten mulai ${rp(hMin.price)} (Honda ${hMin.name}) sampai ${rp(hMax.price)} (Honda ${hMax.name}), tergantung tipe dan varian. Harga adalah harga OTR Klaten sesuai brosur terbaru (${TANGGAL_HARGA}) dan dapat berubah. Daftar lengkapnya ada di halaman Daftar Harga Motor Honda Klaten.`,
  },
  {
    q: 'Berapa harga Honda BeAT 2026 di Klaten?',
    a: `Harga Honda BeAT di Klaten per ${TANGGAL_HARGA} mulai ${rp(beat[0].price)} (${beat[0].name}) sampai ${rp(beat[beat.length - 1].price)} (${beat[beat.length - 1].name}). Detail semua varian, DP, dan angsurannya ada di halaman Harga Honda BeAT Klaten.`,
  },
  {
    q: 'Berapa harga motor Yamaha di Klaten?',
    a: `Harga motor Yamaha di Klaten mulai ${rp(yMin.price)} (Yamaha ${yMin.name}) sampai ${rp(yMax.price)} (Yamaha ${yMax.name}). Daftar lengkapnya ada di halaman Daftar Harga Motor Yamaha Klaten.`,
  },
  {
    q: 'Berapa DP dan angsuran kredit motor Honda di Klaten?',
    a: `Contohnya Honda ${hMin.name} (OTR ${rp(hMin.price)}) pada brosur terbaru: dengan DP ${rp(contoh.dp)}, angsuran sekitar ${rp(contoh.a35)} per bulan untuk tenor 35 bulan. DP dan angsuran tiap motor berbeda dan mengikuti periode promo, jadi lihat tabel lengkapnya di halaman Daftar Harga Motor Honda Klaten atau gunakan kalkulator angsuran di atas.`,
  },
  {
    q: 'Motor Honda apa saja yang tersedia di Klaten?',
    a: `Tersedia seri ${seriesHonda.join(', ')}, total ${motors.length} varian. Semua ada di daftar harga motor Honda Klaten.`,
  },
  {
    q: 'Bisa tukar tambah motor lama dengan motor baru?',
    a: 'Bisa. Motor lama Yamaha, Honda, atau Suzuki dengan surat-surat lengkap bisa menjadi uang muka kredit motor baru atau tukar tambah cash. Proses bisa di rumah Anda atau di dealer.',
  },
];

export default function FaqHome() {
  return (
    <section className="section bgDark" id="faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript([faqSchema(faqs)])} />
      <div className="sectionInner">
        <div className="sectionLabel">Pertanyaan Umum</div>
        <h2 className="sectionTitle">Yang Sering<br />Ditanyakan</h2>
        <p className="sectionDesc">Jawaban singkat seputar harga, DP, dan angsuran motor di Klaten.</p>
        <Faq items={faqs} />
        <div className="faqLinks">
          <Link href="/daftar-harga-motor-honda-klaten">Daftar harga motor Honda →</Link>
          <Link href="/daftar-harga-motor-yamaha-klaten">Daftar harga motor Yamaha →</Link>
          <Link href="/harga-honda-beat-klaten">Harga Honda BeAT →</Link>
        </div>
      </div>
    </section>
  );
}
