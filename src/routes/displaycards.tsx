import { createFileRoute } from '@tanstack/react-router'

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="font-serif text-4xl md:text-5xl text-brand-accent">{value}</p>
      <p className="text-[11px] uppercase tracking-widest text-brand-primary/60 mt-2">{label}</p>
    </div>
  );
}

export function EventStat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-serif text-3xl text-brand-accent">{value}</p>
      <p className="text-[10px] uppercase tracking-widest text-white/60 mt-1">{label}</p>
    </div>
  );
}

export function DiningRow({ label, detail }: { label: string; detail: string }) {
  return (
    <li className="flex justify-between border-b border-brand-primary/10 pb-3">
      <span className="font-medium">{label}</span>
      <span className="text-brand-primary/60">{detail}</span>
    </li>
  );
}

export function RoomCard({
  img,
  tag,
  title,
  body,
  features,
}: {
  img: string;
  tag: string;
  title: string;
  body: string;
  features: string[];
}) {
  return (
    <article className="group">
      <div className="overflow-hidden">
        <img
          src={img}
          alt={title}
          loading="lazy"
          width={1200}
          height={1500}
          className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <div className="pt-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-brand-accent mb-2">{tag}</p>
        <h3 className="font-serif text-2xl mb-3">{title}</h3>
        <p className="text-brand-primary/70 leading-relaxed mb-4">{body}</p>
        <ul className="flex flex-wrap gap-2">
          {features.map((f) => (
            <li key={f} className="text-[11px] uppercase tracking-widest border border-brand-primary/15 px-3 py-1">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}