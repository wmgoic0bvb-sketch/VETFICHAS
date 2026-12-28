import { describe, expect, it } from "vitest";
import { buildWrappedSnapshot, type SnapshotPatient } from "./wrapped-snapshot";

const photo = "https://example.public.blob.vercel-storage.com/photo.jpg";
const patient = (id: string, name: string): SnapshotPatient => ({
  id,
  name,
  species: "Perro",
  createdAt: "2026-04-07T12:00:00Z",
  consultations: [],
  files: [],
});
const report = (
  patients: SnapshotPatient[],
  excludedPatientIds: string[] = [],
) =>
  buildWrappedSnapshot({
    patients,
    uploads: [],
    excludedPatientIds,
    year: 2026,
    asOf: "2026-12-28T01:49:56Z",
    snapshotSource: "backup",
  });

describe("curiosidades del backup", () => {
  it("normaliza espacios y mayúsculas en nombres, sin mezclar otros años ni pruebas", () => {
    const result = report(
      [
        patient("1", "Lola"),
        patient("2", " LOLA "),
        patient("3", "Luna"),
        { ...patient("old", "Luna"), createdAt: "2025-04-07T12:00:00Z" },
        patient("test", "Luna"),
      ],
      ["test"],
    );
    expect(result.curiosities?.popularNames).toEqual([
      { name: "Lola", count: 2 },
      { name: "Luna", count: 1 },
    ]);
    expect(result.curiosities?.uniqueNames).toBe(2);
    expect(result.curiosities?.busiestRegistrationDay).toEqual({
      date: "2026-04-07",
      count: 3,
    });
    expect(result.curiosities?.busiestWeekday).toEqual({ day: 2, count: 3 });
  });
  it("cuenta modificaciones y fichas distintas sin convertirlas en altas", () => {
    const change = {
      userId: "u1",
      userName: "Persona A",
      date: "2026-04-07T12:00:00Z",
    };
    const result = report([
      { ...patient("1", "Lola"), modifications: [change, change] },
      {
        ...patient("2", "Luna"),
        modifications: [change, { ...change, date: "2025-04-07T12:00:00Z" }],
      },
    ]);
    expect(result.curiosities?.topEditor).toEqual({
      name: "Persona A",
      edits: 3,
      patients: 2,
    });
    expect(result).not.toHaveProperty("topPatientCreator");
  });
  it("el collage contiene solo fotos públicas del año y excluye las pruebas", () => {
    const result = report(
      [
        { ...patient("1", "Nina"), photoUrl: photo },
        { ...patient("test", "Kira"), photoUrl: photo },
        { ...patient("unsafe", "Luna"), photoUrl: "javascript:alert(1)" },
      ],
      ["test"],
    );
    expect(result.portraits).toEqual([{ id: "1", name: "Nina", url: photo }]);
    expect(result.curiosities).not.toHaveProperty("ages");
  });
  it("los récords de subidas deduplican destinatarios y los PDF cuentan archivos conservados", () => {
    const result = buildWrappedSnapshot({
      patients: [
        {
          ...patient("1", "Nina"),
          files: [
            {
              id: "a",
              fecha: "2026-05-05T12:00:00Z",
              contentType: "application/pdf",
            },
          ],
        },
      ],
      uploads: Array.from({ length: 3 }, () => ({
        patientId: "1",
        fileId: "a",
        userId: "u1",
        userName: "Persona A",
        date: "2026-05-05T12:00:00Z",
      })),
      excludedPatientIds: [],
      year: 2026,
      asOf: "2026-12-28T01:49:56Z",
    });
    expect(result.curiosities?.busiestUploadDay).toEqual({
      date: "2026-05-05",
      count: 1,
    });
    expect(result.curiosities?.pdfFiles).toBe(1);
    expect(result.curiosities?.patientsWithFiles).toBe(1);
  });
});
