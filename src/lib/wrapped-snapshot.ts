import { consultaFechaNormalizada } from "./calendario-paciente-actividad";
import type { WrappedPreviewData } from "./wrapped-preview";

export interface SnapshotPatient {
  id: string;
  name: string;
  species: string;
  createdAt: string;
  consultations: { tipo: string; fecha: string }[];
  files: { id: string; fecha: string }[];
}

export interface SnapshotUpload {
  patientId: string;
  fileId: string;
  userId: string;
  userName: string;
  date: string;
}

const calendar = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Argentina/Buenos_Aires",
  year: "numeric",
  month: "2-digit",
});

function calendarMonth(date: string, year: number): number | null {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return null;
  const parts = calendar.formatToParts(parsed);
  if (parts.find((part) => part.type === "year")?.value !== String(year))
    return null;
  return Number(parts.find((part) => part.type === "month")?.value) - 1;
}

function summarizePatients(patients: SnapshotPatient[], year: number) {
  const monthlyRegistrations = Array<number>(12).fill(0);
  const registrations = patients
    .filter((patient) => {
      const month = calendarMonth(patient.createdAt, year);
      if (month === null) return false;
      monthlyRegistrations[month]++;
      return true;
    })
    .sort(
      (a, b) =>
        a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id),
    );
  const consultations = patients
    .flatMap((patient) => patient.consultations)
    .filter((item) =>
      consultaFechaNormalizada(item.fecha)?.startsWith(`${year}-`),
    );
  const first = registrations[0];
  return {
    newPatients: registrations.length,
    firstPatient: first ? { name: first.name, date: first.createdAt } : null,
    monthlyRegistrations,
    dogs: registrations.filter((patient) => patient.species === "Perro").length,
    cats: registrations.filter((patient) => patient.species === "Gato").length,
    encounters: consultations.length,
    vaccinationVisits: consultations.filter((item) => item.tipo === "Vacuna")
      .length,
    surgeries: consultations.filter((item) => item.tipo === "Cirugía").length,
  };
}

interface UploadEvent {
  date: string;
  retained: boolean;
  authors: Map<string, string>;
}

function collectUploadEvents(
  patients: SnapshotPatient[],
  uploads: SnapshotUpload[],
) {
  const events = new Map<string, UploadEvent>();
  const key = (patientId: string, fileId: string) => `${patientId}:${fileId}`;
  for (const patient of patients) {
    for (const file of patient.files) {
      events.set(key(patient.id, file.id), {
        date: file.fecha,
        retained: true,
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
  return [...events.values()];
}

function summarizeUploads(
  patients: SnapshotPatient[],
  uploads: SnapshotUpload[],
  year: number,
) {
  const annual = collectUploadEvents(patients, uploads).filter(
    (event) => calendarMonth(event.date, year) !== null,
  );
  const ranking = new Map<string, { name: string; count: number }>();
  for (const event of annual) {
    // Una notificación por destinatario no representa una subida adicional.
    // Los eventos con autorías contradictorias no se asignan a una persona.
    if (event.authors.size !== 1) continue;
    const [id, name] = [...event.authors][0];
    const contributor = ranking.get(id) ?? {
      name: name || "Sin nombre registrado",
      count: 0,
    };
    contributor.count++;
    ranking.set(id, contributor);
  }
  return {
    // Es un mínimo verificable: las eliminaciones previas a las
    // notificaciones no dejaron un registro de subida recuperable.
    filesUploaded: annual.length,
    retainedFiles: annual.filter((event) => event.retained).length,
    unattributedUploads: annual.filter((event) => event.authors.size !== 1)
      .length,
    topUploader:
      [...ranking.values()].sort(
        (a, b) => b.count - a.count || a.name.localeCompare(b.name, "es"),
      )[0] ?? null,
  };
}

/** Snapshot de lectura. No reconstruye altas ni subidas sin evidencia de autoría. */
export function buildWrappedSnapshot(input: {
  patients: SnapshotPatient[];
  uploads: SnapshotUpload[];
  excludedPatientIds: string[];
  year: number;
  asOf: string;
}): WrappedPreviewData {
  const excluded = new Set(input.excludedPatientIds);
  const patients = input.patients.filter(
    (patient) => !excluded.has(patient.id),
  );
  const uploads = input.uploads.filter(
    (upload) => !excluded.has(upload.patientId),
  );
  return {
    source: "snapshot",
    year: input.year,
    asOf: input.asOf,
    ...summarizePatients(patients, input.year),
    ...summarizeUploads(patients, uploads, input.year),
  };
}
