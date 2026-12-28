import { formatWrappedDate, WRAPPED_WEEKDAYS } from "./wrapped-calendar";
import {
  formatWrappedNumber as number,
  type WrappedPreviewData,
} from "./wrapped-preview";

export interface WrappedStory {
  id: string;
  label: string;
  title: string;
  value: string;
  detail: string;
  kind?: "photos";
}

function curiosityStories(data: WrappedPreviewData): WrappedStory[] {
  const facts = data.curiosities;
  if (!facts) return [];
  const stories: WrappedStory[] = [];
  const [winner, ...others] = facts.popularNames;
  if (winner)
    stories.push({
      id: "names",
      label: "El nombre del año",
      title: "El nombre que más escuchamos.",
      value: winner.name,
      detail: `${winner.count} pacientes llevan ese nombre.${others.length ? ` Le siguen ${others.map((item) => `${item.name} (${item.count})`).join(" y ")}.` : ""}`,
    });
  const day = facts.busiestRegistrationDay;
  if (day)
    stories.push({
      id: "record-day",
      label: "Un día para recordar",
      title: "La comunidad creció de golpe.",
      value: number(day.count),
      detail: `nuevas fichas el ${formatWrappedDate(day.date)}. Nuestro día con más altas registradas.`,
    });
  const week = facts.busiestWeekday;
  if (week)
    stories.push({
      id: "weekday",
      label: "Cada semana, nuevas historias",
      title: "El día que más huellas dejó.",
      value: WRAPPED_WEEKDAYS[week.day],
      detail: `${number(week.count)} altas del año ocurrieron ese día de la semana.`,
    });
  return stories;
}

function documentStories(data: WrappedPreviewData): WrappedStory[] {
  const facts = data.curiosities;
  const result: WrappedStory[] = [
    {
      id: "files",
      label: "Cada detalle cuenta",
      title: "Guardamos sus historias.",
      value: `${data.source === "snapshot" ? "≥ " : ""}${number(data.filesUploaded)}`,
      detail: `subidas de archivos identificadas.${data.documentAnalysis ? ` ${number(data.documentAnalysis.pdfFiles)} PDF verificados guardan parte de sus historias.` : facts ? ` Entre los ${number(data.retainedFiles)} archivos conservados, ${number(facts.pdfFiles)} figuran como PDF.` : " Cada estudio, una pieza más de su historia."}`,
    },
  ];
  if (data.documentAnalysis)
    result.push({
      id: "pages",
      label: "Lo que guardan sus historias",
      title: "Casi mil páginas para conocerlos mejor.",
      value: number(data.documentAnalysis.pdfPages),
      detail: `páginas en ${number(data.documentAnalysis.pdfFiles)} PDF. ${number(data.documentAnalysis.hematologyDocuments)} adjuntos con hematología y ${number(data.documentAnalysis.biochemistryDocuments)} con bioquímica, entre otros documentos.`,
    });
  if (facts?.busiestUploadDay)
    result.push({
      id: "upload-day",
      label: "Un día a puro archivo",
      title: "Muchas piezas de sus historias.",
      value: number(facts.busiestUploadDay.count),
      detail: `subidas identificadas el ${formatWrappedDate(facts.busiestUploadDay.date)}. El máximo diario registrado.`,
    });
  result.push({
    id: "uploader",
    label: "El equipo detrás de las historias",
    title: "Una huella especial.",
    value: data.topUploader?.name ?? "Todo el equipo",
    detail: data.topUploader
      ? `Lideró las subidas con autor identificado: ${number(data.topUploader.count)} archivos.`
      : "No hay autoría suficiente para destacar a una persona.",
  });
  if (facts?.topEditor)
    result.push({
      id: "editor",
      label: "Las historias siguen creciendo",
      title: "Las historias siguen creciendo.",
      value: number(facts.topEditor.patients),
      detail: `fichas distintas recibieron actualizaciones de ${facts.topEditor.name}. ${number(facts.topEditor.edits)} modificaciones para seguir sus historias.`,
    });
  return result;
}

export function getWrappedStories(data: WrappedPreviewData): WrappedStory[] {
  return [
    {
      id: "first",
      label: "La primera huella",
      title: "Todo empezó con…",
      value: data.firstPatient?.name ?? "Una historia",
      detail: data.firstPatient
        ? `El ${formatWrappedDate(data.firstPatient.date)} cargamos el primer paciente de la app. Un pequeño comienzo para todo lo que vendría.`
        : "Todavía no hay una primera ficha registrada para este período.",
    },
    {
      id: "growth",
      label: "Nuevos encuentros",
      title: "Y la familia creció.",
      value: number(data.newPatients),
      detail: `historias de pacientes en nuestra app.${data.curiosities ? ` ${number(data.curiosities.uniqueNames)} nombres distintos, cientos de encuentros.` : " Cada una, una historia por descubrir."}`,
    },
    ...curiosityStories(data),
    ...documentStories(data),
    {
      id: "encounters",
      label: "Siempre cerca",
      title: "Estuvimos ahí.",
      value: number(data.encounters),
      detail:
        "atenciones registradas. En las visitas de rutina y en los días difíciles.",
    },
    ...((data.portraits?.length ?? 0) > 0
      ? [
          {
            id: "photos",
            label: "Las caritas del año",
            title: "Cada carita, una historia.",
            value: "",
            detail: "Con foto o sin ella, cada paciente dejó su huella.",
            kind: "photos" as const,
          },
        ]
      : []),
    {
      id: "next",
      label: "Gracias por ser parte",
      title: "El próximo capítulo, juntos.",
      value: String(data.year + 1),
      detail: "Que vengan más encuentros, más historias y muchas más huellas.",
    },
  ];
}
