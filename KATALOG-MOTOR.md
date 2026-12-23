# Panduan Katalog & Warna Motor

Tombol **"Katalog & Warna"** di kartu motor muncul otomatis kalau ada foto katalog untuk motor itu.
**Tidak perlu mengubah kode**, cukup upload foto ke folder yang tepat, lalu commit. Vercel akan build ulang otomatis.

## Letak folder

```
public/katalog/honda/<seri>/                 -> tampil untuk SEMUA varian di seri itu
public/katalog/honda/<seri>/<id-motor>/      -> tampil HANYA untuk varian itu (tampil lebih dulu)
public/katalog/yamaha/<seri>/                -> sama, untuk Yamaha
```

| Seri | Nama folder |
|---|---|
| BeAT | `beat` |
| Genio | `genio` |
| Scoopy | `scoopy` |
| Vario 125 | `vario-125` |
| Vario 160 (Vario EVO) | `vario-160` (belum ada foto) |
| Stylo 160 | `stylo-160` |
| PCX 160 | `pcx-160` |
| ADV 160 | `adv-160` (belum ada foto) |
| Yamaha | `mio`, `freego`, `filano`, `aerox`, `nmax`, `lexi`, `xmax` |

**Folder khusus varian** memakai id motor dari `src/data/motors.ts`, misalnya `vario125-street`, `vario125-cbs`, `vario125-iss`, `scoopy-fashion`, `scoopy-prestige`.
Contoh: `public/katalog/honda/vario-125/vario125-street/01-vario-125-street.webp`.

## Aturan nama file
- Format: `.webp`, `.jpg`, `.jpeg`, `.png`, atau `.avif`.
- **Urutan tampil mengikuti nama file**, jadi awali dengan nomor: `01-...`, `02-...`, `03-...`.
- **Keterangan di popup diambil dari nama file.** `03-scoopy-pilihan-warna.webp` tampil sebagai "Scoopy Pilihan Warna".
- Foto baru cukup diberi nomor berikutnya (misal `03-...`) agar muncul di urutan akhir.

## Cara upload lewat HP / browser
1. Buka repo di GitHub, masuk ke folder tujuan (misal `public/katalog/honda/beat`).
2. Tekan **Add file, lalu Upload files**, pilih foto, tekan **Commit changes**.
3. Tunggu Vercel selesai deploy (sekitar 1 menit). Tombol dan foto muncul otomatis.

## Ukuran foto yang disarankan
- Lebar maksimal sekitar 1200 px, ukuran file di bawah 200 KB, format WebP paling hemat.
- Foto besar dari kamera (beberapa MB) akan memperlambat popup. Kecilkan dulu sebelum upload.
