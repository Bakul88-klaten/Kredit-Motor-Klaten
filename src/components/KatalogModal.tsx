'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import type { KatalogImage } from '@/lib/katalog-types';

interface Props {
  open: boolean;
  onClose: () => void;
  brand: 'Honda' | 'Yamaha';
  title: string;        // contoh: "BeAT Sporty CBS Plus"
  priceText: string;    // contoh: "Rp 21.270.000"
  images: KatalogImage[];
  onHitung: () => void;
  waHref: string;
}

export default function KatalogModal({ open, onClose, brand, title, priceText, images, onHitung, waHref }: Props) {
  const [mounted, setMounted] = useState(false);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [zoomed, setZoomed] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const zoomPoint = useRef<{ fx: number; fy: number } | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const count = images.length;

  useEffect(() => setMounted(true), []);

  // reset saat dibuka
  useEffect(() => {
    if (open) { setIndex(0); setZoomed(false); setDir(1); }
  }, [open, title]);

  // kunci scroll body, fokus, tombol keyboard
  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      lastFocus.current?.focus?.();
    };
  }, [open]);

  const go = useCallback((d: 1 | -1) => {
    if (count < 2) return;
    setZoomed(false);
    setDir(d);
    setIndex((i) => (i + d + count) % count);
  }, [count]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, go]);

  // posisikan scroll ke titik yang diketuk setelah zoom
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !zoomPoint.current) return;
    const { fx, fy } = zoomPoint.current;
    requestAnimationFrame(() => {
      el.scrollLeft = fx * el.scrollWidth - el.clientWidth / 2;
      el.scrollTop = fy * el.scrollHeight - el.clientHeight / 2;
    });
    zoomPoint.current = null;
  }, [zoomed]);

  if (!mounted || !open || count === 0) return null;
  const img = images[Math.min(index, count - 1)];

  const onStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    zoomPoint.current = {
      fx: (e.clientX - r.left + el.scrollLeft) / el.scrollWidth,
      fy: (e.clientY - r.top + el.scrollTop) / el.scrollHeight,
    };
    setZoomed((z) => !z);
  };

  return createPortal(
    <div
      className={`kmOverlay ${brand === 'Yamaha' ? 'kmYamaha' : 'kmHonda'}`}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="kmDialog" role="dialog" aria-modal="true" aria-labelledby="km-title">
        <button ref={closeRef} type="button" className="kmClose" aria-label="Tutup katalog" onClick={onClose}>✕</button>

        <div className="kmHead">
          <div className="kmEyebrow">Katalog &amp; Pilihan Warna</div>
          <h3 id="km-title" className="kmTitle">{brand} {title}</h3>
          <div className="kmPrice">{priceText} <span>· Harga OTR Klaten</span></div>
        </div>

        <div
          ref={stageRef}
          className={`kmStage${zoomed ? ' isZoomed' : ''}`}
          onClick={onStageClick}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null || zoomed) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          <div key={img.src} className={`kmSlide ${dir === 1 ? 'fromRight' : 'fromLeft'}`}>
            <div className="kmZoom">
              <Image
                src={img.src}
                alt={`${brand} ${title} - ${img.caption}`}
                fill
                sizes="(max-width: 900px) 100vw, 900px"
                className="kmImg"
                priority
              />
            </div>
          </div>

          {count > 1 && (
            <>
              <button type="button" className="kmNav kmPrev" aria-label="Foto sebelumnya" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
              <button type="button" className="kmNav kmNext" aria-label="Foto berikutnya" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
            </>
          )}
          <div key={zoomed ? 'z' : 'n'} className="kmHint" aria-hidden="true">{zoomed ? 'Ketuk untuk memperkecil' : '🔍 Ketuk gambar untuk zoom'}</div>
        </div>

        <div className="kmCaption">
          <span>{img.caption}</span>
          {count > 1 && <span className="kmCount">{index + 1} / {count}</span>}
        </div>

        {count > 1 && (
          <div className="kmThumbs" role="tablist" aria-label="Pilih foto katalog">
            {images.map((im, i) => (
              <button
                key={im.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={im.caption}
                className={i === index ? 'kmThumb active' : 'kmThumb'}
                onClick={() => { setZoomed(false); setDir(i >= index ? 1 : -1); setIndex(i); }}
              >
                <Image src={im.src} alt="" fill sizes="64px" style={{ objectFit: 'cover', objectPosition: 'top' }} />
              </button>
            ))}
          </div>
        )}

        <div className="kmFoot">
          <p className="kmNote">Warna dan tipe yang tersedia dapat berbeda sesuai stok. Konfirmasi ke Rio sebelum memesan.</p>
          <div className="kmCtas">
            <button type="button" className="kmBtnPrimary" onClick={onHitung}>Hitung Angsuran</button>
            <a className="kmBtnWa" href={waHref} target="_blank" rel="noopener noreferrer">💬 Tanya via WhatsApp</a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
