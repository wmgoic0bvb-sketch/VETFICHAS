import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { Wrapped2026Summary } from "@/components/wrapped/wrapped-2026-summary";

export const metadata: Metadata = {
  title: "Tu año 2026 en VetFichas · Wrapped",
  robots: { index: false, follow: false },
};

export default function Wrapped2026Page() {
  return (
    <AppShell>
      <Wrapped2026Summary />
    </AppShell>
  );
}
