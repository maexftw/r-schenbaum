export interface ServiceEntry {
  id: string;
  title: string;
  heroImg: string;
  tagline: string;
  description: string;
  benefits: string[];
  details: { heading: string; text: string }[];
  faq: { q: string; a: string }[];
}

export const privateServices: ServiceEntry[] = [
  {
    id: "wallbox",
    title: "Wallbox-Installation",
    heroImg: "/img-wallbox.jpg",
    tagline: "Professionell installiert, persönlich beraten — Ihr Experte für Heimladeinfrastruktur.",
    description:
      "Eine professionell installierte Wallbox ist das Fundament Ihrer privaten Ladeinfrastruktur. Wir installieren 11- und 22-kW-Ladestationen mit intelligentem Lastmanagement, damit Ihre Hausanlage nicht überlastet wird. Dank PV-Überschussladen laden Sie Ihr Fahrzeug direkt mit eigenem Solarstrom — kostenlos und klimaneutral. Wir übernehmen die komplette Projektabwicklung: von der Planung über die Netzanmeldung beim Netzbetreiber bis hin zur persönlichen Beratung zu Wirtschaftlichkeit und Betriebskosten.",
    benefits: [
      "11 kW und 22 kW Ladeleistung — passend für alle Fahrzeuge",
      "PV-Überschussladen für maximale Eigenverbrauchsquote",
      "Dynamisches Lastmanagement schützt Ihre Hausinstallation",
      "Persönliche Beratung zu Kosten und Wirtschaftlichkeit",
      "Netzanmeldung und Dokumentation vollständig inklusive",
    ],
    details: [
      {
        heading: "Planung & Beratung",
        text: "Individuelle Leitungsführung, Absicherung und Zählerkonzept — abgestimmt auf Ihr Gebäude und Ihren Stromtarif.",
      },
      {
        heading: "Montage & Inbetriebnahme",
        text: "Saubere Installation nach DIN VDE 0100-722. Testlauf und Einweisung direkt vor Ort inklusive.",
      },
      {
        heading: "Netzanmeldung",
        text: "Wir übernehmen alle Formulare beim Netzbetreiber — Sie müssen sich um nichts kümmern.",
      },
      {
        heading: "Persönliche Beratung",
        text: "Wir zeigen Ihnen transparent, was die Installation kostet, was Sie langfristig einsparen und welche Optionen zu Ihrer Situation passen.",
      },
    ],
    faq: [
      {
        q: "Welche Ladeleistung brauche ich — 11 oder 22 kW?",
        a: "Für die meisten privaten Nutzer reichen 11 kW vollkommen aus. Das Fahrzeug lädt über Nacht vollständig nach. 22 kW lohnen sich, wenn Sie ein fahrzeugseitiges On-Board-Charger mit 22 kW haben und täglich hohe Reichweiten fahren.",
      },
      {
        q: "Muss ich eine Wallbox beim Netzbetreiber anmelden?",
        a: "Ja, Wallboxen ab 3,7 kW müssen beim Netzbetreiber angezeigt oder genehmigt werden. Wir erledigen das vollständig für Sie.",
      },
      {
        q: "Kann ich als Mieter eine Wallbox installieren lassen?",
        a: "Seit der Gesetzesänderung 2020 haben Mieter grundsätzlich einen Anspruch auf Zustimmung durch den Vermieter. Gerne beraten wir Sie zur rechtlichen Situation und zur technischen Umsetzung.",
      },
      {
        q: "Wie lange dauert die Installation?",
        a: "Eine Standardinstallation in einem Einfamilienhaus dauert in der Regel 2–4 Stunden. Bei aufwändigerer Leitungsführung kann es etwas länger sein.",
      },
    ],
  },
  {
    id: "smarthome",
    title: "Intelligente Gebäudesteuerung (Smart Home)",
    heroImg: "/img-smarthome.jpg",
    tagline: "Vernetztes Wohnen — komfortabel, sicher und energieeffizient.",
    description:
      "Smart Home ist weit mehr als eine Spielerei: Es ist die Basis für komfortables, sicheres und effizientes Wohnen. Wir planen und installieren herstellerunabhängige Systeme, die nahtlos zusammenarbeiten — von der automatisierten Lichtsteuerung und Jalousienautomatik bis zum vernetzten Rauchmelder und der Videotürklingel. Mit Busch-Jäger, Hager und Eltako setzen wir auf bewährte Qualitätsmarken, die langfristig zuverlässig funktionieren. Unser Konzept: einfache Bedienung per App oder Sprachbefehl, ohne technisches Vorwissen.",
    benefits: [
      "Lichtsteuerung und Dimmung — automatisch und per App",
      "Jalousien- und Rolladensteuerung, zeitgesteuert oder nach Sonnenstand",
      "Vernetzte Rauch- und CO-Melder für maximale Sicherheit",
      "Türkommunikation und Videoklingel mit Fernzugriff",
      "Herstellerunabhängige Beratung mit Qualitätsmarken",
    ],
    details: [
      {
        heading: "Systemplanung",
        text: "Wir analysieren Ihre Anforderungen und planen ein System, das zu Ihrem Alltag passt — skalierbar und erweiterbar.",
      },
      {
        heading: "Installation & Programmierung",
        text: "Fachgerechte Verkabelung und vollständige Konfiguration aller Szenen und Automatisierungen direkt bei Ihnen.",
      },
      {
        heading: "App & Sprachsteuerung",
        text: "Kompatibel mit iOS, Android, Amazon Alexa und Google Home. Einfache Bedienung für die ganze Familie.",
      },
      {
        heading: "Erweiterbarkeit",
        text: "Ihr System wächst mit Ihnen. Neue Komponenten können jederzeit nachgerüstet werden — ohne Umbauarbeiten.",
      },
    ],
    faq: [
      {
        q: "Funktioniert Smart Home auch im Altbau ohne neue Kabel?",
        a: "Ja! Mit Funksystemen wie KNX-RF oder Z-Wave können viele Funktionen auch ohne neue Leitungen nachgerüstet werden.",
      },
      {
        q: "Welche Hersteller empfehlen Sie?",
        a: "Wir sind herstellerunabhängig und arbeiten mit Busch-Jäger, Hager, Eltako und anderen. Die Wahl hängt von Ihren Anforderungen und dem Budget ab.",
      },
      {
        q: "Was passiert, wenn das WLAN ausfällt?",
        a: "Qualitätssysteme arbeiten lokal und funktionieren auch ohne Internetverbindung. Lichtschalter und Taster bleiben immer funktionsfähig.",
      },
    ],
  },
  {
    id: "zaehler",
    title: "Zähleranlage & Modernisierung",
    heroImg: "/img-zaehler.jpg",
    tagline: "Das Herzstück Ihrer Elektroanlage — sicher, normkonform und zukunftsbereit.",
    description:
      "Die Zähleranlage ist der zentrale Verteiler der gesamten elektrischen Versorgung Ihres Hauses. Veraltete Anlagen mit Schmelzsicherungen oder überlasteten Leitungen sind nicht nur ineffizient, sondern ein ernsthaftes Sicherheitsrisiko. Wir modernisieren Ihre Zähleranlage VDE-konform auf den aktuellen Stand der Technik: mit Leitungsschutzschaltern, Fehlerstromschutzschaltern (FI) und Smart-Meter-Gateway-Vorbereitung. Unsere Festpreisgarantie schützt Sie vor unerwarteten Mehrkosten — von der Bestandsaufnahme bis zur Übergabe.",
    benefits: [
      "Modernisierung auf aktuellen VDE-Standard",
      "Smart Meter Gateway — bereit für die Energiewende",
      "FI-Schutzschalter für höchste Personensicherheit",
      "Festpreisgarantie — keine versteckten Kosten",
      "Abstimmung mit dem Netzbetreiber inklusive",
    ],
    details: [
      {
        heading: "Bestandsaufnahme",
        text: "Wir prüfen Ihre bestehende Anlage vollständig und ermitteln den Modernisierungsbedarf transparent und ohne Überraschungen.",
      },
      {
        heading: "Normgerechte Ausführung",
        text: "Alle Arbeiten erfolgen nach DIN VDE 0100 und werden mit einem VDE-Attest dokumentiert.",
      },
      {
        heading: "Smart Meter Vorbereitung",
        text: "Wir bereiten Ihre Anlage für die Einbindung intelligenter Messsysteme vor — Pflicht ab 6.000 kWh Jahresverbrauch.",
      },
      {
        heading: "Netzbetreiber-Koordination",
        text: "Wir koordinieren alle erforderlichen Abstimmungen mit Ihrem Netzbetreiber und besorgen alle Genehmigungen.",
      },
    ],
    faq: [
      {
        q: "Wie erkenne ich, ob meine Zähleranlage veraltet ist?",
        a: "Schmelzsicherungen, fehlende FI-Schutzschalter, Leitungen ohne Schutzleiter oder ein Zählerkasten ohne ausreichende Ausbaumöglichkeiten sind klare Zeichen.",
      },
      {
        q: "Wie lange dauert eine Zähleranlage-Modernisierung?",
        a: "Eine vollständige Modernisierung dauert in der Regel 1–2 Arbeitstage. In dieser Zeit ist der Strom kurzzeitig abgestellt.",
      },
      {
        q: "Muss ich selbst etwas mit dem Netzbetreiber klären?",
        a: "Nein. Wir übernehmen alle Abstimmungen, Anmeldungen und die Koordination des Zähleraustauschs mit Ihrem Netzbetreiber vollständig.",
      },
    ],
  },
  {
    id: "alarmanlagen",
    title: "Alarmanlagen & Kameras",
    heroImg: "/img-alarmanlagen.jpg",
    tagline: "Professioneller Einbruchschutz und Videoüberwachung — installiert von Ihrem Meisterbetrieb.",
    description:
      "Ein Einbruch in vier Minuten — so lange braucht ein ungesichertes Haus. Mit einer professionell installierten Einbruchmeldeanlage (EMA) und Videoüberwachung erhöhen Sie die Hemmschwelle drastisch und sichern sich rechtlich ab. Wir installieren VdS-zertifizierte Alarmsysteme, IP-Kameras (innen und außen), Bewegungsmelder und vernetzte Türkommunikation — abgestimmt auf Ihr Gebäude und Ihren Schutzbedarf. Alle Systeme lassen sich per App überwachen und sind mit Ihrer Versicherung kompatibel.",
    benefits: [
      "VdS-zertifizierte Einbruchmeldeanlagen (EMA)",
      "HD-IP-Kameras innen und außen — nacht- und wetterfest",
      "Bewegungsmelder und Glasbruchsensoren",
      "App-Steuerung und Live-Monitoring via Smartphone",
      "Kompatibel mit bestehenden Smart-Home-Systemen",
      "Versicherungsgerechte Installation und Dokumentation",
    ],
    details: [
      {
        heading: "Einbruchmeldeanlage (EMA)",
        text: "VdS-zertifizierte Systeme mit Sirene, Magnetkontakten, Bewegungsmeldern und optionaler Aufschaltung auf eine 24/7-Leitstelle.",
      },
      {
        heading: "Videoüberwachung",
        text: "HD- und 4K-IP-Kameras mit Nachtsicht, Bewegungserkennung und verschlüsselter Speicherung — lokal oder in der Cloud.",
      },
      {
        heading: "Türkommunikation & Zugangskontrolle",
        text: "Video-Türklingeln, elektrische Türöffner und Zutrittskontrolle per Code, Karte oder Fingerabdruck.",
      },
      {
        heading: "App & Fernzugriff",
        text: "Ihr Schutz immer dabei: Live-Bild, Alarmmeldungen und Steuerung direkt auf Ihr Smartphone — weltweit.",
      },
    ],
    faq: [
      {
        q: "Übernimmt die Versicherung die Kosten für eine Alarmanlage?",
        a: "Viele Hausratversicherungen bieten Rabatte bei zertifizierten Alarmanlagen. Einige Anbieter übernehmen sogar anteilig die Installationskosten. Wir erstellen Ihnen die nötige Dokumentation.",
      },
      {
        q: "Kann ich Kameras legal im Außenbereich anbringen?",
        a: "Ja, auf Ihrem eigenen Grundstück ist die Kameraüberwachung erlaubt — öffentlicher Bereich und Nachbargrundstücke dürfen nicht erfasst werden. Wir beraten Sie zur DSGVO-konformen Montage.",
      },
      {
        q: "Lässt sich die Alarmanlage mit meinem Smart Home verbinden?",
        a: "Ja. Moderne EMA-Systeme lassen sich mit Busch-Jäger, Hager und anderen Plattformen verbinden — Alarm, Licht und Jalousien reagieren dann automatisch aufeinander.",
      },
      {
        q: "Was passiert, wenn der Strom ausfällt?",
        a: "Alle unsere Anlagen verfügen über akkugepufferte Notstromversorgung, die bei Stromausfall mehrere Stunden überbrückt.",
      },
    ],
  },
  {
    id: "echeck",
    title: "E-Check",
    heroImg: "/img-echeck.jpg",
    tagline: "Sicherheit geprüft und dokumentiert — der offizielle VDE-E-Check.",
    description:
      "Elektrische Anlagen altern unbemerkt: Isolierungen spröden, Verbindungen lockern sich, Schutzschalter verlieren ihre Wirksamkeit. Der E-Check ist die offizielle VDE-Prüfung Ihrer gesamten Elektroanlage — durchgeführt von einem qualifizierten Elektrofachbetrieb mit anerkannter Prüfplakette. Er schützt Sie vor Haftungsrisiken, kann Ihre Versicherungsprämien senken und gibt Ihnen die Sicherheit, dass Ihre Anlage dem aktuellen Stand entspricht. Für Vermieter ist der E-Check eine wichtige Absicherung bei der Vermietung.",
    benefits: [
      "Offizielle VDE-Prüfplakette als Nachweis",
      "Schutz vor Haftung bei elektrisch verursachten Schäden",
      "Mögliche Reduzierung der Gebäudeversicherungsprämie",
      "Klare Dokumentation aller Mängel und Empfehlungen",
      "Pflichtprüfung für Vermieter und Gewerbetreibende",
    ],
    details: [
      {
        heading: "Sichtprüfung",
        text: "Vollständige Besichtigung aller sichtbaren Leitungen, Verteiler, Steckdosen und Schalter auf mechanische Schäden.",
      },
      {
        heading: "Messtechnik",
        text: "Messung von Isolationswiderstand, Schutzleiter-Widerstand, Auslösezeiten und weiteren Sicherheitsparametern.",
      },
      {
        heading: "Prüfbericht",
        text: "Detaillierter schriftlicher Bericht mit allen Messwerten, festgestellten Mängeln und priorisierten Handlungsempfehlungen.",
      },
      {
        heading: "Prüfplakette",
        text: "Nach bestandenem E-Check erhalten Sie die offizielle VDE-Prüfplakette mit Datum und Prüfernummer.",
      },
    ],
    faq: [
      {
        q: "Wie oft sollte ein E-Check durchgeführt werden?",
        a: "Für Privathaushalte empfehlen wir alle 4 Jahre. Bei Gewerbeobjekten und Mietwohnungen sind kürzere Intervalle sinnvoll.",
      },
      {
        q: "Was passiert, wenn Mängel gefunden werden?",
        a: "Sie erhalten einen detaillierten Bericht mit Prioritäten. Wir beheben die Mängel gerne direkt im Anschluss — auf Wunsch mit Festpreis.",
      },
      {
        q: "Hilft der E-Check bei der Versicherung?",
        a: "Viele Versicherer honorieren den E-Check mit Prämienrabatten oder akzeptieren ihn als Nachweis bei Schadensregulierungen.",
      },
    ],
  },
  {
    id: "pv",
    title: "PV-Planung & Beratung",
    heroImg: "/img-energie-zukunft.jpg",
    tagline: "Ihre Investition in Unabhängigkeit — Photovoltaik individuell geplant.",
    description:
      "Photovoltaik ist keine Investition in Strom — es ist eine Investition in Unabhängigkeit. Wir planen Ihre Anlage individuell: von der Dachanalyse und Ertragsberechnung über die Speicherlösung und Wallbox-Integration bis zur vollständigen Netzanmeldung beim Netzbetreiber. Wir beraten Sie persönlich zu sinnvollen Speichergrößen und langfristiger Wirtschaftlichkeit. Unser Anspruch: Keine Standardlösung, sondern ein auf Ihre Situation abgestimmtes Konzept.",
    benefits: [
      "Individuelle Dach- und Ertragsanalyse mit Simulation",
      "Speicher- und Wallbox-Integration für maximale Eigennutzung",
      "Netzanmeldung und EEG-Dokumentation vollständig inklusive",
      "Persönliche Wirtschaftlichkeitsberatung inklusive",
      "Komplette Projektabwicklung aus einer Hand",
    ],
    details: [
      {
        heading: "Dachanalyse & Simulation",
        text: "Ausrichtung, Verschattungsanalyse und Ertragsberechnung mit professioneller Software — damit Sie wissen, was Sie erwartet.",
      },
      {
        heading: "Komponenten & Speicher",
        text: "Auswahl hochwertiger Module, Wechselrichter und Batteriespeicher abgestimmt auf Ihren Verbrauch und Ihr Budget.",
      },
      {
        heading: "Netzanmeldung & EEG",
        text: "Wir übernehmen alle Formalitäten: Netzbetreiber, Marktstammdatenregister und Steuerberater-relevante Dokumentation.",
      },
      {
        heading: "Wallbox-Integration",
        text: "PV-Überschussladen für Ihr Elektroauto: Laden Sie kostenlos mit eigenem Solarstrom — wir planen das System ganzheitlich.",
      },
    ],
    faq: [
      {
        q: "Lohnt sich PV auch auf einem Norddach?",
        a: "Ja! Auch Ost- oder Westdächer erzielen gute Erträge. Und ein Batteriespeicher erhöht die Eigenverbrauchsquote deutlich — unabhängig von der Ausrichtung.",
      },
      {
        q: "Wie groß sollte der Speicher sein?",
        a: "Faustregel: ca. 1 kWh Speicher pro 1 kWp PV-Leistung. Für ein 10-kWp-System empfehlen wir 8–12 kWh Speicher, abhängig von Ihrem Verbrauchsprofil.",
      },
      {
        q: "Lohnt sich PV für mein Haus?",
        a: "Das hängt von Dachausrichtung, Eigenverbrauch und Strompreisentwicklung ab. Wir rechnen das gemeinsam mit Ihnen durch — kostenlos und unverbindlich bei unserem Vor-Ort-Termin.",
      },
      {
        q: "Übernehmen Sie auch die Montage?",
        a: "Wir sind auf Elektroplanung und -installation spezialisiert. Bei Bedarf arbeiten wir mit langjährigen Partnern für die Dachmontage zusammen.",
      },
    ],
  },
  {
    id: "energieberatung",
    title: "Energieberatung & Stromkostenanalyse",
    heroImg: "/img-energieberatung.jpg",
    tagline: "Verstehen, wo Ihr Strom bleibt — und konkret sparen.",
    description:
      "Bevor Sie investieren, sollten Sie verstehen, wo Ihr Geld bleibt. Wir analysieren Ihren Stromverbrauch detailliert, identifizieren die größten Einsparpotenziale und entwickeln einen konkreten Maßnahmenplan — von der einfachen LED-Umrüstung bis zur vollständigen Energieautarkie mit PV und Speicher. Keine Theorie, keine Standardpräsentationen, sondern Zahlen, die sich rechnen. Wir zeigen Ihnen, welche Maßnahmen sich in welchem Zeitraum amortisieren — ehrlich und transparent.",
    benefits: [
      "Detaillierte Verbrauchsanalyse und Lastprofil",
      "Konkrete Einsparpotenziale mit Amortisationsrechnung",
      "Individuelle Empfehlungen von günstig bis umfassend",
      "Begleitung auf dem Weg zur Energieautarkie",
      "Unabhängige Beratung ohne Produktbindung",
    ],
    details: [
      {
        heading: "Verbrauchsanalyse",
        text: "Wir analysieren Ihre Stromrechnung, Ihren Jahresverbrauch und identifizieren untypische Verbraucher und Verluste.",
      },
      {
        heading: "Einsparpotenziale",
        text: "Von Stand-by-Verlusten über ineffiziente Beleuchtung bis zur Heizungssteuerung — wir zeigen, wo Sie wirklich sparen können.",
      },
      {
        heading: "Wirtschaftlichkeit",
        text: "Jede empfohlene Maßnahme erhält eine Amortisationsrechnung. Sie entscheiden auf Basis echter Zahlen, nicht Hochglanzversprechen.",
      },
      {
        heading: "Umsetzungsbegleitung",
        text: "Auf Wunsch begleiten wir Sie von der Beratung bis zur Umsetzung — und messen den Erfolg nach der Optimierung.",
      },
    ],
    faq: [
      {
        q: "Was kostet eine Energieberatung?",
        a: "Das hängt vom Umfang ab. Nehmen Sie einfach Kontakt auf — wir besprechen unverbindlich, was für Sie sinnvoll ist.",
      },
      {
        q: "Was brauche ich zur Vorbereitung?",
        a: "Am hilfreichsten sind Ihre letzten Stromrechnungen und, wenn vorhanden, ein Grundriss des Hauses oder eine Geräteliste.",
      },
      {
        q: "Bekomme ich nach der Beratung ein schriftliches Konzept?",
        a: "Ja. Sie erhalten eine schriftliche Zusammenfassung aller Analysen, Empfehlungen und Berechnungen zur weiteren Entscheidungsfindung.",
      },
    ],
  },
  {
    id: "altbau",
    title: "Altbau & Modernisierung",
    heroImg: "/img-elektriker.jpg",
    tagline: "Sichere Elektrik im Bestand — ohne unnötigen Bauaufwand.",
    description:
      "Viele ältere Häuser haben noch Elektroinstallationen aus den 60er, 70er oder 80er Jahren — ohne Schutzleiter, ohne FI-Schutzschalter, mit Schmelzsicherungen und überlasteten Zuleitungen. Das ist nicht nur ineffizient, sondern ein reales Brandrisiko. Wir modernisieren Ihre Elektroinstallation schritt­weise oder vollständig auf den aktuellen Standard — so sauber und wandschonendes wie möglich. Mit uns bekommen Sie Sicherheit auf heutigem Niveau, ohne Ihr Haus in eine Baustelle zu verwandeln.",
    benefits: [
      "Vollständige oder abschnittsweise Modernisierung möglich",
      "Schutzleiter, FI-Schutzschalter und neue Absicherung",
      "Minimaler Putzschaden durch professionelle Leitungsführung",
      "Werterhalt und Wertsteigerung der Immobilie",
      "Dokumentation nach aktuellen VDE-Normen",
    ],
    details: [
      {
        heading: "Bestandsanalyse",
        text: "Wir prüfen den aktuellen Zustand der Anlage vollständig und erläutern transparenten den Handlungsbedarf.",
      },
      {
        heading: "Phasenweise Modernisierung",
        text: "Nicht alles auf einmal: Wir können die Modernisierung auf mehrere Jahre verteilen — priorisiert nach Sicherheit und Budget.",
      },
      {
        heading: "Saubere Ausführung",
        text: "Wir arbeiten sorgfältig, schützen Bodenbeläge und Mobiliar und hinterlassen die Räume so, wie wir sie vorgefunden haben.",
      },
      {
        heading: "VDE-Dokumentation",
        text: "Jede Modernisierung erhält eine vollständige VDE-Dokumentation — wichtig für Versicherung, Verkauf oder Vermietung.",
      },
    ],
    faq: [
      {
        q: "Muss ich beim Altbau alles auf einmal erneuern?",
        a: "Nein. Wir planen mit Ihnen eine Reihenfolge nach Sicherheitsrelevanz und Budget. Zunächst werden die kritischsten Punkte behoben.",
      },
      {
        q: "Wie viel Wandschaden entsteht dabei?",
        a: "Wir versuchen immer, vorhandene Leerrohr­systeme zu nutzen oder neue Leitungen so zu führen, dass minimaler Putzschaden entsteht.",
      },
      {
        q: "Kann ich in meinem Altbau eine Wallbox oder PV-Anlage nachrüsten?",
        a: "Ja, aber dazu muss die Hauptzuleitung und ggf. der Zählerkasten modernisiert werden. Wir prüfen das im Rahmen der Bestandsanalyse.",
      },
    ],
  },
  {
    id: "schutz",
    title: "Überspannungsschutz",
    heroImg: "/img-ueberspannung.jpg",
    tagline: "Schutz für Ihre Geräte — bevor der Schaden entsteht.",
    description:
      "Ein einziger Blitzeinschlag oder ein Netzfehler kann sämtliche ungeschützten Geräte im Haushalt beschädigen oder zerstören. Moderne Unterhaltungselektronik, Smart-Home-Systeme und Netzwerkgeräte sind besonders anfällig für Überspannungsereignisse. Professioneller Überspannungsschutz wird in der Zähleranlage und an kritischen Endstromkreisen installiert und wirkt in Millisekunden — bevor die Energie die sensible Elektronik erreicht. Wir planen das für Ihr Haus passende Schutzkonzept und installieren es normgerecht nach DIN VDE 0100-534.",
    benefits: [
      "Schutz aller Geräte und Systeme im Gebäude",
      "Normgerechte Installation nach DIN VDE 0100-534",
      "Kombinierter Schutz: Gebäude, EDV und Telekommunikation",
      "Schnelle Installation ohne großen Aufwand",
      "Versicherungsrelevante Dokumentation",
    ],
    details: [
      {
        heading: "Schutzkonzept",
        text: "Wir analysieren Ihr Gebäude und planen ein mehrstufiges Schutzkonzept — von der Hauptverteilung bis zum Endgerät.",
      },
      {
        heading: "Typ 1 & Typ 2 Ableiter",
        text: "Installation energiereicher Grobschutzableiter und feinerer Kombiableiter an der Zähleranlage und in Unterverteilungen.",
      },
      {
        heading: "EDV & Netzwerk",
        text: "Spezielle Überspannungsschutzgeräte für Datenleitungen schützen Router, Server und Smart-Home-Zentralen.",
      },
      {
        heading: "Dokumentation",
        text: "Vollständige Prüfdokumentation — wichtig bei Versicherungsschäden als Nachweis für ordnungsgemäßen Schutz.",
      },
    ],
    faq: [
      {
        q: "Schützen Steckdosenleisten mit Überspannungsschutz wirklich?",
        a: "Nur bedingt. Handelsübliche Steckdosenleisten bieten minimalen Schutz. Wirksamer Schutz beginnt in der Hauptverteilung.",
      },
      {
        q: "Ist Überspannungsschutz Pflicht?",
        a: "Seit 2016 schreibt die DIN VDE 0100-443 Überspannungsschutz für Neubauten vor. Für Bestandsgebäude ist eine Nachrüstung dringend empfohlen.",
      },
      {
        q: "Zahlt die Versicherung bei Überspannungsschäden ohne Schutz?",
        a: "Viele Hausratversicherungen zahlen bei Überspannungsschäden nur, wenn ein zertifizierter Überspannungsschutz installiert ist.",
      },
    ],
  },
  {
    id: "garten",
    title: "Gartenbeleuchtung",
    heroImg: "/img-garten.jpg",
    tagline: "Ihr Garten in Szene gesetzt — sicher, stilvoll und automatisch.",
    description:
      "Eine durchdachte Gartenbeleuchtung macht Ihren Außenbereich zu einem Erlebnis — am Abend und in der Nacht. Wir planen und installieren LED-Außenbeleuchtung für Terrassen, Wege, Einfahrten und Teiche: wetterfest, energieeffizient und mit automatischer Steuerung per Dämmerungsschalter oder Zeitprogramm. Alle Installationen erfolgen mit geeigneten Schutzklassen (IP65+) für dauerhaften Betrieb im Freien — sicher und normgerecht verlegt.",
    benefits: [
      "Professionelle Lichtplanung für optimale Wirkung",
      "Energiesparende LED-Technik mit langer Lebensdauer",
      "Wetterfeste Installation mit Schutzklasse IP65+",
      "Automatische Steuerung: Dämmerungsschalter, Timer oder App",
      "Normgerechte Erdkabel­verlegung mit Dokumentation",
    ],
    details: [
      {
        heading: "Lichtplanung",
        text: "Wir planen zusammen mit Ihnen, welche Bereiche beleuchtet werden sollen — Akzentlicht, Wegeleuchten, Strahler oder Teichbeleuchtung.",
      },
      {
        heading: "Erdkabel-Verlegung",
        text: "Fachgerechte Verlegung von Feuchtraumkabeln oder Erdkabeln — normgerecht und dauerhaft.",
      },
      {
        heading: "Steuerung",
        text: "Dämmerungsschalter, Bewegungsmelder, Zeitprogramme oder Smart-Home-Integration — ganz nach Ihrem Bedarf.",
      },
      {
        heading: "Qualitätsprodukte",
        text: "Wir verwenden ausschließlich für den Außenbereich zugelassene Leuchten mit langlebigen LED-Modulen.",
      },
    ],
    faq: [
      {
        q: "Kann ich meine vorhandene Gartenbeleuchtung auf LED umrüsten?",
        a: "Sehr oft ja. Wir prüfen, welche Leuchten kompatibel sind, und tauschen nur die Leuchtmittel oder die gesamten Leuchten aus.",
      },
      {
        q: "Muss die Gartenbeleuchtung extra abgesichert werden?",
        a: "Ja, Außenstromkreise müssen mit einem FI-Schutzschalter gesichert sein. Wir stellen sicher, dass alles normgerecht ausgeführt wird.",
      },
      {
        q: "Wie tief müssen Erdkabel verlegt werden?",
        a: "Normgerecht mindestens 60 cm tief, mit Schutzrohr oder Kennzeichnungsband. Wir erledigen die Verlegung fachgerecht.",
      },
    ],
  },
  {
    id: "sat",
    title: "SAT-Anlagen",
    heroImg: "/img-sat.jpg",
    tagline: "Perfekter Empfang für alle — professionell montiert und ausgerichtet.",
    description:
      "Eine gut installierte und präzise ausgerichtete SAT-Anlage ist die Grundlage für störungsfreien TV-Empfang in HD- und 4K-Qualität. Wir installieren Satellitenanlagen für Einzel- und Mehrfamilienhäuser, führen die exakte Ausrichtung durch und verkabeln alle Empfangspunkte fachgerecht. Für Mieter holen wir auf Wunsch die schriftliche Genehmigung des Vermieters ein und unterstützen bei der Kommunikation — damit Sie schnell und legal zum gewünschten Empfang kommen.",
    benefits: [
      "HD- und 4K-fähige Empfangsanlage",
      "Präzise Ausrichtung für maximalen Empfang",
      "Verkabelung aller gewünschten Empfangspunkte",
      "Genehmigungsservice für Mieter",
      "Schnelle Montage — in der Regel ein Termin",
    ],
    details: [
      {
        heading: "Anlageberatung",
        text: "Einzel- oder Gemeinschaftsanlage, Multischalter oder Unicable — wir empfehlen die technisch und wirtschaftlich beste Lösung.",
      },
      {
        heading: "Montage & Ausrichtung",
        text: "Saubere Wandmontage und Ausrichtung mit Messgerät für optimalen Signalpegel an allen Anschlusspunkten.",
      },
      {
        heading: "Verkabelung",
        text: "Fachgerechte Koaxialverkabelung zu allen gewünschten Empfangsräumen, ggf. mit Unterputzdosen.",
      },
      {
        heading: "Genehmigung",
        text: "Für Mieter: Wir unterstützen bei der schriftlichen Anfrage an den Vermieter und kennen die rechtlichen Grundlagen.",
      },
    ],
    faq: [
      {
        q: "Kann ich eine SAT-Anlage als Mieter installieren lassen?",
        a: "Grundsätzlich ja, aber die Zustimmung des Vermieters ist in der Regel erforderlich. Wir helfen Ihnen dabei und kennen die Rechtslage.",
      },
      {
        q: "Funktioniert eine SAT-Anlage auch mit einem Receiver am Fernseher?",
        a: "Ja. Wir schließen die Anlage an Ihren bestehenden Receiver oder Smart-TV an und prüfen die Empfangsqualität.",
      },
      {
        q: "Wie viele Teilnehmer kann eine Anlage versorgen?",
        a: "Das hängt von der Anlage ab. Für Mehrfamilienhäuser empfehlen wir Gemeinschaftsanlagen mit Multischalter, die viele Teilnehmer gleichzeitig versorgen.",
      },
    ],
  },
  {
    id: "netzwerk",
    title: "Netzwerktechnik",
    heroImg: "/img-netzwerk.jpg",
    tagline: "Schnelles und stabiles Heimnetz — professionell strukturiert verkabelt.",
    description:
      "WLAN ist praktisch, aber für stabile Verbindungen bei Streaming, Homeoffice oder Gaming ist eine strukturierte Netzwerkverkabelung unübertroffen. Wir planen und installieren Ethernetverkabelung nach Cat.6A-Standard für alle Räume, binden Ihren Router und Switches fachgerecht ein und bereiten Ihre Anlage für Glasfaseranschlüsse vor. Das Ergebnis: ein Heimnetz, das zuverlässig funktioniert — ohne Funklücken, Latenzen oder Bandbreitenprobleme.",
    benefits: [
      "Cat.6A-Verkabelung für maximale Übertragungsgeschwindigkeit",
      "Glasfaser-ready — bereit für zukünftige Anschlüsse",
      "Strukturierte Verkabelung mit Patch-Panel und Dokumentation",
      "Homeoffice-taugliche Netzwerkdosen in jedem Raum",
      "Integration in bestehende Smart-Home-Systeme",
    ],
    details: [
      {
        heading: "Planung",
        text: "Wir planen die Netzwerkstruktur für Ihr Haus — Anzahl der Dosen, Verteilerpunkte und Kabelwege.",
      },
      {
        heading: "Verkabelung",
        text: "Verlegung von Cat.6A-Leitungen in Leerrohren oder Kabelkanälen — sauber, geordnet und langlebig.",
      },
      {
        heading: "Verteilerpunkt",
        text: "Installation eines Netzwerkschranks oder Patch-Panels mit strukturierter Beschriftung für einfache Erweiterungen.",
      },
      {
        heading: "Glasfaser",
        text: "Vorbereitung oder direkte Installation von Glasfaseranschlüssen (LWL) für zukünftige Gigabit-Anschlüsse.",
      },
    ],
    faq: [
      {
        q: "Lohnt sich Netzwerkkabel noch, wenn WLAN 6 so schnell ist?",
        a: "Absolut. Kabel ist stabiler, latenzärmer und sicherer als WLAN — besonders für Homeoffice, NAS-Systeme und Gaming.",
      },
      {
        q: "Können Sie auch in einem bestehenden Haus Netzwerkkabel verlegen?",
        a: "Ja. Wir nutzen vorhandene Leerrohre oder verlegen Kabel in Kabelkanälen — mit minimalem Aufwand auch im Bestand.",
      },
    ],
  },
  {
    id: "installation",
    title: "Installationsarbeiten",
    heroImg: "/img-installation.jpg",
    tagline: "Komplette Elektroinstallation für Neubau und Altbau-Sanierung — alles aus einer Hand.",
    description:
      "Ob Neubau, Anbau oder die Sanierung eines älteren Hauses — eine saubere, normgerechte Elektroinstallation ist die Grundlage für alles andere. Wir übernehmen die komplette Elektroinstallation: von der Planung der Stromkreise über die Kabelverlegung und Leitungsführung bis zur Montage von Steckdosen, Schaltern und Unterverteilungen. Dabei arbeiten wir eng mit Bauleitern und anderen Gewerken zusammen und halten jeden Termin ein — damit Ihre Baustelle nicht wartet.",
    benefits: [
      "Neubau-Elektroinstallation nach DIN VDE",
      "Altbau-Sanierung & stufenweise Modernisierung",
      "Kabelverlegung & Leitungsführung — sauber und dokumentiert",
      "Unterverteilungen, Sicherungskästen & FI-Schutzschalter",
      "Steckdosen, Schalter & Abzweigdosen — vollständig montiert",
      "Abstimmung mit anderen Gewerken auf Ihrer Baustelle",
    ],
    details: [
      {
        heading: "Planung & Beratung",
        text: "Vor dem ersten Kabel besprechen wir mit Ihnen den Stromlaufplan: Welche Räume brauchen wie viele Stromkreise? Wo kommen Steckdosen, Beleuchtungspunkte und Datendosen hin?",
      },
      {
        heading: "Kabelverlegung",
        text: "Wir verlegen NYM-Leitungen in Leerrohren oder direkt in Wand und Decke — sauber, gerade und nach Schaltplan. Im Altbau nutzen wir Kabelkanäle oder vorhandene Schächte.",
      },
      {
        heading: "Unterverteilung & Absicherung",
        text: "Montage und Verdrahtung Ihrer Unterverteilung mit Leitungsschutzschaltern, FI-Schutzschaltern und Überspannungsschutz — normgerecht und übersichtlich beschriftet.",
      },
      {
        heading: "Endmontage & Abnahme",
        text: "Montage aller Steckdosen, Schalter und Abzweigdosen. Abschließende Messung und Prüfung nach DIN VDE 0100-600 mit Übergabedokumentation.",
      },
    ],
    faq: [
      {
        q: "Muss ich bei einer Altbau-Sanierung die gesamte Elektrik erneuern?",
        a: "Nicht zwingend. Wir prüfen den Bestand und empfehlen, was erneuert werden muss und was noch sicher ist — stufenweise Sanierung ist oft die wirtschaftlichste Lösung.",
      },
      {
        q: "Wann sollte ich den Elektriker auf der Baustelle einplanen?",
        a: "Im Rohbau vor dem Verputzen für die Leitungsverlegung (Rauher Putz), danach zur Endmontage nach dem Feinputz. Wir stimmen uns gerne direkt mit Ihrem Bauleiter ab.",
      },
      {
        q: "Wie viele Steckdosen sind pro Raum sinnvoll?",
        a: "Wohnzimmer: 8–12, Küche: 6–10 (davon einige für Geräte gesichert), Schlafzimmer: 4–6, Bad: mindestens 2 (feuchtraumgeeignet). Wir beraten Sie individuell.",
      },
      {
        q: "Erhalte ich eine Dokumentation der installierten Leitungen?",
        a: "Ja. Sie erhalten ein vollständiges Messprüfprotokoll nach DIN VDE 0100-600 sowie auf Wunsch einen Leitungsplan — wichtig für spätere Umbauarbeiten.",
      },
    ],
  },
  {
    id: "lichtplanung",
    title: "Lichtplanung & Beleuchtung",
    heroImg: "/img-haus.jpg",
    tagline: "Stimmungsvolles Licht, das Ihr Zuhause in Szene setzt.",
    description:
      "Gutes Licht ist weit mehr als bloße Helligkeit — es schafft Atmosphäre, spart Energie und hebt die Architektur Ihres Hauses hervor. Wir planen Ihr Beleuchtungskonzept von Grund auf: von der funktionalen Arbeitsbeleuchtung in Küche und Bad bis hin zu warmem Ambientelicht im Wohnbereich und eleganter Außenbeleuchtung. Mit modernen LED-Systemen und dimmbaren Lösungen erzielen Sie genau die richtige Stimmung — zu jeder Tageszeit, für jeden Anlass.",
    benefits: [
      "Individuelles Lichtkonzept für jeden Raum",
      "Moderne LED-Technik für maximale Effizienz",
      "Dimmbare Beleuchtung & individuelle Lichtszenen",
      "Nahtlose Integration in Gebäudesteuerung möglich",
      "Außen- und Gartenbeleuchtung integrierbar",
    ],
    details: [
      {
        heading: "Beratung & Konzept",
        text: "Wir analysieren Ihre Räume und entwickeln ein Lichtkonzept, das funktionale Anforderungen mit Ästhetik verbindet — abgestimmt auf Ihre Einrichtung und Ihren persönlichen Stil.",
      },
      {
        heading: "LED-Technik & Auswahl",
        text: "Von warmweißem Ambientelicht bis zur tageslichtweißen Arbeitsbeleuchtung — wir empfehlen die passenden Leuchtmittel, Lichtfarben und Leuchten für jeden Bereich Ihres Hauses.",
      },
      {
        heading: "Installation & Verdrahtung",
        text: "Fachgerechte Verlegung aller Zuleitungen, Installation von Schaltern, Dimmern und Unterverteilungen — sauber und dauerhaft ausgeführt.",
      },
      {
        heading: "Smart-Home-Integration",
        text: "Auf Wunsch integrieren wir Ihre Beleuchtung in Ihr Gebäudesteuerungssystem — für automatische Lichtszenen, Zeitsteuerung und App-Bedienung per Smartphone.",
      },
    ],
    faq: [
      {
        q: "Lohnt sich eine Lichtplanung auch im Bestand?",
        a: "Ja, absolut. Häufig reichen neue LED-Leuchtmittel, Dimmer und eine angepasste Schaltung, um das Raumgefühl komplett zu verändern — auch ohne Umbau.",
      },
      {
        q: "Kann die Beleuchtung später mit meinem Smart Home verbunden werden?",
        a: "Ja. Wir planen die Installation so, dass eine spätere Integration problemlos möglich ist — oder binden sie direkt ein, wenn Sie das wünschen.",
      },
      {
        q: "Welche Leuchtmittel empfehlen Sie?",
        a: "Wir setzen ausschließlich auf hochwertige LED-Technik bewährter Hersteller. Diese ist langlebig, energieeffizient und in allen Lichtfarben erhältlich.",
      },
    ],
  },
];
