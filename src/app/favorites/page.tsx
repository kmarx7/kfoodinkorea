import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { RestaurantCard } from "@/components/restaurant-card";
import { restaurants } from "@/data/restaurants";

export const metadata: Metadata = { title: "즐겨찾기" };

export default function FavoritesPage() {
  const saved = [restaurants[5], restaurants[1], restaurants[10]];

  return (
    <main className="page-shell pb-28 pt-10">
      <span className="eyebrow">
        <Heart size={14} /> Saved tables
      </span>
      <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="section-title">나의 저장한 식탁</h1>
          <p className="mt-3 text-sm text-[var(--muted)]">
            가보고 싶은 식당을 모아두었습니다. 이 프로토타입에서는 예시 목록을 보여줍니다.
          </p>
        </div>
        <Link href="/search" className="btn-secondary">
          새로운 식당 찾기 <ArrowRight size={17} />
        </Link>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {saved.map((restaurant, index) => (
          <RestaurantCard restaurant={restaurant} key={restaurant.id} priority={index === 0} />
        ))}
      </div>

      <section className="card mt-10 grid gap-5 p-6 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <h2 className="font-serif text-2xl font-semibold">친구와 한 끼 계획하기</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            저장 목록 공유 기능은 사용자 테스트 후 우선순위를 결정할 예정입니다.
          </p>
        </div>
        <button type="button" className="btn-primary">
          목록 공유 목업
        </button>
      </section>
    </main>
  );
}
