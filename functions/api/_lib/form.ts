// Gemeinsamer Ablauf für Kontakt- und Bewerbungsformular:
// Body-Limit → Honeypot → Turnstile → Validierung → Mail → Antwort.
import { fail, json, readBody, validateFields, verifyTurnstile, type Body, type FieldRule } from "./validate";
import { sendMail, type MailEnv } from "./mailer";

export interface FormEnv extends MailEnv {
  TURNSTILE_SECRET_KEY?: string;
}

export interface FormSpec {
  route: string;
  title: string;
  subjectPrefix: string;
  subjectFrom: (values: Record<string, string>) => string;
  rules: FieldRule[];
  /** Feldname mit der E-Mail des Absenders; wird als erste Textzeile "Antwort an:" ergänzt. */
  replyToKey?: string;
  extraCheck?: (body: Body) => boolean;
}

const HONEYPOT = "website";
const TURNSTILE_FIELD = "cf-turnstile-response";

export async function handleForm(request: Request, env: FormEnv, spec: FormSpec): Promise<Response> {
  const finish = (status: number, body: Record<string, unknown>, messageId?: string) => {
    console.log(`POST ${spec.route} ${status}${messageId ? ` message_id=${messageId}` : ""}`);
    return json(status, body);
  };

  const parsed = await readBody(request);
  if (!parsed.ok) return finish(parsed.status, { ok: false, error: parsed.error });
  const body = parsed.value;

  // Honeypot: Bot bekommt Erfolg vorgetäuscht, es wird keine Mail gesendet.
  const trap = body[HONEYPOT];
  if (typeof trap === "string" && trap.trim() !== "") return finish(200, { ok: true });

  const token = typeof body[TURNSTILE_FIELD] === "string" ? (body[TURNSTILE_FIELD] as string) : "";
  const human = await verifyTurnstile(env.TURNSTILE_SECRET_KEY, token);
  if (!human.ok) return finish(human.status, { ok: false, error: human.error });

  if (spec.extraCheck && !spec.extraCheck(body)) return finish(400, { ok: false, error: "VALIDATION_FAILED" });
  const checked = validateFields(body, spec.rules);
  if (!checked.ok) return finish(checked.status, { ok: false, error: checked.error });
  const values = checked.value;

  const lines: string[] = [];
  if (spec.replyToKey && values[spec.replyToKey]) lines.push(`Antwort an: ${values[spec.replyToKey]}`, "");
  lines.push(spec.title, "");
  for (const r of spec.rules) lines.push(`${r.label}: ${values[r.key] || "-"}`);
  lines.push("", "----------------------------------------", "Gesendet über das Formular auf elektro-rueschenbaum.com");

  const subject = `${spec.subjectPrefix}${spec.subjectFrom(values)}`.replace(/[\r\n]+/g, " ").slice(0, 250);
  const sent = await sendMail(env, subject, lines.join("\n"));
  if (!sent.ok) return finish(sent.status, { ok: false, error: sent.error });
  return finish(200, { ok: true }, sent.value.messageId);
}
