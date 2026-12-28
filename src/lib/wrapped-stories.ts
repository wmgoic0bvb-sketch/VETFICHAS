import {
  formatWrappedNumber as number,
  type WrappedPreviewData,
} from "./wrapped-preview";

export function getWrappedStories(data: WrappedPreviewData) {
  return [
    {
      label: "La primera huella",
      title: "Todo empezó con…",
      value: data.firstPatient?.name ?? "Una historia",
      detail:
        "El primer paciente de la app. Un pequeño comienzo para todo lo que vendría.",
    },
    {
      label: "Nuevos encuentros",
      title: "Y la familia creció.",
      value: number(data.newPatients),
      detail: "nuevos pacientes llegaron con una historia por descubrir.",
    },
    {
      label: "Cada detalle cuenta",
      title: "Guardamos sus historias.",
      value: `${data.source === "snapshot" ? "≥ " : ""}${number(data.filesUploaded)}`,
      detail:
        "subidas de archivos registradas. Cada estudio, una pieza más de su historia.",
    },
    {
      label: "El equipo detrás de las historias",
      title: data.topUploader
        ? "Una huella especial."
        : "Un esfuerzo compartido.",
      value: data.topUploader?.name ?? "Todo el equipo",
      detail: data.topUploader
        ? `Lideró las subidas con autor identificado: ${number(data.topUploader.count)} archivos.`
        : "No hay autoría suficiente para destacar a una persona.",
    },
    {
      label: "Siempre cerca",
      title: "Estuvimos ahí.",
      value: number(data.encounters),
      detail:
        "atenciones registradas. En las visitas de rutina y en los días difíciles.",
    },
    {
      label: "Gracias por ser parte",
      title: "El próximo capítulo, juntos.",
      value: String(data.year + 1),
      detail: "Que vengan más encuentros, más historias y muchas más huellas.",
    },
  ];
}
