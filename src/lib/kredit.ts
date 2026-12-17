// Helper simulasi kredit — rumus & rate SAMA dengan Kalkulator.tsx / YamahaKalkulator.tsx
// (bunga flat per bulan sesuai leasing Klaten). Dipakai halaman daftar harga & FAQ.

export const BASE_URL = 'https://kreditmotorklaten.biz.id';
export const WA_NUMBER = '628131556592';
export const TANGGAL_HARGA = 'Desember 2026';

export function bungaPerBulan(tenor: number): number {
  if (tenor <= 12) return 0.0150;
  if (tenor <= 18) return 0.0165;
  if (tenor <= 24) return 0.0175;
  if (tenor <= 30) return 0.0178;
  if (tenor <= 36) return 0.0180;
  return 0.0185;
}

export function hitungAngsuran(harga: number, dpPct: number, tenor: number) {
  const dp = Math.round((harga * dpPct) / 100);
  const pokok = harga - dp;
  const rate = bungaPerBulan(tenor);
  const angsuran = Math.round((pokok + pokok * rate * tenor) / tenor);
  return { dp, pokok, rate, angsuran };
}

export function rp(num: number): string {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}

export function waLink(text: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export interface FaqItem { q: string; a: string }

export function faqSchema(items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${BASE_URL}${it.path}`,
    })),
  };
}

export function jsonLdScript(graph: object[]) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return { __html: json };
}
