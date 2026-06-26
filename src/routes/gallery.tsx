import heroImg from "@/assets/hero.jpg";
import suiteImg from "@/assets/suite.jpg";
import diningImg from "@/assets/dining.jpg";
import roomImg from "@/assets/room.jpg";
import eventsImg from "@/assets/events.jpg";
import conferenceImg from "@/assets/conference.jpg";

export function GalleryPage() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <p className="text-[11px] uppercase tracking-[0.3em] text-brand-accent mb-4">Gallery</p>
          <h2 className="font-serif text-4xl md:text-5xl italic">A glimpse of the lodge</h2>
          <p className="max-w-2xl mx-auto mt-6 text-brand-primary/70 leading-relaxed">
            From candle-lit dinners to garden suites and event halls — a visual walk through Cullinan Diamond Lodge.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {[
            { src: heroImg, alt: "Lodge exterior at golden hour" },
            { src: suiteImg, alt: "Diamond suite with jacuzzi" },
            { src: diningImg, alt: "Restaurant interior" },
            { src: roomImg, alt: "Luxury garden room" },
            { src: eventsImg, alt: "Wedding and events venue" },
            { src: conferenceImg, alt: "Conference room setup" },
          ].map((g) => (
            <div key={g.alt} className="overflow-hidden group">
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                width={800}
                height={800}
                className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}