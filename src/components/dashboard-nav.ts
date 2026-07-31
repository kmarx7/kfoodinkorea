import {
  ClipboardCheck,
  FilePlus2,
  LayoutDashboard,
  ListChecks,
  MessageSquareWarning,
  Settings,
  Store,
  UtensilsCrossed,
  UsersRound,
} from "lucide-react";

export const ownerNav = [
  { href: "/owner", label: "대시보드", icon: LayoutDashboard },
  { href: "/owner/restaurants", label: "내 매장", icon: Store },
  { href: "/owner/restaurants/new", label: "새 매장 등록", icon: FilePlus2 },
  { href: "/owner/menus", label: "메뉴 관리", icon: UtensilsCrossed },
  { href: "/owner", label: "설정", icon: Settings },
];

export const adminNav = [
  { href: "/admin", label: "대시보드", icon: LayoutDashboard },
  { href: "/admin/reviews", label: "매장 검수", icon: ClipboardCheck },
  { href: "/admin/reviews", label: "운영자 신청", icon: UsersRound },
  { href: "/admin/reviews", label: "신고 관리", icon: MessageSquareWarning },
  { href: "/admin/reviews", label: "감사 로그", icon: ListChecks },
];
