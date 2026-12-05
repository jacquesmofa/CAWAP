type Item = { src: string; alt: string; caption: string };
type Props = { label?: string; heading: string; intro: string; featured: Item[]; items: Item[] };

const small = (src: string) => src.replace(/\.jpg$/, '-800.jpg');

export default function PartnerPhotos({ label, heading, intro, featured, items }: Props) {
  return (
    <section className="py-20 bg-gray-50" aria-labelledby="partner-photos-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          {label && <p className="text-sm font-semibold uppercase tracking-widest text-[#8a7520] mb-3">{label}</p>}
          <h2 id="partner-photos-heading" className="text-4xl font-bold text-gray-800 mb-4">{heading}</h2>
          <p className="text-lg text-gray-600 leading-relaxed">{intro}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 mb-6">
          {featured.map((it) => (
            <figure key={it.src} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <img src={it.src} srcSet={`${small(it.src)} 800w, ${it.src} 1600w`} sizes="(min-width: 768px) 50vw, 100vw" alt={it.alt} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
              <figcaption className="px-5 py-4 text-base font-semibold text-gray-800">{it.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <figure key={it.src} className="overflow-hidden rounded-xl bg-white shadow-sm">
              <img src={small(it.src)} alt={it.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="px-3 py-2.5 text-sm text-gray-700">{it.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
