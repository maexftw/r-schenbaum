import { useState } from "react";
import { Link, useParams } from "wouter";
import { CheckCircle2, Phone, ChevronDown, ArrowRight, ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/ui/animations";
import { privateServices } from "@/data/privateServices";
import { commercialServices } from "@/data/commercialServices";
import type { ServiceEntry } from "@/data/privateServices";
import { SeoHead } from "@/components/seo/SeoHead";
import { getServiceSchema, getFaqSchema, getBreadcrumbSchema } from "@/lib/seo-schemas";

interface ServiceDetailProps {
  services: ServiceEntry[];
  basePath: string;
}

function ServiceDetail({ services, basePath }: ServiceDetailProps) {
  const params = useParams<{ service: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const service = services.find((s) => s.id === params.service);

  if (!service) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <SeoHead
          title="Leistung nicht gefunden | Elektrotechnik Rüschenbaum"
          description="Die angeforderte Leistungsseite konnte nicht gefunden werden."
          robots="noindex, follow"
        />
        <h1 className="text-4xl font-heading font-bold mb-4">Leistung nicht gefunden</h1>
        <p className="text-muted-foreground mb-8">Diese Seite existiert nicht oder wurde verschoben.</p>
        <Link href={basePath} className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold">
          Zurück zur Übersicht
        </Link>
      </div>
    );
  }

  const otherServices = services.filter((s) => s.id !== service.id).slice(0, 5);
  const currentPath = `${basePath}/${service.id}`;
  const categoryName = basePath.includes("privatkunden") ? "Privatkunden" : "Gewerbe & Industrie";

  const schemas = [
    getServiceSchema(service.title, service.description, currentPath),
    getFaqSchema(service.faq),
    getBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Leistungen", url: "/leistungen" },
      { name: categoryName, url: basePath },
      { name: service.title, url: currentPath }
    ])
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SeoHead
        title={`${service.title} Schwerte & Dortmund | Elektrotechnik Rüschenbaum`}
        description={service.description.length > 155 ? `${service.description.slice(0, 152)}...` : service.description}
        canonicalPath={currentPath}
        ogImage={service.heroImg}
        schema={schemas}
      />

      {/* HERO */}
      <section
        className="relative flex items-end justify-start overflow-hidden"
        style={{ minHeight: "60vh" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${service.heroImg}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-900/20" />

        <div className="relative z-10 container mx-auto px-4 md:px-6 pb-16 pt-36">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm text-slate-400 mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/leistungen" className="hover:text-primary transition-colors">Leistungen</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href={basePath} className="hover:text-primary transition-colors">
              {basePath.includes("privatkunden") ? "Privatkunden" : "Gewerbe & Industrie"}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white/80 font-medium">{service.title}</span>
          </nav>

          <FadeIn>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white leading-tight mb-4 max-w-3xl">
              {service.title}
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl">{service.tagline}</p>
          </FadeIn>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-16">
              {/* Description + Benefits */}
              <FadeIn>
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Leistungsübersicht</h2>
                {service.note && (
                  <div className="flex items-start gap-3 bg-primary/8 border border-primary/25 rounded-2xl px-5 py-4 mb-8">
                    <span className="text-primary mt-0.5 shrink-0 text-lg">ℹ</span>
                    <p className="text-primary font-semibold text-sm leading-relaxed">{service.note}</p>
                  </div>
                )}
                <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                  {service.description}
                </p>
                <ul className="space-y-4">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3 text-foreground font-medium">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </FadeIn>

              {/* Detail Cards */}
              <FadeIn delay={0.1}>
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-8">Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {service.details.map((detail, i) => (
                    <div
                      key={i}
                      className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 hover:shadow-[0_0_20px_rgba(0,156,223,0.08)] transition-all duration-300"
                    >
                      <h3 className="font-heading font-bold text-lg text-primary mb-3">{detail.heading}</h3>
                      <p className="text-muted-foreground leading-relaxed text-sm">{detail.text}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>

              {/* FAQ */}
              <FadeIn delay={0.15}>
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-8">Häufige Fragen</h2>
                <div className="space-y-3">
                  {service.faq.map((item, i) => (
                    <div
                      key={i}
                      className="bg-card border border-border rounded-2xl overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-card/80 transition-colors"
                      >
                        <span className="font-heading font-semibold text-foreground">{item.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                            openFaq === i ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {openFaq === i && (
                        <div className="px-6 pb-5 text-muted-foreground leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                {/* Contact Card */}
                <div className="bg-card border border-border rounded-2xl p-8">
                  <h3 className="font-heading font-bold text-xl mb-6 text-foreground">Jetzt anfragen</h3>

                  <a
                    href="tel:023048499"
                    className="flex items-center gap-3 text-primary hover:text-primary/80 transition-colors mb-4"
                  >
                    <Phone className="w-5 h-5 shrink-0" />
                    <span className="text-2xl font-heading font-bold tracking-tight">02304 / 8499</span>
                  </a>

                  <a
                    href="mailto:info@elektrotechnik-rueschenbaum.de"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors break-all block mb-5"
                  >
                    info@elektrotechnik-rueschenbaum.de
                  </a>

                  <p className="text-sm text-muted-foreground mb-6">
                    Wir melden uns innerhalb von 24h.
                  </p>

                  <div className="border-t border-border pt-6">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                      Weitere Leistungen
                    </p>
                    <ul className="space-y-2">
                      {otherServices.map((s) => (
                        <li key={s.id}>
                          <Link
                            href={`${basePath}/${s.id}`}
                            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                          >
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={basePath}
                      className="inline-flex items-center gap-1.5 text-sm text-primary font-medium mt-4 hover:underline"
                    >
                      Alle Leistungen <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="bg-card border-t border-border py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Noch Fragen zu {service.title}?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Rufen Sie uns an oder schreiben Sie uns — wir antworten innerhalb von 24 Stunden.
            </p>
            <a
              href="tel:023048499"
              className="inline-flex items-center gap-3 bg-primary text-white px-10 py-5 rounded-full text-xl font-bold hover:shadow-[0_0_30px_rgba(0,156,223,0.4)] hover:-translate-y-0.5 transition-all shadow-[0_0_20px_rgba(0,156,223,0.25)]"
            >
              <Phone className="w-6 h-6" />
              02304 / 8499 anrufen
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

export function ServiceDetailPrivate() {
  return <ServiceDetail services={privateServices} basePath="/leistungen/privatkunden" />;
}

export function ServiceDetailCommercial() {
  return <ServiceDetail services={commercialServices} basePath="/leistungen/gewerbe" />;
}
