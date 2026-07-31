import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="page-shell flex min-h-[65vh] flex-col items-center justify-center py-16 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-[var(--brand-soft)] text-[var(--brand)]">
        <SearchX size={27} />
      </span>
      <h1 className="mt-5 font-serif text-4xl font-semibold">식탁을 찾지 못했어요</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">주소를 확인하거나 검색 화면으로 돌아가세요.</p>
      <Link href="/search" className="btn-primary mt-6">
        식당 검색하기
      </Link>
    </main>
  );
}
