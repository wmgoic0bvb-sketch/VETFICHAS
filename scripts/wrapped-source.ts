import { readFile } from "node:fs/promises";
import path from "node:path";
import mongoose from "mongoose";
import type {
  SnapshotPatient,
  SnapshotUpload,
} from "../src/lib/wrapped-snapshot";

interface RawPatient {
  _id: unknown;
  nombre: string;
  especie: string;
  createdAt: unknown;
  fotoUrl?: string;
  consultas?: SnapshotPatient["consultations"];
  estudios?: SnapshotPatient["files"];
  historialModificaciones?: {
    usuarioId?: string;
    usuarioNombre?: string;
    fechaHora: string;
  }[];
}
interface RawUpload {
  patientId: string;
  estudioId: string;
  uploadedByUserId: string;
  uploadedByName?: string;
  createdAt: unknown;
}
interface RawUser {
  _id: unknown;
  name?: string;
}

function iso(value: unknown): string {
  return value instanceof Date
    ? value.toISOString()
    : typeof value === "string"
      ? value
      : "";
}

function mapSource(
  patientRows: RawPatient[],
  uploadRows: RawUpload[],
  users: RawUser[],
) {
  const names = new Map(
    users.map((user) => [String(user._id), user.name ?? ""]),
  );
  const patients: SnapshotPatient[] = patientRows
    .map((patient) => ({
      id: String(patient._id),
      name: patient.nombre,
      species: patient.especie,
      createdAt: iso(patient.createdAt),
      photoUrl: patient.fotoUrl,
      consultations: patient.consultas ?? [],
      files: patient.estudios ?? [],
      modifications: (patient.historialModificaciones ?? []).map((change) => ({
        userId: change.usuarioId ?? "",
        userName:
          names.get(change.usuarioId ?? "") || change.usuarioNombre || "",
        date: change.fechaHora,
      })),
    }))
    .sort(
      (a, b) =>
        a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id),
    );
  const uploads: SnapshotUpload[] = uploadRows.map((upload) => ({
    patientId: upload.patientId,
    fileId: upload.estudioId,
    userId: upload.uploadedByUserId,
    userName: names.get(upload.uploadedByUserId) || upload.uploadedByName || "",
    date: iso(upload.createdAt),
  }));
  return { patients, uploads };
}

async function readCollection<T>(
  directory: string,
  filename: string,
): Promise<T[]> {
  const text = await readFile(path.join(directory, filename), "utf8");
  const rows: unknown = mongoose.mongo.BSON.EJSON.parse(text);
  if (!Array.isArray(rows)) throw new Error("Colección de backup inválida.");
  return rows as T[];
}

export async function readWrappedBackup(directory: string) {
  const [patients, uploads, users, manifestText] = await Promise.all([
    readCollection<RawPatient>(directory, "patients.json"),
    readCollection<RawUpload>(directory, "staffnotifications.json"),
    readCollection<RawUser>(directory, "users.json"),
    readFile(path.join(directory, "_manifest.json"), "utf8"),
  ]);
  const manifest = JSON.parse(manifestText) as { createdAt?: string };
  if (
    !manifest.createdAt ||
    Number.isNaN(new Date(manifest.createdAt).getTime())
  )
    throw new Error("Fecha de backup inválida.");
  return {
    ...mapSource(patients, uploads, users),
    asOf: manifest.createdAt,
    snapshotSource: "backup" as const,
  };
}

export async function readWrappedMongo() {
  const uri = process.env.STORAGE_MONGODB_URI;
  if (!uri) throw new Error("Falta configurar MongoDB.");
  const client = new mongoose.mongo.MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
  });
  try {
    await client.connect();
    const db = client.db(process.env.STORAGE_MONGODB_DB?.trim() || undefined);
    const [patients, uploads, users] = await Promise.all([
      db
        .collection<RawPatient>("patients")
        .find(
          {},
          {
            projection: {
              nombre: 1,
              especie: 1,
              createdAt: 1,
              fotoUrl: 1,
              "consultas.tipo": 1,
              "consultas.fecha": 1,
              "estudios.id": 1,
              "estudios.fecha": 1,
              "estudios.contentType": 1,
              "historialModificaciones.usuarioId": 1,
              "historialModificaciones.usuarioNombre": 1,
              "historialModificaciones.fechaHora": 1,
            },
          },
        )
        .toArray(),
      db
        .collection<RawUpload>("staffnotifications")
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
        .collection<RawUser>("users")
        .find({}, { projection: { name: 1 } })
        .toArray(),
    ]);
    return {
      ...mapSource(patients, uploads, users),
      asOf: new Date().toISOString(),
      snapshotSource: "database" as const,
    };
  } finally {
    await client.close();
  }
}
