import type { Metadata } from "next";
import { SearchExperience } from "@/components/search-experience";

export const metadata: Metadata = { title: "레스토랑 검색" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; country?: string }>;
}) {
  const { q = "", country = "" } = await searchParams;
  return <SearchExperience initialQuery={q} initialCountry={country} />;
}
