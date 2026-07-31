import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock3,
  FileText,
  MapPin,
  MessageSquareText,
  ShieldCheck,
  Store,
  UserRound,
  X,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { adminNav } from "@/components/dashboard-nav";
import { reviewQueue } from "@/data/restaurants";

export function generateStaticParams() {
  return reviewQueue.map((review) => ({ id: review.id }));
}

export const metadata: Metadata = { title: "매장 검수 상세" };

export default async function ReviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const review = reviewQueue.find((item) => item.id === id);
  if (!review) notFound();

  return (
    <DashboardShell role="Platform admin" nav={adminNav}>
      <Link
        href="/admin/reviews"
        className="inline-flex items-center gap-2 text-sm font-bold text-[var(--muted)]"
      >
        <ArrowLeft size={17} /> 검수 목록
      </Link>

      <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="pill" data-active>
              {review.status}
            </span>
            <span className="pill">위험도 {review.risk}</span>
          </div>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.04em]">{review.restaurant}</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {review.type} · {review.submittedAt} 제출 · ID {review.id}
          </p>
        </div>
        <button type="button" className="btn-secondary">
          <MessageSquareText size={17} /> 내부 메모
        </button>
      </div>

      <div className="mt-7 grid gap-5 xl:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <section className="card p-5 sm:p-7">
            <div className="flex items-center gap-2">
              <Store size={19} className="text-[var(--brand)]" />
              <h2 className="text-lg font-black">매장 기본 정보</h2>
            </div>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              {[
                ["한글 이름", review.restaurant],
                ["영문 이름", "Anatolia Oven"],
                ["대표 국가", "튀르키예 · 가지안테프"],
                ["운영 형태", "현지인 베이커 직접 운영"],
              ].map(([term, value]) => (
                <div key={term}>
                  <dt className="text-xs font-extrabold text-[var(--muted)]">{term}</dt>
                  <dd className="mt-2 text-sm font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex gap-3 rounded-[16px] bg-[#f3efe7] p-4">
              <MapPin size={18} className="shrink-0 text-[var(--brand)]" />
              <div>
                <p className="text-sm font-extrabold">서울 용산구 보광로 60길 14</p>
                <p className="mt-1 text-xs text-[var(--muted)]">도로명 주소 및 지도 좌표 일치</p>
              </div>
            </div>
          </section>

          <section className="card p-5 sm:p-7">
            <div className="flex items-center gap-2">
              <UserRound size={19} className="text-[var(--brand)]" />
              <h2 className="text-lg font-black">운영자 확인</h2>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["신원 확인", "완료"],
                ["사업자 정보", "일치"],
                ["매장 관계", "대표자"],
              ].map(([label, value]) => (
                <div className="rounded-[16px] border border-[var(--line)] p-4" key={label}>
                  <CheckCircle2 size={18} className="text-[var(--green)]" />
                  <p className="mt-3 text-xs text-[var(--muted)]">{label}</p>
                  <p className="mt-1 text-sm font-black">{value}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-5 sm:p-7">
            <div className="flex items-center gap-2">
              <ShieldCheck size={19} className="text-[var(--brand)]" />
              <h2 className="text-lg font-black">인증 서류</h2>
            </div>
            <article className="mt-5 grid gap-4 rounded-[18px] border border-[var(--line)] p-4 sm:grid-cols-[auto_1fr_auto] sm:items-center">
              <span className="grid size-11 place-items-center rounded-full bg-[var(--green-soft)] text-[var(--green)]">
                <FileText size={20} />
              </span>
              <div>
                <h3 className="font-extrabold">Halal_Certificate_2027.pdf</h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  유효기간 2027.02.18 · 발급기관 정보 포함
                </p>
              </div>
              <button type="button" className="btn-secondary">
                원본 보기
              </button>
            </article>
            <div className="mt-4 flex gap-3 rounded-[16px] bg-[var(--amber-soft)] p-4 text-[var(--amber)]">
              <AlertTriangle size={18} className="shrink-0" />
              <p className="text-sm leading-6">
                발급기관 영문명과 등록된 기관명이 달라 수동 확인이 필요합니다.
              </p>
            </div>
          </section>
        </div>

        <aside className="space-y-5 xl:sticky xl:top-[100px] xl:self-start">
          <section className="card p-5">
            <h2 className="font-black">검수 체크리스트</h2>
            <ul className="mt-4 space-y-3">
              {[
                ["운영자 신원", true],
                ["사업자·주소 일치", true],
                ["대표 이미지 적합", true],
                ["메뉴 4개 이상", true],
                ["인증기관 확인", false],
              ].map(([label, checked]) => (
                <li className="flex items-center gap-3 text-sm font-bold" key={String(label)}>
                  <span
                    className={`grid size-6 place-items-center rounded-full ${
                      checked
                        ? "bg-[var(--green-soft)] text-[var(--green)]"
                        : "bg-[var(--amber-soft)] text-[var(--amber)]"
                    }`}
                  >
                    {checked ? <Check size={14} /> : <Clock3 size={14} />}
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </section>

          <section className="card p-5">
            <label>
              <span className="mb-2 block text-sm font-extrabold">검수 메모</span>
              <textarea
                className="field min-h-28 resize-y py-3"
                placeholder="보완 요청 또는 승인 근거를 입력하세요."
              />
            </label>
            <button type="button" className="btn-primary mt-4 w-full">
              <CheckCircle2 size={17} /> 승인하고 공개
            </button>
            <button type="button" className="btn-secondary mt-2 w-full">
              <AlertTriangle size={17} /> 보완 요청
            </button>
            <button type="button" className="btn-ghost mt-2 w-full text-[#9c3f2e]">
              <X size={17} /> 반려
            </button>
          </section>
        </aside>
      </div>
    </DashboardShell>
  );
}
