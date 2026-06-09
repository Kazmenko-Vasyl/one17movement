import type { Metadata } from "next";
import Mission from "@/components/sections/Mission";

export const metadata: Metadata = { title: "Mission" };

export default function MissionPage() {
  return <Mission />;
}
