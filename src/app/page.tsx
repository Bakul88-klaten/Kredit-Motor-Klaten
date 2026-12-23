import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TukarTambah from '@/components/TukarTambah';
import FaqHome from '@/components/FaqHome';
import Products from '@/components/Products';
import { motors } from '@/data/motors';
import { loadKatalog } from '@/lib/katalog';
import Kalkulator from '@/components/Kalkulator';
import Keunggulan from '@/components/Keunggulan';
import Syarat from '@/components/Syarat';
import Kontak from '@/components/Kontak';
import ArtikelSection from '@/components/ArtikelSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TukarTambah />
        <Products katalog={loadKatalog('honda', motors)} />
        <Kalkulator />
        <Keunggulan />
        <Syarat />
        <ArtikelSection />
        <FaqHome />
        <Kontak />
      </main>
      <Footer />
    </>
  );
}
