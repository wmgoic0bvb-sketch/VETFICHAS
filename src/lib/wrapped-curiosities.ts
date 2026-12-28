import { wrappedLocalDate, wrappedMonth } from "./wrapped-calendar";
import type { WrappedCuriosities, WrappedPortrait } from "./wrapped-preview";
import type { SnapshotPatient } from "./wrapped-snapshot";
import type { UploadEvent } from "./wrapped-uploads";

function peak(values: string[]): { value: string; count: number } | null {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  const first = [...counts].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "es"),
  )[0];
  return first ? { value: first[0], count: first[1] } : null;
}

function popularNames(patients: SnapshotPatient[]) {
  const counts = new Map<string, { name: string; count: number }>();
  for (const patient of patients) {
    const name = patient.name.normalize("NFC").trim().replace(/\s+/g, " ");
    if (!name) continue;
    const key = name.toLocaleLowerCase("es");
    const row = counts.get(key) ?? { name, count: 0 };
    row.count++;
    counts.set(key, row);
  }
  return {
    uniqueNames: counts.size,
    popularNames: [...counts.values()]
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "es"))
      .slice(0, 3),
  };
}

function topEditor(patients: SnapshotPatient[], year: number) {
  const people = new Map<
    string,
    { name: string; edits: number; patients: Set<string> }
  >();
  for (const patient of patients) {
    for (const change of patient.modifications ?? []) {
      if (!change.userId || wrappedMonth(change.date, year) === null) continue;
      const person = people.get(change.userId) ?? {
        name: change.userName || "Sin nombre registrado",
        edits: 0,
        patients: new Set<string>(),
      };
      person.edits++;
      person.patients.add(patient.id);
      people.set(change.userId, person);
    }
  }
  const leader = [...people.values()].sort(
    (a, b) => b.edits - a.edits || a.name.localeCompare(b.name, "es"),
  )[0];
  return leader
    ? { name: leader.name, edits: leader.edits, patients: leader.patients.size }
    : null;
}

function patientPortraits(patients: SnapshotPatient[]): WrappedPortrait[] {
  return patients
    .flatMap((patient) => {
      if (!patient.photoUrl) return [];
      try {
        const url = new URL(patient.photoUrl);
        if (
          url.protocol !== "https:" ||
          !url.hostname.endsWith(".public.blob.vercel-storage.com")
        )
          return [];
        return [{ id: patient.id, name: patient.name, url: url.href }];
      } catch {
        return [];
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name, "es"));
}

export function buildWrappedCuriosities(
  patients: SnapshotPatient[],
  uploads: UploadEvent[],
  year: number,
): { curiosities: WrappedCuriosities; portraits: WrappedPortrait[] } {
  const registrations = patients.filter(
    (patient) => wrappedMonth(patient.createdAt, year) !== null,
  );
  const days = registrations.map(
    (patient) => wrappedLocalDate(patient.createdAt)!,
  );
  const weekdays = days.map((day) =>
    String(new Date(`${day}T12:00:00Z`).getUTCDay()),
  );
  const day = peak(days);
  const weekday = peak(weekdays);
  const uploadDay = peak(
    uploads.map((upload) => wrappedLocalDate(upload.date)!),
  );
  return {
    portraits: patientPortraits(registrations),
    curiosities: {
      ...popularNames(registrations),
      busiestRegistrationDay: day
        ? { date: day.value, count: day.count }
        : null,
      busiestWeekday: weekday
        ? { day: Number(weekday.value), count: weekday.count }
        : null,
      busiestUploadDay: uploadDay
        ? { date: uploadDay.value, count: uploadDay.count }
        : null,
      pdfFiles: uploads.filter(
        (upload) => upload.retained && upload.contentType === "application/pdf",
      ).length,
      patientsWithFiles: patients.filter((patient) =>
        patient.files.some((file) => wrappedMonth(file.fecha, year) !== null),
      ).length,
      topEditor: topEditor(patients, year),
    },
  };
}
