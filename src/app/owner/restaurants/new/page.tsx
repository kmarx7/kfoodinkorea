import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Check, MapPin, Store } from "lucide-react";
import Link from "next/link";
import { DashboardShell } from "@/components/dashboard-shell";
import { ownerNav } from "@/components/dashboard-nav";

export const metadata: Metadata = { title: "신규 매장 등록" };

export default function NewRestaurantPage() {
  return (
    <DashboardShell role="Restaurant owner" nav={ownerNav}>
      <Link
        href="/owner/restaurants"
        className="inline-flex items-center gap-2 text-sm font-bold text-[var(--muted)]"
      >
        <ArrowLeft size={17} /> 내 매장
      </Link>
      <div className="mt-5 max-w-3xl">
        <span className="eyebrow">New restaurant · step 1 of 4</span>
        <h1 className="mt-2 text-3xl font-black tracking-[-0.04em]">어떤 매장인가요?</h1>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
          먼저 기본 정보를 알려주세요. 등록한 내용은 공개 전에 관리자가 검토합니다.
        </p>
      </div>

      <ol className="mt-7 flex max-w-3xl items-center" aria-label="등록 단계">
        {["기본 정보", "위치·시간", "메뉴", "인증"].map((label, index) => (
          <li key={label} className="flex flex-1 items-center last:flex-none">
            <span className="flex flex-col items-center gap-2">
              <span
                className={`grid size-8 place-items-center rounded-full text-xs font-black ${
                  index === 0
                    ? "bg-[var(--brand)] text-white"
                    : "border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]"
                }`}
              >
                {index === 0 ? <Check size={15} /> : index + 1}
              </span>
              <span className="hidden whitespace-nowrap text-[0.7rem] font-extrabold sm:block">
                {label}
              </span>
            </span>
            {index < 3 && <span className="mx-2 mb-6 h-px flex-1 bg-[var(--line)] sm:mb-5" />}
          </li>
        ))}
      </ol>

      <form className="card mt-7 max-w-3xl p-5 sm:p-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className="mb-2 flex items-center gap-2 text-sm font-extrabold">
              <Store size={16} /> 매장 이름
            </span>
            <input className="field" placeholder="예: 논나 마리아" />
          </label>
          <label>
            <span className="mb-2 block text-sm font-extrabold">영문 이름</span>
            <input className="field" placeholder="Restaurant name in English" />
          </label>
          <label>
            <span className="mb-2 block text-sm font-extrabold">현지어 이름</span>
            <input className="field" placeholder="현지 문자로 입력" />
          </label>
          <label>
            <span className="mb-2 block text-sm font-extrabold">대표 국가</span>
            <select className="field" defaultValue="">
              <option value="" disabled>
                국가 선택
              </option>
              {["이탈리아", "인도", "파키스탄", "중국", "일본", "베트남", "튀르키예"].map(
                (country) => (
                  <option key={country}>{country}</option>
                ),
              )}
            </select>
          </label>
          <label>
            <span className="mb-2 block text-sm font-extrabold">세부 지역</span>
            <input className="field" placeholder="예: 시칠리아, 펀자브" />
          </label>
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-sm font-extrabold">운영 형태</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {["현지인 직접 운영", "현지인 셰프", "가족 공동 운영"].map((label, index) => (
                <label
                  className="flex min-h-14 cursor-pointer items-center gap-3 rounded-[14px] border border-[var(--line)] bg-white px-4 text-sm font-bold"
                  key={label}
                >
                  <input type="radio" name="operator" defaultChecked={index === 0} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="sm:col-span-2">
            <span className="mb-2 flex items-center gap-2 text-sm font-extrabold">
              <MapPin size={16} /> 주소
            </span>
            <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
              <input className="field" placeholder="도로명 주소 검색" />
              <button type="button" className="btn-secondary">
                주소 찾기
              </button>
            </div>
          </label>
        </div>
        <div className="mt-7 flex flex-col-reverse justify-between gap-3 border-t border-[var(--line)] pt-5 sm:flex-row">
          <button type="button" className="btn-secondary">
            임시 저장
          </button>
          <button type="button" className="btn-primary">
            다음: 위치와 영업시간 <ArrowRight size={17} />
          </button>
        </div>
      </form>
    </DashboardShell>
  );
}
