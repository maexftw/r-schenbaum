import { useState } from "react";
import { FadeIn } from "@/components/ui/animations";
import { ShieldCheck, FileText, Lock, Globe, Server, Cookie, Check, HelpCircle } from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { getBreadcrumbSchema } from "@/lib/seo-schemas";

export function Legal() {
  const [activeTab, setActiveTab] = useState<"impressum" | "datenschutz" | "barrierefreiheit">("impressum");

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SeoHead
        title="Impressum & Datenschutz | Elektrotechnik Rüschenbaum"
        description="Gesetzliche Anbieterkennzeichnung, Datenschutzerklärung und Informationen zur Barrierefreiheit von Elektrotechnik Rüschenbaum, Dortmund & Schwerte."
        canonicalPath="/impressum"
        robots="noindex, follow"
        schema={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Impressum & Datenschutz", url: "/impressum" }
        ])}
      />

      {/* HEADER */}
      <section className="relative pt-28 pb-12 border-b border-border bg-card/40">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn>
            <div className="flex items-center gap-3 mb-3">
              <span className="p-2 rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="w-6 h-6" />
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Rechtliche Hinweise</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-foreground mb-6">
              Impressum &amp; Datenschutz
            </h1>
            <p className="text-muted-foreground max-w-2xl text-base">
              Transparenz und Vertrauen sind unser Fundament. Hier finden Sie alle gesetzlichen Anbieterkennzeichnungen und Informationen zum Schutz Ihrer persönlichen Daten.
            </p>
          </FadeIn>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 mt-8 border-b border-border/60 overflow-x-auto pb-px">
            <button
              onClick={() => setActiveTab("impressum")}
              className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-semibold transition-all border-b-2 ${
                activeTab === "impressum"
                  ? "border-primary text-primary bg-primary/5"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <FileText className="w-4 h-4" /> Impressum
            </button>
            <button
              onClick={() => setActiveTab("datenschutz")}
              className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-semibold transition-all border-b-2 ${
                activeTab === "datenschutz"
                  ? "border-primary text-primary bg-primary/5"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Lock className="w-4 h-4" /> Datenschutzerklärung
            </button>
            <button
              onClick={() => setActiveTab("barrierefreiheit")}
              className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-semibold transition-all border-b-2 ${
                activeTab === "barrierefreiheit"
                  ? "border-primary text-primary bg-primary/5"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Globe className="w-4 h-4" /> Barrierefreiheit (BFSG)
            </button>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn key={activeTab} delay={0.05}>
            <div className="prose prose-neutral dark:prose-invert max-w-4xl text-foreground/90">
              
              {/* TAB 1: IMPRESSUM */}
              {activeTab === "impressum" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Angaben gemäß § 5 Digital-Dienste-Gesetz (DDG)</h2>
                    <p className="text-base leading-relaxed">
                      <strong>Elektrotechnik Rüschenbaum</strong><br />
                      Inhaber: Michael Giesenkirchen<br />
                      Kreistr. 39<br />
                      44267 Dortmund<br />
                      Deutschland
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-2">Kontakt</h3>
                    <p className="text-base leading-relaxed">
                      Telefon: <a href="tel:023048499" className="text-primary hover:underline font-medium">02304 / 8499</a><br />
                      E-Mail: <a href="mailto:info@elektro-rueschenbaum.de" className="text-primary hover:underline font-medium">info@elektro-rueschenbaum.de</a><br />
                      Website: <a href="https://elektro-rueschenbaum.de" className="text-primary hover:underline font-medium">www.elektro-rueschenbaum.de</a>
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-2">Umsatzsteuer-ID</h3>
                    <p className="text-base leading-relaxed">
                      Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
                      <strong className="text-foreground">DE815302147</strong>
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-2">Aufsichtsbehörde &amp; Handwerkskammer</h3>
                    <p className="text-base leading-relaxed">
                      Zuständige Kammer: <strong>Handwerkskammer Dortmund</strong><br />
                      Arndtstraße 84, 44135 Dortmund<br />
                      Innungsbetrieb der Elektrotechniker-Innung Dortmund
                    </p>
                    <p className="text-base leading-relaxed mt-2">
                      Berufsbezeichnung: <strong>Elektrotechnikermeister</strong> (verliehen in der Bundesrepublik Deutschland)<br />
                      Berufsrechtliche Regelungen: Handwerksordnung (HwO) abrufbar unter <a href="https://www.gesetze-im-internet.de/hwo/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.gesetze-im-internet.de/hwo</a>
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-2">Verbraucherstreitbeilegung / Universalschlichtungsstelle</h3>
                    <p className="text-base leading-relaxed">
                      Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 2: DATENSCHUTZERKLÄRUNG */}
              {activeTab === "datenschutz" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-3">1. Datenschutz auf einen Blick</h2>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Allgemeine Hinweise</h3>
                    <p className="text-base leading-relaxed mb-4">
                      Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie unsere Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
                    </p>

                    <h3 className="text-lg font-semibold text-foreground mb-2">Verantwortliche Stelle</h3>
                    <p className="text-base leading-relaxed">
                      Verantwortlich für die Datenverarbeitung auf dieser Website ist:<br />
                      <strong>Elektrotechnik Rüschenbaum</strong><br />
                      Michael Giesenkirchen<br />
                      Kreistr. 39, 44267 Dortmund<br />
                      Telefon: 02304 / 8499<br />
                      E-Mail: info@elektro-rueschenbaum.de
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-card border border-border">
                    <h2 className="text-xl font-heading font-bold text-foreground mb-3 flex items-center gap-2">
                      <Server className="w-5 h-5 text-primary" /> 2. Webhosting via Cloudflare Pages
                    </h2>
                    <p className="text-base leading-relaxed mb-3">
                      Wir hosten unsere Website bei <strong>Cloudflare Pages</strong>, einem Dienst der Cloudflare Inc., 101 Townsend St, San Francisco, CA 94107, USA (nachfolgend „Cloudflare“).
                    </p>
                    <p className="text-base leading-relaxed mb-3">
                      Wenn Sie unsere Website aufrufen, erfasst Cloudflare automatisiert technische Zugriffsdaten in sogenannten Server-Logfiles (u.&nbsp;a. Ihre IP-Adresse, Datum und Uhrzeit des Abrufs, übertragene Datenmenge, Browsertyp und Betriebssystem). Dies dient der sicheren Auslieferung der Website, der Abwehr von Cyberangriffen (DDoS-Schutz) und der Performance-Optimierung.
                    </p>
                    <p className="text-base leading-relaxed text-sm text-muted-foreground">
                      <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren und stabilen Bereitstellung unserer Website). Die Datenübermittlung in die USA wird auf die Standardvertragsklauseln (SCCs) der EU-Kommission gestützt.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-3 flex items-center gap-2">
                      <Cookie className="w-5 h-5 text-primary" /> 3. Cookie Consent Tool &amp; TDDDG-Einwilligung
                    </h2>
                    <p className="text-base leading-relaxed mb-3">
                      Unsere Website nutzt ein eigenes Cookie-Consent-Banner zur Verwaltung Ihrer Einwilligungen gemäß § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 lit. a DSGVO. Beim ersten Besuch der Website können Sie wählen, welche Kategorie von Cookies und Skripten Sie zulassen möchten.
                    </p>
                    <p className="text-base leading-relaxed mb-3">
                      Ihre Auswahl wird im <code>localStorage</code> Ihres Browsers gespeichert. Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft anpassen oder widerrufen, indem Sie im Footer auf <button onClick={() => window.dispatchEvent(new Event("open_cookie_settings"))} className="text-primary hover:underline font-bold">„Cookie-Einstellungen“</button> klicken.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
                    <h2 className="text-xl font-heading font-bold text-foreground">4. Analyse- &amp; Marketing-Tools (Vorbereitung)</h2>
                    <p className="text-base leading-relaxed">
                      Wir bereiten die Einbindung der folgenden Werkzeuge vor. Diese werden <strong>ausschließlich nach Ihrer aktiven Einwilligung</strong> über das Cookie-Consent-Banner ausgeführt:
                    </p>

                    <div className="border-t border-border pt-4">
                      <h3 className="text-lg font-bold text-foreground mb-1">a) Google Analytics</h3>
                      <p className="text-sm leading-relaxed mb-2">
                        Anbieter: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Google Analytics verwendet Cookies zur Analyse der Websitenutzung. Die IP-Anonymisierung ist auf dieser Website aktiv, sodass Ihre IP-Adresse von Google innerhalb von Mitgliedstaaten der Europäischen Union gekürzt wird.
                      </p>
                      <p className="text-xs text-muted-foreground">
                        <strong>Rechtsgrundlage:</strong> § 25 Abs. 1 TDDDG i. V. m. Art. 6 Abs. 1 lit. a DSGVO (Einwilligung).
                      </p>
                    </div>

                    <div className="border-t border-border pt-4">
                      <h3 className="text-lg font-bold text-foreground mb-1">b) Meta Pixel (Facebook Pixel)</h3>
                      <p className="text-sm leading-relaxed mb-2">
                        Anbieter: Meta Platforms Ireland Limited, 4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Irland. Mithilfe des Meta-Pixels kann die Verhalten von Seitenbesuchern nachverfolgt werden, nachdem diese durch Klick auf eine Facebook-Werbeanzeige auf unsere Website weitergeleitet wurden.
                      </p>
                      <p className="text-xs text-muted-foreground">
                        <strong>Rechtsgrundlage:</strong> § 25 Abs. 1 TDDDG i. V. m. Art. 6 Abs. 1 lit. a DSGVO (Einwilligung).
                      </p>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-3">5. Kontakt- &amp; Bewerbungsformular</h2>
                    <p className="text-base leading-relaxed mb-3">
                      Wenn Sie uns per Kontaktformular, E-Mail oder über unser Karriereportal Bewerbungsunterlagen zukommen lassen, werden Ihre Angaben zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
                    </p>
                    <p className="text-base leading-relaxed text-sm text-muted-foreground">
                      <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung oder vorvertragliche Maßnahmen) sowie § 26 TTDSG / KDG bei Bewerbungsverfahren.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-3">6. Ihre Rechte als betroffene Person</h2>
                    <p className="text-base leading-relaxed mb-3">
                      Sie haben jederzeit das Recht:
                    </p>
                    <ul className="list-disc pl-6 space-y-1 text-base leading-relaxed mb-4">
                      <li>Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten zu erhalten (Art. 15 DSGVO).</li>
                      <li>Berichtigung unrichtiger oder Vervollständigung Ihrer Daten zu verlangen (Art. 16 DSGVO).</li>
                      <li>Löschung Ihrer bei uns gespeicherten Daten zu verlangen (Art. 17 DSGVO).</li>
                      <li>Einschränkung der Datenverarbeitung zu verlangen (Art. 18 DSGVO).</li>
                      <li>Widerspruch gegen die Verarbeitung einzulegen (Art. 21 DSGVO).</li>
                    </ul>
                    <p className="text-base leading-relaxed">
                      Zudem haben Sie das Recht auf Beschwerde bei der zuständigen Datenschutz-Aufsichtsbehörde:<br />
                      <strong>Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW)</strong><br />
                      Kavalleriestraße 2–4, 40213 Düsseldorf | <a href="https://www.ldi.nrw.de" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.ldi.nrw.de</a>
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 3: BARRIEREFREIHEIT */}
              {activeTab === "barrierefreiheit" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Erklärung zur Barrierefreiheit (BFSG &amp; WCAG 2.1 AA)</h2>
                    <p className="text-base leading-relaxed mb-4">
                      Elektrotechnik Rüschenbaum ist bestrebt, diesen Webauftritt im Einklang mit dem <strong>Barrierefreiheitsstärkungsgesetz (BFSG)</strong> sowie den internationalen Richtlinien der <strong>Web Content Accessibility Guidelines (WCAG 2.1 Level AA)</strong> barrierefrei zugänglich zu machen.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-card border border-border">
                      <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary" /> Tastaturbedienbarkeit
                      </h3>
                      <p className="text-sm text-muted-foreground">Alle interaktiven Elemente, Formulare und Menüs sind ohne Maus vollständig per Tastatur (Tab-Taste) erreichbar.</p>
                    </div>

                    <div className="p-5 rounded-2xl bg-card border border-border">
                      <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary" /> Screenreader-Kompatibilität
                      </h3>
                      <p className="text-sm text-muted-foreground">Verwendung von semantischem HTML5, klaren ARIA-Labels und der Spracheinstellung <code>lang="de"</code>.</p>
                    </div>

                    <div className="p-5 rounded-2xl bg-card border border-border">
                      <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary" /> Farbkontraste &amp; Typografie
                      </h3>
                      <p className="text-sm text-muted-foreground">Optimierte Kontrastverhältnisse (mindestens 4,5:1) sowie gut lesbare Schriftgrößen im Dark- &amp; Light-Modus.</p>
                    </div>

                    <div className="p-5 rounded-2xl bg-card border border-border">
                      <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary" /> Responisves Layout
                      </h3>
                      <p className="text-sm text-muted-foreground">Skalierbare Darstellungen ohne Inhaltsverlust vom Smartphone bis zum 4K-Bildschirm.</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-2">Feedback &amp; Kontakt</h3>
                    <p className="text-base leading-relaxed">
                      Sollten Ihnen Mängel in Bezug auf die barrierefreie Gestaltung auffallen, freuen wir uns über Ihren Hinweis:<br />
                      E-Mail: <a href="mailto:info@elektro-rueschenbaum.de" className="text-primary hover:underline font-bold">info@elektro-rueschenbaum.de</a><br />
                      Telefon: 02304 / 8499
                    </p>
                  </div>
                </div>
              )}

            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
