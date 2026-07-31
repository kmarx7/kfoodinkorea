"use client";

import Link from "next/link";
import { Crosshair, List, MapPin, Minus, Plus, Search } from "lucide-react";
import { useState } from "react";
import { restaurants } from "@/data/restaurants";
import { RestaurantCard } from "./restaurant-card";

export function MapExperience() {
  const [selectedId, setSelectedId] = useState(restaurants[0].id);
  const selected = restaurants.find((restaurant) => restaurant.id === selectedId) ?? restaurants[0];

  return (
    <main className="grid min-h-[calc(100vh-74px)] lg:grid-cols-[460px_1fr]">
      <section className="z-10 border-r border-[var(--line)] bg-[var(--paper)] p-3 pb-28 sm:p-5 lg:max-h-[calc(100vh-74px)] lg:overflow-y-auto">
        <div className="flex items-center gap-2">
          <label className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
            />
            <span className="sr-only">지도에서 검색</span>
            <input className="field pl-11" defaultValue="종로구 · 모든 음식" />
          </label>
          <Link href="/search" className="icon-button" aria-label="목록으로 보기">
            <List size={19} />
          </Link>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm font-black">지도 안 12개 식당</p>
          <button type="button" className="text-xs font-extrabold text-[var(--brand)]">
            현 지도에서 검색
          </button>
        </div>
        <div className="mt-4 space-y-4">
          {restaurants.slice(0, 5).map((restaurant, index) => (
            <div
              key={restaurant.id}
              onMouseEnter={() => setSelectedId(restaurant.id)}
              className={`block w-full text-left ${
                selectedId === restaurant.id ? "rounded-[24px] ring-2 ring-[var(--brand)] ring-offset-2" : ""
              }`}
            >
              <RestaurantCard restaurant={restaurant} horizontal priority={index === 0} />
            </div>
          ))}
        </div>
      </section>

      <section className="map-grid relative order-first min-h-[52vh] overflow-hidden lg:order-none lg:min-h-0">
        <div className="absolute left-4 top-4 z-10 flex gap-2 lg:left-auto lg:right-5">
          <button className="icon-button" type="button" aria-label="현재 위치">
            <Crosshair size={18} />
          </button>
          <div className="grid overflow-hidden rounded-full border border-[var(--line)] bg-white">
            <button className="grid size-11 place-items-center" type="button" aria-label="확대">
              <Plus size={17} />
            </button>
            <button
              className="grid size-11 place-items-center border-t border-[var(--line)]"
              type="button"
              aria-label="축소"
            >
              <Minus size={17} />
            </button>
          </div>
        </div>
        <div className="absolute left-[12%] top-[16%] h-[68%] w-[76%] rotate-[-8deg] rounded-[50%] border-[22px] border-white/55" />
        <div className="absolute left-[36%] top-0 h-full w-7 rotate-[18deg] bg-white/60" />
        <div className="absolute left-0 top-[44%] h-7 w-full rotate-[-5deg] bg-white/70" />
        {restaurants.map((restaurant, index) => (
          <button
            type="button"
            key={restaurant.id}
            onClick={() => setSelectedId(restaurant.id)}
            className={`absolute z-20 -translate-x-1/2 -translate-y-full rounded-full px-3 py-2 text-xs font-black shadow-lg transition ${
              selectedId === restaurant.id
                ? "scale-110 bg-[var(--brand)] text-white"
                : "bg-[var(--surface)]"
            }`}
            style={{
              left: `${restaurant.coordinates.x}%`,
              top: `${restaurant.coordinates.y}%`,
            }}
            aria-label={`${restaurant.nameKo}, ${restaurant.distanceKm}km`}
          >
            {selectedId === restaurant.id ? restaurant.nameKo : `${index + 1}`}
          </button>
        ))}
        <Link
          href={`/restaurants/${selected.id}`}
          className="card absolute bottom-4 left-1/2 z-30 w-[min(430px,calc(100%-24px))] -translate-x-1/2 p-4 shadow-xl lg:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <span>
              <strong className="block">{selected.nameKo}</strong>
              <span className="mt-1 block text-xs text-[var(--muted)]">
                {selected.flag} {selected.country} · {selected.distanceKm}km
              </span>
            </span>
            <MapPin className="text-[var(--brand)]" size={20} />
          </div>
        </Link>
      </section>
    </main>
  );
}
