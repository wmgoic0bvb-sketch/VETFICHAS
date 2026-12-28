import type { WrappedPreviewData } from "@/lib/wrapped-preview";

/** Resumen anual aprobado. Solo agregados y fotos públicas; sin fichas clínicas. */
export const WRAPPED_2026_DATA: WrappedPreviewData = {
  source: "snapshot",
  year: 2026,
  asOf: "2026-12-28T01:49:56.510Z",
  snapshotSource: "backup",
  newPatients: 556,
  firstPatient: {
    name: "Nina",
    date: "2026-04-06T12:53:46.800Z",
  },
  monthlyRegistrations: [0, 0, 0, 92, 85, 72, 63, 50, 46, 48, 55, 45],
  dogs: 407,
  cats: 149,
  encounters: 490,
  vaccinationVisits: 57,
  surgeries: 5,
  filesUploaded: 743,
  retainedFiles: 727,
  unattributedUploads: 27,
  topUploader: {
    name: "Maria Lecot",
    count: 647,
  },
  portraits: [
    {
      id: "6a67d1ed37141f23522fb7bf",
      name: "Arsa",
      url: "https://se08dvqz4e3do3zk.public.blob.vercel-storage.com/vetfichas/pacientes/6a67d1ed37141f23522fb7bf/avatar-1785877791698-7ojR0uTSzthm8BvahsHsZk3V2JP8si.jpg",
    },
    {
      id: "69dceb52c04d47c14f7e456c",
      name: "Artemio",
      url: "https://se08dvqz4e3do3zk.public.blob.vercel-storage.com/vetfichas/pacientes/69dceb52c04d47c14f7e456c/avatar-1776090731562-Avq2mxok86A2krTepRqMX0uUkiH4z1.jpg",
    },
    {
      id: "69df931ac2de1d66a41909ab",
      name: "Cala",
      url: "https://se08dvqz4e3do3zk.public.blob.vercel-storage.com/vetfichas/pacientes/69df931ac2de1d66a41909ab/avatar-1776260063202-ybvAvMg0ci3O3eUvx3fHIXk0VQQUST.jpg",
    },
    {
      id: "69dcf1791176f383bceb1ce5",
      name: "Coqui",
      url: "https://se08dvqz4e3do3zk.public.blob.vercel-storage.com/vetfichas/pacientes/69dcf1791176f383bceb1ce5/avatar-1776089621478-cMEJSgMnC9SXMUeIX0LsXi0toJ2p2X.jpg",
    },
    {
      id: "69d3be92a73bb959d94f28e5",
      name: "Mio",
      url: "https://se08dvqz4e3do3zk.public.blob.vercel-storage.com/vetfichas/pacientes/69d3be92a73bb959d94f28e5/avatar-1776173437658-N2KdlMEGY0xWQQn28MnNnHjmh3gbaI.jpg",
    },
    {
      id: "6a160b331139cb87e0c51b00",
      name: "Morita",
      url: "https://se08dvqz4e3do3zk.public.blob.vercel-storage.com/vetfichas/pacientes/6a160b331139cb87e0c51b00/avatar-1779886603125-IQDZj49ZexXhraAD4MFnsI1vdIQdt7.jpg",
    },
    {
      id: "69d3acda7f4529f828a1f343",
      name: "Nina",
      url: "https://se08dvqz4e3do3zk.public.blob.vercel-storage.com/vetfichas/pacientes/69d3acda7f4529f828a1f343/avatar-1776256636619-4MqSJalSN3MBxsCZyK6X0lT5O1xHtN.jpg",
    },
    {
      id: "69dd507f177c2bb8dffd4476",
      name: "Pelusita",
      url: "https://se08dvqz4e3do3zk.public.blob.vercel-storage.com/vetfichas/pacientes/69dd507f177c2bb8dffd4476/avatar-1776173299365-ISaDkH19F24rpb1QEojynlHYbuWY0r.jpg",
    },
  ],
  curiosities: {
    uniqueNames: 391,
    popularNames: [
      {
        name: "Lola",
        count: 13,
      },
      {
        name: "Luna",
        count: 11,
      },
      {
        name: "Olivia",
        count: 10,
      },
    ],
    busiestRegistrationDay: {
      date: "2026-04-07",
      count: 15,
    },
    busiestWeekday: {
      day: 3,
      count: 112,
    },
    busiestUploadDay: {
      date: "2026-05-05",
      count: 20,
    },
    pdfFiles: 673,
    patientsWithFiles: 306,
    topEditor: {
      name: "Maria Lecot",
      edits: 1425,
      patients: 450,
    },
  },
  documentAnalysis: {
    sourceBackupCreatedAt: "2026-12-28T01:49:56.510Z",
    labelledPdfFiles: 673,
    pdfFiles: 670,
    pdfPages: 996,
    uniquePdfFiles: 668,
    mislabelledImages: 3,
    hematologyDocuments: 295,
    biochemistryDocuments: 295,
    immunoassayDocuments: 37,
    cardiologyDocuments: 9,
    preanaestheticDocuments: 59,
  },
};
