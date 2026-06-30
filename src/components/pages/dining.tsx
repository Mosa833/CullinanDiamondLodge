import diningImg from "@/assets/dining.jpg";
import restuarant from "@/assets/restuarant.jpeg";


export function DiningPage() {
  return (
    <section id="dining" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-16 items-center">
        <img
          src={restuarant}
          alt="Cullinan Diamond Lodge restaurant"
          loading="lazy"
          width={1400}
          height={1000}
          className="w-full aspect-[4/3] object-cover"
        />
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-brand-accent mb-4">The Restaurant</p>
          <h2 className="font-serif text-4xl md:text-5xl italic mb-6 leading-tight">
            Where every meal is an occasion.
          </h2>
          <p className="text-brand-primary/75 leading-relaxed mb-8">
            Our in-house restaurant is the social heart of the lodge — a candle-lit space serving contemporary South
            African cuisine made from local Pretoria-region produce. Open to overnight guests and walk-ins alike.
          </p>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between border-b border-brand-primary/10 pb-3">
              <span className="font-medium">Breakfast</span>
              <span className="text-brand-primary/60">07:00 — 10:00 · Full buffet</span>
            </li>
            <li className="flex justify-between border-b border-brand-primary/10 pb-3">
              <span className="font-medium">Lunch</span>
              <span className="text-brand-primary/60">12:30 — 14:30 · À la carte</span>
            </li>
            <li className="flex justify-between border-b border-brand-primary/10 pb-3">
              <span className="font-medium">Dinner</span>
              <span className="text-brand-primary/60">18:30 — 22:00 · Seasonal menu</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}