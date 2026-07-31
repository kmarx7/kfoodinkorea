import { BadgeCheck, CircleHelp, ShieldCheck, UserRoundCheck } from "lucide-react";
import type { BusinessStatus, Restaurant, VerificationType } from "@/data/restaurants";

const verificationStyles: Record<
  VerificationType,
  { icon: typeof ShieldCheck; className: string }
> = {
  official: { icon: ShieldCheck, className: "bg-[var(--green-soft)] text-[var(--green)]" },
  platform: { icon: BadgeCheck, className: "bg-[var(--blue-soft)] text-[var(--blue)]" },
  owner: { icon: UserRoundCheck, className: "bg-[var(--amber-soft)] text-[var(--amber)]" },
  unverified: { icon: CircleHelp, className: "bg-[#eceae5] text-[#646a66]" },
};

export function VerificationBadge({
  type,
  label,
  compact = false,
}: {
  type: VerificationType;
  label: string;
  compact?: boolean;
}) {
  const config = verificationStyles[type];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.72rem] font-extrabold ${config.className}`}
    >
      <Icon size={14} aria-hidden="true" />
      {compact ? label.replace("플랫폼 ", "") : label}
    </span>
  );
}

const statusLabels: Record<BusinessStatus, string> = {
  open: "영업 중",
  "closing-soon": "곧 영업 종료",
  "temporary-closed": "임시휴무",
};

export function BusinessStatusBadge({ restaurant }: { restaurant: Restaurant }) {
  const isOpen = restaurant.status === "open";
  const isClosed = restaurant.status === "temporary-closed";

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-extrabold ${
        isClosed ? "text-[#8d3c32]" : isOpen ? "text-[var(--green)]" : "text-[var(--amber)]"
      }`}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {statusLabels[restaurant.status]}
      {!isClosed && ` · ${restaurant.closesAt}`}
    </span>
  );
}
