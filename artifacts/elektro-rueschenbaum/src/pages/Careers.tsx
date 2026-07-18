import { useState } from "react";
import { FadeIn } from "@/components/ui/animations";
import { Phone, CheckCircle, Briefcase, Zap, UserPlus } from "lucide-react";
import { motion } from "framer-motion";

export function Careers() {
  const [formStatus, setFormStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("success");
    // Only simulating form state
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* HEADER */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 border-b border-border bg-card/30 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium mb-6">
              Jobs
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground leading-[1.1] mb-6 max-w-3xl">
              Der Weg zu Uns.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mb-8">
              Schreib uns kurz für welchen Job du dich interessierst oder ruf einfach durch und verabrede ein Kennenlerngespräch mit Herrn Giesenkirchen. Wir freuen uns auf deine Bewerbung!
            </p>
            <a href="tel:023048499" className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:-translate-y-1 transition-all duration-300">
              <Phone className="w-5 h-5" />
              Jetzt anrufen
            </a>
          </FadeIn>
        </div>
      </section>

      {/* JOBS SECTION */}
      <section className="py-20 bg-background relative border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Job 1 */}
            <FadeIn delay={0.1}>
              <div className="bg-card border border-border p-8 md:p-10 rounded-3xl h-full flex flex-col relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
                
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                    <Zap className="w-7 h-7" />
                  </div>
                  <h2 className="text-2xl font-heading font-bold">Elektrotechniker / -Installateur (m/w/d)</h2>
                </div>

                <div className="space-y-8 flex-1">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
                      <UserPlus className="w-5 h-5 text-primary" /> Das bringst du mit:
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Abgeschlossene Ausbildung als Elektrotechniker oder Elektroinstallateur",
                        "Teamfähige u. dynamische Person für wechselnde Baustellen",
                        "Belastbarkeit und Ehrgeiz"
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
                        "Betreuung von Baustellen (privat, öffentlich, gewerblich, industriell)",
                        "Selbständiges Arbeiten & Organisation",
                        "Kundenbetreuung"
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-background/50 border border-border p-6 rounded-2xl">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Dein Benefit:</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
                      <li>• Attraktives Arbeitsumfeld</li>
                      <li>• Übertarifliche Entlohnung</li>
                      <li>• Ein freundliches Team</li>
                      <li>• Urlaubs- und Weihnachtsgeld</li>
                      <li>• Überstundenzuschläge</li>
                      <li>• Firmenfahrzeug</li>
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Job 2 */}
            <FadeIn delay={0.2}>
              <div className="bg-card border border-border p-8 md:p-10 rounded-3xl h-full flex flex-col relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
                
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                    <UserPlus className="w-7 h-7" />
                  </div>
                  <h2 className="text-2xl font-heading font-bold">Elektrohelfer / Quereinsteiger (m/w/d)</h2>
                </div>

                <div className="space-y-8 flex-1">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
                      <UserPlus className="w-5 h-5 text-primary" /> Das bringst du mit:
                    </h3>
                    <ul className="space-y-3">
                      {[
                        "Handwerkliches Geschick und technisches Interesse",
                        "Zuverlässigkeit und Motivation Neues zu lernen",
                        "Teamfähigkeit und Einsatzbereitschaft"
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
                        "Materialtransport und Werkzeugpflege"
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-background/50 border border-border p-6 rounded-2xl mt-auto">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Dein Benefit:</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
                      <li>• Attraktives Arbeitsumfeld</li>
                      <li>• Gute Perspektiven & Einarbeitung</li>
                      <li>• Ein freundliches Team</li>
                      <li>• Urlaubs- und Weihnachtsgeld</li>
                      <li>• Überstundenzuschläge</li>
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section className="py-24 bg-card/30 relative">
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
                <h3 className="text-2xl font-heading font-bold text-foreground mb-2">Vielen Dank für dein Interesse!</h3>
                <p className="text-muted-foreground">Wir haben deine Nachricht erhalten und melden uns zeitnah bei dir für ein Kennenlerngespräch.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-background border border-border p-6 md:p-10 rounded-3xl shadow-xl space-y-6">
                
                <div className="space-y-2">
                  <label htmlFor="job" className="text-sm font-medium text-foreground">Stellenangebot</label>
                  <select 
                    id="job" 
                    required
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all appearance-none"
                  >
                    <option value="" disabled selected>Bitte wählen...</option>
                    <option value="techniker">Elektrotechniker / -Installateur (m/w/d)</option>
                    <option value="helfer">Elektrohelfer / Quereinsteiger (m/w/d)</option>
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

                <button 
                  type="submit"
                  className="w-full bg-primary text-primary-foreground font-bold text-lg py-4 rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:-translate-y-1 transition-all duration-300"
                >
                  Bewerbung senden
                </button>
              </form>
            )}
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
