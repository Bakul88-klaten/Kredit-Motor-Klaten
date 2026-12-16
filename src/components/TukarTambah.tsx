import Link from 'next/link';

const WA = 'https://wa.me/628131556592?text=Halo%20Rio%2C%20saya%20mau%20tukar%20tambah%20motor%20lama%20saya%20dengan%20motor%20baru%20di%20Klaten';

const brands = ['Yamaha', 'Honda', 'Suzuki'];

const points = [
  { icon: '🔄', title: 'Motor Lama Jadi DP', desc: 'Nilai motor lama dipakai sebagai uang muka kredit motor baru.' },
  { icon: '💵', title: 'Tukar Tambah Cash', desc: 'Nilai motor lama mengurangi harga motor baru, sisanya bayar tunai.' },
  { icon: '🏠', title: 'Di Rumah atau Dealer', desc: 'Pengecekan motor bisa di rumah Anda atau langsung di dealer.' },
  { icon: '📄', title: 'Surat Lengkap', desc: 'Motor dengan surat-surat lengkap. Usia menyesuaikan jenis motor.' },
];

export default function TukarTambah() {
  return (
    <section className="section bgDark" id="tukar-tambah">
      <div className="sectionInner">
        <div className="ttWrap">
          <div className="ttIntro">
            <div className="sectionLabel">Promo Layanan</div>
            <h2 className="sectionTitle">Tukar Tambah<br />Motor Bekas Jadi Baru</h2>
            <p className="sectionDesc">
              Motor lama masih di rumah? Tukarkan dengan motor baru di Klaten. Motor lama bisa menjadi uang muka kredit, atau pilih tukar tambah cash.
            </p>
            <div className="ttBrands" aria-label="Motor lama yang bisa ditukar">
              <span className="ttBrandsLabel">Motor lama yang bisa ditukar:</span>
              {brands.map((b) => (
                <span key={b} className="ttBrand">{b}</span>
              ))}
            </div>
            <div className="ttCtas">
              <Link href="/tukar-tambah-motor-baru-klaten" className="ttBtnPrimary">Lihat Cara &amp; Syarat →</Link>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="ttBtnWa">Tanya Nilai Motor Lama</a>
            </div>
          </div>
          <div className="ttGrid">
            {points.map((p) => (
              <div key={p.title} className="ttCard">
                <div className="featureIcon">{p.icon}</div>
                <div className="featureTitle">{p.title}</div>
                <p className="featureDesc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
