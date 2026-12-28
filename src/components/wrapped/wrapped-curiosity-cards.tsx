import { formatWrappedDate, WRAPPED_WEEKDAYS } from "@/lib/wrapped-calendar";
import {
  formatWrappedNumber as number,
  type WrappedPreviewData,
} from "@/lib/wrapped-preview";
import { Sparkle } from "./wrapped-art";
import styles from "./wrapped-extras.module.css";

export function WrappedCuriosityCards({ data }: { data: WrappedPreviewData }) {
  const facts = data.curiosities;
  if (!facts) return null;
  const day = facts.busiestRegistrationDay;
  const week = facts.busiestWeekday;
  const upload = facts.busiestUploadDay;
  return (
    <section
      className={styles.curiosities}
      aria-labelledby="wrapped-curiosities-title"
    >
      <header>
        <p>LOS PEQUEÑOS GRANDES DETALLES</p>
        <h2 id="wrapped-curiosities-title">Un año con nombre propio.</h2>
      </header>
      <div className={styles.factsGrid}>
        <article className={styles.namesCard}>
          <Sparkle />
          <p>EL NOMBRE DEL AÑO FUE…</p>
          <h3>{facts.popularNames[0]?.name ?? "Cada nombre cuenta"}</h3>
          <p>
            {facts.popularNames[0]
              ? `${facts.popularNames[0].count} pacientes llevan ese nombre.`
              : "Todavía no hay nombres para este período."}
          </p>
          <ol>
            {facts.popularNames.map((item, index) => (
              <li key={item.name}>
                <span>0{index + 1}</span>
                <strong>{item.name}</strong>
                <span>{item.count} pacientes</span>
              </li>
            ))}
          </ol>
          <footer>
            {number(data.newPatients)} historias, {number(facts.uniqueNames)}{" "}
            nombres distintos.
          </footer>
        </article>
        <div className={styles.littleFacts}>
          <article>
            <p>UN DÍA PARA RECORDAR</p>
            <strong>{day ? number(day.count) : "—"}</strong>
            <h3>nuevas fichas en un día</h3>
            <span>
              {day ? formatWrappedDate(day.date) : "Sin altas registradas"}
            </span>
          </article>
          <article>
            <p>EL DÍA QUE MÁS HUELLAS DEJÓ</p>
            <strong className={styles.weekday}>
              {week ? WRAPPED_WEEKDAYS[week.day] : "—"}
            </strong>
            <h3>
              {week
                ? `${number(week.count)} altas en todo el año`
                : "Sin altas registradas"}
            </h3>
            <span>Según la fecha de alta en la app</span>
          </article>
          <article>
            <p>HISTORIAS EN PDF</p>
            <strong>
              {number(data.documentAnalysis?.pdfFiles ?? facts.pdfFiles)}
            </strong>
            <h3>
              {data.documentAnalysis
                ? "archivos PDF verificados"
                : "adjuntos registrados como PDF"}
            </h3>
            <span>De {number(data.retainedFiles)} archivos adjuntos</span>
          </article>
          <article>
            <p>UN DÍA A PURO ARCHIVO</p>
            <strong>{upload ? number(upload.count) : "—"}</strong>
            <h3>subidas identificadas en un día</h3>
            <span>
              {upload
                ? formatWrappedDate(upload.date)
                : "Sin subidas registradas"}
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}

export function WrappedDocumentInsights({
  data,
}: {
  data: WrappedPreviewData;
}) {
  const analysis = data.documentAnalysis;
  if (!analysis) return null;
  const categories = [
    { label: "Hematología", count: analysis.hematologyDocuments },
    { label: "Bioquímica", count: analysis.biochemistryDocuments },
    { label: "Inmunoensayo", count: analysis.immunoassayDocuments },
    { label: "Cardiología", count: analysis.cardiologyDocuments },
  ];
  return (
    <section
      className={styles.documentSection}
      aria-labelledby="wrapped-documents-title"
    >
      <header>
        <div>
          <p>LO QUE GUARDAN SUS HISTORIAS</p>
          <h2 id="wrapped-documents-title">
            Casi mil páginas para conocerlos mejor.
          </h2>
        </div>
        <strong>
          {number(analysis.pdfPages)}
          <small>páginas en {number(analysis.pdfFiles)} PDF</small>
        </strong>
      </header>
      <div className={styles.documentKinds}>
        {categories.map((item) => (
          <div key={item.label}>
            <strong>{number(item.count)}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
      <p>
        <strong>{number(analysis.preanaestheticDocuments)} documentos</strong>{" "}
        incluyen un panel de evaluación preanestésica.
      </p>
      <footer>
        Se cuentan documentos adjuntos; un estudio puede tener varios archivos.
        Hay {number(analysis.pdfFiles - analysis.uniquePdfFiles)} copias
        idénticas y {number(analysis.mislabelledImages)} imágenes etiquetadas
        como PDF en el backup.
      </footer>
    </section>
  );
}
