"use client";

import { useCallback, useState } from "react";
import { ZOOVET_CLINIC_NAME } from "@/lib/clinic-branding";
import {
  getWrappedPreview,
  formatWrappedNumber as number,
  type WrappedPreviewData,
  WRAPPED_PREVIEW_YEARS,
} from "@/lib/wrapped-preview";
import { Sparkle } from "./wrapped-art";
import { WrappedMonthlyChart, WrappedSpecies } from "./wrapped-charts";
import { WrappedHero, WrappedMetrics } from "./wrapped-highlights";
import { formatMilestoneDate, WrappedMilestones } from "./wrapped-milestones";
import { WrappedStories } from "./wrapped-stories";
import styles from "./wrapped.module.css";

export function WrappedPreview({
  snapshot,
}: { snapshot?: WrappedPreviewData } = {}) {
  const [year, setYear] = useState<number>(
    snapshot?.year ?? WRAPPED_PREVIEW_YEARS[0],
  );
  const [storiesOpen, setStoriesOpen] = useState(false);
  const closeStories = useCallback(() => setStoriesOpen(false), []);
  const data = snapshot ?? getWrappedPreview(year);
  const availableYears = snapshot ? [snapshot.year] : WRAPPED_PREVIEW_YEARS;

  return (
    <main className={styles.page}>
      <div className={styles.previewNotice} role="note">
        <span />
        {snapshot
          ? "Vista previa con un snapshot de datos reales"
          : "Vista previa con datos de ejemplo"}
        <span className={styles.noticeDetail}>
          Una propuesta para contar nuestro año.
        </span>
      </div>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.sectionKicker}>EL AÑO QUE COMPARTIMOS</p>
          <h1>
            Tu año en <span>VetFichas.</span>
            <Sparkle />
          </h1>
          <p>Detrás de cada número, una vida que acompañamos.</p>
        </div>
        <div className={styles.headerActions}>
          <label className={styles.yearSelect}>
            <span className="sr-only">Año del resumen</span>
            <select
              value={year}
              onChange={(event) => setYear(Number(event.target.value))}
            >
              {availableYears.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className={styles.storiesButton}
            onClick={() => setStoriesOpen(true)}
          >
            <span aria-hidden>▷</span> Ver en historias
          </button>
        </div>
      </header>
      <WrappedHero data={data} />
      <WrappedMilestones data={data} />
      <div className={styles.sectionHeading}>
        <h2>Un año que dejó huella.</h2>
        <span>ENERO — DICIEMBRE {year}</span>
      </div>
      <WrappedMetrics data={data} />
      <div className={styles.chartGrid}>
        <WrappedMonthlyChart data={data} />
        <WrappedSpecies data={data} />
      </div>
      <footer className={styles.footer}>
        <Sparkle />
        <h2>
          Hay cosas que no se pueden medir.
          <br />
          <span>El cariño es una de ellas.</span>
        </h2>
        <p>Gracias al equipo y a cada familia por ser parte de este {year}.</p>
        <div>
          <strong>{ZOOVET_CLINIC_NAME}</strong>
          <span>UN AÑO JUNTOS. MUCHAS HISTORIAS POR DELANTE.</span>
          <b>VetFichas Wrapped</b>
        </div>
      </footer>
      <p className={styles.methodology}>
        {snapshot
          ? `Snapshot${snapshot.asOf ? ` al ${formatMilestoneDate(snapshot.asOf)}` : ""} · Se excluyen las dos fichas de prueba. Las subidas incluyen archivos eliminados con registro conservado; ${number(snapshot.unattributedUploads)} no tienen autor identificado. El histórico puede ser incompleto.`
          : "Prototipo visual · Cifras ilustrativas. Los nombres y reconocimientos son ejemplos; la autoría de las altas aún no está registrada."}
      </p>
      <WrappedStories data={data} open={storiesOpen} onClose={closeStories} />
    </main>
  );
}
