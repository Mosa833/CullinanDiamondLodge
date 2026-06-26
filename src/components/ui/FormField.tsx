// src/components/FormField.tsx
export function FormField({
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
      <label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">
        {label}
      </label>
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