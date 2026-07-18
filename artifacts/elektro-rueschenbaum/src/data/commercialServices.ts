import { ServiceEntry } from "./privateServices";

export const commercialServices: ServiceEntry[] = [
  {
    id: "alarmanlagen-gewerbe",
    title: "Alarmanlagen & Videoüberwachung",
    heroImg: "/img-alarmanlagen.jpg",
    tagline: "Professioneller Einbruchschutz und Videoüberwachung für Ihren Gewerbebetrieb.",
    description:
      "Gewerbliche Objekte sind besonders attraktive Einbruchsziele. Eine professionelle Einbruchmeldeanlage (EMA) nach VdS-Richtlinien, kombiniert mit einer strukturierten Videoüberwachung, schützt Ihr Eigentum rund um die Uhr. Wir installieren und warten Komplettlösungen für Einzelhandel, Büros, Produktionshallen und Mehrfamilienhäuser — inklusive Aufschaltung auf eine 24/7-Leitstelle und vollständiger Dokumentation für Versicherungen.",
    benefits: [
      "VdS-zertifizierte Einbruchmeldeanlagen für Gewerbe",
      "IP-Videoüberwachung mit 4K-Kameras und Nachtsicht",
      "Aufschaltung auf 24/7-Leitstelle möglich",
      "Zugangskontrollsysteme und Kartenleser",
      "Wartungsvertrag und regelmäßige Prüfung inklusive",
      "DSGVO-konforme Installation und Dokumentation",
    ],
    details: [
      {
        heading: "Einbruchmeldeanlage Gewerbe",
        text: "Normgerechte EMA nach VdS 2311 für Versicherungsschutz — mit Sabotageschutz, Linien- und Flächensicherung.",
      },
      {
        heading: "Videoüberwachung & NVR",
        text: "Professionelle IP-Kamerasysteme mit zentralem Netzwerk-Videorekorder (NVR), verschlüsselter Speicherung und Fernzugriff.",
      },
      {
        heading: "Zugangskontrolle",
        text: "Elektronische Schließsysteme, Kartenleser, Codetastaturen und Fingerabdruckscanner für Büros, Serverräume und Lagerflächen.",
      },
      {
        heading: "Wartung & Service",
        text: "Regelmäßige VdS-konforme Wartung, Funktionstest und Prüfprotokolle — wichtig für Ihren Versicherungsschutz.",
      },
    ],
    faq: [
      {
        q: "Was kostet eine gewerbliche Alarmanlage?",
        a: "Das hängt von der Gebäudegröße und dem Schutzumfang ab. Wir erstellen nach einer kostenlosen Begehung ein konkretes Angebot.",
      },
      {
        q: "Muss die Anlage regelmäßig gewartet werden?",
        a: "Ja. Für VdS-konforme Anlagen ist eine jährliche Wartung vorgeschrieben — und Bedingung für den Versicherungsschutz. Wir bieten Wartungsverträge mit festen Pauschalpreisen.",
      },
      {
        q: "Kann die Anlage mit unserer Gebäudeautomation verbunden werden?",
        a: "Ja. Moderne Systeme lassen sich über KNX, IP oder offene Schnittstellen in bestehende Gebäudeautomation integrieren.",
      },
    ],
  },
  {
    id: "objekt",
    title: "Objektbetreuung für Hausverwaltungen",
    heroImg: "/img-zaehler.jpg",
    tagline: "Zuverlässiger Elektropartner für Ihre Objekte — fester Ansprechpartner, schnelle Reaktion.",
    description:
      "Hausverwaltungen brauchen einen Elektrobetrieb, auf den sie sich blind verlassen können. Wir bieten langfristige Betreuungspartnerschaften für Wohn- und Gewerbeimmobilien: mit festen Ansprechpartnern, schnellen Reaktionszeiten und transparenter Abrechnung. Ob Störungsbehebung, Instandhaltung, Mieterwechsel-Checks oder größere Modernisierungen — wir koordinieren alles aus einer Hand. Rahmenverträge mit definierten Leistungsumfängen und Preisen sorgen für Planungssicherheit.",
    benefits: [
      "Fester Ansprechpartner für alle Elektrobelange",
      "Reaktionszeiten innerhalb von 24 Stunden",
      "Rahmenverträge mit Festpreisen für Planungssicherheit",
      "Vollständige Dokumentation aller Arbeiten pro Objekt",
      "Koordination mit Mietern und Behörden inklusive",
    ],
    details: [
      {
        heading: "Rahmenvertrag",
        text: "Individuell vereinbarte Leistungsumfänge und Preise — transparent und verlässlich für Ihre Objektplanung.",
      },
      {
        heading: "Schnelleinsatz",
        text: "Bei Störungen reagieren wir schnell — Ihre Mieter und Eigentümer werden nicht lange auf sich warten lassen.",
      },
      {
        heading: "Dokumentation",
        text: "Jede ausgeführte Arbeit wird objektbezogen dokumentiert — ideal für Wartungsnachweise und Versicherungen.",
      },
      {
        heading: "Mieterwechsel & Prüfungen",
        text: "E-Checks bei Mieterwechseln, Prüfung von Gemeinschaftsanlagen und Beratung bei Modernisierungsbedarf.",
      },
    ],
    faq: [
      {
        q: "Ab wie vielen Einheiten lohnt sich ein Rahmenvertrag?",
        a: "Bereits ab 2–3 Objekten macht ein Rahmenvertrag Sinn — durch planbare Preise und priorisierte Einsatzzeiten.",
      },
      {
        q: "Können Sie auch Notfall-Einsätze außerhalb der Geschäftszeiten übernehmen?",
        a: "Sprechen Sie uns an — wir klären im Rahmen des Vertrags, welche Bereitschaftsregelungen sinnvoll sind.",
      },
      {
        q: "Erstellen Sie Berichte für Eigentümerversammlungen?",
        a: "Auf Wunsch erstellen wir objekt­bezogene Zustandsberichte und Empfehlungen für Eigentümerversammlungen.",
      },
    ],
  },
  {
    id: "industrie",
    title: "Industrie-Installation",
    heroImg: "/img-industrie.jpg",
    tagline: "Elektroinstallationen für Gewerbe und Industrie — normgerecht, zuverlässig, dokumentiert.",
    description:
      "Gewerbliche und industrielle Elektroinstallationen stellen andere Anforderungen als der Wohnungsbau: höhere Lasten, komplexere Absicherungen, spezifische Normen und lückenlose Dokumentation. Wir planen und führen Elektroinstallationen für Gewerbegebäude, Produktionshallen, Logistikzentren und Werkstätten aus — von der Haupteinspeisung über Unterverteilungen bis zu jedem Endstromkreis. Alle Arbeiten werden nach aktuellen DIN-VDE-Normen ausgeführt und vollständig dokumentiert.",
    benefits: [
      "Komplettleistung: Planung, Ausführung, Dokumentation",
      "Normgerechte Ausführung nach DIN VDE und DGUV",
      "Anlagenanalyse und Lastberechnungen",
      "Koordination mit Projektbauleitern und Behörden",
      "Inbetriebnahme, Messung und Übergabedokumentation",
    ],
    details: [
      {
        heading: "Planung & Konzept",
        text: "Lastberechnung, Schutzkonzept und Leitungsführung abgestimmt auf Ihre Produktions- oder Nutzungsanforderungen.",
      },
      {
        heading: "Hauptverteilung",
        text: "Planung und Montage von Hauptverteilungen, Unterverteilungen und Schaltschränken nach aktuellen Normen.",
      },
      {
        heading: "Endstromkreise",
        text: "Installation aller Kraft-, Licht- und Datenstromkreise — sauber, übersichtlich und erweiterbar.",
      },
      {
        heading: "Dokumentation",
        text: "Lückenlose Messungsdokumentation, Schaltpläne und Übergabemappe für Betreiber, Versicherung und Behörden.",
      },
    ],
    faq: [
      {
        q: "Führen Sie auch Arbeiten im laufenden Betrieb durch?",
        a: "Ja. Wir planen Arbeiten so, dass Ausfallzeiten minimiert werden — ggf. in Schichten oder am Wochenende.",
      },
      {
        q: "Können Sie ATEX-Bereiche (explosionsgefährdete Bereiche) installieren?",
        a: "Sprechen Sie uns an — wir klären die spezifischen Anforderungen und beauftragen bei Bedarf entsprechend zertifizierte Partner.",
      },
      {
        q: "Erstellen Sie auch Schaltpläne und Revisionsunterlagen?",
        a: "Ja. Vollständige Dokumentation mit Schaltplänen, Kabellisten und Messprotokollen ist bei uns Standard.",
      },
    ],
  },
  {
    id: "reparatur",
    title: "Reparaturen & Wartung",
    heroImg: "/img-elektriker.jpg",
    tagline: "Schnelle Störungsbehebung und vorausschauende Wartung für Ihren Betrieb.",
    description:
      "Elektrische Störungen bedeuten Produktionsausfall und Kosten. Wir beheben Störungen schnell und zuverlässig — und verhindern mit regelmäßiger präventiver Wartung, dass sie erst entstehen. Unsere Wartungsverträge umfassen regelmäßige Prüfungen, Thermografie-Analysen und dokumentierte Zustandsberichte, damit Sie wissen, was Sie erwarten können. Wir kennen die Anlagen unserer Kunden und sind im Ernstfall sofort einsatzbereit.",
    benefits: [
      "Schnelle Reaktionszeiten bei Störungseinsätzen",
      "Präventive Wartung reduziert ungeplante Ausfälle",
      "Wartungsverträge mit definierten Prüfintervallen",
      "Thermografie-Diagnose erkennt Probleme frühzeitig",
      "Vollständige Wartungsdokumentation für Versicherungen",
    ],
    details: [
      {
        heading: "Störungsbehebung",
        text: "Wir analysieren die Fehlerursache systematisch und beheben sie dauerhaft — nicht nur symptomatisch.",
      },
      {
        heading: "Präventivwartung",
        text: "Regelmäßige Prüfung aller sicherheits­relevanten Komponenten nach VDE-Norm und Herstellerempfehlung.",
      },
      {
        heading: "Thermografie",
        text: "Wärmebildaufnahmen an Schaltschränken und Verteilungen decken kritische Hotspots auf, bevor sie zum Problem werden.",
      },
      {
        heading: "Wartungsvertrag",
        text: "Feste Prüfintervalle, priorisierte Reaktionszeiten und transparente Pauschalpreise für Ihre Kostensicherheit.",
      },
    ],
    faq: [
      {
        q: "Wie schnell kommen Sie bei einer Störung?",
        a: "Das hängt von der vereinbarten Reaktionszeit ab. Mit Wartungsvertrag priorisieren wir Ihre Einsätze entsprechend.",
      },
      {
        q: "Was umfasst ein Wartungsvertrag bei Ihnen?",
        a: "Regelmäßige Sichtprüfungen, Messungen, Dokumentation und definierte Reaktionszeiten — individuell auf Ihr Objekt abgestimmt.",
      },
      {
        q: "Können Sie auch Anlagen übernehmen, die von einem anderen Betrieb installiert wurden?",
        a: "Ja. Wir führen zunächst eine Bestandsaufnahme durch und übernehmen dann die laufende Wartung.",
      },
    ],
  },
  {
    id: "beleuchtung",
    title: "Beleuchtungsplanung",
    heroImg: "/img-garten.jpg",
    tagline: "Licht, das wirkt — professionelle Beleuchtungskonzepte für Gewerbe und Industrie.",
    description:
      "Gute Beleuchtung steigert Produktivität, verbessert Arbeitssicherheit und spart erheblich Energiekosten. Wir planen und realisieren Beleuchtungskonzepte für Büros, Produktionshallen, Lagerflächen, Außenanlagen und Verkaufsräume — nach DIN EN 12464 und mit modernster LED-Technologie. Tageslichtsteuerung, Präsenzmelder und DALI-Systeme reduzieren den Energieverbrauch um bis zu 70 % gegenüber veralteter Beleuchtungstechnik.",
    benefits: [
      "Lichtplanung nach DIN EN 12464 (Arbeitsstättenverordnung)",
      "Bis zu 70 % Energieeinsparung durch LED und Steuerung",
      "Tageslichtsteuerung und Präsenzmelder",
      "DALI-kompatible Systeme für flexible Zonensteuerung",
      "Berechnung der Amortisation vor der Investition",
    ],
    details: [
      {
        heading: "Lichtbedarfsanalyse",
        text: "Ermittlung der Beleuchtungsanforderungen nach Nutzung und Norm — Büroarbeitsplatz, Hallenlicht oder Sicherheitsbeleuchtung.",
      },
      {
        heading: "Planungssoftware",
        text: "Wir simulieren Ihr Beleuchtungskonzept vor der Installation — Sie sehen das Ergebnis, bevor gebaut wird.",
      },
      {
        heading: "Montage & Inbetriebnahme",
        text: "Fachgerechte Montage und Konfiguration aller Leuchten und Steuerungskomponenten — inklusive Einweisung.",
      },
      {
        heading: "Wirtschaftlichkeit",
        text: "Wir berechnen Amortisationszeit und jährliche Einsparungen — transparent und nachvollziehbar.",
      },
    ],
    faq: [
      {
        q: "Lohnt sich eine LED-Umrüstung für eine bestehende Halle?",
        a: "Fast immer. Bei veralteten Leuchtstoffröhren oder Halogenstrahlern amortisiert sich eine LED-Umrüstung oft in 2–4 Jahren.",
      },
      {
        q: "Was ist DALI-Steuerung?",
        a: "DALI ist ein Kommunikationsprotokoll für Beleuchtungssysteme. Es ermöglicht flexible Zonensteuerung, Dimmen und Lichtszenen.",
      },
      {
        q: "Berücksichtigen Sie den Brandschutz bei der Planung?",
        a: "Ja. Sicherheitsbeleuchtung und Fluchtwegsignalisierung werden normgerecht nach ASR A3.4/3 und DIN EN 1838 geplant.",
      },
    ],
  },
  {
    id: "umbau",
    title: "Umbau & Modernisierung",
    heroImg: "/img-elektriker.jpg",
    tagline: "Elektrische Modernisierung Ihrer Gewerbeimmobilie — auch im laufenden Betrieb.",
    description:
      "Gewerbliche Umbaumaßnahmen stellen hohe Anforderungen an Planung und Koordination: Ausfallzeiten müssen minimiert, Normen eingehalten und Terminpläne eingehalten werden. Wir modernisieren Gewerbeimmobilien elektrisch — von der Hauptverteilung über die Gebäudeautomation bis zur neuen Beleuchtungsanlage — und stimmen alle Arbeiten auf Ihren Betriebsablauf ab. Mit uns bekommen Sie einen verlässlichen Partner, der Termine hält.",
    benefits: [
      "Modernisierung auch im laufenden Betrieb möglich",
      "Minimierung von Produktions- und Betriebsausfällen",
      "Abschnittsweise Umsetzung nach Ihrem Zeitplan",
      "Koordination mit Generalunternehmer und Fachplanern",
      "VDE-geprüfte Übergabe mit vollständiger Dokumentation",
    ],
    details: [
      {
        heading: "Ablaufplanung",
        text: "Detaillierte Planung aller Gewerke-Schnittmengen — damit Umbau und Betrieb nicht in Konflikt geraten.",
      },
      {
        heading: "Etappenweise Ausführung",
        text: "Wir unterteilen die Maßnahmen in Abschnitte, die Ihren Betrieb so wenig wie möglich beeinträchtigen.",
      },
      {
        heading: "Normkonformität",
        text: "Alle Arbeiten entsprechen den aktuellen DIN-VDE-Normen — mit Messung, Abnahme und Dokumentation.",
      },
      {
        heading: "Übergabe",
        text: "Vollständige Übergabemappe mit Revisionsunterlagen, Schaltplänen und Prüfprotokollen.",
      },
    ],
    faq: [
      {
        q: "Können Umbauarbeiten auch nachts oder am Wochenende durchgeführt werden?",
        a: "Ja. Für Objekte mit hohem Tagesbetrieb planen wir Arbeiten in betriebsarme Zeiten — auf Wunsch auch Nacht- und Wochenendarbeit.",
      },
      {
        q: "Koordinieren Sie auch andere Gewerke?",
        a: "Wir koordinieren unsere Arbeiten eng mit anderen Gewerken. Als Generalunternehmer treten wir bei Bedarf ebenfalls auf.",
      },
      {
        q: "Brauchen wir eine Baugenehmigung für die Elektroumbauten?",
        a: "Das hängt vom Umfang ab. Wir prüfen das für Sie und koordinieren ggf. erforderliche Genehmigungen.",
      },
    ],
  },
  {
    id: "pumpen",
    title: "Wärmepumpen",
    heroImg: "/img-waermepumpe.jpg",
    tagline: "Effizient heizen und kühlen — elektrische Anbindung von Wärmepumpenanlagen.",
    description:
      "Wärmepumpen sind die Heiztechnologie der Zukunft — aber nur mit einer fachgerecht geplanten elektrischen Anbindung entfalten sie ihr volles Potenzial. Wir übernehmen die gesamte elektrische Installation von Wärmepumpenanlagen für Gewerbeobjekte: von der dimensionierten Zuleitung über Steuerungseinbindung und Lastmanagement bis zur Netzanmeldung. Mit uns bekommen Sie eine Anlage, die sicher, normkonform und wirtschaftlich betrieben werden kann.",
    benefits: [
      "Dimensionierte Zuleitung und Absicherung für Wärmepumpen",
      "Steuerungseinbindung und Lastmanagement",
      "Bis zu 75 % Energieeinsparung gegenüber Direktheizung",
      "Förderberatung: BEG-Bundesförderung und KfW",
      "Netzanmeldung und Dokumentation vollständig inklusive",
    ],
    details: [
      {
        heading: "Elektrische Anbindung",
        text: "Berechnung und Installation der Zuleitung, Absicherung und Schutzeinrichtungen nach Herstellervorgaben und VDE-Norm.",
      },
      {
        heading: "Steuerungstechnik",
        text: "Einbindung in die Gebäudeleittechnik oder separate Steuerungseinheit für optimierten Betrieb.",
      },
      {
        heading: "Lastmanagement",
        text: "Abstimmung mit der Gesamtanlage — damit keine Überlastung entsteht und PV-Überschuss genutzt werden kann.",
      },
      {
        heading: "Förderberatung",
        text: "Wir informieren Sie über aktuelle BEG-Förderungen und koordinieren die notwendigen Nachweise.",
      },
    ],
    faq: [
      {
        q: "Welche elektrische Anschlussleistung braucht eine Wärmepumpe?",
        a: "Das hängt von der Pumpenleistung ab. Luft-Wasser-Wärmepumpen benötigen typisch 3–10 kW — wir dimensionieren die Zuleitung passend.",
      },
      {
        q: "Können Wärmepumpen mit PV-Anlagen kombiniert werden?",
        a: "Ja, sehr effektiv! Mit Lastmanagement kann die Wärmepumpe bevorzugt dann laufen, wenn PV-Überschuss vorhanden ist.",
      },
      {
        q: "Müssen Wärmepumpen beim Netzbetreiber angemeldet werden?",
        a: "Ja. Wärmepumpen müssen beim Netzbetreiber angezeigt werden. Wir übernehmen diese Anmeldung vollständig für Sie.",
      },
    ],
  },
  {
    id: "steuerung",
    title: "Steuerungstechnik",
    heroImg: "/img-industrie.jpg",
    tagline: "Automatisierung für Industrie und Gewerbe — maßgefertigt und industrietauglich.",
    description:
      "Moderne Produktions- und Gebäudebetriebstechnik erfordert zuverlässige Steuerungslösungen: von der einfachen Pumpensteuerung bis zur komplexen SPS-basierten Anlagenautomation. Wir planen, bauen und programmieren Steuerungsanlagen für Pumpen, Fördertechnik, Toranlagen, Lüftungssysteme und mehr — industrietauglich, wartungsfreundlich und mit Fernwartungszugang. Jede Anlage wird sorgfältig dokumentiert, damit Ihre Techniker jederzeit eingreifen können.",
    benefits: [
      "Maßgefertigte Steuerungsanlagen für Ihre Anforderungen",
      "SPS-Programmierung und Schaltschrankbau",
      "Fernwartung und Fernzugriff auf Anlagen",
      "Dokumentation mit Schaltplänen und Klemmenplänen",
      "Industrietaugliche Komponenten mit langer Lebensdauer",
    ],
    details: [
      {
        heading: "Konzeption",
        text: "Analyse Ihrer Prozesse und Entwicklung eines Steuerungskonzepts, das zuverlässig und erweiterbar ist.",
      },
      {
        heading: "Schaltschrankbau",
        text: "Normgerechter Aufbau von Steuerungsschränken — übersichtlich, beschriftet und dokumentiert.",
      },
      {
        heading: "SPS-Programmierung",
        text: "Programmierung von Siemens, Beckhoff oder anderen Plattformen — abgestimmt auf Ihre Maschinen und Prozesse.",
      },
      {
        heading: "Fernwartung",
        text: "Sicherer Fernzugriff auf Ihre Anlagen für schnelle Diagnose und Parameteranpassungen ohne Vor-Ort-Termin.",
      },
    ],
    faq: [
      {
        q: "Welche SPS-Systeme unterstützen Sie?",
        a: "Wir arbeiten vorrangig mit Siemens S7/TIA und Beckhoff. Bei anderen Systemen besprechen wir das individuell.",
      },
      {
        q: "Können Sie bestehende Anlagen modernisieren?",
        a: "Ja. Wir ersetzen veraltete Steuerungen durch moderne Systeme — mit minimalen Ausfallzeiten und vollständiger Dokumentation.",
      },
      {
        q: "Wie wird der Fernzugriff abgesichert?",
        a: "Ausschließlich über verschlüsselte VPN-Verbindungen — Sicherheit hat bei uns höchste Priorität.",
      },
    ],
  },
  {
    id: "netzwerk-gewerbe",
    title: "Netzwerktechnik",
    heroImg: "/img-netzwerk.jpg",
    tagline: "Strukturierte Netzwerkinfrastruktur für Büro, Halle und Industrie.",
    description:
      "Eine professionelle Netzwerkinfrastruktur ist das Rückgrat jedes modernen Gewerbebetriebs. Wir planen und realisieren strukturierte Verkabelungssysteme nach EN 50173 für Bürogebäude, Produktionshallen und Industrieobjekte — in Kupfer (Cat.6A) und Glasfaser. Patchpanel, Serverschränke, WLAN-Accesspoints und VoIP-Systeme werden fachgerecht integriert und vollständig dokumentiert. Das Ergebnis: ein stabiles, skalierbares Netz, das mit Ihrem Unternehmen wächst.",
    benefits: [
      "Strukturierte Verkabelung nach EN 50173",
      "Cat.6A und Glasfaser (LWL) für höchste Bandbreiten",
      "Serverschrank, Patchpanel und vollständige Dokumentation",
      "WLAN-Planung mit Ausleuchtungsanalyse",
      "Skalierbar: einfache Erweiterung jederzeit möglich",
    ],
    details: [
      {
        heading: "Netzwerkplanung",
        text: "Topologie, Segmentierung und Kabelführung — geplant für Ihre Betriebsgröße und zukünftiges Wachstum.",
      },
      {
        heading: "Strukturierte Verkabelung",
        text: "Verlegung von Cat.6A und LWL-Kabeln in Kabeltrassen oder Leerrohren — normgerecht und übersichtlich.",
      },
      {
        heading: "Serverraum & Patchpanel",
        text: "Aufbau und Beschriftung von Serverräumen und Patchfeldern für maximale Übersichtlichkeit.",
      },
      {
        heading: "WLAN & VoIP",
        text: "Planung und Installation von WLAN-Accesspoints und VoIP-Telefonsystemen — integriert in Ihre Netzwerkinfrastruktur.",
      },
    ],
    faq: [
      {
        q: "Was ist der Unterschied zwischen Cat.6 und Cat.6A?",
        a: "Cat.6A unterstützt 10 Gigabit über 100 Meter und ist zukunftssicher. Für neue Installationen empfehlen wir immer Cat.6A.",
      },
      {
        q: "Wann lohnt sich Glasfaser im Gebäude?",
        a: "Bei langen Distanzen über 90 Meter, hohen Bandbreitenanforderungen oder zur Verbindung von Gebäuden ist LWL die erste Wahl.",
      },
      {
        q: "Können Sie bestehende Netzwerke erweitern oder dokumentieren?",
        a: "Ja. Wir nehmen Bestand auf, erstellen fehlende Dokumentation und erweitern vorhandene Strukturen normgerecht.",
      },
    ],
  },
  {
    id: "echeck",
    title: "E-Check & Geräteprüfung",
    heroImg: "/img-echeck.jpg",
    tagline: "Pflichtprüfung für Betriebe und Vermieter — rechtssicher dokumentiert.",
    description:
      "Elektrische Betriebsmittel und ortsfeste Anlagen müssen in gewerblichen Betrieben und Mietobjekten regelmäßig geprüft werden — das schreibt die DGUV Vorschrift 3 vor. Wir führen diese Prüfungen normgerecht durch: von der ortsveränderlichen Gerätprüfung bis zur vollständigen Anlagenprüfung. Sie erhalten ein lückenloses Prüfprotokoll, eine offizielle Plakette und damit den Nachweis Ihrer Betreiberpflichten gegenüber Berufsgenossenschaft und Versicherung.",
    benefits: [
      "Prüfung nach DGUV Vorschrift 3 (BGV A3)",
      "Geräteprüfung ortsveränderlicher Betriebsmittel",
      "Prüfung ortsfester elektrischer Anlagen",
      "Lückenlose Protokollierung & Plakette",
      "Schutz vor Haftung und Versicherungsschäden",
    ],
    details: [
      {
        heading: "DGUV Vorschrift 3 — Geräteprüfung",
        text: "Alle ortsveränderlichen elektrischen Betriebsmittel (Verlängerungskabel, Maschinen, Bürogeräte) müssen regelmäßig geprüft werden. Wir prüfen, dokumentieren und bekleben.",
      },
      {
        heading: "Anlagenprüfung",
        text: "Prüfung ortsfester Installationen in Büros, Hallen und Gewerbeobjekten nach DIN VDE 0105-100 — mit vollständigem Prüfprotokoll.",
      },
      {
        heading: "Prüffristen & Planung",
        text: "Wir beraten Sie zu den gesetzlichen Prüffristen und übernehmen auf Wunsch die regelmäßige Prüfung im Rahmen eines Wartungsvertrags.",
      },
      {
        heading: "Dokumentation & Nachweis",
        text: "Alle Prüfergebnisse werden lückenlos dokumentiert. Sie erhalten eine Prüfplakette und ein Protokoll, das Sie gegenüber Berufsgenossenschaft und Versicherung vorlegen können.",
      },
    ],
    faq: [
      {
        q: "Wie oft muss die Prüfung nach DGUV V3 durchgeführt werden?",
        a: "Die Prüffristen hängen von der Gerätekategorie und dem Einsatzbereich ab — in der Regel alle 6 Monate bis 4 Jahre. Wir beraten Sie individuell.",
      },
      {
        q: "Was passiert, wenn ich die Prüfpflicht nicht einhalte?",
        a: "Bei Schäden durch ungeprüfte Geräte kann die Versicherung die Leistung verweigern und Sie haften persönlich. Die regelmäßige Prüfung ist daher Pflicht.",
      },
      {
        q: "Kann die Prüfung außerhalb der Betriebszeiten stattfinden?",
        a: "Ja. Wir bieten Termine auch am Wochenende oder außerhalb Ihrer Öffnungszeiten an, um den Betriebsablauf nicht zu stören.",
      },
    ],
  },
];
