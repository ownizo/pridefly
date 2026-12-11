import type { LegalPages } from '../types';
import { OPERATOR as O, PARTNER as P, HOSTING, MAIL } from './data';

const updated = 'Zuletzt aktualisiert: 11. Dezember 2026.';
const hs = `**${P.legalName}** („${P.name}“), ${P.registry}, Sitz: ${P.address}, Frankreich, ein bei ORIAS unter Nr. ${P.orias} registrierter Versicherungsvermittler (Makler) (überprüfbar unter [orias.fr](${P.oriasUrl})) unter Aufsicht der französischen Aufsichtsbehörde ACPR (Autorité de contrôle prudentiel et de résolution)`;

const pages: LegalPages = {
    legal: {
        title: 'Impressum', metaTitle: 'Impressum | PrideFly', updated,
        description: 'Impressum von pridefly.com: Betreiber, Rolle von PrideFly als Marketing- und Werbeplattform und Angaben zu HelloSafe, dem Versicherungsvermittler.',
        blocks: [
            { h: 'Betreiber', p: [`Die Website pridefly.com („PrideFly“) wird betrieben von der **${O.legalName}**, Sitz: ${O.address}, Portugal, portugiesische Steuer- und Unternehmensnummer (NIPC) ${O.nipc}. Kontakt: ${MAIL}.`] },
            { h: 'Was PrideFly ist', p: [
                'PrideFly ist eine Marke und eine **Marketing- und Werbeplattform** rund um Reiseversicherungen für LGBTQ+ Reisende. Wir veröffentlichen Ratgeber und zeigen auf der Website den Reiseversicherungsvergleich unseres Partners HelloSafe.',
                `**Die ${O.legalName} betreibt mit PrideFly eine Marketing- und Werbeplattform rund um Reiseversicherungen. Die Versicherungen und die Vergleichsplattform stammen von HelloSafe, dem Versicherungsvermittler. HelloSafe und die Versicherer verantworten die auf der Website gezeigten Versicherungsprodukte, den Abschluss, die Zahlung und die Schadenfälle.**`
            ] },
            { h: 'Versicherungsvermittler: HelloSafe', p: [
                `Die auf der Website gezeigten Policen verkauft die ${hs}.`,
                'Vergleich, Abschluss und Zahlung erfolgen auf der Plattform von HelloSafe. Der Versicherungsvertrag kommt zwischen dem Kunden und dem im Angebot genannten Versicherer zustande, vermittelt durch HelloSafe. Fragen zu einem Kauf, einer Police oder einem Schadenfall richten Sie bitte an HelloSafe oder den Versicherer.'
            ] },
            { h: 'Hosting', p: [`Die Website wird gehostet von ${HOSTING}, USA ([netlify.com](https://www.netlify.com)).`] },
            { h: 'Inhalte dieser Website', p: ['Unsere Ratgeber dienen der allgemeinen Information. Für Rechts-, Medizin- oder Versicherungsberatung wenden Sie sich an qualifizierte Fachleute. Gesetze, Einreisebestimmungen und Vertragsbedingungen ändern sich: Prüfen Sie vor der Reise oder dem Abschluss immer offizielle Quellen und die Vertragsunterlagen. Für die Inhalte verlinkter externer Websites sind ausschließlich deren Betreiber verantwortlich.'] },
            { h: 'Urheberrecht', p: [`Texte, Marke, Logo und Design von PrideFly gehören der ${O.legalName}. Die Marken von HelloSafe und der Versicherer gehören ihren jeweiligen Inhabern.`] },
            { h: 'Streitbeilegung', p: ['Verbraucher können eine Stelle zur alternativen Streitbeilegung anrufen, etwa das Schiedszentrum für Verbraucherstreitigkeiten Lissabon ([centroarbitragemlisboa.pt](https://www.centroarbitragemlisboa.pt)) oder das CNIACC ([cniacc.pt](https://www.cniacc.pt)). Mehr dazu in unseren [AGB](page:terms).'] }
        ]
    },
    privacy: {
        title: 'Datenschutzerklärung', metaTitle: 'Datenschutzerklärung | PrideFly', updated,
        description: 'Wie pridefly.com personenbezogene Daten verarbeitet, was der auf der Website eingebettete HelloSafe-Vergleich tut und welche Rechte Sie haben.',
        blocks: [
            { h: '1. Verantwortlicher', p: [
                `Verantwortlicher für die auf pridefly.com erhobenen Daten ist die **${O.legalName}**, ${O.address}, Portugal, NIPC ${O.nipc}. Kontakt für Datenschutzfragen: ${MAIL}.`,
                `PrideFly ist eine Marketing- und Werbeplattform rund um Reiseversicherungen. **Versicherungen verkauft HelloSafe, und Versicherungsverträge kommen zwischen Kundin oder Kunde und Versicherer zustande.** Vergleich, Abschluss, Zahlung und Verwaltung der Versicherungen übernimmt die ${P.legalName} („${P.name}“), der Versicherungsvermittler, die die Daten, die Sie ihr geben, als eigenständig Verantwortliche nach ihrer eigenen Datenschutzerklärung verarbeitet.`
            ] },
            { h: '2. Der HelloSafe-Vergleich', p: [
                'Die Seite [Vergleich](page:compare) zeigt den Vergleich von HelloSafe in einem Rahmen (iframe), der direkt von hellosafe.com geladen wird. Die Angaben, die Sie im Vergleich machen (Wohnsitzland, Reiseziel, Daten, Alter und Optionen sowie bei einem Abschluss Identität, Kontaktdaten, Zahlungsdaten und gegebenenfalls Gesundheitsdaten), gehen direkt an HelloSafe. **Diese Daten erhält und speichert ausschließlich HelloSafe.**',
                'Beim Laden des Rahmens verbindet sich Ihr Browser mit den Servern von HelloSafe, die Ihre IP-Adresse und technische Browserdaten erhalten und die für Vergleich und Abschluss nötigen Cookies oder den lokalen Speicher nutzen können, gemäß der Datenschutzerklärung und der Cookie-Richtlinie von HelloSafe.',
                'Die Adresse des Rahmens enthält unsere Partnerkennung, damit HelloSafe über die Website getätigte Abschlüsse PrideFly zuordnen kann. HelloSafe kann uns über diese Abschlüsse und Stornierungen informieren (Abschlusskennung, Versicherer, Beträge und Status), damit unsere Provision bezahlt wird, ohne personenbezogene Daten der Reisenden.',
                "Dieser Punkt betrifft den Vergleich auf der Website. Wenn Sie PrideFly über einen KI-Assistenten nutzen, laufen die Reisedaten auf dem Weg zu HelloSafe über unseren Server, wie in Punkt 3 beschrieben."
            ] },
            { h: "3. Der PrideFly-Connector für KI-Assistenten (ChatGPT, Claude)", p: [
                "PrideFly bietet einen Connector (einen MCP-Server unter pridefly.com/mcp) an, mit dem KI-Assistenten wie ChatGPT und Claude Reiseversicherungsangebote von HelloSafe vergleichen und die PrideFly-Ratgeber lesen können. Wenn Sie einen Assistenten nach Angeboten fragen, sendet er an unseren Server nur die für das Angebot nötigen Reisedaten: Reiseart, Hin- und Rückreisedatum, Wohnsitzland (und gegebenenfalls US-Bundesstaat), Zielländer, Alter der Reisenden sowie optional Reisepreis, Buchungsdatum und Währung und die Optionen Reiserücktritt und Risikosportarten. Der Connector fragt weder nach Namen noch nach Kontakt-, Gesundheits- oder Zahlungsdaten.",
                "Unser Server verwendet diese Daten nur, um die Angebote von HelloSafe über deren API abzurufen und, wenn Sie ein Angebot wählen, den HelloSafe-Kauflink zu erstellen. Er gibt dem Assistenten die Angebote (Preise, Leistungen, Selbstbehalte und Vertragsunterlagen), die Referenz der HelloSafe-Angebotssitzung und die für das Angebot verwendeten Reisedaten zurück, die der Assistent für den Kauflink benötigt. Interne Vermerke und interne Referenznummern der Versicherer werden vor der Rückgabe aus den Bedingungen entfernt.",
                "**PrideFly speichert diese Daten nicht: Sie werden nur für die Dauer jeder Anfrage (wenige Sekunden) im Arbeitsspeicher verarbeitet und weder in eine Datenbank noch in Protokolle geschrieben.** HelloSafe erhält sie über ihre API als eigenständig Verantwortliche und bewahrt sie nach ihrer eigenen Datenschutzerklärung auf; Angebotssitzungen und Kauflinks von HelloSafe laufen automatisch ab. Der Kauf selbst (Identitäts-, Kontakt- und Zahlungsdaten) findet nur auf der Website von HelloSafe statt.",
                "Der KI-Assistent, den Sie nutzen (zum Beispiel OpenAI bei ChatGPT oder Anthropic bei Claude), verarbeitet Ihre Unterhaltung einschließlich der Angaben, die Sie ihm machen, nach seiner eigenen Datenschutzerklärung. Unser Hosting-Anbieter erfasst nur technische Daten der Anfragen (Punkt 4)."
            ] },
            { h: '4. Technische Daten', p: ['Wie jede Website erfasst unser Hosting-Anbieter (Netlify) technische Daten, die für Betrieb und Sicherheit nötig sind (IP-Adresse, Browsertyp, aufgerufene Seiten, Datum und Uhrzeit). Sie werden für kurze Zeit zur Fehleranalyse und Missbrauchsabwehr gespeichert.'] },
            { h: '5. Kontakt per E-Mail', p: [`Wenn Sie uns an ${MAIL} schreiben, verarbeiten wir die übermittelten Daten (Name, E-Mail-Adresse und Nachricht), um Ihnen zu antworten.`] },
            { h: '6. Cookies und Statistik', p: ['Die Website von PrideFly arbeitet cookiefrei: Sie misst Besuche mit einem eigenen Zähler anstelle einer Reichweitenmessung von Drittanbietern (etwa Google Analytics oder Google Tag Manager) und besteht aus reinen Leseseiten ohne Formulare und Konten. Die Schriften werden von der Website selbst ausgeliefert.', 'Wir nutzen einen eigenen, cookiefreien Besuchszähler. Für jede aufgerufene Seite erfasst er die Seite, die Herkunft des Besuchs (verweisende Website oder Kampagne), die Verweildauer, das Land (vom Hoster aus der IP-Adresse abgeleitet, die verworfen wird) und den Gerätetyp. Auf der Vergleichsseite erfasst er außerdem die Ereignisse, die der HelloSafe-Vergleich an die Seite meldet (angezeigte Preise, gewähltes Angebot und bestätigter Abschluss, mit Reiseart, Versicherer, Preis und Abschlussreferenz), ohne personenbezogene Daten der Reisenden. IP-Adresse und Browserkennung werden verworfen, und diese Statistiken sind anonym.', 'Die einzigen Cookies oder Daten im lokalen Speicher, die verwendet werden können, sind die von HelloSafe innerhalb des Vergleichs, wie unter Punkt 2 beschrieben.'] },
            { h: '7. Zwecke und Rechtsgrundlagen', list: [
                'Anzeige des HelloSafe-Vergleichs auf Ihren Wunsch: berechtigtes Interesse an der Erbringung des gewünschten Dienstes (Art. 6 Abs. 1 lit. f DSGVO).',
                "Beantwortung Ihrer Anfrage nach Reiseversicherungsangeboten oder einem Kauflink über den Connector für KI-Assistenten: vorvertragliche Maßnahmen auf Ihre Anfrage und berechtigtes Interesse (Art. 6 Abs. 1 lit. b und f DSGVO).",
                'Messung der Besuche der Website und der Nutzung des Vergleichs mit Statistiken ohne personenbezogene Daten, um die Inhalte zu verbessern: berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO).',
                'Erhalt der unserer Kennung zugeordneten Abschlüsse von HelloSafe zur Abrechnung unserer Provision: berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO).',
                'Betrieb und Sicherheit der Website, Missbrauchsabwehr: berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO).',
                'Beantwortung Ihrer Nachrichten: berechtigtes Interesse und vorvertragliche Maßnahmen auf Ihre Anfrage.',
                'Gesetzliche, steuerliche und buchhalterische Pflichten: rechtliche Verpflichtung (Art. 6 Abs. 1 lit. c DSGVO).'
            ] },
            { h: '8. Empfänger der Daten', list: [
                `**HelloSafe** (${P.legalName}, ${P.registry}, ${P.address}, Frankreich): erhält über den auf der Website eingebetteten Vergleich direkt Ihre Angaben und bei einem Abschluss die dafür nötigen Daten. Diese Daten verarbeiten ausschließlich HelloSafe und die Versicherer nach ihren eigenen Datenschutzerklärungen.`,
                "**HelloSafe über den Connector für KI-Assistenten**: erhält von unserem Server über ihre API die in Punkt 3 beschriebenen Reisedaten, um die Angebote zu berechnen und den Kauflink zu erstellen.",
                'Dienstleister, die in unserem Auftrag tätig sind (Auftragsverarbeiter): Hosting der Website (Netlify), die Datenbank der Besuchsstatistiken (Supabase) und unser E-Mail-Anbieter.',
                'Behörden, soweit gesetzlich vorgeschrieben.',
                'Personenbezogene Daten werden nur für die hier beschriebenen Zwecke verwendet und ausschließlich an die in diesem Punkt genannten Empfänger weitergegeben.'
            ] },
            { h: '9. Übermittlungen außerhalb des Europäischen Wirtschaftsraums', p: ['Einige Anbieter wie Netlify können Daten außerhalb des EWR verarbeiten, insbesondere in den USA. In diesen Fällen stützt sich die Übermittlung auf einen Angemessenheitsbeschluss der Europäischen Kommission (einschließlich des EU-US Data Privacy Framework, sofern der Anbieter zertifiziert ist) oder auf von der Kommission genehmigte Standardvertragsklauseln.'] },
            { h: '10. Speicherdauer', list: [
                'Von HelloSafe gemeldete Abschlüsse und Stornierungen: für die gesetzliche Aufbewahrungsfrist von Buchhaltungsunterlagen (10 Jahre).',
                "Über den Connector für KI-Assistenten erhaltene Reisedaten: werden von PrideFly nicht gespeichert, sondern nur für die Dauer jeder Anfrage (wenige Sekunden) verarbeitet. Angebotssitzungen und Kauflinks laufen bei HelloSafe automatisch ab.",
                "Besuchs- und Vergleichsstatistiken (Punkt 6): anonym, ohne personenbezogene Daten; sie identifizieren niemanden.",
                'E-Mails: so lange wie zur Bearbeitung nötig und danach bis zu 3 Jahre.',
                'Technische Protokolle des Hostings: nach den Fristen des Anbieters, in der Regel kurz.'
            ] },
            { h: '11. Ihre Rechte', p: [`Sie können Auskunft, Berichtigung, Löschung, Einschränkung oder Übertragbarkeit Ihrer Daten verlangen und der Verarbeitung auf Grundlage berechtigter Interessen widersprechen, indem Sie an ${MAIL} schreiben. Für Daten, die auf der Plattform von HelloSafe verarbeitet werden, wenden Sie sich an HelloSafe. Sie haben außerdem das Recht, sich bei der portugiesischen Datenschutzbehörde CNPD ([cnpd.pt](https://www.cnpd.pt)) oder bei der Aufsichtsbehörde Ihres Wohnsitzlandes zu beschweren.`] },
            { h: '12. Änderungen', p: ['Wir können diese Datenschutzerklärung aktualisieren, etwa wenn wir der Website Messwerkzeuge hinzufügen. Es gilt immer die auf dieser Seite veröffentlichte Fassung mit dem Datum der letzten Aktualisierung.'] }
        ]
    },
    terms: {
        title: 'Allgemeine Geschäftsbedingungen', metaTitle: 'Allgemeine Geschäftsbedingungen (AGB) | PrideFly', updated,
        description: 'Nutzungsbedingungen von PrideFly, einer Marketing- und Werbeplattform rund um Reiseversicherungen. Versicherungsvermittler ist HelloSafe.',
        blocks: [
            { h: '1. Wer wir sind', p: [`Die Website pridefly.com („PrideFly“ oder die „Website“) wird betrieben von der **${O.legalName}**, Sitz: ${O.address}, Portugal, NIPC ${O.nipc} („wir“). Kontakt: ${MAIL}. Mit der Nutzung der Website akzeptieren Sie diese Bedingungen.`] },
            { h: '2. Was PrideFly ist', p: [
                'PrideFly ist eine **Marketing- und Werbeplattform** rund um Reiseversicherungen. Wir veröffentlichen Ratgeber für LGBTQ+ Reisende und zeigen auf der Website den Reiseversicherungsvergleich unseres Partners HelloSafe.',
                '**PrideFly ist eine Marketing- und Werbeplattform rund um Reiseversicherungen. Die Versicherungen und die Vergleichsplattform stammen von HelloSafe, dem Versicherungsvermittler, und HelloSafe und die Versicherer verantworten die auf der Website gezeigten Versicherungsprodukte.** Prämien, Policen und Schadenfälle verwalten HelloSafe und die Versicherer.',
                'Unsere Ratgeber und sonstigen Inhalte sind allgemeine Informationen. Für Beratung oder eine persönliche Empfehlung zu einer Versicherung wenden Sie sich an HelloSafe oder den Versicherer. Lesen Sie vor dem Abschluss das Informationsblatt zu Versicherungsprodukten (IPID) sowie die allgemeinen und besonderen Bedingungen der gewählten Police.'
            ] },
            { h: '3. Wer der Versicherungsvermittler ist', p: [
                `Versicherungsvermittler ist die ${hs}.`,
                'Vergleich und Abschluss erfolgen im auf der Website eingebetteten Vergleich von HelloSafe, der auf der Plattform von HelloSafe läuft. Dort erhalten Sie die vorvertraglichen Informationen, schließen die Police ab und bezahlen sie, und dort gelten für das Vertragsverhältnis die Bedingungen und die Datenschutzerklärung von HelloSafe. Der Versicherungsvertrag kommt zwischen Ihnen und dem im Angebot genannten Versicherer zustande, vermittelt durch HelloSafe. Fragen zu Abschluss, Vertrag, Änderungen, Kündigungen oder Schadenfällen richten Sie bitte an HelloSafe oder den Versicherer.'
            ] },
            { h: '4. Angebote, Preise und Selbstbeteiligung', list: [
                'Angebote und Preise ermittelt HelloSafe in Echtzeit anhand der Reisedaten, die Sie eingeben. Maßgeblich sind Preis und Bedingungen, die beim Abschluss auf der Plattform von HelloSafe bestätigt werden.',
                'Der Vergleich umfasst die Angebote, die HelloSafe für die von Ihnen beschriebene Reise bereitstellt. **Er zeigt eine Auswahl der Reiseversicherungen am Markt.**',
                '**Prüfen Sie immer die Selbstbeteiligung** (den Betrag, den Sie bei jedem Schaden selbst zahlen), die Leistungen und die Ausschlüsse jedes Angebots. Weicht eine Zusammenfassung von den Vertragsunterlagen (IPID, allgemeine und besondere Bedingungen) ab, gehen die Vertragsunterlagen vor.',
                'Die Reihenfolge der Angebote legt ausschließlich HelloSafe fest.'
            ] },
            { h: '5. Wie wir vergütet werden', p: ['PrideFly wird ausschließlich von HelloSafe vergütet, durch eine Provision für jede über die Website abgeschlossene Versicherung. Ihr Preis ist derselbe wie auf der Plattform von HelloSafe.'] },
            { h: '6. Haftung', p: ['Wir bemühen uns, die Informationen auf der Website richtig und aktuell zu halten; Fehler und Unterbrechungen können vorkommen. Die Versicherungsverträge kommen zwischen Kundin oder Kunde und Versicherer zustande, wobei HelloSafe als Vermittler handelt, und die Versicherungsprodukte, ihre Erfüllung, der Abschluss, die Zahlung und die Schadenbearbeitung liegen in der Verantwortung von HelloSafe und den Versicherern. Für Inhalte verlinkter externer Websites sind deren Betreiber verantwortlich. Jede Haftung, die das Gesetz zwingend vorschreibt, insbesondere gegenüber Verbrauchern, bleibt vollständig bestehen.'] },
            { h: '7. Nutzung der Website', p: ['Sie verpflichten sich, die Website rechtmäßig zu nutzen und wahrheitsgemäße Reisedaten anzugeben. Sie dürfen die angezeigten Preise und Angebote nicht auslesen, massenhaft kopieren, weiterverkaufen oder weiterverbreiten und keine automatisierten Mittel einsetzen, die den Betrieb der Website beeinträchtigen.'] },
            { h: '8. Geistiges Eigentum', p: [`Die Inhalte der Website (Texte, Ratgeber, Marke, Logo und Design) gehören der ${O.legalName} oder werden mit Erlaubnis verwendet. Namen und Logos von HelloSafe und der Versicherer gehören ihren jeweiligen Inhabern.`] },
            { h: '9. Beschwerden und Streitigkeiten', list: [
                `Zur Website: Schreiben Sie an ${MAIL} oder nutzen Sie das portugiesische [elektronische Beschwerdebuch](https://www.livroreclamacoes.pt).`,
                'Zu einem Kauf oder Versicherungsvertrag: Wenden Sie sich an HelloSafe oder den Versicherer, nach den in deren Unterlagen genannten Beschwerdeverfahren.',
                'Bei Verbraucherstreitigkeiten zur Website können Sie eine Stelle zur alternativen Streitbeilegung anrufen, etwa das Schiedszentrum für Verbraucherstreitigkeiten Lissabon ([centroarbitragemlisboa.pt](https://www.centroarbitragemlisboa.pt)) oder das CNIACC ([cniacc.pt](https://www.cniacc.pt)). Wenn Sie in einem anderen EU-Land leben, hilft Ihnen das Netz der Europäischen Verbraucherzentren, die zuständige Stelle zu finden.'
            ] },
            { h: '10. Anwendbares Recht und Änderungen', p: ['Diese Bedingungen unterliegen portugiesischem Recht, unbeschadet der zwingenden Verbraucherschutzvorschriften des Landes, in dem Sie leben. Wir können diese Bedingungen ändern; es gilt die auf dieser Seite veröffentlichte Fassung.'] }
        ]
    }
};
export default pages;
