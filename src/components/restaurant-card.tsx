"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Languages, MapPin, Star } from "lucide-react";
import { useState } from "react";
import type { Restaurant } from "@/data/restaurants";
import { BusinessStatusBadge, VerificationBadge } from "./status-badge";

export function RestaurantCard({
  restaurant,
  priority = false,
  horizontal = false,
}: {
  restaurant: Restaurant;
  priority?: boolean;
  horizontal?: boolean;
}) {
  const [saved, setSaved] = useState(false);

  return (
    <article
      className={`card group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(45,38,31,.09)] ${
        horizontal ? "grid grid-cols-[132px_1fr] sm:grid-cols-[210px_1fr]" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[var(--paper-deep)] ${
          horizontal ? "min-h-[190px]" : "aspect-[4/2.65]"
        }`}
      >
        <Image
          src={restaurant.image}
          alt={restaurant.imageAlt}
          fill
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes={
            horizontal
              ? "(max-width: 640px) 132px, 210px"
              : "(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw"
          }
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#181b19]/75 px-2.5 py-1 text-xs font-extrabold text-white backdrop-blur-sm">
          {restaurant.flag} {restaurant.country}
        </span>
        <button
          type="button"
          className="icon-button absolute right-3 top-3"
          aria-label={saved ? `${restaurant.nameKo} 즐겨찾기 해제` : `${restaurant.nameKo} 즐겨찾기`}
          aria-pressed={saved}
          onClick={() => setSaved((current) => !current)}
        >
          <Heart
            size={18}
            className={saved ? "fill-[var(--brand)] text-[var(--brand)]" : ""}
          />
        </button>
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="mb-1 text-xs font-bold text-[var(--muted)]">
              {restaurant.region} · {"₩".repeat(restaurant.priceLevel)}
            </p>
            <Link href={`/restaurants/${restaurant.id}`} className="block">
              <h3 className="truncate text-lg font-black tracking-[-0.025em] sm:text-xl">
                {restaurant.nameKo}
              </h3>
              <p className="mt-1 truncate text-xs text-[var(--muted)]">{restaurant.nameLocal}</p>
            </Link>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-sm font-black">
            <Star size={15} className="fill-[#d6932a] text-[#d6932a]" />
            {restaurant.rating}
          </span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          <BusinessStatusBadge restaurant={restaurant} />
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--muted)]">
            <MapPin size={14} /> {restaurant.distanceKm}km
          </span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <VerificationBadge
            type={restaurant.verification}
            label={restaurant.verificationLabel}
            compact
          />
          {restaurant.dietary.vegan.includes("비건") && (
            <span className="rounded-full bg-[#e9f1df] px-2.5 py-1.5 text-[0.72rem] font-extrabold text-[#527031]">
              비건 옵션
            </span>
          )}
        </div>
        {!horizontal && (
          <div className="mt-4 flex items-center gap-2 border-t border-[var(--line)] pt-3 text-xs text-[var(--muted)]">
            <Languages size={14} />
            <span className="truncate">{restaurant.languages.join(" · ")}</span>
          </div>
        )}
      </div>
    </article>
  );
}
