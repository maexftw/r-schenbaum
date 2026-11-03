import { handleForm, type FormEnv } from "./_lib/form";

const QUALS = ["geselle", "meister", "azubi", "quereinsteiger"];

export const onRequestPost = (context: { request: Request; env: FormEnv }) =>
  handleForm(context.request, context.env, {
    route: "/api/bewerbung",
    title: "Neue Bewerbung (Website)",
    subjectPrefix: "[Bewerbung] ",
    subjectFrom: () => "Neue Bewerbung",
    rules: [
      { key: "name", label: "Name", max: 100, required: true },
      { key: "phone", label: "Telefon", max: 50, required: true },
      { key: "qual", label: "Qualifikation", max: 200, kind: "choice", choices: QUALS },
      { key: "message", label: "Kurze Vorstellung", max: 5000 },
      // Nur der Dateiname wird übermittelt; es wird keine Datei hochgeladen.
      { key: "cv", label: "Lebenslauf (Dateiname angegeben)", max: 200 },
    ],
    // Datenschutz-Einwilligung muss ausdrücklich true sein.
    extraCheck: (body) => body.datenschutz === true,
  });
