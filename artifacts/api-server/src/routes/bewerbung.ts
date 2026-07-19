import { Router } from "express";
import { writeFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";
import { logger } from "../lib/logger";

const router = Router();

const LOG_DIR = join(process.cwd(), "bewerbungen");

router.post("/bewerbung", (req, res) => {
  try {
    const { name, phone, qual, message, cv, website } = req.body ?? {};

    // Honeypot — silently accept bot submissions without logging
    if (website) {
      res.json({ ok: true });
      return;
    }

    // Basic validation
    if (!name || !phone) {
      res.status(400).json({ ok: false, error: "Name und Telefonnummer sind Pflichtfelder." });
      return;
    }

    const entry = {
      receivedAt: new Date().toISOString(),
      name:    String(name).trim(),
      phone:   String(phone).trim(),
      qual:    qual   ? String(qual).trim()    : null,
      message: message ? String(message).trim() : null,
      cv:      cv     ? String(cv).trim()      : null,
    };

    // Log to server console
    logger.info({ bewerbung: entry }, "Neue Bewerbung eingegangen");

    // Persist to a local JSON-lines file
    try {
      if (!existsSync(LOG_DIR)) mkdirSync(LOG_DIR, { recursive: true });
      const logFile = join(LOG_DIR, "bewerbungen.jsonl");
      writeFileSync(logFile, JSON.stringify(entry) + "\n", { flag: "a", encoding: "utf-8" });
    } catch (fileErr) {
      // Non-critical — log warning but don't fail the request
      logger.warn({ err: fileErr }, "Konnte Bewerbung nicht in Datei schreiben");
    }

    /*
     * E-Mail-Versand an m.giesenkirchen@elektro-rueschenbaum.de
     * ─────────────────────────────────────────────────────────
     * Sobald ein Mailer konfiguriert ist (z.B. Nodemailer + SMTP oder
     * SendGrid), hier eintragen. Die Bewerbungsdaten liegen in `entry`.
     *
     * Beispiel (Nodemailer):
     *   await transporter.sendMail({
     *     from: '"Karriere-Formular" <noreply@elektro-rueschenbaum.de>',
     *     to:   "m.giesenkirchen@elektro-rueschenbaum.de",
     *     subject: `Neue Bewerbung von ${entry.name}`,
     *     text: `Name: ${entry.name}\nTel: ${entry.phone}\n...`
     *   });
     */

    res.json({ ok: true });
  } catch (err) {
    logger.error({ err }, "Fehler beim Verarbeiten der Bewerbung");
    res.status(500).json({ ok: false, error: "Interner Fehler" });
  }
});

export default router;
