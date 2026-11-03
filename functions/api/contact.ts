import { handleForm, type FormEnv } from "./_lib/form";

const TOPICS = [
  "Wallbox-Installation",
  "Photovoltaik & Energieberatung",
  "Intelligente Gebäudesteuerung (Smart Home)",
  "Alarmanlagen & Sicherheitstechnik",
  "E-Check & Prüfung",
  "Zähleranlage & Modernisierung",
  "Gewerbliche Elektroinstallation",
  "Sonstiges / Allgemeine Anfrage",
];

export const onRequestPost = (context: { request: Request; env: FormEnv }) =>
  handleForm(context.request, context.env, {
    route: "/api/contact",
    title: "Neue Kontaktanfrage",
    subjectPrefix: "[Website-Kontakt] ",
    subjectFrom: (v) => v.topic,
    replyToKey: "email",
    rules: [
      { key: "topic", label: "Anliegen", max: 200, required: true, kind: "choice", choices: TOPICS },
      { key: "name", label: "Name", max: 100, required: true },
      { key: "email", label: "E-Mail", max: 200, required: true, kind: "email" },
      { key: "phone", label: "Telefon", max: 200 },
      { key: "message", label: "Nachricht", max: 5000, required: true },
    ],
  });
