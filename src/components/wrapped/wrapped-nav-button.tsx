"use client";

import { useCallback, useEffect, useState } from "react";
import { WRAPPED_2026_DATA } from "@/data/wrapped-2026";
import {
  hasSeenWrapped,
  markWrappedSeen,
  wrappedBrowserStorage,
} from "@/lib/wrapped-visibility";
import { Sparkle } from "./wrapped-art";
import { WrappedStories } from "./wrapped-stories";
import styles from "./wrapped-nav-button.module.css";

function HolidayTree() {
  return (
    <svg width="23" height="29" viewBox="0 0 23 29" fill="none" aria-hidden>
      <path
        d="m11.5 1 1.1 2.2 2.4.3-1.8 1.7.5 2.4-2.2-1.1-2.2 1.1.4-2.4L8 3.5l2.4-.3L11.5 1Z"
        fill="#be9249"
      />
      <path
        d="m11.5 7-5 6h2l-4 5h3l-4 5h16l-4-5h3l-4-5h2l-5-6Z"
        fill="#527e64"
      />
      <path d="M10 23h3v4h-3z" fill="#94704e" />
      <circle cx="9" cy="15" r="1.2" fill="#e9c57e" />
      <circle cx="14" cy="20" r="1.2" fill="#e3a58f" />
      <circle cx="9" cy="21" r=".9" fill="#eddbab" />
    </svg>
  );
}

export function WrappedNavButton({ userId }: { userId: string }) {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(true);
  useEffect(() => {
    setSeen(hasSeenWrapped(wrappedBrowserStorage(), userId));
  }, [userId]);
  const close = useCallback(() => setOpen(false), []);
  const onShown = useCallback(() => {
    markWrappedSeen(wrappedBrowserStorage(), userId);
    setSeen(true);
  }, [userId]);

  return (
    <>
      <button
        type="button"
        className={`${styles.button} ${seen ? "" : styles.unseen}`}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label="Conocé el Wrapped 2026 de Zoovet"
      >
        <HolidayTree />
        <span>
          Conocé el <strong>Wrapped 2026</strong> de Zoovet
        </span>
        <Sparkle className={styles.sparkle} />
      </button>
      <WrappedStories
        data={WRAPPED_2026_DATA}
        open={open}
        onClose={close}
        onShown={onShown}
      />
    </>
  );
}
