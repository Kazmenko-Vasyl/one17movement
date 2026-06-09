import type { Metadata } from "next";
import Goals from "@/components/sections/Goals";
import Activities from "@/components/sections/Activities";

export const metadata: Metadata = { title: "Programs" };

// Programs = our goals (present/future) + the story of our activities.
export default function ProgramsPage() {
  return (
    <>
      <Goals />
      <Activities />
    </>
  );
}
