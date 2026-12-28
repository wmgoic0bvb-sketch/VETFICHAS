"use client";

import { useCallback } from "react";
import { useSession } from "next-auth/react";
import { WRAPPED_2026_DATA } from "@/data/wrapped-2026";
import {
  markWrappedSeen,
  wrappedBrowserStorage,
} from "@/lib/wrapped-visibility";
import { WrappedPreview } from "./wrapped-preview";

export function Wrapped2026Summary() {
  const { data: session } = useSession();
  const userId = session?.user?.id;
  const markSeen = useCallback(() => {
    if (userId) markWrappedSeen(wrappedBrowserStorage(), userId);
  }, [userId]);
  return (
    <WrappedPreview snapshot={WRAPPED_2026_DATA} onStoriesShown={markSeen} />
  );
}
