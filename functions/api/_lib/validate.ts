// Gemeinsame Helfer für die Pages Functions: Body-Lesen, Feldprüfung, Turnstile.

export const BODY_LIMIT_BYTES = 32 * 1024;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
// Nur lokale Tests: Dummy-Token zusammen mit dem Dummy-Secret wird akzeptiert.
const DEV_TOKEN = "XXXX.DUMMY.TOKEN.XXXX";
const DEV_SECRET = "1x0000000000000000000000000000000AA";
// Dienstfehler (Konfiguration/Server) — nicht Schuld des Kunden.
const TURNSTILE_SERVER_ERRORS = ["missing-input-secret", "invalid-input-secret", "internal-error", "bad-request"];

export type Body = Record<string, unknown>;
export type Fail = { ok: false; status: number; error: string };
export type Result<T> = { ok: true; value: T } | Fail;

export const fail = (status: number, error: string): Fail => ({ ok: false, status, error });

export function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function readBody(request: Request): Promise<Result<Body>> {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > BODY_LIMIT_BYTES) return fail(413, "BODY_TOO_LARGE");
  const buf = await request.arrayBuffer();
  if (buf.byteLength > BODY_LIMIT_BYTES) return fail(413, "BODY_TOO_LARGE");
  let parsed: unknown;
  try {
    parsed = JSON.parse(new TextDecoder().decode(buf));
  } catch {
    return fail(400, "INVALID_JSON");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fail(400, "INVALID_BODY");
  return { ok: true, value: parsed as Body };
}

export interface FieldRule {
  key: string;
  label: string;
  max: number;
  required?: boolean;
  kind?: "text" | "email" | "choice";
  choices?: readonly string[];
}

export function validateFields(body: Body, rules: FieldRule[]): Result<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const r of rules) {
    const raw = body[r.key];
    if (raw !== undefined && raw !== null && typeof raw !== "string") return fail(400, "VALIDATION_FAILED");
    const v = (typeof raw === "string" ? raw : "").trim();
    if (r.required && !v) return fail(400, "VALIDATION_FAILED");
    if (v.length > r.max) return fail(400, "VALIDATION_FAILED");
    if (v && r.kind === "email" && !EMAIL_RE.test(v)) return fail(400, "VALIDATION_FAILED");
    if (v && r.kind === "choice" && !(r.choices ?? []).includes(v)) return fail(400, "VALIDATION_FAILED");
    out[r.key] = v;
  }
  return { ok: true, value: out };
}

export async function verifyTurnstile(secret: string | undefined, token: string): Promise<Result<true>> {
  if (!secret) return fail(503, "TURNSTILE_NOT_CONFIGURED");
  if (!token) return fail(400, "TURNSTILE_MISSING");
  if (secret === DEV_SECRET && token === DEV_TOKEN) return { ok: true, value: true };

  let res: Response;
  try {
    res = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    return fail(503, "TURNSTILE_UNAVAILABLE");
  }
  const data = (await res.json().catch(() => null)) as { success?: boolean; "error-codes"?: string[] } | null;
  if (!res.ok || !data) return fail(503, "TURNSTILE_UNAVAILABLE");
  if (data.success === true) return { ok: true, value: true };
  const codes = data["error-codes"] ?? [];
  if (codes.some((c) => TURNSTILE_SERVER_ERRORS.includes(c))) return fail(503, "TURNSTILE_UNAVAILABLE");
  return fail(400, "TURNSTILE_FAILED");
}
