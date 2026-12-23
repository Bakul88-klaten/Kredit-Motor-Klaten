'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { yamahaMotors, yamahaCategories, formatRpY } from '@/data/yamaha';
import KatalogModal from '@/components/KatalogModal';
import { waLink } from '@/lib/kredit';
import type { KatalogMap } from '@/lib/katalog-types';
import type { YamahaCategory } from '@/data/yamaha';

export default function YamahaProducts({ katalog = {} }: { katalog?: KatalogMap }) {
  const [activeFilter, setActiveFilter] = useState<'all' | YamahaCategory>('all');
  const [katalogMotor, setKatalogMotor] = useState<(typeof yamahaMotors)[number] | null>(null);
  const filtered = activeFilter === 'all' ? yamahaMotors : yamahaMotors.filter((m) => m.cat === activeFilter);

  const goToKalc = (name: string, price: number) => {
    document.getElementById('kalkulator')?.scrollIntoView({ behavior: 'smooth' });
    const sel = document.getElementById('sel-motor-yamaha') as HTMLSelectElement | null;
    if (sel) { sel.value = `${name}|${price}`; sel.dispatchEvent(new Event('change', { bubbles: true })); }
  };

  return (
    <section className="section bgDark" id="produk">
      <div className="sectionInner">
        <div className="sectionLabel">Katalog Motor</div>
        <h2 className="sectionTitle">Semua Tipe<br />Yamaha Tersedia</h2>
        <p className="sectionDesc">Temukan motor Yamaha terbaik sesuai gaya dan kebutuhan Anda di Klaten.</p>
        <div className="filterTabs">
          {yamahaCategories.map((cat) => (
            <button key={cat.value} type="button"
              className={cat.value === activeFilter ? 'filterTab filterTabActive' : 'filterTab'}
              style={activeFilter === cat.value ? {} : { borderColor: '#003087', color: '#003087' }}
              onClick={() => setActiveFilter(cat.value)}>
              {cat.label}
            </button>
          ))}
        </div>
        <div className="productsGrid">
          {filtered.map((motor) => (
            <article key={motor.id} className="productCard">
              <div style={{ position: 'relative', width: '100%', aspectRatio: '4/3', background: '#f5f5f5' }}>
                <Image src={`/images/yamaha/${motor.img}`} alt={`Motor Yamaha ${motor.name} Klaten`}
                  fill style={{ objectFit: 'cover' }} sizes="(max-width:600px) 50vw, 25vw"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
              </div>
              <div className="cardBody">
                <div className="cardSeries" style={{ color: '#003087' }}>{motor.series}</div>
                <h3 className="cardName">Yamaha {motor.name}</h3>
                <div className="cardPrice" style={{ color: '#003087' }}>{formatRpY(motor.price)}</div>
                <div className="cardActions">
                  <button type="button" className="cardBtn" style={{ background: '#003087' }}
                    onClick={() => goToKalc(motor.name, motor.price)}>
                    Hitung Angsuran
                  </button>
                  {katalog[motor.id]?.length ? (
                    <button type="button" className="cardBtnGhost" onClick={() => setKatalogMotor(motor)}>
                      <span aria-hidden="true">🎨</span> Katalog &amp; Warna
                    </button>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
        <KatalogModal
          open={!!katalogMotor}
          onClose={() => setKatalogMotor(null)}
          brand="Yamaha"
          title={katalogMotor?.name ?? ''}
          priceText={katalogMotor ? formatRpY(katalogMotor.price) : ''}
          images={katalogMotor ? katalog[katalogMotor.id] ?? [] : []}
          onHitung={() => {
            const m = katalogMotor;
            setKatalogMotor(null);
            if (m) setTimeout(() => goToKalc(m.name, m.price), 250);
          }}
          waHref={waLink(`Halo Rio, saya tertarik Yamaha ${katalogMotor?.name ?? ''}. Mohon info pilihan warna dan ketersediaan stoknya`)}
        />
        <div className="productsMore">
          <Link href="/daftar-harga-motor-yamaha-klaten">Lihat daftar harga lengkap & brosur Yamaha →</Link>
          <Link href="/artikel/bengkel-yamaha-klaten">Bengkel resmi Yamaha (YSS) di Klaten →</Link>
        </div>
      </div>
    </section>
  );
}
