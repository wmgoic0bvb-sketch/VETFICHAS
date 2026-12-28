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
import { formatWrappedDate } from "@/lib/wrapped-calendar";
import { WrappedMonthlyChart, WrappedSpecies } from "./wrapped-charts";
import { WrappedCollage } from "./wrapped-collage";
import {
  WrappedCuriosityCards,
  WrappedDocumentInsights,
} from "./wrapped-curiosity-cards";
import { WrappedHero, WrappedMetrics } from "./wrapped-highlights";
import { WrappedMilestones } from "./wrapped-milestones";
import { WrappedStories } from "./wrapped-stories";
import { WrappedTabs, type WrappedTab } from "./wrapped-tabs";
import styles from "./wrapped.module.css";

export function WrappedPreview({
  snapshot,
}: { snapshot?: WrappedPreviewData } = {}) {
  const [year, setYear] = useState<number>(
    snapshot?.year ?? WRAPPED_PREVIEW_YEARS[0],
  );
  const [storiesOpen, setStoriesOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<WrappedTab>("year");
  const closeStories = useCallback(() => setStoriesOpen(false), []);
  const data = snapshot ?? getWrappedPreview(year);
  const availableYears = snapshot ? [snapshot.year] : WRAPPED_PREVIEW_YEARS;

  return (
    <main className={styles.page}>
      <div className={styles.previewNotice} role="note">
        <span />
        {snapshot
          ? snapshot.snapshotSource === "backup"
            ? "Vista previa · Datos reales del backup"
            : "Vista previa con datos reales"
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
      <WrappedTabs
        active={activeTab}
        onChange={setActiveTab}
        photoCount={data.portraits?.length ?? 0}
      />
      <div
        id="wrapped-panel-year"
        role="tabpanel"
        aria-labelledby="wrapped-tab-year"
        hidden={activeTab !== "year"}
        tabIndex={0}
      >
        <WrappedHero data={data} />
        <WrappedMilestones data={data} />
        <WrappedCuriosityCards data={data} />
        <div className={styles.sectionHeading}>
          <h2>Un año que dejó huella.</h2>
          <span>ENERO — DICIEMBRE {year}</span>
        </div>
        <WrappedMetrics data={data} />
        <WrappedDocumentInsights data={data} />
        <div className={styles.chartGrid}>
          <WrappedMonthlyChart data={data} />
          <WrappedSpecies data={data} />
        </div>
      </div>
      <div
        id="wrapped-panel-photos"
        role="tabpanel"
        aria-labelledby="wrapped-tab-photos"
        hidden={activeTab !== "photos"}
        tabIndex={0}
      >
        <WrappedCollage portraits={data.portraits ?? []} />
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
          ? `${snapshot.snapshotSource === "backup" ? "Backup" : "Datos"}${snapshot.asOf ? (snapshot.snapshotSource === "backup" ? ` del ${new Date(snapshot.asOf).toLocaleString("es-AR", { timeZone: "UTC", dateStyle: "short", timeStyle: "short" })} UTC` : ` al ${formatWrappedDate(snapshot.asOf)}`) : ""} · Se excluyen las dos fichas de prueba. Las subidas incluyen archivos eliminados con registro conservado; ${number(snapshot.unattributedUploads)} no tienen autor identificado. El histórico puede ser incompleto.`
          : "Prototipo visual · Cifras ilustrativas. Los nombres y reconocimientos son ejemplos; la autoría de las altas aún no está registrada."}
      </p>
      <WrappedStories data={data} open={storiesOpen} onClose={closeStories} />
    </main>
  );
}
