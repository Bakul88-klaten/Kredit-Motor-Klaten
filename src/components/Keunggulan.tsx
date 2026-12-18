import { motors } from '@/data/motors';
import { yamahaMotors } from '@/data/yamaha';

function buildFeatures(brand: 'Honda' | 'Yamaha') {
  const count = brand === 'Yamaha' ? yamahaMotors.length : motors.length;
  return [
    { icon: '⚡', title: 'Proses Cepat', desc: 'Pengajuan kredit diproses cepat. Survei hari ini, bisa bawa motor besok!' },
    { icon: '💰', title: 'DP Ringan', desc: `Uang muka mulai dari ${brand === 'Honda' ? '4' : '10'}%. Sesuaikan dengan kemampuan finansial Anda.` },
    { icon: '📋', title: 'Syarat Mudah', desc: 'Cukup KTP, KK, dan slip gaji. Proses pengajuan tidak berbelit-belit.' },
    { icon: '🏆', title: 'Resmi & Terpercaya', desc: `Motor ${brand} asli resmi dengan garansi pabrik. Surat-surat lengkap dan legal.` },
    { icon: '🤝', title: 'Konsultasi Gratis', desc: 'Konsultasikan kebutuhan Anda dengan Rio secara gratis via WhatsApp kapan saja.' },
    { icon: '🛵', title: `${count} Pilihan`, desc: `${count} varian motor ${brand} tersedia untuk semua segmen dan kebutuhan.` },
  ];
}

export default function Keunggulan({ brand = 'Honda' }: { brand?: 'Honda' | 'Yamaha' }) {
  const features = buildFeatures(brand);
  return (
    <section className="section bgDark2" id="keunggulan">
      <div className="sectionInner">
        <div className="sectionLabel">Kenapa Kami?</div>
        <h2 className="sectionTitle">Keunggulan<br />Layanan Kami</h2>
        <div className="featuresGrid">
          {features.map((f) => (
            <div key={f.title} className="featureItem">
              <div className="featureIcon">{f.icon}</div>
              <div className="featureTitle">{f.title}</div>
              <p className="featureDesc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
