import {
  formatWrappedNumber as number,
  type WrappedPreviewData,
} from "@/lib/wrapped-preview";
import { Paw, Sparkle, WrappedIcon } from "./wrapped-art";
import styles from "./wrapped.module.css";

export function WrappedHero({ data }: { data: WrappedPreviewData }) {
  return (
    <section className={styles.hero} aria-labelledby="wrapped-hero-title">
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>
          <Sparkle /> UN AÑO DE CUIDADO, MILES DE HISTORIAS
        </p>
        <h2 id="wrapped-hero-title">
          Más patitas.
          <br />
          Más historias.
          <br />
          <span>El mismo amor.</span>
        </h2>
        <div className={styles.heroMetric}>
          <strong>{number(data.newPatients)}</strong>
          <div>
            nuevos pacientes
            <br />
            <span>se sumaron a nuestra historia</span>
          </div>
        </div>
      </div>
      <div className={styles.heroArt} aria-hidden>
        <span className={styles.orbit} />
        <span className={styles.yearTop}>{String(data.year).slice(0, 2)}</span>
        <span className={styles.yearBottom}>{String(data.year).slice(2)}</span>
        <div className={styles.pawSticker}>
          <Paw />
        </div>
        <Sparkle className={styles.artSparkle} />
        <span className={styles.artCaption}>CADA HUELLA CUENTA.</span>
      </div>
    </section>
  );
}

export function WrappedMetrics({ data }: { data: WrappedPreviewData }) {
  const items = [
    {
      kind: "heart" as const,
      value: data.encounters,
      title: "Atenciones registradas",
      text: "Cada encuentro fue una oportunidad de cuidar.",
      tag: "CERCA, SIEMPRE",
    },
    {
      kind: "files" as const,
      value: data.retainedFiles,
      title: "Documentos de sus estudios",
      text: "Cada documento ayuda a seguir su historia.",
      tag: "CADA DETALLE CUENTA",
    },
    {
      kind: "surgery" as const,
      value: data.surgeries,
      title: "Cirugías registradas",
      text: "Acompañando a cada paciente en lo importante.",
      tag: "EN BUENAS MANOS",
    },
  ];
  return (
    <section className={styles.metrics} aria-label="El año en cifras">
      {items.map((item) => (
        <article key={item.kind} className={styles.metricCard}>
          <div className={styles.metricTop}>
            <span>
              <WrappedIcon kind={item.kind} />
            </span>
            <small>{item.tag}</small>
          </div>
          <p className={styles.metricValue}>{number(item.value)}</p>
          <h3>{item.title}</h3>
          <p className={styles.metricDescription}>{item.text}</p>
        </article>
      ))}
    </section>
  );
}
