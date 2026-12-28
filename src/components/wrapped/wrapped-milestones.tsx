import {
  formatWrappedNumber as number,
  type WrappedPreviewData,
} from "@/lib/wrapped-preview";
import { Paw, Sparkle } from "./wrapped-art";
import { formatWrappedDate } from "@/lib/wrapped-calendar";
import styles from "./wrapped.module.css";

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
            ? `El ${formatWrappedDate(data.firstPatient.date)} cargamos el primer paciente de la app. Y la historia recién empezaba.`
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
        {data.curiosities?.topEditor && (
          <div className={styles.pendingMilestone}>
            <span>HISTORIAS QUE SIGUEN ACTUALIZÁNDOSE</span>
            <p>
              {data.curiosities.topEditor.name}:{" "}
              <strong>
                {number(data.curiosities.topEditor.edits)} modificaciones
              </strong>{" "}
              registradas en{" "}
              <strong>
                {number(data.curiosities.topEditor.patients)} fichas
              </strong>{" "}
              distintas.
            </p>
          </div>
        )}
      </article>
    </section>
  );
}
