import { useState } from "react";
import { FadeIn } from "@/components/ui/animations";
import { Phone, CheckCircle, Briefcase, Zap, UserPlus, Banknote, Car, Gift, Heart, ArrowRight, GraduationCap, Star } from "lucide-react";
import { motion } from "framer-motion";

export function Careers() {
  const [formStatus, setFormStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("success");
  };

  const scrollToForm = (jobValue?: string) => {
    const formEl = document.getElementById('bewerbungsformular');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
    if (jobValue) {
      const selectEl = document.getElementById('job') as HTMLSelectElement;
      if (selectEl) selectEl.value = jobValue;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* HEADER */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/img-karriere-hero.jpg')" }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-900/25" />

        <div className="container mx-auto px-4 md:px-6 relative z-20 text-center pt-20">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/8 text-slate-300 text-sm font-medium mb-5 backdrop-blur-md">
              Jetzt bewerben
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-white leading-[1.1] mb-5">
              Werde Teil unseres Teams.
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto mb-8">
              Wachsender Meisterbetrieb in Dortmund sucht Verstärkung — ob Fachkraft, Quereinsteiger oder Azubi.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:023048499" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(0,156,223,0.35)] hover:shadow-[0_0_30px_rgba(0,156,223,0.55)] hover:-translate-y-0.5 transition-all duration-300">
                <Phone className="w-5 h-5" />
                Direkt anrufen
              </a>
              <button onClick={() => scrollToForm()} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all duration-300">
                Zur Bewerbung
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* BENEFITS LEISTE */}
      <section className="py-8 border-b border-border bg-card/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {[
              { icon: Banknote, text: "Übertarifliche Entlohnung" },
              { icon: Car,     text: "Firmenfahrzeug (für Fachkräfte)" },
              { icon: Gift,    text: "Urlaubs- & Weihnachtsgeld" },
              { icon: Zap,     text: "Überstundenzuschläge" },
              { icon: Heart,   text: "Freundliches, kompetentes Team" },
            ].map((b, i) => (
              <div key={i} className="flex items-center gap-3 bg-background border border-border px-6 py-3 rounded-full whitespace-nowrap snap-center shadow-sm">
                 <b.icon className="w-5 h-5 text-primary" /> 
                 <span className="font-medium">{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOBS SECTION */}
      <section className="py-24 bg-background relative border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Job 1 */}
            <FadeIn delay={0.1}>
              <div className="bg-card border border-border p-8 md:p-10 rounded-3xl h-full flex flex-col relative overflow-hidden group hover:border-primary/50 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
                
                <div className="flex justify-between items-start mb-8 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      <Zap className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl font-heading font-bold">Elektrotechniker / -Installateur (m/w/d)</h2>
                  </div>
                  <button onClick={() => scrollToForm("techniker")} className="hidden sm:flex shrink-0 items-center gap-2 bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-full text-sm font-bold hover:bg-primary hover:text-primary-foreground transition-all">
                    Jetzt bewerben <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Zwei Profilvarianten */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-xs font-semibold bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full">Variante A: KNX / SPS — Industrieerfahrung erwünscht</span>
                  <span className="text-xs font-semibold bg-slate-100 text-slate-600 border border-border px-3 py-1 rounded-full">Variante B: Neu- & Altbausanierung</span>
                </div>

                <div className="space-y-8 flex-1">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
                      <UserPlus className="w-5 h-5 text-primary" /> Das bringst du mit:
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Abgeschlossene Fachausbildung im Elektrobereich (Installateur oder Elektroniker)",
                        "Mehrjährige Berufserfahrung",
                        "Baupläne und Stückpläne lesen und danach arbeiten können",
                        "Gültiger Führerschein Klasse B und eigener PKW",
                        "Teamfähige u. dynamische Person für wechselnde Baustellen",
                        "Belastbarkeit und Ehrgeiz",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground">
                          <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
                      <Briefcase className="w-5 h-5 text-primary" /> Das sind deine Aufgaben:
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Komplette Gebäude-Elektroinstallation",
                        "Baustellen betreuen auf privatem, öffentlichem, gewerblichem und industriellem Sektor",
                        "Selbständiges Arbeiten",
                        "Organisation",
                        "Kundenbetreuung",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
                      <Gift className="w-5 h-5 text-primary" /> Das ist dein Benefit:
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Attraktives Arbeitsumfeld mit guten Perspektiven",
                        "Einsatzbegleitung und qualifizierte Beratung",
                        "Übertarifliche Entlohnung",
                        "Urlaubs- und Weihnachtsgeld sowie Überstundenzuschläge",
                        "Firmenfahrzeug",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <button onClick={() => scrollToForm("techniker")} className="sm:hidden mt-8 w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-full text-sm font-bold shadow-lg">
                  Jetzt bewerben <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </FadeIn>

            {/* Job 2 */}
            <FadeIn delay={0.2}>
              <div className="bg-card border border-border p-8 md:p-10 rounded-3xl h-full flex flex-col relative overflow-hidden group hover:border-primary/50 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
                
                <div className="flex justify-between items-start mb-8 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      <UserPlus className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl font-heading font-bold">Elektrohelfer / Quereinsteiger (m/w/d)</h2>
                  </div>
                  <button onClick={() => scrollToForm("helfer")} className="hidden sm:flex shrink-0 items-center gap-2 bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-full text-sm font-bold hover:bg-primary hover:text-primary-foreground transition-all">
                    Jetzt bewerben <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-8 flex-1">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
                      <UserPlus className="w-5 h-5 text-primary" /> Das bringst du mit:
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Erste Erfahrungen im Zusammenhang mit Elektrotechnik — oder du brennst einfach für die Elektrik und ihre Funktionen",
                        "Handwerkliches Geschick und technisches Interesse",
                        "Zuverlässigkeit und Motivation, Neues zu lernen",
                        "Teamfähigkeit und Einsatzbereitschaft",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground">
                          <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
                      <Briefcase className="w-5 h-5 text-primary" /> Das sind deine Aufgaben:
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Unterstützung der Fachkräfte bei Elektroinstallationen",
                        "Vorbereitende Arbeiten auf Baustellen",
                        "Materialtransport und Werkzeugpflege",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
                      <Gift className="w-5 h-5 text-primary" /> Das ist dein Benefit:
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Attraktives Arbeitsumfeld mit guten Perspektiven",
                        "Einsatzbegleitung und qualifizierte Beratung",
                        "Übertarifliche Entlohnung",
                        "Urlaubs- und Weihnachtsgeld sowie Überstundenzuschläge",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <button onClick={() => scrollToForm("helfer")} className="sm:hidden mt-8 w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-full text-sm font-bold shadow-lg">
                  Jetzt bewerben <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </FadeIn>

          </div>

          {/* Ausbildung — vollbreite Karte */}
          <FadeIn delay={0.3} className="mt-12">
            <div className="bg-card border-2 border-primary/25 p-8 md:p-10 rounded-3xl flex flex-col lg:flex-row gap-10 relative overflow-hidden group hover:border-primary/50 transition-colors">
              {/* Dekoratives Highlight */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-sky-400 to-primary/40 rounded-t-3xl" />
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-bl-full -z-10" />

              {/* Linke Spalte */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      <GraduationCap className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-1.5">
                        <Star className="w-3 h-3" /> Ausbildungsplatz
                      </div>
                      <h2 className="text-2xl font-heading font-bold leading-tight">
                        Elektroniker für Energie- und Gebäudetechnik (m/w/d)
                      </h2>
                    </div>
                  </div>
                  <button
                    onClick={() => scrollToForm("ausbildung")}
                    className="hidden sm:flex shrink-0 items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-bold hover:shadow-[0_0_20px_rgba(0,156,223,0.35)] hover:-translate-y-0.5 transition-all"
                  >
                    Jetzt bewerben <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-base font-semibold text-foreground flex items-center gap-2 mb-4">
                      <UserPlus className="w-5 h-5 text-primary" /> Das bringst du mit:
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Hauptschulabschluss oder Realschulabschluss",
                        "Interesse an Elektrotechnik und Handwerk",
                        "Zuverlässigkeit, Teamgeist und Lernbereitschaft",
                        "Handwerkliches Geschick und technisches Verständnis",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground text-sm">
                          <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-foreground flex items-center gap-2 mb-4">
                      <Briefcase className="w-5 h-5 text-primary" /> Was dich erwartet:
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "3,5-jährige Ausbildung im Betrieb und Berufsschule",
                        "Elektroinstallation in Neubau und Altbau",
                        "Wallbox, PV-Anlagen und Smart-Home-Technik",
                        "Persönliche Betreuung durch erfahrene Kollegen",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Rechte Info-Spalte */}
              <div className="lg:w-64 shrink-0 flex flex-col gap-4">
                {[
                  { label: "Dauer", value: "3,5 Jahre" },
                  { label: "Ausbildungsstart", value: "August / September" },
                  { label: "Berufsschule", value: "Dortmund" },
                  { label: "Übernahmechance", value: "Sehr gut" },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-background border border-border rounded-2xl px-5 py-4">
                    <div className="text-xs text-muted-foreground mb-0.5">{label}</div>
                    <div className="font-heading font-bold text-foreground">{value}</div>
                  </div>
                ))}
                <button
                  onClick={() => scrollToForm("ausbildung")}
                  className="sm:hidden mt-2 w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-full text-sm font-bold shadow-lg"
                >
                  Jetzt bewerben <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </FadeIn>

        </div>
      </section>

      {/* APPLICATION FORM */}
      <section id="bewerbungsformular" className="py-24 bg-card/30 relative">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Kurzbewerbung in 60 Sekunden</h2>
              <p className="text-muted-foreground text-lg">Kein Anschreiben nötig. Einfach ausfüllen, wir melden uns.</p>
            </div>

            {formStatus === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-primary/10 border border-primary/30 p-12 rounded-3xl text-center"
              >
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-2">Vielen Dank für deine Bewerbung!</h3>
                <p className="text-muted-foreground">Wir haben deine Nachricht erhalten und melden uns zeitnah bei dir für ein Kennenlerngespräch.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-background border border-border p-6 md:p-10 rounded-3xl shadow-xl space-y-6">
                
                <div className="space-y-2">
                  <label htmlFor="job" className="text-sm font-medium text-foreground">Stellenangebot</label>
                  <select 
                    id="job" 
                    required
                    defaultValue=""
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all appearance-none"
                  >
                    <option value="" disabled>Bitte wählen...</option>
                    <option value="techniker">Elektrotechniker / -Installateur (m/w/d)</option>
                    <option value="helfer">Elektrohelfer / Quereinsteiger (m/w/d)</option>
                    <option value="ausbildung">Ausbildung: Elektroniker für Energie- und Gebäudetechnik (m/w/d)</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      placeholder="Max Mustermann"
                      className="w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-foreground">Telefonnummer</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      placeholder="0123 456789"
                      className="w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">E-Mail</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    placeholder="mail@beispiel.de"
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">Nachricht (Optional)</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    placeholder="Ein paar Worte zu deiner Person oder Erfahrung..."
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                  ></textarea>
                </div>

                <div className="space-y-2">
                  <label htmlFor="cv" className="text-sm font-medium text-foreground">Lebenslauf hochladen (Optional)</label>
                  <input 
                    type="file" 
                    id="cv" 
                    accept=".pdf,.doc,.docx"
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                  />
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full bg-primary text-primary-foreground font-bold text-lg py-4 rounded-xl shadow-[0_0_20px_rgba(0,156,223,0.2)] hover:shadow-[0_0_30px_rgba(0,156,223,0.4)] hover:-translate-y-1 transition-all duration-300"
                  >
                    Bewerbung senden
                  </button>
                  <p className="text-center text-sm text-muted-foreground mt-4">
                    Oder ruf uns einfach an: <a href="tel:023048499" className="text-primary hover:underline">02304 / 8499</a>
                  </p>
                </div>
              </form>
            )}
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
