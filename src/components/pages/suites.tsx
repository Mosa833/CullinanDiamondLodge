import suiteImg from "@/assets/suite.jpg";
import roomImg from "@/assets/room.jpg";
import room1 from "@/assets/room-1.png";
import room2 from "@/assets/room2.png";

export function SuitesPage() {
  return (
    <section id="rooms" className="bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <p className="text-[11px] uppercase tracking-[0.3em] text-brand-accent mb-4">Accommodation</p>
          <h2 className="font-serif text-4xl md:text-5xl italic">Refined Rest</h2>
          <p className="max-w-2xl mx-auto mt-6 text-brand-primary/70 leading-relaxed">
            29 luxurious rooms with single and double beds in warm, comfortable surrounds — each with an en-suite
            bathroom, air conditioning, DSTV and a private coffee station. Step out onto your own little porch.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <article className="group">
            <div className="overflow-hidden">
              <img
                src={room1}
                alt="Diamond Suite with Jacuzzi"
                loading="lazy"
                width={800}
                height={1200}
                className="w-11/12 mx-auto aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="pt-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-brand-accent mb-2">Signature Suite</p>
              <h3 className="font-serif text-2xl mb-3">Diamond Suite with Jacuzzi</h3>
              <p className="text-brand-primary/77 leading-relaxed mb-4">
                Two breathtaking suites featuring twin showers and a jacuzzi bath — designed to relax and unwind after a long day of exploring.
              </p>
              <ul className="flex flex-wrap gap-2">
                {["Jacuzzi bath", "Twin showers", "King bed", "Private porch"].map((f) => (
                  <li key={f} className="text-[11px] uppercase tracking-widest border border-brand-primary/15 px-3 py-1">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="group">
            <div className="overflow-hidden">
             <img
                src={room2}
                alt="Luxury Garden Room"
                loading="lazy"
                width={1200}
                height={1500}
                className="w-11/12 mx-auto aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="pt-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-brand-accent mb-2">Classic</p>
              <h3 className="font-serif text-2xl mb-3">Luxury Garden Room</h3>
              <p className="text-brand-primary/70 leading-relaxed mb-4">
                Warm, elegant rooms with en-suite bathrooms and direct garden access — perfect for couples and business travellers alike.
              </p>
              <ul className="flex flex-wrap gap-2">
                {["En-suite bathroom", "Air conditioning", "DSTV", "Coffee station"].map((f) => (
                  <li key={f} className="text-[11px] uppercase tracking-widest border border-brand-primary/15 px-3 py-1">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}