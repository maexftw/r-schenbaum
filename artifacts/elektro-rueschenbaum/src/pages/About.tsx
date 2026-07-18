import { Link } from "wouter";
import { FadeIn, StaggerContainer, StaggerItem, StatCounter } from "@/components/ui/animations";
import { ReviewCard, reviews } from "@/components/ui/review-card";
import { ArrowRight, Phone } from "lucide-react";

export function About() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HEADER */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 border-b border-border bg-card/30 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium mb-6">
              Über uns
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground leading-[1.1] mb-6 max-w-3xl">
              Ihr erfahrener Elektriker aus Dortmund
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
              Herzlich Willkommen bei Elektrotechnik Rüschenbaum, Ihr kompetenter Elektriker in Dortmund.
              Wir sind Ihr technisch versierter Ansprechpartner mit über 50 Jahren Erfahrung, wenn es um die Planung und Umsetzung der Elektrik im Raum Dortmund geht.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-20 bg-background relative border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
            <StatCounter value={50} suffix="+" label="Jahre Erfahrung" delay={0.1} />
            <StatCounter value={13} label="Leistungen im Angebot" delay={0.3} />
            <FadeIn delay={0.5} className="flex flex-col items-center justify-center text-center p-6 rounded-2xl border border-border bg-card">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-3">
                ✓ Meisterbetrieb
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">Geprüfte Qualität nach<br />Handwerksordnung</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* STORY / CONTENT SECTION */}
      <section className="py-24 bg-card/30 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/img-ueber-uns.jpg"
                  alt="Elektrotechnik Rüschenbaum — Über uns"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
                <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-sm font-semibold">
                  Familienunternehmen seit 1974
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.2} className="flex flex-col gap-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold">Tradition trifft auf modernste Technik</h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Als Familienunternehmen in Dortmund verwurzelt, stehen wir für Handwerksqualität, die Generationen überdauert. Wir verstehen, dass Elektrotechnik nicht nur Strom ist – es ist Sicherheit, Komfort und Lebensqualität.
                </p>
                <p>
                  Von der klassischen Altbausanierung bis zum komplexen Smart Home System: Wir bringen das Wissen aus Jahrzehnten mit und kombinieren es mit den Innovationen von morgen. 
                </p>
                <p>
                  Unser Team besteht aus Meistern, Technikern und hochmotivierten Auszubildenden. Gemeinsam sorgen wir dafür, dass bei Ihnen das Licht nicht ausgeht.
                </p>
              </div>
              
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <Link href="/leistungen" className="group flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(0,156,223,0.3)] hover:shadow-[0_0_30px_rgba(0,156,223,0.5)] transition-all">
                  Unsere Leistungen
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="mb-14">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Ihre Ansprechpartner</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold">Das Team hinter Rüschenbaum</h2>
          </FadeIn>

          {/* Gruppenfoto */}
          <FadeIn className="mb-12">
            <div className="relative rounded-3xl overflow-hidden shadow-xl max-w-3xl">
              <img
                src="/img-team-group.jpg"
                alt="Das Team von Elektrotechnik Rüschenbaum"
                className="w-full h-72 object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
              <div className="absolute bottom-5 left-5 text-white text-sm font-semibold bg-white/15 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
                Das Team — Dortmund
              </div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
            {/* Michael Giesenkirchen */}
            <FadeIn delay={0.1}>
              <div className="bg-card border border-border rounded-3xl overflow-hidden group hover:border-primary/30 hover:shadow-[0_8px_32px_rgba(0,156,223,0.08)] transition-all duration-300">
                <div className="h-64 overflow-hidden">
                  <img src="/img-team-michael.webp" alt="Michael Giesenkirchen" className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold text-foreground mb-1">Michael Giesenkirchen</h3>
                  <p className="text-primary text-sm font-semibold mb-3">Inhaber · Geschäftsführer · Meister</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Elektrotechnikermeister mit über 25 Jahren Erfahrung. Ihr persönlicher Ansprechpartner für alle technischen Fragen rund um Ihr Projekt.
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Frau Voß */}
            <FadeIn delay={0.2}>
              <div className="bg-card border border-border rounded-3xl overflow-hidden group hover:border-primary/30 hover:shadow-[0_8px_32px_rgba(0,156,223,0.08)] transition-all duration-300">
                <div className="h-64 overflow-hidden">
                  <img src="/img-team-voss.webp" alt="Frau Voß" className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold text-foreground mb-1">Frau Voß</h3>
                  <p className="text-primary text-sm font-semibold mb-3">Ansprechpartnerin im Büro</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Erste Anlaufstelle für Terminvereinbarungen, Angebote und alle organisatorischen Anliegen. Freundlich, zuverlässig und immer erreichbar.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="py-24 bg-background relative border-t border-border overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeIn className="mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Kundenstimmen</h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Das Vertrauen unserer Kunden ist unser größtes Kapital.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <ReviewCard key={i} review={review} index={i} />
            ))}
          </div>
        </div>
      </section>
      
    </div>
  );
}
