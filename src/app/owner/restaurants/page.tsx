import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Edit3, Eye, Plus } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { ownerNav } from "@/components/dashboard-nav";
import { restaurants } from "@/data/restaurants";

export const metadata: Metadata = { title: "내 매장" };

export default function OwnerRestaurantsPage() {
  const stores = [restaurants[0], restaurants[1]];

  return (
    <DashboardShell role="Restaurant owner" nav={ownerNav}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow">My restaurants</span>
          <h1 className="mt-2 text-3xl font-black tracking-[-0.04em]">내 매장</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">공개 상태와 정보 완성도를 관리합니다.</p>
        </div>
        <Link href="/owner/restaurants/new" className="btn-primary">
          <Plus size={17} /> 새 매장
        </Link>
      </div>

      <div className="mt-7 grid gap-5 xl:grid-cols-2">
        {stores.map((restaurant, index) => (
          <article className="card overflow-hidden" key={restaurant.id}>
            <div className="grid grid-cols-[112px_1fr] sm:grid-cols-[170px_1fr]">
              <div className="relative min-h-[190px] bg-[var(--paper-deep)]">
                <Image
                  src={restaurant.image}
                  alt={restaurant.imageAlt}
                  fill
                  priority={index === 0}
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="170px"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-extrabold text-[var(--brand)]">
                      {index === 0 ? "공개 중" : "검수 중"}
                    </span>
                    <h2 className="mt-2 text-xl font-black">{restaurant.nameKo}</h2>
                    <p className="mt-1 text-xs text-[var(--muted)]">{restaurant.address}</p>
                  </div>
                  <span className="text-sm font-black">{index === 0 ? "92%" : "71%"}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link href={`/restaurants/${restaurant.id}`} className="btn-secondary">
                    <Eye size={16} /> 미리보기
                  </Link>
                  <button type="button" className="btn-secondary">
                    <Edit3 size={16} /> 수정
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Link
        href="/owner/restaurants/new"
        className="mt-5 flex min-h-24 items-center justify-center gap-2 rounded-[20px] border border-dashed border-[#bdb5a9] text-sm font-extrabold text-[var(--muted)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
      >
        또 다른 매장을 등록하세요 <ArrowRight size={17} />
      </Link>
    </DashboardShell>
  );
}
