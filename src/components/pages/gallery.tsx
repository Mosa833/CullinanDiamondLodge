import heroImg from "@/assets/hero.jpg";
import suiteImg from "@/assets/suite.jpg";
import diningImg from "@/assets/dining.jpg";
import roomImg from "@/assets/room.jpg";

import events from "@/assets/events.png";
import event4 from "@/assets/event-4.png";
import event3 from "@/assets/event-3.png";

import place1 from "@/assets/place-1.png";
import place2 from "@/assets/place-2.png";
import place3 from "@/assets/place-3.png";
import place4 from "@/assets/place-4.png";

import staff1 from "@/assets/staff-1.png";
import staff2 from "@/assets/staff-2.png";
import staff3 from "@/assets/staff-3.png";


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
            { src: place1, alt: "Lodge exterior at golden hour" },
            { src: place3, alt: "Restaurant interior" },
            { src: place4, alt: "Luxury garden room" },
            { src: events, alt: "Lodge exterior at golden hour" },
            { src: event3, alt: "Restaurant interior" },
            { src: event4, alt: "Luxury garden room" } ,
            { src: staff1, alt: "Lodge exterior at golden hour" },
            { src: staff2, alt: "Restaurant interior" },
            { src: staff3, alt: "Luxury garden room" } 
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