import type {
  WrappedDocumentAnalysis,
  WrappedPreviewData,
} from "./wrapped-preview";

export function validateWrappedDocumentAnalysis(
  value: unknown,
  snapshot: WrappedPreviewData,
): WrappedDocumentAnalysis {
  if (!value || typeof value !== "object")
    throw new Error("Análisis de documentos inválido.");
  const row = value as Record<string, unknown>;
  if (
    snapshot.snapshotSource !== "backup" ||
    row.sourceBackupCreatedAt !== snapshot.asOf
  )
    throw new Error("El análisis no corresponde al backup.");
  const counts = [
    "labelledPdfFiles",
    "pdfFiles",
    "pdfPages",
    "uniquePdfFiles",
    "mislabelledImages",
    "hematologyDocuments",
    "biochemistryDocuments",
    "immunoassayDocuments",
    "cardiologyDocuments",
    "preanaestheticDocuments",
  ] as const;
  for (const key of counts)
    if (
      typeof row[key] !== "number" ||
      !Number.isSafeInteger(row[key]) ||
      row[key] < 0
    )
      throw new Error("Conteo de documentos inválido.");
  const result = row as unknown as WrappedDocumentAnalysis;
  if (
    result.labelledPdfFiles !== snapshot.curiosities?.pdfFiles ||
    result.pdfFiles + result.mislabelledImages !== result.labelledPdfFiles ||
    result.uniquePdfFiles > result.pdfFiles ||
    result.pdfPages < result.pdfFiles
  )
    throw new Error("Los totales de documentos no coinciden.");
  if (counts.slice(5).some((key) => result[key] > result.pdfFiles))
    throw new Error("Una clasificación supera el total de PDF.");
  return result;
}
