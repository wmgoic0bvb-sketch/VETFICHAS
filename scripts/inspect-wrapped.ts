/** Snapshot de solo lectura: consultas, fechas, autoría, nombres y fotos. Sin edades. */
import { loadEnvConfig } from "@next/env";
import { writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { buildWrappedSnapshot } from "../src/lib/wrapped-snapshot";
import { readWrappedBackup, readWrappedMongo } from "./wrapped-source";

const { values } = parseArgs({
  options: {
    year: { type: "string", default: "2026" },
    "exclude-first": { type: "string", default: "0" },
    backup: { type: "string" },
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
  if (!values.backup)
    loadEnvConfig(process.cwd(), false, { info() {}, error() {} });
  // --backup es completamente offline: no abre una conexión a producción.
  const source = values.backup
    ? await readWrappedBackup(values.backup)
    : await readWrappedMongo();
  if (skip > source.patients.length)
    throw new Error("La exclusión supera las fichas disponibles.");
  // Las dos primeras fichas fueron identificadas como pruebas por el usuario.
  // La regla solo se aplica al pedir --exclude-first 2 y no altera el backup.
  const excludedPatientIds = source.patients
    .slice(0, skip)
    .map((patient) => patient.id);
  const snapshot = buildWrappedSnapshot({
    ...source,
    excludedPatientIds,
    year,
  });
  const json = JSON.stringify(snapshot, null, 2);
  if (values.out) await writeFile(values.out, json, { mode: 0o600 });
  console.log(json);
}

main().catch((error: unknown) => {
  console.error(
    "No se pudo generar el snapshot de lectura.",
    error instanceof Error ? error.name : "Error",
  );
  process.exitCode = 1;
});
