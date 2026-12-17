'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const WA_HONDA = 'https://wa.me/628131556592?text=Halo%20Rio%2C%20saya%20mau%20tanya%20kredit%20motor%20Honda%20di%20Klaten';
const WA_YAMAHA = 'https://wa.me/628131556592?text=Halo%20Rio%2C%20saya%20mau%20tanya%20kredit%20motor%20Yamaha%20di%20Klaten';

export default function Header() {
  const pathname = usePathname();
  const isYamaha = pathname?.startsWith('/yamaha');
  const waLink = isYamaha ? WA_YAMAHA : WA_HONDA;

  return (
    <header className="header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <Link href="/" className="logo">KREDIT<span>MOTOR</span></Link>
      </div>
      <nav className="nav">
        <Link href={isYamaha ? '/yamaha#produk' : '/#produk'}>Motor</Link>
        <Link href={isYamaha ? '/yamaha#kalkulator' : '/#kalkulator'}>Kalkulator</Link>
        <Link href={isYamaha ? '/yamaha#keunggulan' : '/#keunggulan'}>Keunggulan</Link>
        <Link href={isYamaha ? '/yamaha#syarat' : '/#syarat'}>Syarat</Link>
        <Link href={isYamaha ? '/yamaha#kontak' : '/#kontak'}>Kontak</Link>
        <Link href="/daftar-harga-motor-honda-klaten">Daftar Harga</Link>
        <Link href="/tukar-tambah-motor-baru-klaten">Tukar Tambah</Link>
        <Link href="/#artikel">Artikel</Link>
      </nav>
      <a href={waLink} target="_blank" rel="noopener noreferrer" className="headerCta" style={{ background: isYamaha ? '#003087' : '#CC0000' }}>
        Chat Sekarang
      </a>
    </header>
  );
}
