import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import heroImg from "@/assets/hero.jpg";
import view from "@/assets/view-CDL.jpeg";


// Change these imports from @/routes/ to your new components path:
import { TheManorPage } from "@/components/pages/themanor.tsx";
import { SuitesPage } from "@/components/pages/suites.tsx";
import { DiningPage } from "@/components/pages/dining.tsx";
import { ConferencingPage } from "@/components/pages/conference.tsx";
import { GalleryPage } from "@/components/pages/gallery.tsx";
import { EventsPage } from "@/components/pages/events.tsx";
import { ReviewsPage } from "@/components/pages/reviews.tsx";
import { ContactPage } from "@/components/pages/contacts.tsx";

export const Route = createFileRoute("/")({

  component: Index,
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
  // Manage navigation view state cleanly
  const [activeTab, setActiveTab] = useState<"all" | "manor" | "suites" | "dining" | "conference" | "gallery" | "events" | "reviews" | "contact">("all");

  return (
    <div className="bg-brand-cream font-sans text-brand-primary min-h-screen">
      <Toaster richColors position="top-center" />

      {/* SINGLE UNIFORM NAVIGATION HEADER BAR */}
      <nav className="sticky top-0 z-40 bg-brand-cream/85 backdrop-blur-md border-b border-brand-primary/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-8 py-5">
          <button onClick={() => setActiveTab("all")} className="text-xl md:text-2xl font-serif font-bold tracking-tight text-brand-primary text-left">
            CULLINAN <span className="text-brand-accent italic font-normal">Diamond Lodge</span>
          </button>
          
          <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-medium">
            <button onClick={() => setActiveTab("manor")} className={`${activeTab === "manor" ? "text-brand-accent" : "text-brand-primary/80 hover:text-brand-accent"} transition-colors`}>THE MANOR</button>
            <button onClick={() => setActiveTab("suites")} className={`${activeTab === "suites" ? "text-brand-accent" : "text-brand-primary/80 hover:text-brand-accent"} transition-colors`}>SUITES</button>
            <button onClick={() => setActiveTab("dining")} className={`${activeTab === "dining" ? "text-brand-accent" : "text-brand-primary/80 hover:text-brand-accent"} transition-colors`}>DINING</button>
            <button onClick={() => setActiveTab("conference")} className={`${activeTab === "conference" ? "text-brand-accent" : "text-brand-primary/80 hover:text-brand-accent"} transition-colors`}>CONFERENCING</button>
            <button onClick={() => setActiveTab("gallery")} className={`${activeTab === "gallery" ? "text-brand-accent" : "text-brand-primary/80 hover:text-brand-accent"} transition-colors`}>GALLERY</button>
            <button onClick={() => setActiveTab("events")} className={`${activeTab === "events" ? "text-brand-accent" : "text-brand-primary/80 hover:text-brand-accent"} transition-colors`}>EVENTS</button>
            <button onClick={() => setActiveTab("reviews")} className={`${activeTab === "reviews" ? "text-brand-accent" : "text-brand-primary/80 hover:text-brand-accent"} transition-colors`}>REVIEWS</button>
            <button onClick={() => setActiveTab("contact")} className={`${activeTab === "contact" ? "text-brand-accent" : "text-brand-primary/80 hover:text-brand-accent"} transition-colors`}>CONTACT</button>
          </div>
          
          <button
            onClick={() => setBookingOpen(true)}
            className="bg-brand-primary text-white px-5 py-3 text-[11px] uppercase tracking-widest hover:bg-brand-accent transition-colors"
          >
            Book Your Stay
          </button>
        </div>
      </nav>

      {/* Main Hero View Container */}
      {activeTab === "all" && (
        <section id="top" className="relative h-[85vh] min-h-[560px] flex items-center justify-center overflow-hidden">
          <img
            src={view}
            alt="Cullinan Diamond Lodge exterior at golden hour"
            width={1920}
            height={1080}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="relative z-10 text-center text-white max-w-3xl px-6">
            <p className="text-[11px] uppercase tracking-[0.3em] text-brand-accent mb-6">Cullinan · Gauteng · South Africa</p>
            <h1 className="font-serif text-5xl md:text-7xl mb-6 leading-tight">Where Heritage Meets Elegance</h1>
            <p className="text-lg md:text-xl mb-10 font-light tracking-wide max-w-2xl mx-auto">
              A beautiful establishment reflecting the unique ambiance of the little mining and holiday town just east of Pretoria.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button onClick={() => setActiveTab("suites")} className="border border-white/60 text-white px-8 py-4 text-xs uppercase tracking-widest hover:bg-white hover:text-brand-primary transition-colors">Explore The Suites</button>
            </div>
          </div>
        </section>
      )}

      {/* Pages rendered uniquely from your separated navigation button files */}
      <main>
        {(activeTab === "all" || activeTab === "manor") && <TheManorPage />}
        {(activeTab === "all" || activeTab === "suites") && <SuitesPage />}
        {(activeTab === "all" || activeTab === "dining") && <DiningPage />}
        {(activeTab === "all" || activeTab === "events") && <EventsPage />}
        {(activeTab === "all" || activeTab === "conference") && <ConferencingPage />}
        {(activeTab === "all" || activeTab === "gallery") && <GalleryPage />}
        {(activeTab === "all" || activeTab === "reviews") && <ReviewsPage initialReviews={initialReviews} />}
        {(activeTab === "all" || activeTab === "contact") && <ContactPage />}
      </main>

      {/* Single Global Footer */}
      <footer className="bg-brand-primary text-white/70 py-16 px-6 md:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h4 className="text-white font-serif text-2xl mb-4">CULLINAN <span className="text-brand-accent italic font-normal">Diamond Lodge</span></h4>
            <p className="max-w-sm mb-6 leading-relaxed">
              Nestled in the historic diamond mining town just east of Pretoria, offering a blend of heritage charm and contemporary hospitality.
            </p>
          </div>
          <div className="space-y-2 text-sm">
            <h5 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Visit</h5>
            <p>Cullinan, Gauteng</p>
            <p>South Africa</p>
            <p className="pt-2 text-white/50">40 minutes from Pretoria</p>
          </div>
          <div className="space-y-2 text-sm">
            <h5 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Contact</h5>
            <p>
               <a
                  href="mailto:reservations@cullinanlodge.co.za"
                  className="hover:underline hover:text-white"
                >
                  reservations@cullinanlodge.co.za
                </a>
              
              </p>
            <p>
                <a
                  href="tel:+27127340000"
                  className="hover:underline hover:text-white"
                >
                  +27 (0)12 734 0000
                </a>
              </p>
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

function BookingDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto" onClick={() => onOpenChange(false)}>
      <div className="bg-brand-cream max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl my-auto" onClick={(e) => e.stopPropagation()}>
        <div className="bg-brand-primary text-white px-8 py-6 flex items-center justify-between sticky top-0">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-brand-accent">Reservations</p>
            <h3 className="font-serif text-2xl mt-1">Book Your Stay</h3>
          </div>
          <button onClick={() => onOpenChange(false)} className="text-white/70 hover:text-white text-2xl leading-none">×</button>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2"><label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Full Name</label><input name="name" type="text" required maxLength={80} className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent" /></div>
            <div className="space-y-2"><label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Email</label><input name="email" type="email" required maxLength={255} className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent" /></div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2"><label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Phone</label><input name="phone" type="tel" required maxLength={30} className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent" /></div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Room Type</label>
              <select name="room" required className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent">
                <option value="diamond">Diamond Suite with Jacuzzi</option>
                <option value="luxury">Luxury Garden Room</option>
                <option value="standard">Standard Room</option>
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2"><label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Check-in</label><input name="checkin" type="date" required className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent" /></div>
            <div className="space-y-2"><label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Check-out</label><input name="checkout" type="date" required className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent" /></div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Special Requests</label>
            <textarea name="notes" rows={3} maxLength={500} placeholder="Anniversary, dietary requirements, conference setup, etc." className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent" />
          </div>
          <button type="submit" disabled={submitting} className="w-full bg-brand-primary text-white py-4 uppercase text-xs tracking-widest font-bold hover:bg-brand-accent transition-colors disabled:opacity-60">
            {submitting ? "Sending…" : "Request Booking"}
          </button>
        </form>
      </div>
    </div>
  );
}