import { wrappedMonth } from "./wrapped-calendar";
import type { SnapshotPatient, SnapshotUpload } from "./wrapped-snapshot";

export interface UploadEvent {
  date: string;
  retained: boolean;
  contentType?: string;
  authors: Map<string, string>;
}

export function annualUploadEvents(
  patients: SnapshotPatient[],
  uploads: SnapshotUpload[],
  year: number,
): UploadEvent[] {
  const events = new Map<string, UploadEvent>();
  const key = (patientId: string, fileId: string) => `${patientId}:${fileId}`;
  for (const patient of patients) {
    for (const file of patient.files) {
      events.set(key(patient.id, file.id), {
        date: file.fecha,
        retained: true,
        contentType: file.contentType,
        authors: new Map(),
      });
    }
  }
  for (const upload of uploads) {
    const id = key(upload.patientId, upload.fileId);
    const event = events.get(id) ?? {
      date: upload.date,
      retained: false,
      authors: new Map<string, string>(),
    };
    if (!event.retained && upload.date < event.date) event.date = upload.date;
    if (upload.userId) event.authors.set(upload.userId, upload.userName);
    events.set(id, event);
  }
  return [...events.values()].filter(
    (event) => wrappedMonth(event.date, year) !== null,
  );
}

export function summarizeUploads(events: UploadEvent[]) {
  const ranking = new Map<string, { name: string; count: number }>();
  for (const event of events) {
    // Se deduplica por archivo, no por destinatario. Una autoría
    // contradictoria no se atribuye a ninguna persona.
    if (event.authors.size !== 1) continue;
    const [id, name] = [...event.authors][0];
    const person = ranking.get(id) ?? {
      name: name || "Sin nombre registrado",
      count: 0,
    };
    person.count++;
    ranking.set(id, person);
  }
  return {
    // Mínimo verificable: las eliminaciones anteriores a las notificaciones
    // pueden no haber dejado evidencia de la subida.
    filesUploaded: events.length,
    retainedFiles: events.filter((event) => event.retained).length,
    unattributedUploads: events.filter((event) => event.authors.size !== 1)
      .length,
    topUploader:
      [...ranking.values()].sort(
        (a, b) => b.count - a.count || a.name.localeCompare(b.name, "es"),
      )[0] ?? null,
  };
}
