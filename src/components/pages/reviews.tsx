import { useState } from "react";
import { toast } from "sonner";


type Review = {
  name: string;
  rating: number;
  body: string;
  when: string;
};

// Fallback initial values if not provided through tabs architecture
const initialReviewsFallback: Review[] = [
  {
    name: "Elizabeth W.",
    rating: 5,
    body: "A truly magical stay. The attention to detail in the rooms is unmatched. We felt like royalty from start to finish.",
    when: "Stayed May 2024",
  },
];

function ReviewsRouteComponent() {
  return <ReviewsPage initialReviews={initialReviewsFallback} />;
}

export function ReviewsPage({ initialReviews }: { initialReviews: Review[] }) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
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
    setReviews([
      {
        name: trimmedName,
        rating,
        body: trimmedBody,
        when: `Posted ${new Date().toLocaleDateString(undefined, { month: "long", year: "numeric" })}`,
      },
      ...reviews,
    ]);
    toast.success("Thank you — your review has been posted.");
    setName("");
    setEmail("");
    setRating(5);
    setBody("");
  }

  return (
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
                  {r.name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest">{r.name}</p>
                  <p className="text-[10px] text-stone-400">{r.when}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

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
      </div>
    </section>
  );
}