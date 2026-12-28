"use client";

import { useRef, type KeyboardEvent } from "react";
import styles from "./wrapped-extras.module.css";

export type WrappedTab = "year" | "photos";

export function WrappedTabs({
  active,
  onChange,
  photoCount,
}: {
  active: WrappedTab;
  onChange: (tab: WrappedTab) => void;
  photoCount: number;
}) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const tabs = [
    { id: "year" as const, label: "Nuestro año" },
    { id: "photos" as const, label: "Sus caritas" },
  ];
  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? tabs.length - 1
          : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) %
            tabs.length;
    onChange(tabs[next].id);
    buttons.current[next]?.focus();
  }
  return (
    <div className={styles.tabs} role="tablist" aria-label="Vistas del Wrapped">
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          ref={(element) => {
            buttons.current[index] = element;
          }}
          id={`wrapped-tab-${tab.id}`}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          aria-controls={`wrapped-panel-${tab.id}`}
          tabIndex={active === tab.id ? 0 : -1}
          onClick={() => onChange(tab.id)}
          onKeyDown={(event) => onKey(event, index)}
        >
          {tab.label}
          {tab.id === "photos" && <span>{photoCount}</span>}
        </button>
      ))}
    </div>
  );
}
