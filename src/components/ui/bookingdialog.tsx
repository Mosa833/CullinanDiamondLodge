import { useState } from "react";
import { toast } from "sonner";

interface BookingDialogProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

export function BookingDialog({ open, onOpenChange }: BookingDialogProps) {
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
            Our concierge will contact you to confirm details.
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
      <label htmlFor={name} className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">
        ={label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        className="w-full bg-white border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent"
      />
    </div>
  );
}