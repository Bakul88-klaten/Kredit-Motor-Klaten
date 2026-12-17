import { hitungAngsuran, rp } from '@/lib/kredit';

interface Item { id: string; name: string; series: string; price: number }

export default function HargaTable({ items, brand }: { items: Item[]; brand: 'Honda' | 'Yamaha' }) {
  return (
    <div className="hargaTableWrap">
      <table className="hargaTable">
        <thead>
          <tr>
            <th scope="col">Varian</th>
            <th scope="col">Harga OTR Klaten</th>
            <th scope="col">DP 20%</th>
            <th scope="col">Angsuran 24 bln</th>
            <th scope="col">Angsuran 36 bln</th>
          </tr>
        </thead>
        <tbody>
          {items.map((m) => {
            const a24 = hitungAngsuran(m.price, 20, 24);
            const a36 = hitungAngsuran(m.price, 20, 36);
            return (
              <tr key={m.id}>
                <th scope="row">{brand} {m.name}</th>
                <td>{rp(m.price)}</td>
                <td>{rp(a24.dp)}</td>
                <td>{rp(a24.angsuran)}</td>
                <td>{rp(a36.angsuran)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
