import {
  formatWrappedNumber as number,
  WRAPPED_MONTHS,
  WRAPPED_MONTH_NAMES,
  type WrappedPreviewData,
} from "@/lib/wrapped-preview";
import { Paw, Sparkle } from "./wrapped-art";
import styles from "./wrapped.module.css";

export function WrappedMonthlyChart({ data }: { data: WrappedPreviewData }) {
  const maximum = Math.max(1, ...data.monthlyRegistrations);
  const peak = data.monthlyRegistrations.indexOf(maximum);
  return (
    <section
      className={styles.chartCard}
      aria-labelledby="wrapped-monthly-title"
    >
      <p className={styles.sectionKicker}>MES A MES</p>
      <h3 id="wrapped-monthly-title">Una comunidad que crece.</h3>
      <p className={styles.cardSubtitle}>
        Nuevas fichas de pacientes durante {data.year}
      </p>
      <div
        className={styles.bars}
        role="list"
        aria-label="Altas de pacientes por mes"
      >
        {data.monthlyRegistrations.map((value, i) => (
          <div
            className={styles.barColumn}
            key={WRAPPED_MONTHS[i]}
            role="listitem"
            aria-label={`${WRAPPED_MONTH_NAMES[i]}: ${value} pacientes nuevos`}
          >
            <span className={styles.barValue} aria-hidden>
              {value}
            </span>
            <div
              className={`${styles.bar} ${i === peak ? styles.peakBar : ""}`}
              style={{
                height: `${value === 0 ? 0 : Math.max(4, (value / maximum) * 100)}%`,
              }}
              aria-hidden
            />
            <span className={styles.barLabel} aria-hidden>
              {WRAPPED_MONTHS[i]}
            </span>
          </div>
        ))}
      </div>
      <p className={styles.chartNote}>
        <Sparkle />
        <span>
          {data.newPatients > 0 ? (
            <>
              <strong>{WRAPPED_MONTH_NAMES[peak]}</strong> dejó más huellas:{" "}
              {number(maximum)} nuevos pacientes.
            </>
          ) : (
            "Todavía no hay nuevas altas en este período."
          )}
        </span>
      </p>
    </section>
  );
}

export function WrappedSpecies({ data }: { data: WrappedPreviewData }) {
  const dogPercent =
    data.newPatients > 0 ? Math.round((data.dogs / data.newPatients) * 100) : 0;
  return (
    <section
      className={styles.speciesCard}
      aria-labelledby="wrapped-species-title"
    >
      <p className={styles.sectionKicker}>
        DISTINTAS PATITAS, EL MISMO CUIDADO
      </p>
      <h3 id="wrapped-species-title">Un equipo muy diverso.</h3>
      <p className={styles.cardSubtitle}>Así son los nuevos integrantes</p>
      <div className={styles.speciesContent}>
        <div
          className={styles.donut}
          aria-hidden
          style={{
            background:
              data.newPatients > 0
                ? `conic-gradient(#64334e 0% ${dogPercent}%, #d8c7ef ${dogPercent}% 100%)`
                : "#eee6ef",
          }}
        >
          <div>
            <Paw />
            <span>{number(data.newPatients)}</span>
            <small>nuevos amigos</small>
          </div>
        </div>
        <dl className={styles.speciesLegend}>
          <div>
            <dt>
              <i />
              Perros <span>{dogPercent}%</span>
            </dt>
            <dd>{number(data.dogs)} pacientes</dd>
          </div>
          <div>
            <dt>
              <i />
              Gatos <span>{data.newPatients > 0 ? 100 - dogPercent : 0}%</span>
            </dt>
            <dd>{number(data.cats)} pacientes</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
