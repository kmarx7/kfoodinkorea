import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { ownerNav } from "@/components/dashboard-nav";
import { StatCard } from "@/components/stat-card";

export const metadata: Metadata = { title: "운영자 대시보드" };

export default function OwnerDashboardPage() {
  return (
    <DashboardShell role="Restaurant owner" nav={ownerNav}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow">Owner workspace</span>
          <h1 className="mt-2 text-3xl font-black tracking-[-0.04em]">안녕하세요, 마리아님</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            매장 정보의 정확도를 높이고 오늘의 운영 상태를 확인하세요.
          </p>
        </div>
        <Link href="/owner/restaurants/new" className="btn-primary">
          새 매장 등록 <ArrowRight size={17} />
        </Link>
      </div>

      <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="운영 매장" value="2" note="공개 1 · 검수 중 1" icon={Store} tone="brand" />
        <StatCard label="이번 주 조회" value="1,284" note="지난주보다 12% 증가" icon={Eye} tone="green" />
        <StatCard label="등록 메뉴" value="18" note="품절 메뉴 2개 포함" icon={UtensilsCrossed} />
        <StatCard
          label="정보 완성도"
          value="86%"
          note="영업시간 사진을 추가해 주세요"
          icon={CheckCircle2}
          tone="amber"
        />
      </section>

      <section className="mt-7 grid gap-5 xl:grid-cols-[1.35fr_.65fr]">
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--line)] p-5">
            <div>
              <h2 className="text-lg font-black">내 매장 현황</h2>
              <p className="mt-1 text-xs text-[var(--muted)]">최근 업데이트 기준</p>
            </div>
            <Link href="/owner/restaurants" className="text-xs font-extrabold text-[var(--brand)]">
              전체 보기
            </Link>
          </div>
          <div className="divide-y divide-[var(--line)]">
            {[
              {
                name: "논나 마리아",
                location: "서울 용산구",
                status: "공개 중",
                completeness: "92%",
              },
              {
                name: "논나 마리아 델리",
                location: "서울 마포구",
                status: "검수 중",
                completeness: "71%",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="grid gap-3 p-5 sm:grid-cols-[1fr_auto_auto] sm:items-center"
              >
                <div>
                  <strong className="block">{item.name}</strong>
                  <span className="mt-1 block text-xs text-[var(--muted)]">{item.location}</span>
                </div>
                <span className="pill w-fit" data-active={item.status === "공개 중"}>
                  {item.status}
                </span>
                <span className="text-sm font-black">{item.completeness}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="card p-5">
          <div className="flex items-center gap-2">
            <AlertTriangle size={19} className="text-[var(--amber)]" />
            <h2 className="text-lg font-black">확인이 필요해요</h2>
          </div>
          <ul className="mt-4 space-y-3">
            {[
              "공식 인증서가 28일 후 만료됩니다.",
              "품절 메뉴 2개의 상태를 확인해 주세요.",
              "추석 특별 영업시간을 등록해 주세요.",
            ].map((item) => (
              <li
                key={item}
                className="rounded-xl border border-[var(--line)] bg-[#faf7f0] p-3 text-sm leading-6"
              >
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </DashboardShell>
  );
}
