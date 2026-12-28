import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { WrappedPreview } from "@/components/wrapped/wrapped-preview";

export const metadata: Metadata = {
  title: "Tu año en VetFichas · Wrapped",
  robots: { index: false, follow: false },
};

export default function WrappedPage() {
  return (
    <AppShell>
      <WrappedPreview />
    </AppShell>
  );
}
