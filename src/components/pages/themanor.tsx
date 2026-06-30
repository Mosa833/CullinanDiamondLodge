
export function TheManorPage() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 md:px-8 py-24 md:py-32 text-center">      <p className="text-[11px] uppercase tracking-[0.3em] text-brand-accent mb-6">The Lodge</p>
      <h2 className="font-serif text-4xl md:text-5xl italic mb-8 leading-tight">
        A sanctuary in the heart of a diamond town.
      </h2>
      <p className="text-lg leading-relaxed text-brand-primary/75 max-w-3xl mx-auto">
        Cullinan Diamond Lodge offers 29 stylish rooms, an inviting restaurant, and gracious spaces for weddings,
        family celebrations, formal business meetings, conferences and team-building events. Each guest is welcomed
        into warm, thoughtfully appointed surrounds — a quiet retreat moments from the famous Cullinan Mine.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-brand-primary/10">
        <div className="text-center">
          <p className="font-serif text-4xl md:text-5xl text-brand-accent">29</p>
          <p className="text-[11px] uppercase tracking-widest text-brand-primary/60 mt-2">Stylish Rooms</p>
        </div>
        <div className="text-center">
          <p className="font-serif text-4xl md:text-5xl text-brand-accent">2</p>
          <p className="text-[11px] uppercase tracking-widest text-brand-primary/60 mt-2">Jacuzzi Suites</p>
        </div>
        <div className="text-center">
          <p className="font-serif text-4xl md:text-5xl text-brand-accent">4★</p>
          <p className="text-[11px] uppercase tracking-widest text-brand-primary/60 mt-2">Hospitality</p>
        </div>
        <div className="text-center">
          <p className="font-serif text-4xl md:text-5xl text-brand-accent">40min</p>
          <p className="text-[11px] uppercase tracking-widest text-brand-primary/60 mt-2">From Pretoria</p>
        </div>
      </div>
    </section>
  );
}