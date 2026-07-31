"use client";

import Link from "next/link";
import { Heart, Home, Map, Search, UserRound } from "lucide-react";

const links = [
  { href: "/", label: "홈", icon: Home },
  { href: "/search", label: "검색", icon: Search },
  { href: "/map", label: "지도", icon: Map },
  { href: "/favorites", label: "저장", icon: Heart },
  { href: "/owner", label: "MY", icon: UserRound },
];

export function MobileNav() {
  return (
    <nav
      aria-label="모바일 주요 메뉴"
      className="mobile-only fixed inset-x-3 bottom-3 z-50 grid grid-cols-5 rounded-[22px] border border-[var(--line)] bg-[var(--surface)]/96 px-1 py-2 shadow-[0_14px_40px_rgba(40,35,28,.18)] backdrop-blur-lg"
    >
      {links.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[0.68rem] font-bold text-[var(--muted)]"
        >
          <Icon size={19} strokeWidth={2} />
          {label}
        </Link>
      ))}
    </nav>
  );
}
