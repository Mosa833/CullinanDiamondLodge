import conferenceImg from "@/assets/conference.jpg";
import conferencing from "@/assets/conferencing.png";


interface ConferencingPageProps {
  onEnquire?: () => void;
}

export function ConferencingPage({ onEnquire }: ConferencingPageProps) {
  return (
    <section id="conference" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-16 items-center">
        <img
          src={conferencing}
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
            onClick={onEnquire}
            className="mt-8 bg-brand-primary text-white px-6 py-3 text-[11px] uppercase tracking-widest hover:bg-brand-accent transition-colors"
          >
            Enquire about a conference
          </button>
        </div>
      </div>
    </section>
  );
}