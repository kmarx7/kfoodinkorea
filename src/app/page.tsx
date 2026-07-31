import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  LocateFixed,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { countries, featuredRestaurants } from "@/data/restaurants";
import { RestaurantCard } from "@/components/restaurant-card";

export default function HomePage() {
  return (
    <main className="pb-24 md:pb-0">
      <section className="overflow-hidden border-b border-[var(--line)]">
        <div className="page-shell grid min-h-[620px] items-center gap-10 py-14 lg:grid-cols-[1.12fr_.88fr] lg:py-20">
          <div className="relative z-10">
            <span className="eyebrow">
              <Sparkles size={15} /> 이 도시의 진짜 세계 식탁
            </span>
            <h1 className="display-title mt-5 max-w-[780px]">
              서울에서,
              <br />
              <span className="italic text-[var(--brand)]">현지의 한 끼</span>를 만나다
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
              현지인이 운영하는 레스토랑과 검증된 할랄·비건 정보를 한곳에서 확인하세요.
              익숙한 맛집 검색을 넘어, 사람과 문화가 있는 식탁을 찾습니다.
            </p>

            <form
              action="/search"
              className="soft-shadow mt-8 grid gap-2 rounded-[22px] border border-[var(--line)] bg-[var(--surface)] p-2 sm:grid-cols-[1fr_auto_auto]"
            >
              <label className="flex min-h-14 items-center gap-3 px-3">
                <Search size={20} className="shrink-0 text-[var(--brand)]" />
                <span className="sr-only">음식, 국가 또는 식당 검색</span>
                <input
                  type="search"
                  name="q"
                  placeholder="파키스탄 음식, 비건, 라멘…"
                  className="h-full min-w-0 flex-1 border-0 bg-transparent text-base outline-none"
                />
              </label>
              <button className="btn-secondary min-h-14" type="button">
                <LocateFixed size={18} /> 종로구
              </button>
              <button className="btn-primary min-h-14" type="submit">
                식당 찾기 <ArrowRight size={18} />
              </button>
            </form>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="text-xs font-bold text-[var(--muted)]">빠른 검색</span>
              {["공식 할랄", "비건 메뉴", "1km 이내", "지금 영업 중"].map((label) => (
                <Link
                  href={`/search?q=${encodeURIComponent(label)}`}
                  className="text-xs font-extrabold underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--brand)]"
                  key={label}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[510px] lg:mx-0">
            <div className="absolute -left-8 -top-7 size-36 rounded-full border border-dashed border-[var(--brand)]/30" />
            <div className="card soft-shadow relative overflow-hidden rounded-[30px] p-3">
              <div className="relative min-h-[430px] overflow-hidden rounded-[22px]">
                <Image
                  src={featuredRestaurants[0].image}
                  alt={featuredRestaurants[0].imageAlt}
                  fill
                  priority
                  loading="eager"
                  sizes="(max-width: 1023px) 100vw, 510px"
                  className="object-cover"
                />
                <div className="absolute inset-0 rounded-[22px] bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="rounded-full bg-white/16 px-3 py-1.5 text-xs font-bold backdrop-blur">
                    🇮🇹 오늘의 로컬 테이블
                  </span>
                  <h2 className="mt-3 font-serif text-3xl font-semibold">논나 마리아</h2>
                  <p className="mt-1 text-sm text-white/80">
                    팔레르모의 가족 레시피 · 녹사평 1.2km
                  </p>
                </div>
              </div>
            </div>
            <div className="card absolute -bottom-5 -left-4 flex items-center gap-3 px-4 py-3 shadow-xl sm:-left-10">
              <span className="grid size-10 place-items-center rounded-full bg-[var(--green-soft)] text-[var(--green)]">
                <ShieldCheck size={20} />
              </span>
              <span>
                <strong className="block text-sm">신뢰 정보를 먼저</strong>
                <span className="text-xs text-[var(--muted)]">출처와 확인일을 투명하게</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell section-space">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Explore by country</span>
            <h2 className="section-title mt-3">오늘은 어느 나라로 갈까요?</h2>
          </div>
          <Link href="/search" className="btn-ghost desktop-only">
            전체 보기 <ArrowRight size={17} />
          </Link>
        </div>
        <div className="mt-7 flex gap-3 overflow-x-auto pb-3">
          {countries.map((country) => (
            <Link
              href={`/search?country=${encodeURIComponent(country.name)}`}
              key={country.name}
              className="card flex min-w-[118px] flex-col items-center gap-3 p-4 text-sm font-extrabold transition hover:border-[var(--brand)] hover:bg-white"
            >
              <span className="text-3xl" aria-hidden="true">
                {country.flag}
              </span>
              {country.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[#eee8dc]">
        <div className="page-shell section-space">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">Near you</span>
              <h2 className="section-title mt-3">지금 가까이, 문 열린 식탁</h2>
              <p className="mt-3 text-sm text-[var(--muted)]">
                종로구 기준 거리와 현재 영업 상태를 반영한 목업 결과입니다.
              </p>
            </div>
            <Link href="/map" className="btn-secondary">
              <MapPin size={17} /> 지도에서 보기
            </Link>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredRestaurants.map((restaurant, index) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} priority={index < 2} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell section-space">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "공식 인증",
              text: "공식 기관의 인증서와 유효기간을 확인한 정보",
              color: "var(--green-soft)",
            },
            {
              icon: BadgeCheck,
              title: "플랫폼 확인",
              text: "운영자·메뉴·매장 정보를 직접 검토한 상태",
              color: "var(--blue-soft)",
            },
            {
              icon: MapPin,
              title: "운영자 제공",
              text: "매장 운영자가 제공해 현재 검토 중인 정보",
              color: "var(--amber-soft)",
            },
          ].map(({ icon: Icon, title, text, color }) => (
            <div className="card p-6" key={title}>
              <span className="grid size-11 place-items-center rounded-full" style={{ background: color }}>
                <Icon size={20} />
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
