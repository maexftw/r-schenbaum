import { Link } from "wouter";
import { FadeIn, StaggerContainer, StaggerItem, StatCounter } from "@/components/ui/animations";
import { ReviewCard, reviews } from "@/components/ui/review-card";
import { ArrowRight } from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { getBreadcrumbSchema } from "@/lib/seo-schemas";

export function About() {
  return (
    <div className="flex flex-col min-h-screen">
      <SeoHead
        title="Über uns & Meister-Team | Elektrotechnik Rüschenbaum Schwerte & Dortmund"
        description="Über 50 Jahre Erfahrung im Elektrohandwerk: Lernen Sie das Team und die Meisterqualität von Elektrotechnik Rüschenbaum in Schwerte & Dortmund kennen."
        canonicalPath="/ueber-uns"
        schema={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Über uns", url: "/ueber-uns" }
        ])}
      />

      {/* HEADER */}
      <section className="relative pt-24 pb-10 md:pt-32 md:pb-20 border-b border-border bg-card/30 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium mb-5">
              Über uns
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground leading-[1.1] mb-4 max-w-3xl">
              Ihr erfahrener Elektriker aus Dortmund
            </h1>
            <p className="text-base md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Herzlich Willkommen bei Elektrotechnik Rüschenbaum — Ihr technisch versierter Ansprechpartner mit über 50 Jahren Erfahrung im Raum Dortmund.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-8 md:py-14 bg-background relative border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-3 gap-3 md:gap-10">
            <StatCounter value={50} suffix="+" label="Jahre Erfahrung" delay={0.1} />
            <StatCounter value={13} label="Leistungen" delay={0.3} />
            <FadeIn delay={0.5} className="flex flex-col items-center justify-center text-center p-3 md:p-6 rounded-2xl border border-border bg-card">
              <div className="inline-flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1 md:py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-bold mb-2">
                ✓ Meisterbetrieb
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed hidden sm:block">Geprüfte Qualität nach<br />Handwerksordnung</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* STORY / CONTENT SECTION */}
      <section className="py-12 md:py-24 bg-card/30 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <FadeIn direction="right">
              <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-xl bg-slate-100">
                <img
                  src="/img-team-group.jpg?v=e362bf5f04f6"
                  alt="Das Team von Elektrotechnik Rüschenbaum"
                  className="w-full object-contain"
                />
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs md:text-sm font-semibold">
                  Das Team — Dortmund
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.2} className="flex flex-col gap-5">
              <h2 className="text-2xl md:text-4xl font-heading font-bold">Tradition trifft auf modernste Technik</h2>
              <div className="space-y-3 text-muted-foreground text-base md:text-lg leading-relaxed">
                <p>
                  Als Familienunternehmen in Dortmund verwurzelt, stehen wir für Handwerksqualität, die Generationen überdauert. Elektrotechnik ist für uns nicht nur Strom — es ist Sicherheit, Komfort und Lebensqualität.
                </p>
                <p>
                  Von der klassischen Altbausanierung bis zum komplexen Smart Home System: Wir bringen das Wissen aus Jahrzehnten mit und kombinieren es mit den Innovationen von morgen.
                </p>
                <p>
                  Unser Team besteht aus Meistern, Technikern und hochmotivierten Auszubildenden. Gemeinsam sorgen wir dafür, dass bei Ihnen das Licht nicht ausgeht.
                </p>
              </div>
              <div className="mt-2">
                <Link href="/leistungen" className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 md:px-8 md:py-4 rounded-full font-bold shadow-[0_0_20px_rgba(0,156,223,0.3)] hover:shadow-[0_0_30px_rgba(0,156,223,0.5)] transition-all text-sm md:text-base">
                  Unsere Leistungen
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="py-12 md:py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="mb-8 md:mb-12">
            <p className="text-primary font-semibold text-xs uppercase tracking-widest mb-2">Ihre Ansprechpartner</p>
            <h2 className="text-2xl md:text-4xl font-heading font-bold">Das Team hinter Rüschenbaum</h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-2xl">
            {/* Michael Giesenkirchen */}
            <FadeIn delay={0.1}>
              <div className="bg-card border border-border rounded-2xl md:rounded-3xl overflow-hidden hover:border-primary/30 hover:shadow-[0_8px_32px_rgba(0,156,223,0.08)] transition-all duration-300">
                <div className="h-52 md:h-64 overflow-hidden">
                  <img src="/img-team-michael.webp" alt="Michael Giesenkirchen" className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-4 md:p-6">
                  <h3 className="text-lg md:text-xl font-heading font-bold text-foreground mb-1">Michael Giesenkirchen</h3>
                  <p className="text-primary text-xs md:text-sm font-semibold mb-2">Inhaber · Geschäftsführer · Meister</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Elektrotechnikermeister und persönlicher Ansprechpartner für alle technischen Fragen rund um Ihr Projekt.
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Frau Voß */}
            <FadeIn delay={0.2}>
              <div className="bg-card border border-border rounded-2xl md:rounded-3xl overflow-hidden hover:border-primary/30 hover:shadow-[0_8px_32px_rgba(0,156,223,0.08)] transition-all duration-300">
                <div className="h-52 md:h-64 overflow-hidden">
                  <img src="/img-team-voss.webp" alt="Frau Voß" className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-4 md:p-6">
                  <h3 className="text-lg md:text-xl font-heading font-bold text-foreground mb-1">Frau Voß</h3>
                  <p className="text-primary text-xs md:text-sm font-semibold mb-2">Ansprechpartnerin im Büro</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Erste Anlaufstelle für Termine, Angebote und organisatorische Anliegen. Freundlich, zuverlässig und immer erreichbar.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="py-12 md:py-20 bg-background relative border-t border-border overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeIn className="mb-8 md:mb-12">
            <h2 className="text-2xl md:text-5xl font-heading font-bold mb-2 md:mb-4">Kundenstimmen</h2>
            <p className="text-muted-foreground md:text-lg max-w-2xl">
              Das Vertrauen unserer Kunden ist unser größtes Kapital.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {reviews.map((review, i) => (
              <ReviewCard key={i} review={review} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
