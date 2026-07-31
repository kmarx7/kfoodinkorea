import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarClock,
  Check,
  ChevronRight,
  Clock3,
  Heart,
  Languages,
  Leaf,
  MapPin,
  Navigation,
  Phone,
  Share2,
  ShieldAlert,
  Star,
  Utensils,
} from "lucide-react";
import { getRestaurant, restaurants } from "@/data/restaurants";
import { formatPrice } from "@/lib/utils";
import {
  BusinessStatusBadge,
  VerificationBadge,
} from "@/components/status-badge";
import { RestaurantCard } from "@/components/restaurant-card";

export function generateStaticParams() {
  return restaurants.map((restaurant) => ({ id: restaurant.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const restaurant = getRestaurant(id);
  return { title: restaurant ? restaurant.nameKo : "레스토랑" };
}

export default async function RestaurantPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const restaurant = getRestaurant(id);
  if (!restaurant) notFound();

  return (
    <main className="pb-28">
      <div className="page-shell py-4">
        <Link href="/search" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--muted)]">
          <ArrowLeft size={17} /> 검색 결과
        </Link>
      </div>

      <section className="page-shell grid gap-3 md:grid-cols-[1.6fr_.8fr]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-[var(--paper-deep)] md:aspect-[16/8.8]">
          <Image
            src={restaurant.image}
            alt={restaurant.imageAlt}
            fill
            priority
            loading="eager"
            sizes="(max-width: 767px) 100vw, 70vw"
            className="object-cover"
          />
          <div className="absolute right-4 top-4 flex gap-2">
            <button className="icon-button" type="button" aria-label="공유하기">
              <Share2 size={18} />
            </button>
            <button className="icon-button" type="button" aria-label="즐겨찾기">
              <Heart size={18} />
            </button>
          </div>
        </div>
        <div className="desktop-only grid grid-rows-2 gap-3">
          <div className="relative overflow-hidden rounded-[24px] bg-[#d8d2c6]">
            <Image
              src={restaurants[(restaurants.indexOf(restaurant) + 2) % restaurants.length].image}
              alt="레스토랑의 또 다른 대표 음식"
              fill
              sizes="30vw"
              className="object-cover"
            />
          </div>
          <div className="map-grid relative overflow-hidden rounded-[24px]">
            <div className="absolute left-[12%] top-1/2 h-5 w-[85%] -rotate-6 bg-white/75" />
            <div className="absolute left-1/2 top-[8%] h-[84%] w-5 rotate-12 bg-white/75" />
            <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--brand)] text-white shadow-lg">
              <MapPin size={22} />
            </span>
          </div>
        </div>
      </section>

      <section className="page-shell grid gap-8 py-8 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <VerificationBadge
              type={restaurant.verification}
              label={restaurant.verificationLabel}
            />
            {restaurant.certificationExpiring && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f8e3dd] px-2.5 py-1.5 text-[0.72rem] font-extrabold text-[#9c3f2e]">
                <CalendarClock size={14} /> 인증 만료 예정
              </span>
            )}
          </div>
          <p className="mt-5 text-sm font-extrabold text-[var(--brand)]">
            {restaurant.flag} {restaurant.country} · {restaurant.region}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            {restaurant.nameKo}
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {restaurant.nameEn} · {restaurant.nameLocal}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#4f5853]">
            {restaurant.summary}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <BusinessStatusBadge restaurant={restaurant} />
            <span className="flex items-center gap-1 text-sm font-black">
              <Star size={16} className="fill-[#d6932a] text-[#d6932a]" />
              {restaurant.rating}{" "}
              <span className="font-medium text-[var(--muted)]">리뷰 {restaurant.reviewCount}</span>
            </span>
            <span className="flex items-center gap-1.5 text-sm text-[var(--muted)]">
              <Languages size={16} /> {restaurant.languages.join(" · ")}
            </span>
          </div>

          <nav className="mt-8 flex gap-1 overflow-x-auto border-b border-[var(--line)]" aria-label="상세 정보">
            {["메뉴", "식이·인증 정보", "매장 정보", "리뷰"].map((label, index) => (
              <a
                href={index === 0 ? "#menu" : index === 1 ? "#trust" : "#info"}
                key={label}
                className={`min-h-12 whitespace-nowrap border-b-2 px-4 text-sm font-extrabold ${
                  index === 0
                    ? "border-[var(--brand)] text-[var(--brand)]"
                    : "border-transparent text-[var(--muted)]"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <section id="menu" className="scroll-mt-28 py-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="eyebrow">
                  <Utensils size={14} /> Menu
                </span>
                <h2 className="mt-2 text-2xl font-black">메뉴</h2>
              </div>
              <button className="btn-secondary" type="button">
                전체 · 비건 · 할랄
              </button>
            </div>
            <div className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {restaurant.menus.map((menu) => (
                <article
                  key={menu.id}
                  className={`grid gap-3 py-5 sm:grid-cols-[1fr_auto] ${
                    menu.soldOut ? "opacity-55" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-black">{menu.nameKo}</h3>
                      {menu.vegan && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f0df] px-2 py-1 text-[0.68rem] font-extrabold text-[#50702f]">
                          <Leaf size={11} /> 비건
                        </span>
                      )}
                      {menu.halal && (
                        <span className="rounded-full bg-[var(--green-soft)] px-2 py-1 text-[0.68rem] font-extrabold text-[var(--green)]">
                          할랄
                        </span>
                      )}
                      {menu.soldOut && (
                        <span className="rounded-full bg-[#ece8e1] px-2 py-1 text-[0.68rem] font-extrabold">
                          오늘 품절
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[var(--muted)]">{menu.nameLocal}</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{menu.description}</p>
                  </div>
                  <strong className="text-sm">{formatPrice(menu.price)}</strong>
                </article>
              ))}
            </div>
          </section>

          <section id="trust" className="scroll-mt-28 py-8">
            <span className="eyebrow">
              <Check size={14} /> Trust details
            </span>
            <h2 className="mt-2 text-2xl font-black">식이·인증 정보</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="card p-5">
                <p className="text-xs font-extrabold text-[var(--muted)]">할랄 정보</p>
                <h3 className="mt-2 text-lg font-black">{restaurant.dietary.halal}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  교차 오염 가능성과 원재료는 방문 전 매장에 다시 확인해 주세요.
                </p>
              </div>
              <div className="card p-5">
                <p className="text-xs font-extrabold text-[var(--muted)]">채식 정보</p>
                <h3 className="mt-2 text-lg font-black">{restaurant.dietary.vegan}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  메뉴별 배지는 등록된 원재료 정보를 기준으로 표시합니다.
                </p>
              </div>
            </div>
            <div className="mt-4 rounded-[20px] border border-[var(--line)] bg-[#f0ece3] p-5">
              <div className="flex gap-3">
                <ShieldAlert size={20} className="mt-0.5 shrink-0 text-[var(--brand)]" />
                <div>
                  <h3 className="font-black">{restaurant.verificationLabel}</h3>
                  <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
                    {restaurant.verificationNote}
                  </p>
                  <p className="mt-2 text-xs font-bold text-[var(--muted)]">
                    마지막 확인: 2026.07.21
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside id="info" className="lg:sticky lg:top-[100px] lg:self-start">
          <div className="card soft-shadow p-5">
            <h2 className="text-lg font-black">방문 정보</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[var(--brand)]" />
                <div>
                  <dt className="font-extrabold">주소</dt>
                  <dd className="mt-1 leading-6 text-[var(--muted)]">{restaurant.address}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock3 size={18} className="mt-0.5 shrink-0 text-[var(--brand)]" />
                <div>
                  <dt className="font-extrabold">영업시간</dt>
                  <dd className="mt-1 text-[var(--muted)]">오늘 11:30–{restaurant.closesAt}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-[var(--brand)]" />
                <div>
                  <dt className="font-extrabold">전화</dt>
                  <dd className="mt-1 text-[var(--muted)]">02-000-0000 (목업)</dd>
                </div>
              </div>
            </dl>
            <button className="btn-primary mt-5 w-full" type="button">
              <Navigation size={17} /> 길찾기
            </button>
            <button className="btn-secondary mt-2 w-full" type="button">
              정보 수정 제안
            </button>
          </div>
        </aside>
      </section>

      <section className="border-t border-[var(--line)] bg-[#eee8dd]">
        <div className="page-shell section-space">
          <div className="flex items-center justify-between">
            <h2 className="section-title">비슷한 식탁</h2>
            <Link href="/search" className="btn-ghost">
              더 보기 <ChevronRight size={17} />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {restaurants
              .filter((item) => item.id !== restaurant.id)
              .slice(0, 3)
              .map((item) => (
                <RestaurantCard restaurant={item} key={item.id} />
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
