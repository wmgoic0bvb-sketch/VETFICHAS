import { describe, expect, it } from "vitest";
import { validateWrappedDocumentAnalysis } from "./wrapped-documents";
import { getWrappedPreview } from "./wrapped-preview";

const analysis = {
  sourceBackupCreatedAt: "2026-12-28T01:49:56Z",
  labelledPdfFiles: 10,
  pdfFiles: 9,
  pdfPages: 14,
  uniquePdfFiles: 8,
  mislabelledImages: 1,
  hematologyDocuments: 4,
  biochemistryDocuments: 3,
  immunoassayDocuments: 1,
  cardiologyDocuments: 1,
  preanaestheticDocuments: 2,
};
const snapshot = {
  ...getWrappedPreview(2026),
  snapshotSource: "backup" as const,
  asOf: analysis.sourceBackupCreatedAt,
  curiosities: {
    uniqueNames: 0,
    popularNames: [],
    busiestRegistrationDay: null,
    busiestWeekday: null,
    busiestUploadDay: null,
    pdfFiles: 10,
    patientsWithFiles: 0,
    topEditor: null,
  },
};

describe("análisis de adjuntos", () => {
  it("acepta conteos verificados para el mismo backup", () => {
    expect(validateWrappedDocumentAnalysis(analysis, snapshot)).toEqual(
      analysis,
    );
  });
  it("rechaza análisis de otro backup y conteos inconsistentes", () => {
    expect(() =>
      validateWrappedDocumentAnalysis(
        { ...analysis, sourceBackupCreatedAt: "2025-12-28T01:49:56Z" },
        snapshot,
      ),
    ).toThrow();
    expect(() =>
      validateWrappedDocumentAnalysis({ ...analysis, pdfFiles: 10 }, snapshot),
    ).toThrow();
    expect(() =>
      validateWrappedDocumentAnalysis(
        { ...analysis, hematologyDocuments: -1 },
        snapshot,
      ),
    ).toThrow();
    expect(() =>
      validateWrappedDocumentAnalysis(
        { ...analysis, cardiologyDocuments: 100 },
        snapshot,
      ),
    ).toThrow();
  });
});
