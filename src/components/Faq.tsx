import type { FaqItem } from '@/lib/kredit';

export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="faqList">
      {items.map((f) => (
        <details key={f.q} className="faqItem">
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
