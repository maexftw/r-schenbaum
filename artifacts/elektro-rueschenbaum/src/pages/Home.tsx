import { Link } from "wouter";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animations";
import { Hero3DCard } from "@/components/ui/hero-card";
import { ReviewCard, reviews } from "@/components/ui/review-card";
import { Phone, ArrowRight, Zap, ShieldCheck, Wrench } from "lucide-react";

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden">
        {/* Background Grid & Glows */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="flex flex-col gap-8">
              <FadeIn delay={0.1}>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium mb-2 w-fit">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Über 50 Jahre Erfahrung
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-foreground leading-[1.1]">
                  Elektrotechnik <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                    Rüschenbaum
                  </span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.2}>
                <h2 className="text-xl md:text-2xl font-heading font-medium text-muted-foreground">
                  Ihr erfahrener Elektriker aus Dortmund
                </h2>
                <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
                  Herzlich Willkommen bei Elektrotechnik Rüschenbaum, Ihr kompetenter Elektriker in Dortmund.
                  Wir sind Ihr technisch versierter Ansprechpartner mit über 50 Jahren Erfahrung, wenn es um die Planung und Umsetzung der Elektrik im Raum Dortmund geht.
                </p>
                <p className="mt-4 text-base text-muted-foreground leading-relaxed max-w-xl">
                  Und wir wachsen stetig weiter! Solltest du also auf der Suche nach einer neuen beruflichen Herausforderung sein, bewirb dich in 60 Sekunden bei uns!
                </p>
              </FadeIn>

              <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4 mt-4">
                <Link href="/ueber-uns" className="group flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:-translate-y-1 transition-all duration-300">
                  Mehr über uns
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/karriere" className="group flex items-center justify-center gap-2 bg-card text-foreground border border-border px-8 py-4 rounded-full font-bold hover:bg-card/80 hover:border-primary/50 transition-all duration-300">
                  Karriere
                </Link>
              </FadeIn>

              <FadeIn delay={0.4} className="mt-4 flex items-center gap-4 p-4 rounded-2xl bg-card/50 border border-border w-fit backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Unverbindliche Beratung</p>
                  <a href="tel:023048499" className="text-xl font-heading font-bold text-foreground hover:text-primary transition-colors">
                    02304 / 8499
                  </a>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.3} direction="left" className="relative">
              <Hero3DCard />
            </FadeIn>

          </div>
        </div>
      </section>

      {/* QUICK FEATURES SECTION */}
      <section className="py-20 bg-background relative border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(245,158,11,0.1)]">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-3">Zertifizierte Qualität</h3>
              <p className="text-muted-foreground">Fachgerechte Ausführung aller Arbeiten nach den neuesten VDE-Standards.</p>
            </StaggerItem>
            
            <StaggerItem className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(245,158,11,0.1)]">
                <Wrench className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-3">50+ Jahre Erfahrung</h3>
              <p className="text-muted-foreground">Ein Familienunternehmen, das Dortmund und Umgebung seit Generationen elektrisiert.</p>
            </StaggerItem>

            <StaggerItem className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(245,158,11,0.1)]">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-3">Schnell vor Ort</h3>
              <p className="text-muted-foreground">Zuverlässig, pünktlich und auch in dringenden Fällen schnell bei Ihnen.</p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="py-24 bg-card/30 relative border-t border-border overflow-hidden">
        {/* Background visual */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-primary/5 blur-[100px] pointer-events-none rounded-full" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Das sagen unsere Kunden</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Zufriedene Kunden sind der beste Beweis für gute Arbeit. Lesen Sie, was andere über uns sagen.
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
