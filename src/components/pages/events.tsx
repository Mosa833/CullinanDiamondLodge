import eventsImg from "@/assets/events.jpg";
import events from "@/assets/events.png";


export function EventsPage() {
  return (
    <section id="events" className="bg-brand-primary text-white/90 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <p className="text-[11px] uppercase tracking-[0.3em] text-brand-accent mb-4">Weddings · Conferences · Team Building</p>
          <h2 className="font-serif text-4xl md:text-5xl italic text-white mb-6 leading-tight">
            Spaces for life's important moments.
          </h2>
          <p className="text-white/70 leading-relaxed mb-8">
            Whether you are planning a wedding, special family event, formal business meeting, or a team-building day,
            our venues adapt to your occasion with seamless service and beautiful surrounds.
          </p>
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
            <div>
              <p className="font-serif text-3xl text-brand-accent">120</p>
              <p className="text-[10px] uppercase tracking-widest text-white/60 mt-1">Wedding guests</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-brand-accent">80</p>
              <p className="text-[10px] uppercase tracking-widest text-white/60 mt-1">Conference seats</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-brand-accent">∞</p>
              <p className="text-[10px] uppercase tracking-widest text-white/60 mt-1">Bespoke setups</p>
            </div>
          </div>
        </div>
        <img
          src={events}
          alt="Wedding and events venue at Cullinan Diamond Lodge"
          loading="lazy"
          width={1400}
          height={1000}
          className="w-full aspect-[4/3] object-cover order-1 md:order-2"
        />
      </div>
    </section>
  );
}