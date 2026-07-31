import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardClock,
  Store,
  UsersRound,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { adminNav } from "@/components/dashboard-nav";
import { StatCard } from "@/components/stat-card";
import { reviewQueue } from "@/data/restaurants";

export const metadata: Metadata = { title: "관리자 대시보드" };

export default function AdminDashboardPage() {
  return (
    <DashboardShell role="Platform admin" nav={adminNav}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow">Quality & trust</span>
          <h1 className="mt-2 text-3xl font-black tracking-[-0.04em]">관리자 대시보드</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            공개 정보의 신뢰도와 검수 병목을 한눈에 확인합니다.
          </p>
        </div>
        <Link href="/admin/reviews" className="btn-primary">
          검수함 열기 <ArrowRight size={17} />
        </Link>
      </div>

      <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="공개 매장" value="128" note="이번 달 14개 증가" icon={Store} tone="green" />
        <StatCard
          label="검수 대기"
          value="17"
          note="24시간 초과 3건"
          icon={ClipboardClock}
          tone="brand"
        />
        <StatCard
          label="운영자 신청"
          value="8"
          note="신원 확인 필요 2건"
          icon={UsersRound}
          tone="amber"
        />
        <StatCard
          label="이번 주 처리"
          value="42"
          note="평균 처리 18시간"
          icon={CheckCircle2}
        />
      </section>

      <section className="mt-7 grid gap-5 xl:grid-cols-[1.4fr_.6fr]">
        <div className="card overflow-x-auto">
          <div className="flex items-center justify-between border-b border-[var(--line)] p-5">
            <div>
              <h2 className="text-lg font-black">우선 검수 항목</h2>
              <p className="mt-1 text-xs text-[var(--muted)]">위험도와 제출 순서 기준</p>
            </div>
            <Link href="/admin/reviews" className="text-xs font-extrabold text-[var(--brand)]">
              전체 보기
            </Link>
          </div>
          <table className="data-table min-w-[650px]">
            <thead>
              <tr>
                <th>매장</th>
                <th>요청</th>
                <th>위험도</th>
                <th>상태</th>
              </tr>
            </thead>
            <tbody>
              {reviewQueue.slice(0, 3).map((review) => (
                <tr key={review.id}>
                  <td>
                    <Link href={`/admin/reviews/${review.id}`} className="font-extrabold hover:text-[var(--brand)]">
                      {review.restaurant}
                    </Link>
                    <span className="mt-1 block text-xs text-[var(--muted)]">{review.owner}</span>
                  </td>
                  <td className="text-sm">{review.type}</td>
                  <td>
                    <span className="pill" data-active={review.risk === "높음"}>
                      {review.risk}
                    </span>
                  </td>
                  <td className="text-sm font-bold">{review.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="card p-5">
          <div className="flex items-center gap-2">
            <AlertTriangle size={19} className="text-[var(--brand)]" />
            <h2 className="text-lg font-black">신뢰도 알림</h2>
          </div>
          <div className="mt-5 space-y-5">
            <div>
              <div className="flex justify-between text-xs font-extrabold">
                <span>인증 갱신 필요</span>
                <span>6건</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#ebe6dd]">
                <div className="h-full w-[62%] rounded-full bg-[var(--brand)]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-extrabold">
                <span>정보 미확인 매장</span>
                <span>11건</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#ebe6dd]">
                <div className="h-full w-[38%] rounded-full bg-[var(--amber)]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-extrabold">
                <span>신고 응답 지연</span>
                <span>2건</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#ebe6dd]">
                <div className="h-full w-[18%] rounded-full bg-[var(--blue)]" />
              </div>
            </div>
          </div>
        </aside>
      </section>
    </DashboardShell>
  );
}
