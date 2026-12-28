import { consultaFechaNormalizada } from "./calendario-paciente-actividad";
import { wrappedMonth } from "./wrapped-calendar";
import { buildWrappedCuriosities } from "./wrapped-curiosities";
import { annualUploadEvents, summarizeUploads } from "./wrapped-uploads";
import type { WrappedPreviewData } from "./wrapped-preview";

export interface SnapshotPatient {
  id: string;
  name: string;
  species: string;
  createdAt: string;
  photoUrl?: string;
  modifications?: { userId: string; userName: string; date: string }[];
  consultations: { tipo: string; fecha: string }[];
  files: { id: string; fecha: string; contentType?: string }[];
}

export interface SnapshotUpload {
  patientId: string;
  fileId: string;
  userId: string;
  userName: string;
  date: string;
}

function summarizePatients(patients: SnapshotPatient[], year: number) {
  const monthlyRegistrations = Array<number>(12).fill(0);
  const registrations = patients
    .filter((patient) => {
      const month = wrappedMonth(patient.createdAt, year);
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

/** Snapshot de lectura. No reconstruye altas ni subidas sin evidencia de autoría. */
export function buildWrappedSnapshot(input: {
  patients: SnapshotPatient[];
  uploads: SnapshotUpload[];
  excludedPatientIds: string[];
  year: number;
  asOf: string;
  snapshotSource?: "backup" | "database";
}): WrappedPreviewData {
  const excluded = new Set(input.excludedPatientIds);
  const patients = input.patients.filter(
    (patient) => !excluded.has(patient.id),
  );
  const uploads = input.uploads.filter(
    (upload) => !excluded.has(upload.patientId),
  );
  const events = annualUploadEvents(patients, uploads, input.year);
  return {
    source: "snapshot",
    year: input.year,
    asOf: input.asOf,
    snapshotSource: input.snapshotSource,
    ...summarizePatients(patients, input.year),
    ...summarizeUploads(events),
    ...buildWrappedCuriosities(patients, events, input.year),
  };
}
