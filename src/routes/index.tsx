import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import heroImg from "@/assets/hero.jpg";
import suiteImg from "@/assets/suite.jpg";
import roomImg from "@/assets/room.jpg";
import diningImg from "@/assets/dining.jpg";
import eventsImg from "@/assets/events.jpg";
import conferenceImg from "@/assets/conference.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cullinan Diamond Lodge — Boutique Hotel near Pretoria" },
      {
        name: "description",
        content:
          "A heritage boutique lodge in Cullinan, Gauteng. 29 stylish rooms, two jacuzzi suites, an in-house restaurant, weddings, conferences and team-building.",
      },
      { property: "og:title", content: "Cullinan Diamond Lodge" },
      {
        property: "og:description",
        content:
          "29 rooms, two jacuzzi suites, restaurant, weddings and conferences in the historic diamond town just east of Pretoria.",
      },
    ],
  }),
  component: Index,
});

type Review = {
  name: string;
  rating: number;
  body: string;
  when: string;
};

const initialReviews: Review[] = [
  {
    name: "Elizabeth W.",
    rating: 5,
    body: "A truly magical stay. The attention to detail in the rooms is unmatched. We felt like royalty from start to finish.",
    when: "Stayed May 2024",
  },
  {
    name: "Marcus J.",
    rating: 5,
    body: "Perfectly located for the mine tour. The breakfast in the garden was the highlight of our trip to South Africa.",
    when: "Stayed June 2024",
  },
  {
    name: "Sarah C.",
    rating: 5,
    body: "The mix of historical architecture and modern amenities was seamless. Highly recommended for couples.",
    when: "Stayed July 2024",
  },
];

function Index() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  return (
    <div className="bg-brand-cream font-sans text-brand-primary min-h-screen">
      <Toaster richColors position="top-center" />

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-brand-cream/85 backdrop-blur-md border-b border-brand-primary/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-8 py-5">
          <a href="#top" className="text-xl md:text-2xl font-serif font-bold tracking-tight">
            CULLINAN <span className="text-brand-accent italic font-normal">Diamond Lodge</span>
          </a>
          <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-medium">
            <a href="#about" className="hover:text-brand-accent transition-colors">The Manor</a>
            <a href="#rooms" className="hover:text-brand-accent transition-colors">Suites</a>
            <a href="#dining" className="hover:text-brand-accent transition-colors">Dining</a>
            <a href="#conference" className="hover:text-brand-accent transition-colors">Conferencing</a>
            <a href="#gallery" className="hover:text-brand-accent transition-colors">Gallery</a>
            <a href="#events" className="hover:text-brand-accent transition-colors">Events</a>
            <a href="#reviews" className="hover:text-brand-accent transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-brand-accent transition-colors">Contact</a>
          </div>
          <button
            onClick={() => setBookingOpen(true)}
            className="bg-brand-primary text-white px-5 py-3 text-[11px] uppercase tracking-widest hover:bg-brand-accent transition-colors"
          >
            Book Your Stay
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section id="top" className="relative h-[85vh] min-h-[560px] flex items-center justify-center overflow-hidden">
        <img
          src={heroImg}
          alt="Cullinan Diamond Lodge exterior at golden hour"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 text-center text-white max-w-3xl px-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-brand-accent mb-6">Cullinan · Gauteng · South Africa</p>
          <h1 className="font-serif text-5xl md:text-7xl mb-6 leading-tight">
            Where Heritage Meets Elegance
          </h1>
          <p className="text-lg md:text-xl mb-10 font-light tracking-wide max-w-2xl mx-auto">
            A beautiful establishment reflecting the unique ambiance of the little mining and holiday town just east of Pretoria.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setBookingOpen(true)}
              className="bg-brand-accent text-white px-8 py-4 text-xs uppercase tracking-widest hover:bg-brand-accent-dark transition-colors"
            >
              Book Your Stay
            </button>
            <a
              href="#rooms"
              className="border border-white/60 text-white px-8 py-4 text-xs uppercase tracking-widest hover:bg-white hover:text-brand-primary transition-colors"
            >
              Explore The Suites
            </a>
          </div>
        </div>
      </section>

      {/* Booking Strip */}
      <div className="max-w-6xl mx-auto -mt-14 relative z-20 bg-white shadow-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-4 gap-6 items-end mx-4 md:mx-auto">
        <BookingField label="Arrival" id="strip-arrival" type="date" />
        <BookingField label="Departure" id="strip-departure" type="date" />
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Guests</label>
          <select className="w-full border-b border-stone-200 py-2 text-sm focus:outline-none focus:border-brand-accent bg-transparent">
            <option>2 Adults</option>
            <option>1 Adult</option>
            <option>3 Adults</option>
            <option>Family (2A + Kids)</option>
          </select>
        </div>
        <button
          onClick={() => setBookingOpen(true)}
          className="w-full bg-brand-primary text-white py-4 uppercase text-xs tracking-widest font-bold hover:bg-brand-accent transition-colors"
        >
          Check Availability
        </button>
      </div>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto px-6 md:px-8 py-24 md:py-32 text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-brand-accent mb-6">The Lodge</p>
        <h2 className="font-serif text-4xl md:text-5xl italic mb-8 leading-tight">
          A sanctuary in the heart of a diamond town.
        </h2>
        <p className="text-lg leading-relaxed text-brand-primary/75 max-w-3xl mx-auto">
          Cullinan Diamond Lodge offers 29 stylish rooms, an inviting restaurant, and gracious spaces for weddings,
          family celebrations, formal business meetings, conferences and team-building events. Each guest is welcomed
          into warm, thoughtfully appointed surrounds — a quiet retreat moments from the famous Cullinan Mine.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-brand-primary/10">
          <Stat value="29" label="Stylish Rooms" />
          <Stat value="2" label="Jacuzzi Suites" />
          <Stat value="4★" label="Hospitality" />
          <Stat value="40min" label="From Pretoria" />
        </div>
      </section>

      {/* Rooms */}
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
            <RoomCard
              img={suiteImg}
              tag="Signature Suite"
              title="Diamond Suite with Jacuzzi"
              body="Two breathtaking suites featuring twin showers and a jacuzzi bath — designed to relax and unwind after a long day of exploring."
              features={["Jacuzzi bath", "Twin showers", "King bed", "Private porch"]}
            />
            <RoomCard
              img={roomImg}
              tag="Classic"
              title="Luxury Garden Room"
              body="Warm, elegant rooms with en-suite bathrooms and direct garden access — perfect for couples and business travellers alike."
              features={["En-suite bathroom", "Air conditioning", "DSTV", "Coffee station"]}
            />
          </div>
        </div>
      </section>

      {/* Dining */}
      <section id="dining" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-16 items-center">
          <img
            src={diningImg}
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
              <DiningRow label="Breakfast" detail="07:00 — 10:00 · Full buffet" />
              <DiningRow label="Lunch" detail="12:30 — 14:30 · À la carte" />
              <DiningRow label="Dinner" detail="18:30 — 22:00 · Seasonal menu" />
            </ul>
          </div>
        </div>
      </section>

      {/* Events */}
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
              <EventStat value="120" label="Wedding guests" />
              <EventStat value="80" label="Conference seats" />
              <EventStat value="∞" label="Bespoke setups" />
            </div>
          </div>
          <img
            src={eventsImg}
            alt="Wedding and events venue at Cullinan Diamond Lodge"
            loading="lazy"
            width={1400}
            height={1000}
            className="w-full aspect-[4/3] object-cover order-1 md:order-2"
          />
        </div>
      </section>

      {/* Conferencing */}
      <section id="conference" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-16 items-center">
          <img
            src={conferenceImg}
            alt="Conference room set-up at Cullinan Diamond Lodge"
            loading="lazy"
            width={1400}
            height={1000}
            className="w-full aspect-[4/3] object-cover"
          />
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-brand-accent mb-4">Conferencing</p>
            <h2 className="font-serif text-4xl md:text-5xl italic mb-6 leading-tight">
              Close to the city, far from the rat race.
            </h2>
            <p className="text-brand-primary/75 leading-relaxed mb-6">
              Our lodge accommodates <strong>100 delegates classroom-style</strong> and <strong>60 in a U-shape</strong>.
              Conferencing facilities are fully equipped with whiteboards, data projectors and ample provision for
              delegates' laptops and devices. A tranquil setting where teams can meet, eat and sleep — all in one place.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              <div className="border-l-2 border-brand-accent pl-4">
                <p className="text-[11px] uppercase tracking-widest text-brand-accent mb-2 font-bold">Full Day</p>
                <ul className="text-sm space-y-1 text-brand-primary/75">
                  <li>Arrival snack · tea, coffee &amp; juice</li>
                  <li>Full set-up &amp; PA system</li>
                  <li>Mid-morning tea break</li>
                  <li>Lunch</li>
                  <li>Afternoon tea break</li>
                </ul>
              </div>
              <div className="border-l-2 border-brand-accent pl-4">
                <p className="text-[11px] uppercase tracking-widest text-brand-accent mb-2 font-bold">Half Day</p>
                <ul className="text-sm space-y-1 text-brand-primary/75">
                  <li>Arrival snack · tea, coffee &amp; juice</li>
                  <li>Full set-up &amp; PA system</li>
                  <li>Mid-morning tea break</li>
                  <li>Lunch</li>
                </ul>
              </div>
            </div>
            <p className="text-xs uppercase tracking-widest text-brand-primary/60 mt-6">
              Team-building activities on request
            </p>
            <button
              onClick={() => setBookingOpen(true)}
              className="mt-8 bg-brand-primary text-white px-6 py-3 text-[11px] uppercase tracking-widest hover:bg-brand-accent transition-colors"
            >
              Enquire about a conference
            </button>
          </div>
        </div>
      </section>

      {/* Gallery */}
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

      {/* Reviews */}
      <section id="reviews" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <p className="text-[11px] uppercase tracking-[0.3em] text-brand-accent mb-4">Reviews</p>
            <h2 className="font-serif text-4xl md:text-5xl italic">Guest Experiences</h2>
            <p className="text-stone-500 mt-4 uppercase text-xs tracking-widest">Real stories from our visitors</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((r, i) => (
              <article key={i} className="bg-white p-8 border border-stone-100 shadow-sm flex flex-col">
                <div className="text-brand-accent mb-4 text-sm tracking-widest">
                  {"★".repeat(r.rating)}
                  <span className="text-stone-200">{"★".repeat(5 - r.rating)}</span>
                </div>
                <p className="italic text-stone-600 mb-6 font-serif flex-1">"{r.body}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center text-[11px] font-bold text-brand-primary">
                    {r.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest">{r.name}</p>
                    <p className="text-[10px] text-stone-400">{r.when}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <ReviewForm
            onSubmit={(r) => {
              setReviews([r, ...reviews]);
              toast.success("Thank you — your review has been posted.");
            }}
          />
        </div>
      </section>

      {/* Contact + Map */}
      <section id="contact" className="bg-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <p className="text-[11px] uppercase tracking-[0.3em] text-brand-accent mb-4">Contact Us</p>
            <h2 className="font-serif text-4xl md:text-5xl italic">Find your way to us</h2>
            <p className="max-w-2xl mx-auto mt-6 text-brand-primary/70 leading-relaxed">
              Located in the historic diamond town of Cullinan, just 40 minutes east of Pretoria.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="border-t-2 border-brand-accent pt-6">
              <h5 className="font-serif text-xl mb-3">Address</h5>
              <p className="text-sm text-brand-primary/75 leading-relaxed">
                81 Oak Avenue<br />Cullinan, 1000<br />Gauteng, South Africa
              </p>
            </div>
            <div className="border-t-2 border-brand-accent pt-6">
              <h5 className="font-serif text-xl mb-3">Reservations</h5>
              <p className="text-sm text-brand-primary/75 leading-relaxed">
                reservations@cullinanlodge.co.za<br />+27 (0)12 734 0000
              </p>
            </div>
            <div className="border-t-2 border-brand-accent pt-6">
              <h5 className="font-serif text-xl mb-3">Reception Hours</h5>
              <p className="text-sm text-brand-primary/75 leading-relaxed">
                Mon — Sun · 07:00 — 22:00<br />Late check-in by arrangement
              </p>
            </div>
          </div>
          <div className="overflow-hidden shadow-2xl border border-stone-100">
            <iframe
              title="Map to Cullinan Diamond Lodge"
              src="https://www.google.com/maps?q=Cullinan+Diamond+Lodge,+Cullinan,+South+Africa&output=embed"
              width="100%"
              height="450"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full block border-0"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-primary text-white/70 py-16 px-6 md:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h4 className="text-white font-serif text-2xl mb-4">CULLINAN <span className="text-brand-accent italic font-normal">Diamond Lodge</span></h4>
            <p className="max-w-sm mb-6 leading-relaxed">
              Nestled in the historic diamond mining town just east of Pretoria, offering a blend of heritage charm and
              contemporary hospitality.
            </p>
            <button
              onClick={() => setBookingOpen(true)}
              className="bg-brand-accent text-white px-6 py-3 text-[11px] uppercase tracking-widest hover:bg-brand-accent-dark transition-colors"
            >
              Book Your Stay
            </button>
          </div>
          <div className="space-y-2 text-sm">
            <h5 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Visit</h5>
            <p>Cullinan, Gauteng</p>
            <p>South Africa</p>
            <p className="pt-2 text-white/50">40 minutes from Pretoria</p>
          </div>
          <div className="space-y-2 text-sm">
            <h5 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Contact</h5>
            <p>reservations@cullinanlodge.co.za</p>
            <p>+27 (0)12 734 0000</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-2 md:gap-0 justify-between text-[10px] uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Cullinan Diamond Lodge</p>
          <p>Heritage Excellence · 4-Star Hospitality</p>
        </div>
      </footer>

      <BookingDialog open={bookingOpen} onOpenChange={setBookingOpen} />
    </div>
  );
}

function BookingField({ label, id, type }: { label: string; id: string; type: string }) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">
        {label}
      </label>
      <input
        id={id}
        type={type}
        className="w-full border-b border-stone-200 py-2 text-sm focus:outline-none focus:border-brand-accent bg-transparent"
      />
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="font-serif text-4xl md:text-5xl text-brand-accent">{value}</p>
      <p className="text-[11px] uppercase tracking-widest text-brand-primary/60 mt-2">{label}</p>
    </div>
  );
}

function EventStat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-serif text-3xl text-brand-accent">{value}</p>
      <p className="text-[10px] uppercase tracking-widest text-white/60 mt-1">{label}</p>
    </div>
  );
}

function DiningRow({ label, detail }: { label: string; detail: string }) {
  return (
    <li className="flex justify-between border-b border-brand-primary/10 pb-3">
      <span className="font-medium">{label}</span>
      <span className="text-brand-primary/60">{detail}</span>
    </li>
  );
}

function RoomCard({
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

function ReviewForm({ onSubmit }: { onSubmit: (r: Review) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim().slice(0, 80);
    const trimmedBody = body.trim().slice(0, 800);
    if (!trimmedName || !trimmedBody) {
      toast.error("Please add your name and a short review.");
      return;
    }
    onSubmit({
      name: trimmedName,
      rating,
      body: trimmedBody,
      when: `Posted ${new Date().toLocaleDateString(undefined, { month: "long", year: "numeric" })}`,
    });
    setName("");
    setEmail("");
    setRating(5);
    setBody("");
  }

  return (
    <div className="mt-16 max-w-2xl mx-auto bg-white p-8 md:p-10 border border-stone-100 shadow-sm">
      <h3 className="font-serif text-2xl text-center mb-8">Share Your Story</h3>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            maxLength={80}
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-brand-cream border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent"
          />
          <input
            type="email"
            placeholder="Email Address (optional)"
            maxLength={255}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-brand-cream border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent"
          />
        </div>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-full bg-brand-cream border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent"
        >
          <option value={5}>Rating: 5 Stars</option>
          <option value={4}>Rating: 4 Stars</option>
          <option value={3}>Rating: 3 Stars</option>
          <option value={2}>Rating: 2 Stars</option>
          <option value={1}>Rating: 1 Star</option>
        </select>
        <textarea
          placeholder="Your Experience"
          rows={4}
          required
          maxLength={800}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="w-full bg-brand-cream border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent"
        />
        <button
          type="submit"
          className="w-full bg-brand-primary text-white py-4 uppercase text-xs tracking-widest font-bold hover:bg-brand-accent transition-colors"
        >
          Post Review
        </button>
      </form>
    </div>
  );
}

function BookingDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onOpenChange(false);
      toast.success("Booking request received! We'll be in touch within 2 hours.");
      (e.target as HTMLFormElement).reset();
    }, 600);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="bg-brand-cream max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-brand-primary text-white px-8 py-6 flex items-center justify-between sticky top-0">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-brand-accent">Reservations</p>
            <h3 className="font-serif text-2xl mt-1">Book Your Stay</h3>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="text-white/70 hover:text-white text-2xl leading-none"
            aria-label="Close booking form"
          >
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            <FormField label="Full Name" name="name" type="text" required maxLength={80} />
            <FormField label="Email" name="email" type="email" required maxLength={255} />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <FormField label="Phone" name="phone" type="tel" required maxLength={30} />
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Room Type</label>
              <select
                name="room"
                required
                className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent"
              >
                <option value="diamond">Diamond Suite with Jacuzzi</option>
                <option value="luxury">Luxury Garden Room</option>
                <option value="standard">Standard Room</option>
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <FormField label="Check-in" name="checkin" type="date" required />
            <FormField label="Check-out" name="checkout" type="date" required />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Adults</label>
              <select
                name="adults"
                className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent"
              >
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Children</label>
              <select
                name="children"
                className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent"
              >
                <option>0</option>
                <option>1</option>
                <option>2</option>
                <option>3</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Special Requests</label>
            <textarea
              name="notes"
              rows={3}
              maxLength={500}
              placeholder="Anniversary, dietary requirements, conference setup, etc."
              className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-brand-primary text-white py-4 uppercase text-xs tracking-widest font-bold hover:bg-brand-accent transition-colors disabled:opacity-60"
          >
            {submitting ? "Sending…" : "Request Booking"}
          </button>
          <p className="text-[11px] text-stone-500 text-center">
            Our concierge will contact you within 2 hours to confirm details.
          </p>
        </form>
      </div>
    </div>
  );
}

function FormField({
  label,
  name,
  type,
  required,
  maxLength,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  maxLength?: number;
}) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent"
      />
    </div>
  );
}
