/** Investigación de solo lectura. No exporta contactos ni información clínica. */
import { loadEnvConfig } from "@next/env";
import { writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import mongoose from "mongoose";
import {
  buildWrappedSnapshot,
  type SnapshotPatient,
  type SnapshotUpload,
} from "../src/lib/wrapped-snapshot";

loadEnvConfig(process.cwd(), false, { info() {}, error() {} });
const { values } = parseArgs({
  options: {
    year: { type: "string", default: "2026" },
    "exclude-first": { type: "string", default: "0" },
    out: { type: "string" },
  },
});

async function main() {
  const year = Number(values.year);
  const skip = Number(values["exclude-first"]);
  if (
    !Number.isInteger(year) ||
    year < 2000 ||
    year > 2100 ||
    !Number.isInteger(skip) ||
    skip < 0
  )
    throw new Error("Año o exclusiones inválidos.");
  const uri = process.env.STORAGE_MONGODB_URI;
  if (!uri) throw new Error("Falta configurar MongoDB.");
  const client = new mongoose.mongo.MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
  });
  try {
    await client.connect();
    const db = client.db(process.env.STORAGE_MONGODB_DB?.trim() || undefined);
    const [patientRows, uploadRows, userRows] = await Promise.all([
      db
        .collection("patients")
        .find(
          {},
          {
            projection: {
              nombre: 1,
              especie: 1,
              createdAt: 1,
              "consultas.tipo": 1,
              "consultas.fecha": 1,
              "estudios.id": 1,
              "estudios.fecha": 1,
            },
          },
        )
        .sort({ createdAt: 1, _id: 1 })
        .toArray(),
      db
        .collection("staffnotifications")
        .find(
          { kind: "estudio_subido" },
          {
            projection: {
              _id: 0,
              patientId: 1,
              estudioId: 1,
              uploadedByUserId: 1,
              uploadedByName: 1,
              createdAt: 1,
            },
          },
        )
        .toArray(),
      db
        .collection("users")
        .find({}, { projection: { name: 1 } })
        .toArray(),
    ]);
    const names = new Map(
      userRows.map((user) => [String(user._id), String(user.name ?? "")]),
    );
    const patients: SnapshotPatient[] = patientRows.map((patient) => ({
      id: String(patient._id),
      name: patient.nombre,
      species: patient.especie,
      createdAt:
        patient.createdAt instanceof Date
          ? patient.createdAt.toISOString()
          : String(patient.createdAt ?? ""),
      consultations: patient.consultas ?? [],
      files: patient.estudios ?? [],
    }));
    const uploads: SnapshotUpload[] = uploadRows.map((upload) => ({
      patientId: upload.patientId,
      fileId: upload.estudioId,
      userId: upload.uploadedByUserId,
      userName:
        names.get(upload.uploadedByUserId) || upload.uploadedByName || "",
      date:
        upload.createdAt instanceof Date
          ? upload.createdAt.toISOString()
          : String(upload.createdAt ?? ""),
    }));
    // El usuario identificó las dos primeras altas como pruebas. Solo se
    // excluyen al pedir --exclude-first 2; no se altera ningún documento.
    const excludedPatientIds = patients
      .slice(0, skip)
      .map((patient) => patient.id);
    const snapshot = buildWrappedSnapshot({
      patients,
      uploads,
      excludedPatientIds,
      year,
      asOf: new Date().toISOString(),
    });
    const json = JSON.stringify(snapshot, null, 2);
    if (values.out) await writeFile(values.out, json, { mode: 0o600 });
    console.log(json);
  } finally {
    await client.close();
  }
}

main().catch((error: unknown) => {
  console.error(
    "No se pudo generar el snapshot de lectura.",
    error instanceof Error ? error.name : "Error",
  );
  process.exitCode = 1;
});
