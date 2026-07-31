"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ListFilter, Map, Search, SlidersHorizontal, X } from "lucide-react";
import { restaurants } from "@/data/restaurants";
import { RestaurantCard } from "./restaurant-card";

const filterOptions = ["지금 영업 중", "공식 인증", "비건 메뉴", "2km 이내"];

export function SearchExperience({
  initialQuery = "",
  initialCountry = "",
}: {
  initialQuery?: string;
  initialCountry?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [country, setCountry] = useState(initialCountry);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return restaurants.filter((restaurant) => {
      const haystack = [
        restaurant.nameKo,
        restaurant.nameEn,
        restaurant.nameLocal,
        restaurant.country,
        restaurant.region,
        restaurant.heroMenu,
        restaurant.dietary.halal,
        restaurant.dietary.vegan,
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery = !normalized || haystack.includes(normalized);
      const matchesCountry = !country || restaurant.country === country;
      const matchesOpen =
        !activeFilters.includes("지금 영업 중") || restaurant.status !== "temporary-closed";
      const matchesOfficial =
        !activeFilters.includes("공식 인증") || restaurant.verification === "official";
      const matchesVegan =
        !activeFilters.includes("비건 메뉴") || restaurant.dietary.vegan.includes("비건");
      const matchesDistance =
        !activeFilters.includes("2km 이내") || restaurant.distanceKm <= 2;
      return (
        matchesQuery &&
        matchesCountry &&
        matchesOpen &&
        matchesOfficial &&
        matchesVegan &&
        matchesDistance
      );
    });
  }, [activeFilters, country, query]);

  function toggleFilter(filter: string) {
    setActiveFilters((current) =>
      current.includes(filter) ? current.filter((item) => item !== filter) : [...current, filter],
    );
  }

  return (
    <main className="pb-28">
      <section className="border-b border-[var(--line)] bg-[#eee8dd]">
        <div className="page-shell py-7">
          <p className="eyebrow">Find your table</p>
          <h1 className="mt-2 text-2xl font-black tracking-[-0.035em] sm:text-3xl">
            오늘의 로컬 식당 찾기
          </h1>
          <div className="mt-5 grid gap-2 lg:grid-cols-[1fr_190px_auto]">
            <label className="relative">
              <Search
                size={19}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              />
              <span className="sr-only">검색어</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="field pl-11 pr-11"
                placeholder="음식, 국가, 식당 이름 검색"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  type="button"
                  className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full hover:bg-[var(--paper)]"
                  aria-label="검색어 지우기"
                >
                  <X size={17} />
                </button>
              )}
            </label>
            <select
              className="field"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              aria-label="국가 선택"
            >
              <option value="">모든 국가</option>
              {Array.from(new Set(restaurants.map((restaurant) => restaurant.country))).map(
                (name) => (
                  <option value={name} key={name}>
                    {name}
                  </option>
                ),
              )}
            </select>
            <button type="button" className="btn-primary">
              <SlidersHorizontal size={17} /> 상세 필터
            </button>
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {filterOptions.map((filter) => (
              <button
                type="button"
                key={filter}
                className="pill"
                data-active={activeFilters.includes(filter)}
                onClick={() => toggleFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell py-7">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[var(--muted)]">
              <strong className="text-[var(--ink)]">{results.length}개</strong>의 식당
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">거리순 · 종로구 기준 목업</p>
          </div>
          <div className="flex gap-2">
            <button type="button" className="btn-secondary">
              <ListFilter size={16} /> 추천순
            </button>
            <Link href="/map" className="btn-secondary">
              <Map size={16} /> <span className="desktop-only">지도 보기</span>
            </Link>
          </div>
        </div>

        {results.length > 0 ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {results.map((restaurant, index) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} priority={index < 3} />
            ))}
          </div>
        ) : (
          <div className="card mt-7 flex min-h-[360px] flex-col items-center justify-center px-5 text-center">
            <span className="grid size-14 place-items-center rounded-full bg-[var(--brand-soft)] text-[var(--brand)]">
              <Search size={24} />
            </span>
            <h2 className="mt-5 text-xl font-black">조건에 맞는 식당이 없어요</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--muted)]">
              검색 지역이나 인증 조건을 조금 넓혀보세요. 아직 등록되지 않은 로컬 식당도
              계속 찾고 있습니다.
            </p>
            <button
              type="button"
              className="btn-primary mt-5"
              onClick={() => {
                setQuery("");
                setCountry("");
                setActiveFilters([]);
              }}
            >
              모든 조건 초기화
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
