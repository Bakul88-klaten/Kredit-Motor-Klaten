import type { ReactNode } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HargaTable from '@/components/HargaTable';
import Faq from '@/components/Faq';
import { BASE_URL, TANGGAL_HARGA, breadcrumbSchema, faqSchema, jsonLdScript, rp, waLink, type FaqItem } from '@/lib/kredit';

interface Item { id: string; name: string; series: string; price: number }

interface Props {
  brand: 'Honda' | 'Yamaha';
  path: string;           // contoh: /daftar-harga-motor-honda-klaten
  h1: string;
  crumb: string;
  intro: ReactNode;
  items: Item[];
  seriesOrder: string[];
  faqs: FaqItem[];
  related: { href: string; label: string }[];
  waText: string;
  description: string;
  homeHref: string;
  homeLabel: string;
  calcHref: string;
  calcText: string;
  renderTable?: (list: Item[]) => ReactNode;
  howTo?: ReactNode;
}

export default function HargaPageView(p: Props) {
  const sorted = [...p.items].sort((a, b) => a.price - b.price);
  const termurah = sorted[0];
  const termahal = sorted[sorted.length - 1];
  const url = `${BASE_URL}${p.path}`;

  const graph = [
    breadcrumbSchema([{ name: p.homeLabel, path: p.homeHref }, { name: p.crumb, path: p.path }]),
    {
      '@type': 'Article',
      headline: p.h1,
      description: p.description,
      inLanguage: 'id-ID',
      mainEntityOfPage: url,
      dateModified: '2026-12-17',
      author: { '@type': 'Person', name: 'Rio', jobTitle: 'Sales Executive Motor', worksFor: { '@type': 'Organization', name: 'Kredit Motor Klaten', url: BASE_URL } },
      publisher: { '@type': 'Organization', name: 'Kredit Motor Klaten', url: BASE_URL },
    },
    faqSchema(p.faqs),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(graph)} />
      <Header />
      <main>
        <article className="articleWrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href={p.homeHref}>{p.homeLabel}</Link> › <span aria-current="page">{p.crumb}</span>
          </nav>
          <div className="articleTag">Daftar Harga</div>
          <h1 className="articleTitle">{p.h1}</h1>
          <div className="articleMeta">Ditulis oleh Rio · Kredit Motor Klaten · Harga diperbarui {TANGGAL_HARGA}</div>

          <div className="articleBody">
            {p.intro}

            <div className="highlight">
              📋 <strong>Ringkasan:</strong> {p.items.length} varian motor {p.brand}, mulai{' '}
              <strong>{rp(termurah.price)}</strong> ({termurah.name}) sampai <strong>{rp(termahal.price)}</strong> ({termahal.name}).
              Semua harga adalah harga OTR Klaten.
            </div>

            <h2>Daftar Harga Motor {p.brand} Klaten</h2>
            <p>Pilih seri motor yang Anda cari:</p>
            <div className="seriesNav">
              {p.seriesOrder.map((s) => (
                <a key={s} href={`#seri-${s.toLowerCase().replace(/\s+/g, '-')}`}>{s}</a>
              ))}
            </div>

            {p.seriesOrder.map((s) => {
              const list = p.items.filter((m) => m.series === s);
              if (!list.length) return null;
              return (
                <section key={s} id={`seri-${s.toLowerCase().replace(/\s+/g, '-')}`} className="hargaSeri">
                  <h3>{p.brand} {s}</h3>
                  {p.renderTable ? p.renderTable(list) : <HargaTable items={list} brand={p.brand} />}
                </section>
              );
            })}

            <h2>Cara Membaca Tabel Harga</h2>
            {p.howTo ?? (
              <>
            <ul>
              <li><strong>Harga OTR Klaten</strong> adalah harga on the road, yaitu harga motor siap pakai di wilayah Klaten. Rincian komponennya mengikuti ketentuan dealer, jadi tanyakan ke Rio bila perlu detail.</li>
              <li><strong>DP 20%</strong> hanya contoh. Uang muka bisa diatur mulai 10% sampai 70% dari harga motor.</li>
              <li><strong>Angsuran</strong> dihitung dengan bunga flat per bulan sesuai leasing Klaten. Semakin panjang tenor, cicilan makin ringan, tetapi total bunga makin besar.</li>
              <li>Semua angka adalah <strong>estimasi</strong>. Harga dan bunga dapat berubah, dan keputusan akhir ada pada leasing.</li>
            </ul>
              </>
            )}
            <p>
              Ingin mengubah DP atau tenor? Gunakan <Link href={p.calcHref}>kalkulator angsuran</Link> {p.calcText}, atau kirim budget Anda ke Rio dan kami carikan pilihan yang paling pas.
            </p>

            <h2>Minta Brosur atau Simulasi via WhatsApp</h2>
            <p>
              Butuh brosur, info promo yang sedang berjalan, atau simulasi sesuai budget Anda? Kirim tipe motor, DP yang disiapkan, dan tenor yang diinginkan. Rio akan balas dengan hitungan yang lebih rinci.
            </p>

            <h2>Pertanyaan yang Sering Diajukan</h2>
            <Faq items={p.faqs} />

            <h2>Baca Juga</h2>
            <ul>
              {p.related.map((r) => (
                <li key={r.href}><Link href={r.href}>{r.label}</Link></li>
              ))}
            </ul>
          </div>

          <a href={waLink(p.waText)} target="_blank" rel="noopener noreferrer" className="articleCta">
            <strong>💬 Minta Brosur &amp; Simulasi Kredit</strong>
            Konsultasi gratis dengan Rio, balasan cepat via WhatsApp!
          </a>
        </article>
      </main>
      <Footer />
    </>
  );
}
