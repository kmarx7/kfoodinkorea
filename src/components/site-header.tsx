import Link from "next/link";
import { Globe2, Heart, Menu, Store } from "lucide-react";

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Local Table Korea 홈">
      <span className="grid size-9 place-items-center rounded-full bg-[var(--brand)] text-white">
        <Globe2 size={19} strokeWidth={2.2} />
      </span>
      <span className="leading-none">
        <strong className="block font-serif text-[1.05rem] tracking-[-0.03em]">Local Table</strong>
        <span className="mt-1 block text-[0.61rem] font-extrabold tracking-[0.21em] text-[var(--brand)]">
          KOREA
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color:var(--paper)]/92 backdrop-blur-md">
      <div className="page-shell flex h-[74px] items-center justify-between">
        <Brand />
        <nav className="desktop-only flex items-center gap-1" aria-label="주요 메뉴">
          <Link className="btn-ghost" href="/search">
            식당 찾기
          </Link>
          <Link className="btn-ghost" href="/map">
            지도로 보기
          </Link>
          <Link className="btn-ghost" href="/favorites">
            <Heart size={17} /> 즐겨찾기
          </Link>
          <Link className="btn-secondary ml-2" href="/owner">
            <Store size={17} /> 운영자 데모
          </Link>
        </nav>
        <Link className="icon-button mobile-only" href="/search" aria-label="메뉴와 검색 열기">
          <Menu size={20} />
        </Link>
      </div>
    </header>
  );
}
