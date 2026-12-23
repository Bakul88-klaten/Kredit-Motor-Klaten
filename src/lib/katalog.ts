// Memuat foto katalog otomatis dari folder public/katalog saat build (hanya dipakai di server component).
//
// Struktur folder (tidak perlu mengubah kode, cukup upload foto):
//   public/katalog/honda/<seri>/<nomor-nama-file>.webp|jpg|png   -> tampil untuk SEMUA varian seri itu
//   public/katalog/honda/<seri>/<id-motor>/<nomor-nama-file>.jpg -> tampil HANYA untuk varian itu (tampil lebih dulu)
// <seri> = nama seri huruf kecil, spasi jadi "-": beat, genio, scoopy, vario-125, vario-160, stylo-160, pcx-160, adv-160
// Untuk Yamaha: public/katalog/yamaha/<seri>/...  (mio, freego, filano, aerox, nmax, lexi, xmax)
// Urutan tampil mengikuti nama file (01-, 02-, ...). Keterangan gambar diambil dari nama file.
import fs from 'fs';
import path from 'path';
import type { KatalogImage, KatalogMap } from './katalog-types';

export type { KatalogImage, KatalogMap };

const EXT = /\.(jpe?g|png|webp|avif)$/i;
const ACRONYM = new Set(['cbs', 'iss', 'abs', 'pcx', 'adv', 'spc', 'led', 'usb']);
const SPECIAL: Record<string, string> = { beat: 'BeAT', nmax: 'NMax', xmax: 'XMax', freego: 'FreeGo' };

export function seriesSlug(series: string): string {
  return series.toLowerCase().trim().replace(/\s+/g, '-');
}

function captionFrom(file: string): string {
  const base = file.replace(EXT, '').replace(/^\d+[-_. ]*/, '');
  return base
    .split(/[-_]+/)
    .filter(Boolean)
    .map((w) => SPECIAL[w.toLowerCase()] ?? (ACRONYM.has(w.toLowerCase()) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
}

function readImages(dir: string, urlBase: string): KatalogImage[] {
  try {
    return fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((e) => e.isFile() && EXT.test(e.name))
      .map((e) => e.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((n) => ({ src: `${urlBase}/${encodeURIComponent(n)}`, caption: captionFrom(n) }));
  } catch {
    return [];
  }
}

export function loadKatalog(brand: 'honda' | 'yamaha', items: { id: string; series: string }[]): KatalogMap {
  const root = path.join(process.cwd(), 'public', 'katalog', brand);
  const map: KatalogMap = {};
  for (const it of items) {
    const slug = seriesSlug(it.series);
    const specific = readImages(path.join(root, slug, it.id), `/katalog/${brand}/${slug}/${it.id}`);
    const general = readImages(path.join(root, slug), `/katalog/${brand}/${slug}`);
    const all = [...specific, ...general];
    if (all.length) map[it.id] = all;
  }
  return map;
}
