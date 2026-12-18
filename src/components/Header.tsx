'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isYamahaPath } from '@/lib/brand';

const WA_HONDA = 'https://wa.me/628131556592?text=Halo%20Rio%2C%20saya%20mau%20tanya%20kredit%20motor%20Honda%20di%20Klaten';
const WA_YAMAHA = 'https://wa.me/628131556592?text=Halo%20Rio%2C%20saya%20mau%20tanya%20kredit%20motor%20Yamaha%20di%20Klaten';

export default function Header() {
  const pathname = usePathname();
  const isYamaha = isYamahaPath(pathname);
  const waLink = isYamaha ? WA_YAMAHA : WA_HONDA;
  const home = isYamaha ? '/yamaha' : '/';

  return (
    <header className="header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <Link href={home} className="logo">KREDIT<span>MOTOR</span></Link>
      </div>
      <nav className="nav">
        <Link href={isYamaha ? '/yamaha#produk' : '/#produk'}>Motor</Link>
        <Link href={isYamaha ? '/yamaha#kalkulator' : '/#kalkulator'}>Kalkulator</Link>
        <Link href={isYamaha ? '/yamaha#keunggulan' : '/#keunggulan'}>Keunggulan</Link>
        <Link href={isYamaha ? '/yamaha#syarat' : '/#syarat'}>Syarat</Link>
        <Link href={isYamaha ? '/yamaha#kontak' : '/#kontak'}>Kontak</Link>
        <Link href={isYamaha ? '/daftar-harga-motor-yamaha-klaten' : '/daftar-harga-motor-honda-klaten'}>Daftar Harga</Link>
        <Link href="/tukar-tambah-motor-baru-klaten">Tukar Tambah</Link>
        {isYamaha ? (
          <Link href="/artikel/bengkel-yamaha-klaten">Bengkel Yamaha</Link>
        ) : (
          <Link href="/#artikel">Artikel</Link>
        )}
      </nav>
      <a href={waLink} target="_blank" rel="noopener noreferrer" className="headerCta" style={{ background: isYamaha ? '#003087' : '#CC0000' }}>
        Chat Sekarang
      </a>
    </header>
  );
}
