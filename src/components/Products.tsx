'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motors, categories, formatRp } from '@/data/motors';
import KatalogModal from '@/components/KatalogModal';
import { waLink } from '@/lib/kredit';
import type { KatalogMap } from '@/lib/katalog-types';
import type { MotorCategory } from '@/data/motors';

export default function Products({ katalog = {} }: { katalog?: KatalogMap }) {
  const [activeFilter, setActiveFilter] = useState<'all' | MotorCategory>('all');
  const [katalogMotor, setKatalogMotor] = useState<(typeof motors)[number] | null>(null);
  const filtered = activeFilter === 'all' ? motors : motors.filter((m) => m.cat === activeFilter);

  const goToKalc = (name: string, price: number) => {
    document.getElementById('kalkulator')?.scrollIntoView({ behavior: 'smooth' });
    const sel = document.getElementById('sel-motor') as HTMLSelectElement | null;
    if (sel) {
      sel.value = `${name}|${price}`;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
  };

  return (
    <section className="section bgDark" id="produk">
      <div className="sectionInner">
        <div className="sectionLabel">Katalog Motor</div>
        <h2 className="sectionTitle">Semua Tipe<br />Honda Tersedia</h2>
        <p className="sectionDesc">Temukan motor Honda terbaik sesuai gaya dan kebutuhan Anda.</p>

        <div className="filterTabs">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              className={cat.value === activeFilter ? 'filterTab filterTabActive' : 'filterTab'}
              onClick={() => setActiveFilter(cat.value)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="productsGrid">
          {filtered.map((motor) => (
            <article key={motor.id} className="productCard">
              <div style={{ position: 'relative', width: '100%', aspectRatio: '4/3', background: '#222' }}>
                <Image
                  src={`/images/${motor.img}`}
                  alt={`Motor Honda ${motor.name} Klaten`}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 600px) 50vw, 25vw"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                />
              </div>
              <div className="cardBody">
                <div className="cardSeries">{motor.series}</div>
                <h3 className="cardName">Honda {motor.name}</h3>
                <div className="cardPrice">{formatRp(motor.price)}</div>
                <div className="cardActions">
                  <button type="button" className="cardBtn" onClick={() => goToKalc(motor.name, motor.price)}>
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
          brand="Honda"
          title={katalogMotor?.name ?? ''}
          priceText={katalogMotor ? formatRp(katalogMotor.price) : ''}
          images={katalogMotor ? katalog[katalogMotor.id] ?? [] : []}
          onHitung={() => {
            const m = katalogMotor;
            setKatalogMotor(null);
            if (m) setTimeout(() => goToKalc(m.name, m.price), 250);
          }}
          waHref={waLink(`Halo Rio, saya tertarik Honda ${katalogMotor?.name ?? ''}. Mohon info pilihan warna dan ketersediaan stoknya`)}
        />
        <div className="productsMore">
          <Link href="/daftar-harga-motor-honda-klaten">Lihat daftar harga lengkap & brosur Honda →</Link>
          <Link href="/harga-honda-beat-klaten">Harga Honda BeAT di Klaten →</Link>
          <Link href="/artikel/bengkel-honda-klaten">Bengkel resmi Honda (AHASS) di Klaten →</Link>
        </div>
      </div>
    </section>
  );
}
