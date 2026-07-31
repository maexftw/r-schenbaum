import { FadeIn } from "@/components/ui/animations";

export function Legal() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HEADER */}
      <section className="relative pt-24 pb-16 border-b border-border bg-card/30">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-foreground mb-6">
              Impressum
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn delay={0.1}>
            <div className="prose prose-invert prose-lg max-w-3xl">
              <h2>Angaben gemäß § 5 TMG</h2>
              <p>
                <strong>Elektrotechnik Rüschenbaum</strong><br />
                Registrierter Firmensitz:<br />
                Kreistr. 39<br />
                44267 Dortmund
              </p>

              <p>
                <strong>Vertreten durch:</strong><br />
                Michael Giesenkirchen
              </p>

              <h2>Kontakt</h2>
              <p>
                Telefon: <a href="tel:023048499" className="text-primary hover:underline">02304 / 8499</a><br />
                E-Mail: <a href="mailto:m.giesenkirchen@elektro-rueschenbaum.de" className="text-primary hover:underline">m.giesenkirchen@elektro-rueschenbaum.de</a>
              </p>

              <h2>Umsatzsteuer-ID</h2>
              <p>
                Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
                DE815302147
              </p>

              <h2>Haftung für Inhalte</h2>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
              <p>
                Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
              </p>

              <h2>Haftung für Links</h2>
              <p>
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
              </p>
              <p>
                Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung unzumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
              </p>

              <h2>Erklärung zur Barrierefreiheit (BFSG & WCAG 2.1 AA)</h2>
              <p>
                Elektrotechnik Rüschenbaum ist bestrebt, diesen Webauftritt im Einklang mit dem Barrierefreiheitsstärkungsgesetz (BFSG) sowie den Web Content Accessibility Guidelines (WCAG 2.1 Level AA) barrierefrei zugänglich zu machen. Die Website ist für Tastaturnavigation, hohe Kontraste und moderne Screenreader optimiert. Sollten Sie dennoch Barrieren feststellen, kontaktieren Sie uns bitte per E-Mail unter <a href="mailto:m.giesenkirchen@elektro-rueschenbaum.de" className="text-primary hover:underline">m.giesenkirchen@elektro-rueschenbaum.de</a>.
              </p>

              <h2>Datenschutz & Cookies (§ 25 TDDDG / DSGVO)</h2>
              <p>
                Diese Website wird als rein funktionale, statische Webanwendung betrieben. Wir setzen <strong>keine Tracking-Cookies, Analysedienste (wie Google Analytics) oder Marketing-Pixel Dritter</strong> ein. Aus diesem Grund ist gemäß § 25 Abs. 2 TDDDG kein störendes Cookie-Einwilligungs-Banner erforderlich.
              </p>

              <h2>Urheberrecht</h2>
              <p>
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.
              </p>
              <p>
                Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
