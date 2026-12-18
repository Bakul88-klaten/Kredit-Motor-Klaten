// Konteks merek berdasarkan URL. Halaman Yamaha hanya boleh menaut ke halaman Yamaha (atau halaman netral),
// dan halaman Honda hanya ke halaman Honda (atau netral). Halaman netral: tukar tambah, artikel umum.
const YAMAHA_PATHS = ['/yamaha', '/daftar-harga-motor-yamaha-klaten', '/artikel/bengkel-yamaha-klaten'];

export function isYamahaPath(pathname?: string | null): boolean {
  if (!pathname) return false;
  const p = pathname.replace(/\/+$/, '') || '/';
  return YAMAHA_PATHS.some((x) => p === x || p.startsWith(x + '/'));
}
