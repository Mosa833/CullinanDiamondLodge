
export function ContactPage() {
  return (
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

               <a
                  href="mailto:reservations@cullinanlodge.co.za"
                  className="hover:underline hover:text-brand-primary transition-colors"
                >
                  reservations@cullinanlodge.co.za
                </a>
              
              <br />
              <a
                href="tel:+27127340000"
                className="hover:underline hover:text-brand-primary transition-colors"
              >
                +27 (0)12 734 0000
              </a>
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
  );
}