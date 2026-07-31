import type { Metadata } from "next";
import { MapExperience } from "@/components/map-experience";

export const metadata: Metadata = { title: "지도 검색" };

export default function MapPage() {
  return <MapExperience />;
}
