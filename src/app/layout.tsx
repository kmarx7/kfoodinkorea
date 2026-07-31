import type { Metadata } from "next";
import "./globals.css";
import { MobileNav } from "@/components/mobile-nav";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "Local Table Korea | 세계의 진짜 식탁을 가까이",
    template: "%s | Local Table Korea",
  },
  description:
    "한국에서 만나는 현지인 운영 글로벌 레스토랑과 신뢰할 수 있는 할랄·비건 정보를 탐색하세요.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <SiteHeader />
        {children}
        <MobileNav />
      </body>
    </html>
  );
}
