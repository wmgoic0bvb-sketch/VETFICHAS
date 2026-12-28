/** Datos serializables del prototipo; los snapshots se calculan fuera del cliente. */
export interface WrappedPreviewData {
  year: number;
  source?: "snapshot";
  asOf?: string;
  snapshotSource?: "backup" | "database";
  curiosities?: WrappedCuriosities;
  portraits?: WrappedPortrait[];
  documentAnalysis?: WrappedDocumentAnalysis;
  firstPatient: { name: string; date: string } | null;
  filesUploaded: number;
  retainedFiles: number;
  unattributedUploads: number;
  topUploader: { name: string; count: number } | null;
  newPatients: number;
  encounters: number;
  vaccinationVisits: number;
  surgeries: number;
  dogs: number;
  cats: number;
  monthlyRegistrations: number[];
}

export interface WrappedPortrait {
  id: string;
  name: string;
  url: string;
}

export interface WrappedDocumentAnalysis {
  sourceBackupCreatedAt: string;
  labelledPdfFiles: number;
  pdfFiles: number;
  pdfPages: number;
  uniquePdfFiles: number;
  mislabelledImages: number;
  hematologyDocuments: number;
  biochemistryDocuments: number;
  immunoassayDocuments: number;
  cardiologyDocuments: number;
  preanaestheticDocuments: number;
}

export interface WrappedCuriosities {
  uniqueNames: number;
  popularNames: { name: string; count: number }[];
  busiestRegistrationDay: { date: string; count: number } | null;
  busiestWeekday: { day: number; count: number } | null;
  busiestUploadDay: { date: string; count: number } | null;
  pdfFiles: number;
  patientsWithFiles: number;
  topEditor: { name: string; edits: number; patients: number } | null;
}

export const WRAPPED_STUDIES_TITLE =
  "Cientos de estudios para cuidarlos mejor.";
export const WRAPPED_PREVIEW_YEARS = [2026, 2025, 2024] as const;
export const WRAPPED_MONTHS = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
];
export const WRAPPED_MONTH_NAMES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

/** Fixtures de ejemplo. No representan actividad real ni se persisten. */
const monthlyByYear: Record<number, number[]> = {
  2026: [68, 74, 92, 81, 103, 96, 112, 119, 104, 143, 154, 138],
  2025: [51, 64, 73, 66, 87, 79, 91, 102, 95, 111, 108, 119],
  2024: [42, 49, 53, 61, 58, 65, 72, 76, 69, 82, 88, 93],
};

export function getWrappedPreview(year: number): WrappedPreviewData {
  const monthlyRegistrations = monthlyByYear[year] ?? monthlyByYear[2026];
  const newPatients = monthlyRegistrations.reduce(
    (sum, count) => sum + count,
    0,
  );
  const dogs = Math.round(newPatients * 0.6324);
  return {
    year,
    firstPatient: { name: "Milo", date: `${year}-04-06T12:00:00.000Z` },
    filesUploaded: Math.round(newPatients * 1.3621),
    retainedFiles: Math.round(newPatients * 1.3621),
    unattributedUploads: 0,
    topUploader: { name: "María", count: Math.round(newPatients * 0.507) },
    newPatients,
    encounters: Math.round(newPatients * 3.7866),
    vaccinationVisits: Math.round(newPatients * 1.5078),
    surgeries: Math.round(newPatients * 0.2477),
    dogs,
    cats: newPatients - dogs,
    monthlyRegistrations,
  };
}

export function formatWrappedNumber(value: number): string {
  return value.toLocaleString("es-AR");
}
