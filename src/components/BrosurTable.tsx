import { brosurHonda, BROSUR_TENOR } from '@/data/brosur';
import { rp } from '@/lib/kredit';

interface Item { id: string; name: string; price: number }

export default function BrosurTable({ items }: { items: Item[] }) {
  return (
    <div className="hargaTableWrap">
      <table className="hargaTable brosurTable">
        <thead>
          <tr>
            <th scope="col">Varian &amp; Harga OTR</th>
            <th scope="col">DP Bayar</th>
            {BROSUR_TENOR.map((t) => (
              <th key={t} scope="col">{t} bln</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((m) => {
            const b = brosurHonda[m.id];
            if (!b) return null;
            return b.opsi.map((o, i) => (
              <tr key={`${m.id}-${i}`} className={i === 0 ? 'brosurFirst' : undefined}>
                {i === 0 && (
                  <th scope="row" rowSpan={b.opsi.length} className="brosurVarian">
                    Honda {m.name}
                    <span className="brosurKode">{b.kode}</span>
                    <span className="brosurOtr">{rp(m.price)}</span>
                  </th>
                )}
                <td>{rp(o.dp)}</td>
                <td>{rp(o.a29)}</td>
                <td>{rp(o.a35)}</td>
                <td>{rp(o.a47)}</td>
              </tr>
            ));
          })}
        </tbody>
      </table>
    </div>
  );
}
