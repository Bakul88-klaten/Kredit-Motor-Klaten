export type MotorCategory = 'beat' | 'genio' | 'scoopy' | 'vario125' | 'vario160' | 'stylo' | 'pcx' | 'adv';

export interface Motor {
  id: string;
  name: string;
  series: string;
  cat: MotorCategory;
  price: number;
  img: string;
}

export const motors: Motor[] = [
  { id: 'beat-sporty-cbs', name: 'BeAT Sporty CBS Plus', series: 'BeAT', cat: 'beat', price: 21270000, img: 'beat-sporty-cbs.webp' },
  { id: 'beat-iss-deluxe', name: 'BeAT Deluxe Plus', series: 'BeAT', cat: 'beat', price: 22070000, img: 'beat-iss-deluxe.webp' },
  { id: 'beat-iss-deluxe-sk', name: 'BeAT Deluxe Smart Key Plus', series: 'BeAT', cat: 'beat', price: 22670000, img: 'beat-iss-deluxe-smart-key.webp' },
  { id: 'beat-street', name: 'BeAT Street Plus', series: 'BeAT', cat: 'beat', price: 22120000, img: 'beat-street.webp' },
  { id: 'genio-cbs', name: 'Genio CBS Plus', series: 'Genio', cat: 'genio', price: 22400000, img: 'genio-cbs.webp' },
  { id: 'genio-cbs-sc', name: 'Genio CBS SPC Plus', series: 'Genio', cat: 'genio', price: 22660000, img: 'genio-cbs-special-color.webp' },
  { id: 'genio-cbs-iss', name: 'Genio CBS ISS Plus', series: 'Genio', cat: 'genio', price: 22870000, img: 'genio-cbs-iss.webp' },
  { id: 'scoopy-fashion', name: 'Scoopy Fashion Plus', series: 'Scoopy', cat: 'scoopy', price: 25370000, img: 'scoopy-fashion.webp' },
  { id: 'scoopy-prestige', name: 'Scoopy Prestige/Stylish Plus', series: 'Scoopy', cat: 'scoopy', price: 26250000, img: 'scoopy-prestige-stylish.webp' },
  { id: 'vario125-cbs', name: 'Vario 125 CBS Plus', series: 'Vario 125', cat: 'vario125', price: 26530000, img: 'vario-125-cbs.webp' },
  { id: 'vario125-iss', name: 'Vario 125 ISS Plus', series: 'Vario 125', cat: 'vario125', price: 28430000, img: 'vario-125-iss.webp' },
  { id: 'vario125-street', name: 'Vario 125 Street Plus', series: 'Vario 125', cat: 'vario125', price: 28950000, img: 'vario-125-street.webp' },
  { id: 'vario160-cbs', name: 'Vario EVO 160 CBS Plus', series: 'Vario 160', cat: 'vario160', price: 30270000, img: 'vario-160-cbs.webp' },
  { id: 'vario160-cbs-nitro', name: 'Vario EVO 160 CBS Nitro Plus', series: 'Vario 160', cat: 'vario160', price: 30520000, img: 'vario-160-cbs-nitro.webp' },
  { id: 'vario160-abs', name: 'Vario EVO 160 ABS Plus', series: 'Vario 160', cat: 'vario160', price: 33360000, img: 'vario-160-abs.webp' },
  { id: 'stylo160-cbs', name: 'Stylo 160 CBS Plus', series: 'Stylo 160', cat: 'stylo', price: 31520000, img: 'stylo-160-cbs.webp' },
  { id: 'stylo160-abs', name: 'Stylo 160 ABS Plus', series: 'Stylo 160', cat: 'stylo', price: 34580000, img: 'stylo-160-abs.webp' },
  { id: 'stylo160-abs-spc', name: 'Stylo 160 ABS SPC Plus', series: 'Stylo 160', cat: 'stylo', price: 36180000, img: 'stylo-160-abs-spc.webp' },
  { id: 'pcx160-cbs', name: 'PCX 160 CBS Plus', series: 'PCX 160', cat: 'pcx', price: 36640000, img: 'pcx-160-cbs.webp' },
  { id: 'pcx160-abs', name: 'PCX 160 ABS Plus', series: 'PCX 160', cat: 'pcx', price: 40380000, img: 'pcx-160-abs.webp' },
  { id: 'pcx160-abs-rs', name: 'PCX 160 ABS RoadSync Plus', series: 'PCX 160', cat: 'pcx', price: 43540000, img: 'pcx-160-abs-roadsync.webp' },
  { id: 'adv160-cbs', name: 'ADV 160 CBS', series: 'ADV 160', cat: 'adv', price: 38830000, img: 'adv-160-cbs.webp' },
  { id: 'adv160-abs', name: 'ADV 160 ABS', series: 'ADV 160', cat: 'adv', price: 41950000, img: 'adv-160-abs.webp' },
  { id: 'adv160-abs-rs', name: 'ADV 160 ABS RoadSync', series: 'ADV 160', cat: 'adv', price: 43720000, img: 'adv-160-abs-roadsync.webp' },
];

export const categories: { value: 'all' | MotorCategory; label: string }[] = [
  { value: 'all',      label: 'Semua' },
  { value: 'beat',     label: 'BeAT' },
  { value: 'genio',    label: 'Genio' },
  { value: 'scoopy',   label: 'Scoopy' },
  { value: 'vario125', label: 'Vario 125' },
  { value: 'vario160', label: 'Vario 160' },
  { value: 'stylo',    label: 'Stylo 160' },
  { value: 'pcx',      label: 'PCX 160' },
  { value: 'adv',      label: 'ADV 160' },
];

export function getBunga(tenor: number): number {
  if (tenor <= 12) return 0.055;
  if (tenor <= 18) return 0.069;
  if (tenor <= 24) return 0.072;
  if (tenor <= 30) return 0.075;
  if (tenor <= 36) return 0.078;
  return 0.085;
}

export function formatRp(num: number): string {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}
