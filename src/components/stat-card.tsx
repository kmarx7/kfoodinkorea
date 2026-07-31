import type { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  note,
  icon: Icon,
  tone = "neutral",
}: {
  label: string;
  value: string;
  note: string;
  icon: LucideIcon;
  tone?: "neutral" | "brand" | "green" | "amber";
}) {
  const colors = {
    neutral: "bg-[#ece8df] text-[#59625d]",
    brand: "bg-[var(--brand-soft)] text-[var(--brand)]",
    green: "bg-[var(--green-soft)] text-[var(--green)]",
    amber: "bg-[var(--amber-soft)] text-[var(--amber)]",
  };

  return (
    <article className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold text-[var(--muted)]">{label}</p>
          <p className="mt-2 text-3xl font-black tracking-[-0.04em]">{value}</p>
        </div>
        <span className={`grid size-10 place-items-center rounded-full ${colors[tone]}`}>
          <Icon size={19} />
        </span>
      </div>
      <p className="mt-4 text-xs leading-5 text-[var(--muted)]">{note}</p>
    </article>
  );
}
