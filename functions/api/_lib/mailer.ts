// Versand über Cloudflare Email Sending. Loggt nur Status und message_id, nie Inhalte.
import { fail, type Result } from "./validate";

export interface MailEnv {
  EMAIL_SENDING_API_TOKEN?: string;
  MAIL_ACCOUNT_ID?: string;
  MAIL_SENDER?: string;
  MAIL_RECIPIENT?: string;
}

export async function sendMail(
  env: MailEnv,
  subject: string,
  text: string,
): Promise<Result<{ messageId?: string }>> {
  const token = env.EMAIL_SENDING_API_TOKEN;
  const account = env.MAIL_ACCOUNT_ID;
  const from = env.MAIL_SENDER;
  const to = env.MAIL_RECIPIENT;
  if (!token || !account || !from || !to) return fail(500, "MAILER_NOT_CONFIGURED");

  const url = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account)}/email/sending/send`;
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, text }),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    console.error("POST email/sending/send network error");
    return fail(502, "MAIL_SEND_FAILED");
  }

  const data = (await res.json().catch(() => null)) as
    | { success?: boolean; result?: { message_id?: string } }
    | null;
  if (res.ok && data?.success === true) {
    const messageId = data.result?.message_id;
    console.log(`POST email/sending/send ${res.status} message_id=${messageId ?? "-"}`);
    return { ok: true, value: { messageId } };
  }
  console.error(`POST email/sending/send ${res.status} failed`);
  return fail(502, "MAIL_SEND_FAILED");
}
