import { describe, expect, it } from "vitest";
import {
  buildWrappedSnapshot,
  type SnapshotPatient,
  type SnapshotUpload,
} from "./wrapped-snapshot";

const patient = (
  id: string,
  createdAt = "2026-04-06T12:00:00Z",
): SnapshotPatient => ({
  id,
  name: id,
  species: "Perro",
  createdAt,
  consultations: [],
  files: [],
});
const upload = (fileId: string): SnapshotUpload => ({
  patientId: "real",
  fileId,
  date: "2026-04-07T12:00:00Z",
  userId: "u1",
  userName: "Persona A",
});
const makeReport = (
  patients: SnapshotPatient[],
  uploads: SnapshotUpload[] = [],
  excludedPatientIds: string[] = [],
) =>
  buildWrappedSnapshot({
    patients,
    uploads,
    excludedPatientIds,
    year: 2026,
    asOf: "2026-12-28T12:00:00Z",
  });

describe("snapshot del Wrapped", () => {
  it("excluye pruebas de pacientes, consultas, archivos y ranking", () => {
    const test = {
      ...patient("test"),
      consultations: [{ tipo: "Consulta", fecha: "2026-04-06" }],
      files: [{ id: "test-file", fecha: "2026-04-06T12:00:00Z" }],
    };
    const result = makeReport(
      [test, patient("real")],
      [{ ...upload("test-file"), patientId: "test" }],
      ["test"],
    );
    expect(result.newPatients).toBe(1);
    expect(result.firstPatient?.name).toBe("real");
    expect(result.encounters).toBe(0);
    expect(result.filesUploaded).toBe(0);
    expect(result.topUploader).toBeNull();
  });
  it("deduplica destinatarios, une archivos conservados y subidas de archivos eliminados", () => {
    const p = {
      ...patient("real"),
      files: [
        { id: "a", fecha: "2026-04-07T12:00:00Z" },
        { id: "legacy", fecha: "2026-04-06T12:00:00Z" },
      ],
    };
    const result = makeReport(
      [p],
      [upload("a"), upload("a"), upload("removed")],
    );
    expect(result.filesUploaded).toBe(3);
    expect(result.retainedFiles).toBe(2);
    expect(result.unattributedUploads).toBe(1);
    expect(result.topUploader?.count).toBe(2);
  });
  it("respeta el cambio de año en Argentina y cuenta actividad de fichas anteriores", () => {
    const old = {
      ...patient("old", "2026-01-01T01:00:00Z"),
      consultations: [{ tipo: "Consulta", fecha: "02/01/2026" }],
    };
    const current = patient("current", "2026-01-01T03:00:00Z");
    const result = makeReport([old, current]);
    expect(result.newPatients).toBe(1);
    expect(result.monthlyRegistrations[0]).toBe(1);
    expect(result.encounters).toBe(1);
  });
  it("no atribuye archivos con autoría contradictoria y soporta el período vacío", () => {
    const result = makeReport(
      [],
      [upload("a"), { ...upload("a"), userId: "u2" }],
    );
    expect(result.topUploader).toBeNull();
    expect(result.unattributedUploads).toBe(1);
    expect(makeReport([]).firstPatient).toBeNull();
  });
});
