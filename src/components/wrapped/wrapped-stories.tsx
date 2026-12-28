"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ZOOVET_CLINIC_NAME } from "@/lib/clinic-branding";
import { type WrappedPreviewData } from "@/lib/wrapped-preview";
import { getWrappedStories } from "@/lib/wrapped-stories";
import { Paw, Sparkle } from "./wrapped-art";
import { WrappedCollage } from "./wrapped-collage";
import styles from "./wrapped.module.css";

export function WrappedStories({
  data,
  open,
  onClose,
  onShown,
}: {
  data: WrappedPreviewData;
  open: boolean;
  onClose: () => void;
  onShown?: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [slide, setSlide] = useState(0);
  const stories = getWrappedStories(data);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    setSlide(0);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    onShown?.();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onShown]);

  const move = (direction: number) =>
    setSlide((current) =>
      Math.max(0, Math.min(stories.length - 1, current + direction)),
    );
  const story = stories[slide];

  return (
    <dialog
      ref={dialogRef}
      className={styles.storyDialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (!dialogRef.current?.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className={styles.storyInner}>
        <div className={styles.storyTop}>
          <span>
            {ZOOVET_CLINIC_NAME} <b>WRAPPED {data.year}</b>
          </span>
          <button type="button" onClick={onClose} aria-label="Cerrar historias">
            ✕
          </button>
        </div>
        <nav className={styles.storyProgress} aria-label="Historias del año">
          {stories.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Historia ${index + 1}: ${item.label}`}
              aria-current={index === slide ? "step" : undefined}
              onClick={() => setSlide(index)}
              className={index <= slide ? styles.storySeen : ""}
            />
          ))}
        </nav>
        <div
          className={styles.storyContent}
          aria-live="polite"
          aria-atomic="true"
        >
          <Sparkle className={styles.storySparkle} />
          <p className={styles.eyebrow}>{story.label}</p>
          <h2 id={titleId}>{story.title}</h2>
          {story.kind === "photos" ? (
            <WrappedCollage portraits={data.portraits ?? []} compact />
          ) : (
            <strong
              className={`${styles.storyValue} ${story.value.length > 8 ? styles.storyName : ""}`}
            >
              {story.value}
            </strong>
          )}
          <p>{story.detail}</p>
          {story.summaryUrl && (
            <div className={styles.storySummary}>
              <p>Podés volver a ver tu resumen cuando quieras en</p>
              <a href={story.summaryUrl} onClick={onClose}>
                vetfichas.vercel.app/wrapp2026 ↗
              </a>
            </div>
          )}
          {story.kind !== "photos" && <Paw className={styles.storyPaw} />}
        </div>
        <p className={styles.storyDemo}>
          {data.source === "snapshot"
            ? `${ZOOVET_CLINIC_NAME.toUpperCase()} · NUESTRO AÑO ${data.year}`
            : "VISTA PREVIA · DATOS DE EJEMPLO"}
        </p>
        <div className={styles.storyControls}>
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={slide === 0}
            aria-label="Historia anterior"
          >
            ← Anterior
          </button>
          <span>
            {slide + 1} / {stories.length}
          </span>
          <button
            type="button"
            onClick={slide === stories.length - 1 ? onClose : () => move(1)}
          >
            {slide === stories.length - 1 ? "Finalizar ✓" : "Siguiente →"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
