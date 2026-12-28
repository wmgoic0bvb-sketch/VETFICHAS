import {
  formatWrappedNumber as number,
  type WrappedPreviewData,
} from "@/lib/wrapped-preview";
import { Paw, Sparkle } from "./wrapped-art";
import styles from "./wrapped.module.css";

export function formatMilestoneDate(date: string): string {
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Argentina/Buenos_Aires",
  }).format(new Date(date));
}

export function WrappedMilestones({ data }: { data: WrappedPreviewData }) {
  return (
    <section
      className={styles.milestones}
      aria-label="Los protagonistas del año"
    >
      <article className={styles.firstPatientCard}>
        <p className={styles.sectionKicker}>LA PRIMERA HUELLA</p>
        <Paw className={styles.milestonePaw} />
        <h3>
          Todo empezó con
          <br />
          <strong>{data.firstPatient?.name ?? "una nueva historia"}.</strong>
        </h3>
        <p>
          {data.firstPatient
            ? `El ${formatMilestoneDate(data.firstPatient.date)} cargamos el primer paciente de la app. Y la historia recién empezaba.`
            : "Todavía no hay un primer paciente registrado para este período."}
        </p>
      </article>
      <article className={styles.teamCard}>
        <p className={styles.sectionKicker}>
          DETRÁS DE CADA ARCHIVO, ALGUIEN DEL EQUIPO
        </p>
        <Sparkle className={styles.teamSparkle} />
        <h3>
          {data.topUploader ? (
            <>
              <strong>{data.topUploader.name}</strong>
              <br />
              dejó su marca.
            </>
          ) : (
            "Un esfuerzo compartido."
          )}
        </h3>
        <p>
          {data.topUploader ? (
            <>
              Lideró las subidas con autor identificado:{" "}
              <strong>{number(data.topUploader.count)} archivos</strong> que
              acompañan la historia de nuestros pacientes.
            </>
          ) : (
            "No hay subidas con autor identificado para armar este reconocimiento."
          )}
        </p>
        <div className={styles.pendingMilestone}>
          <span>QUIÉN SUMÓ MÁS PACIENTES</span>
          <p>
            Este reconocimiento espera su momento: no hay datos de autoría de
            las altas.
          </p>
        </div>
      </article>
    </section>
  );
}
