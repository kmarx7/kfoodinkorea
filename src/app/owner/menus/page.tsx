import type { Metadata } from "next";
import { MoreHorizontal, Plus, Search, ToggleLeft, UtensilsCrossed } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { ownerNav } from "@/components/dashboard-nav";
import { restaurants } from "@/data/restaurants";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = { title: "메뉴 관리" };

export default function OwnerMenusPage() {
  const menus = [...restaurants[0].menus, ...restaurants[1].menus];

  return (
    <DashboardShell role="Restaurant owner" nav={ownerNav}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow">
            <UtensilsCrossed size={14} /> Menu manager
          </span>
          <h1 className="mt-2 text-3xl font-black tracking-[-0.04em]">메뉴 관리</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            메뉴 정보와 오늘의 품절 상태를 빠르게 변경하세요.
          </p>
        </div>
        <button className="btn-primary" type="button">
          <Plus size={17} /> 메뉴 추가
        </button>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-[220px_1fr_auto]">
        <select className="field" aria-label="매장 선택">
          <option>논나 마리아</option>
          <option>논나 마리아 델리</option>
        </select>
        <label className="relative">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <span className="sr-only">메뉴 검색</span>
          <input className="field pl-11" placeholder="메뉴 이름 검색" />
        </label>
        <button type="button" className="btn-secondary">
          카테고리: 전체
        </button>
      </div>

      <div className="card mt-5 overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>메뉴</th>
              <th>가격</th>
              <th>식이 정보</th>
              <th>판매 상태</th>
              <th>
                <span className="sr-only">메뉴 작업</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {menus.map((menu) => (
              <tr key={menu.id}>
                <td>
                  <strong className="block text-sm">{menu.nameKo}</strong>
                  <span className="mt-1 block text-xs text-[var(--muted)]">{menu.nameLocal}</span>
                </td>
                <td className="text-sm font-bold">{formatPrice(menu.price)}</td>
                <td>
                  <div className="flex gap-1">
                    {menu.vegan && <span className="pill">비건</span>}
                    {menu.halal && <span className="pill">할랄</span>}
                    {!menu.vegan && !menu.halal && <span className="text-xs text-[var(--muted)]">일반</span>}
                  </div>
                </td>
                <td>
                  <button
                    type="button"
                    className={`inline-flex items-center gap-2 text-sm font-extrabold ${
                      menu.soldOut ? "text-[var(--brand)]" : "text-[var(--green)]"
                    }`}
                  >
                    <ToggleLeft size={22} /> {menu.soldOut ? "품절" : "판매 중"}
                  </button>
                </td>
                <td>
                  <button type="button" className="icon-button" aria-label={`${menu.nameKo} 메뉴 작업`}>
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
