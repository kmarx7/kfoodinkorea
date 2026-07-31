import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Filter, Search } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { adminNav } from "@/components/dashboard-nav";
import { reviewQueue } from "@/data/restaurants";

export const metadata: Metadata = { title: "매장 검수 목록" };

export default function AdminReviewsPage() {
  return (
    <DashboardShell role="Platform admin" nav={adminNav}>
      <div>
        <span className="eyebrow">Review queue</span>
        <h1 className="mt-2 text-3xl font-black tracking-[-0.04em]">매장 검수</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          신규 매장, 인증 갱신, 주요 정보 변경 요청을 검토합니다.
        </p>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <label className="relative">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <span className="sr-only">검수 항목 검색</span>
          <input className="field pl-11" placeholder="매장명, 운영자명 검색" />
        </label>
        <button type="button" className="btn-secondary">
          <Filter size={16} /> 상태: 전체
        </button>
        <button type="button" className="btn-secondary">
          위험도: 전체
        </button>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {["전체 17", "신규 매장 7", "인증 갱신 6", "정보 변경 4"].map((label, index) => (
          <button type="button" className="pill" data-active={index === 0} key={label}>
            {label}
          </button>
        ))}
      </div>

      <div className="card mt-5 overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>매장·운영자</th>
              <th>요청 유형</th>
              <th>제출일</th>
              <th>위험도</th>
              <th>상태</th>
              <th>
                <span className="sr-only">상세</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {reviewQueue.map((review) => (
              <tr key={review.id}>
                <td>
                  <Link
                    href={`/admin/reviews/${review.id}`}
                    className="font-extrabold hover:text-[var(--brand)]"
                  >
                    {review.restaurant}
                  </Link>
                  <span className="mt-1 block text-xs text-[var(--muted)]">{review.owner}</span>
                </td>
                <td className="text-sm">{review.type}</td>
                <td className="text-sm text-[var(--muted)]">{review.submittedAt}</td>
                <td>
                  <span className="pill" data-active={review.risk === "높음"}>
                    {review.risk}
                  </span>
                </td>
                <td className="text-sm font-bold">{review.status}</td>
                <td>
                  <Link
                    href={`/admin/reviews/${review.id}`}
                    className="icon-button"
                    aria-label={`${review.restaurant} 검수 상세`}
                  >
                    <ChevronRight size={18} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
