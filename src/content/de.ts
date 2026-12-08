import type { Content } from './types';
import legalPages from './legal/de';

const de: Content = {
    ui: {
        nav: { destinations: 'Reiseziele', guides: 'Ratgeber', compare: 'Vergleich', about: 'Über uns' },
        skip: 'Zum Inhalt springen', language: 'Sprache', reviewed: 'Zuletzt geprüft: Dezember 2026', readMore: 'Weiterlesen', home: 'Start',
        tags: { capital: 'Hauptstadt', beach: 'Strand & Inseln', city: 'Städtereise', events: 'Große Pride-Events' },
        regions: { europe: 'Europa', americas: 'Amerika', asia: 'Asien' },
        footerNote: 'PrideFly ist eine Marketing- und Werbeplattform rund um Reiseversicherungen. Wir sind weder Versicherer noch Versicherungsvermittler, verkaufen keine Versicherungen und sind nicht für die gezeigten Produkte verantwortlich. Vergleich und Policen stammen von HelloSafe (HELLO SAFE SAS, ORIAS Nr. 21008038), dem Versicherungsvermittler. Leistungen, Preise, Ausschlüsse und Selbstbeteiligung legt immer der Versicherer in den Vertragsunterlagen fest: Lesen Sie sie vor dem Abschluss.',
        footerLegal: 'Impressum', footerPrivacy: 'Datenschutz', footerTerms: 'AGB', rights: 'Alle Rechte vorbehalten.',
        notFoundTitle: 'Seite nicht gefunden', notFoundText: 'Diese Seite existiert nicht oder wurde verschoben. Versuchen Sie es mit den Reisezielen oder den Ratgebern.'
    },
    home: {
        metaTitle: 'PrideFly — Reiseversicherungsvergleich für LGBTQ+ Reisende',
        description: 'Reiseversicherungen vergleichen mit Blick auf LGBTQ+ Reisende: Reiseziel-Ratgeber, Visa, Stornierung, medizinische Versorgung, Paare und Wahlfamilie und die Selbstbeteiligung verständlich erklärt.',
        kicker: 'Reiseversicherung, passend zu unserer Art zu reisen',
        h1: "Reiseversicherungen für die nächste LGBTQ+-Reise vergleichen",
        lead: 'PrideFly hilft LGBTQ+ Reisenden, Reiseversicherungen zu verstehen und zu vergleichen: welche Leistungen für jedes Reiseziel zählen, was Sie zu Partnerinnen, Partnern und Wahlfamilie prüfen sollten und wie viel Sie im Schadenfall selbst zahlen würden. Klare Informationen, ohne Überraschungen im Kleingedruckten.',
        ctaCompare: 'Versicherungen vergleichen', ctaGuides: 'Ratgeber lesen',
        helpTitle: 'Wobei PrideFly Ihnen hilft',
        help: [
            { t: 'Die richtigen Leistungen wählen', d: 'Behandlungskosten, Rücktransport, Stornierung, Verspätungen und Gepäck: wofür jede Leistung da ist und wie viel Sie für Ihr Reiseziel brauchen könnten.' },
            { t: 'Überall sicher reisen', d: 'Praktische und respektvolle Hinweise für Länder, in denen LGBTQ+ sein legal ist und gefeiert wird, und für Länder, in denen das nicht so ist.' },
            { t: 'Paare und Wahlfamilie', d: 'Wer in einer Police als „Familie“ oder „Partner“ gilt, ist bei der Stornierung und beim gemeinsamen Reisen wichtig. Wir zeigen Ihnen, worauf Sie achten müssen.' },
            { t: 'Keine versteckte Selbstbeteiligung', d: 'Wir erinnern immer daran, die Selbstbeteiligung zu prüfen (den Betrag, den Sie im Schadenfall selbst tragen), und erklären, wie sie funktioniert. Sie wird nie weggelassen.' }
        ],
        destTitle: 'Beliebte LGBTQ+ Reiseziele', destLead: 'Städte, Hauptstädte und Inseln, die unsere Community liebt, mit den Versicherungspunkten, die jeweils zählen.',
        guidesTitle: 'Ratgeber vor der Abreise', guidesLead: 'Visa, Stornierung, Medikamente, Dokumente und Pride-Reisen, geschrieben für LGBTQ+ Reisende.',
        compareTitle: 'Reiseversicherungen mit HelloSafe vergleichen',
        compareText: "Vergleich und Abschluss erfolgen über HelloSafe. PrideFly kann eine Provision erhalten, wenn über diesen Vergleich eine Versicherung abgeschlossen wird.",
        compareCta: 'Zum Vergleich',
        excessTitle: 'Prüfen Sie immer die Selbstbeteiligung',
        excessText: 'Die Selbstbeteiligung ist der Teil jedes Schadens, den Sie selbst zahlen. Zwei Policen zum gleichen Preis können zu sehr unterschiedlichen Rechnungen führen. Bevor Sie im Vergleich ein Angebot wählen, prüfen Sie die Selbstbeteiligung immer in den Vertragsunterlagen.',
        trustTitle: 'So arbeiten wir',
        trust: [
            'Wir sind eine Marketing- und Werbeplattform. Versicherungen werden über HelloSafe, den Versicherungsvermittler, und den Versicherer abgeschlossen, niemals bei PrideFly.',
            'Wir erfinden keine Preise, Bewertungen oder Noten. Die Angebote und Preise im Vergleich kommen in Echtzeit von HelloSafe.',
            'Unsere Ratgeber sind für LGBTQ+ Reisende geschrieben und werden regelmäßig geprüft. Prüfen Sie Einreisebestimmungen immer bei offiziellen Stellen.'
        ]
    },
    destIndex: {
        metaTitle: 'LGBTQ+ freundliche Reiseziele und Tipps zur Reiseversicherung | PrideFly',
        description: 'Lissabon, Madrid, Berlin, Amsterdam, New York, Mykonos, Rio, Bangkok und mehr: LGBTQ+ Kontext, Pride-Termine, Einreisebestimmungen und Tipps zur Reiseversicherung für jedes Reiseziel.',
        h1: 'LGBTQ+ freundliche Reiseziele',
        lead: 'Jeder Reiseziel-Ratgeber behandelt den LGBTQ+ Kontext vor Ort, die beste Reisezeit, die Einreisebestimmungen und die Punkte der Reiseversicherung, die Sie vor der Buchung prüfen sollten.',
        capitalsTitle: 'Hauptstädte',
        cautionTitle: 'Reisen Sie an einen weniger offenen Ort?',
        cautionText: 'Einige Länder stellen gleichgeschlechtliche Beziehungen noch unter Strafe oder schränken LGBTQ+ Ausdruck ein. Lesen Sie vor der Reise unseren Sicherheitsratgeber.'
    },
    destPage: {
        lgbt: 'LGBTQ+ Kontext', when: 'Reisezeit und Pride', entry: 'Einreise und Dokumente', insurance: 'Reiseversicherung: was Sie prüfen sollten',
        excessTitle: 'Vergessen Sie die Selbstbeteiligung nicht',
        excessText: 'Bevor Sie eine Police für diese Reise wählen, prüfen Sie die Selbstbeteiligung bei Behandlungskosten, Gepäck und Stornierung. Das ist der Betrag, den Sie in jedem Schadenfall selbst zahlen, und er kann sich zwischen Angeboten stark unterscheiden.',
        sources: 'Gesetze und Einreisebestimmungen ändern sich. Prüfen Sie sie vor der Reise in den Reisehinweisen Ihres Landes und bei den offiziellen Stellen des Reiseziels.',
        related: 'Nützliche Ratgeber für diese Reise', ctaTitle: 'Vergleichen Sie für diese Reise?', ctaText: 'Vergleichen Sie Angebote im HelloSafe-Vergleich und nutzen Sie unsere Checkliste. Prüfen Sie bei jedem Angebot immer die Selbstbeteiligung.'
    },
    guidesIndex: {
        metaTitle: 'Ratgeber zur Reiseversicherung für LGBTQ+ Reisende | PrideFly',
        description: 'Praktische Ratgeber für LGBTQ+ Reisende: Reiseversicherungen vergleichen, Selbstbeteiligung, Sicherheit, Visa, Stornierung, Medikamente, Gepäck, Paare und Pride-Reisen.',
        h1: 'Ratgeber für LGBTQ+ Reisende',
        lead: 'Alles, was Sie vor dem Abschluss einer Reiseversicherung und vor dem Abflug wissen sollten, in einfacher Sprache.'
    },
    compare: {
        metaTitle: 'Reiseversicherungen vergleichen | PrideFly',
        description: 'Vergleichen Sie Reiseversicherungen mit dem Vergleich von HelloSafe, dem Versicherungsvermittler: Angebote und Preise in Echtzeit. Prüfen Sie immer Leistungen, Ausschlüsse und Selbstbeteiligung.',
        h1: 'Reiseversicherungen vergleichen', lead: 'Geben Sie Ihre Reisedaten ein und vergleichen Sie Reiseversicherungsangebote nebeneinander, mit Preisen in Echtzeit.',
        badge: 'HelloSafe-Vergleich',
        partner: 'Der Vergleich wird von **HelloSafe** (HELLO SAFE SAS, ORIAS Nr. 21008038), dem Versicherungsvermittler, bereitgestellt. Vergleich, Abschluss und Zahlung erfolgen auf der Plattform von HelloSafe. PrideFly ist eine Marketing- und Werbeplattform: PrideFly ist kein Versicherungsvermittler, verkauft keine Versicherungen und ist nicht für die Produkte verantwortlich. Mehr dazu in unseren [AGB](page:terms) und in der [Datenschutzerklärung](page:privacy).',
        credit: 'Reiseversicherungsvergleich bereitgestellt von {0}',
        excessTitle: 'Vor der Wahl: Selbstbeteiligung prüfen',
        excessText: 'Prüfen Sie bei jedem Angebot die Selbstbeteiligung jeder Leistung (Behandlungskosten, Gepäck, Stornierung). Das ist der Betrag, den Sie bei jedem Schaden selbst zahlen, und er kann sich zwischen ähnlich teuren Angeboten stark unterscheiden. Öffnen Sie im Zweifel vor dem Abschluss die Vertragsunterlagen.',
        willTitle: 'Was Sie bei jedem Angebot vergleichen sollten',
        will: [
            'Höchstbeträge für Behandlungskosten und Rücktransport',
            'Die Selbstbeteiligung jeder Schadenart: immer prüfen',
            'Stornierung und Reiseabbruch: versicherte Gründe und Höchstbeträge',
            'Verspätungen, verpasste Anschlüsse und Gepäck',
            'Wer versichert ist: Partner, Wahlfamilie und Mitreisende',
            'Die wichtigsten Ausschlüsse, in einfacher Sprache'
        ],
        meanwhileTitle: 'Vor dem Vergleich',
        meanwhile: 'Lesen Sie unseren Schritt-für-Schritt-Ratgeber zum Vergleich von Reiseversicherungen und unsere Erklärung der Selbstbeteiligung. Sie gelten für jeden Versicherer.'
    },
    about: {
        title: 'Über PrideFly', metaTitle: 'Über PrideFly', description: 'Wer hinter PrideFly steht und wie die Website funktioniert.',
        blocks: [
            { h: 'Warum es PrideFly gibt', p: ['LGBTQ+ Reisende stellen Fragen, die allgemeine Versicherungsseiten selten beantworten: Ist mein Partner oder meine Partnerin versichert, wenn wir nicht verheiratet sind? Was passiert, wenn ich in einem Land Hilfe brauche, in dem meine Beziehung nicht anerkannt wird? Darf ich mit meinen Medikamenten reisen? PrideFly bündelt diese Antworten und hilft Ihnen, Reiseversicherungen mit Blick darauf zu vergleichen.'] },
            { h: 'Was wir sind und was nicht', p: ['PrideFly ist eine Marketing- und Werbeplattform rund um Reiseversicherungen. Wir verkaufen keine Versicherungen, sind weder Versicherer noch Versicherungsvermittler und sind nicht für die gezeigten Produkte verantwortlich. Der Vergleich auf der Website stammt von HelloSafe (HELLO SAFE SAS, ORIAS Nr. 21008038), dem Versicherungsvermittler, und jede Police wird über HelloSafe zu deren Bedingungen und denen des Versicherers abgeschlossen.', 'PrideFly erhält von HelloSafe eine Provision, wenn Sie über die Website eine Versicherung abschließen. Das ändert nichts an Ihrem Preis.'] },
            { h: 'Wer die Website betreibt', p: ['PrideFly wird von der Ownizo, Unipessoal Lda. betrieben, einem portugiesischen Unternehmen, das auch andere Informationswebsites zur Reiseversicherung betreibt. Details finden Sie im Impressum.'] },
            { h: 'Unsere redaktionellen Regeln', list: ['Eigene Ratgeber, geschrieben für LGBTQ+ Reisende, ohne Klischees.', 'Keine erfundenen Preise, Bewertungen, Noten oder Statistiken.', 'Die Selbstbeteiligung wird immer genannt, nie versteckt.', 'Einreisebestimmungen und Gesetze werden sorgfältig zusammengefasst, und wir verweisen immer auf offizielle Quellen.'] }
        ]
    },
    ...legalPages,
    destinations: {
        lisbon: {
            name: 'Lissabon', country: 'Portugal', metaTitle: 'Lissabon LGBTQ+: Reiseführer und Tipps zur Reiseversicherung | PrideFly',
            summary: 'Eine entspannte, offene Hauptstadt mit Pride im Juni und lebhafter Szene in Príncipe Real und Bairro Alto.',
            intro: 'Lissabon verbindet Hügel, das Licht des Flusses und ein entspanntes gesellschaftliches Leben. Die LGBTQ+ Szene konzentriert sich auf Príncipe Real und das Bairro Alto mit Bars, die bis spät voll sind, und die Strände an der Cascais-Linie und an der Costa da Caparica sind nicht weit.',
            lgbt: 'Portugal hat 2010 die gleichgeschlechtliche Ehe und 2016 die Adoption durch gleichgeschlechtliche Paare eingeführt und bietet starken Schutz vor Diskriminierung. Lissabon gilt als sehr offen, Zärtlichkeiten in der Öffentlichkeit sind im Zentrum üblich.',
            when: 'Der Juni ist der lebhafteste Monat: Der Pride-Marsch und das Straßenfest Arraial Lisboa Pride fallen mit den Volksfesten der Stadt zusammen. Frühling und Frühherbst sind mild und weniger voll.',
            entry: 'Portugal gehört zum Schengen-Raum. EU-Bürgerinnen und -Bürger reisen mit dem Personalausweis; viele andere Nationalitäten reisen für kurze Aufenthalte visumfrei ein, müssen sich aber in den neuen Einreisesystemen der EU registrieren. Wer ein Visum beantragt, muss eine Reisekrankenversicherung nachweisen.',
            insurance: [
                "Prüfen Sie für das Arraial die Entschädigungsgrenze für Ihr Handy und den Selbstbehalt bei Diebstahl.",
                'Reisende aus der EU sollten die Europäische Krankenversicherungskarte (EHIC) dabeihaben: Sie gibt Zugang zur öffentlichen Versorgung, deckt aber weder Rücktransport noch Privatkliniken.',
                'Der Juni ist Hochsaison: Prüfen Sie die Stornoleistung, wenn Sie Flüge und Unterkunft für die Pride früh buchen.',
                'Taschendiebe sind in Straßenbahnen und an Aussichtspunkten häufig: Prüfen Sie die Höchstbeträge für Gepäck und persönliche Gegenstände sowie die Selbstbeteiligung pro Gegenstand.',
                'Steile Pflasterstraßen führen oft zu Stürzen: Stellen Sie sicher, dass die Behandlungskosten Notfallbehandlung und Nachsorge umfassen.'
            ]
        },
        madrid: {
            name: 'Madrid', country: 'Spanien', metaTitle: 'Madrid LGBTQ+ und Pride (MADO): Reiseführer und Versicherungstipps | PrideFly',
            summary: 'Heimat der MADO, einer der größten Pride-Feiern Europas, rund um das Viertel Chueca.',
            intro: 'Madrid ist eine Hauptstadt, die draußen und bis spät lebt. Chueca ist seit Jahrzehnten das Herz des LGBTQ+ Madrid, mit Cafés, Läden und Terrassen, und die Stadt verbindet Museen von Weltrang mit einem energiegeladenen Nachtleben.',
            lgbt: 'Spanien führte 2005 die gleichgeschlechtliche Ehe ein, als eines der ersten Länder der Welt. Madrid war 2017 Gastgeber des WorldPride und gilt als sehr offen.',
            when: 'Die Madrid Pride (MADO) findet Ende Juni und Anfang Juli statt, mit einer großen Parade am Samstag. Die Sommer sind sehr heiß; Frühling und Herbst sind angenehmer für Besichtigungen.',
            entry: 'Spanien gehört zum Schengen-Raum. An der Grenze können Reisende von außerhalb der EU nach Unterkunft, Rückreise und ausreichenden Mitteln gefragt werden. Wer ein Visum beantragt, muss eine Reisekrankenversicherung nachweisen.',
            insurance: [
                "Addieren Sie für den MADO die nicht erstattbaren Hotelkosten und vergleichen Sie den Betrag mit der Rücktrittsdeckung pro Person.",
                'Während der MADO sind Flüge und Hotels ausgebucht: Prüfen Sie, was die Police zahlt, wenn Sie aus einem versicherten Grund stornieren müssen, und die Selbstbeteiligung bei der Stornierung.',
                'Hitzschlag und Dehydrierung sind im Juli echte Risiken: Die Behandlungskosten sollten Notfallversorgung umfassen.',
                'Große Menschenmengen ziehen Taschendiebe an: Prüfen Sie, ob Handys und Bargeld versichert sind, und den Höchstbetrag pro Gegenstand.',
                'Wenn Sie nicht in der EU wohnen, kann private Versorgung in Spanien teuer sein: Wählen Sie einen passenden Höchstbetrag für Behandlungskosten.'
            ]
        },
        barcelona: {
            name: 'Barcelona', country: 'Spanien', metaTitle: 'Barcelona LGBTQ+: Reiseführer und Tipps zur Reiseversicherung | PrideFly',
            summary: 'Strand, Architektur und das „Gaixample“, mit Pride im Sommer und großen LGBTQ+ Festivals.',
            intro: 'Barcelona verbindet Gaudí, Mittelmeerstrände und ein lebhaftes LGBTQ+ Viertel im Eixample, oft „Gaixample“ genannt. Die Stadt ist auch ein guter Ausgangspunkt für Sitges, etwa 40 Minuten mit dem Zug entfernt.',
            lgbt: 'Spanien hat seit 2005 die Ehe für alle, und Katalonien hat ein eigenes Antidiskriminierungsgesetz zum Schutz von LGBTQ+ Personen. Barcelona gilt als sehr offen.',
            when: 'Die Barcelona Pride findet meist zwischen Ende Juni und Juli statt, und im Sommer gibt es große LGBTQ+ Festivals. Der August ist sehr heiß und voll; Mai, Juni und September sind ausgewogener.',
            entry: 'Barcelona liegt im Schengen-Raum: Es gelten dieselben Regeln wie im übrigen Spanien. Passen Sie gut auf Reisepass oder Ausweis auf, denn ein Ersatz dauert.',
            insurance: [
                'In Barcelona gibt es viele Taschendiebstähle: Prüfen Sie die Gepäckversicherung, den Höchstbetrag für Wertsachen und ob ein Diebstahl innerhalb einer Frist bei der Polizei angezeigt werden muss.',
                'Ein verlorener Reisepass bringt Pläne durcheinander: Prüfen Sie, ob die Police Zusatzkosten für ein Notfalldokument übernimmt.',
                'Festivaltickets sind von der normalen Stornierung meist nicht gedeckt: Lesen Sie die Liste der versicherten Kosten.',
                'Wassersport kann eine Zusatzoption erfordern: Prüfen Sie die Liste der ausgeschlossenen Aktivitäten.'
            ]
        },
        sitges: {
            name: 'Sitges', country: 'Spanien', metaTitle: 'Sitges LGBTQ+: Karneval, Pride und Versicherungstipps | PrideFly',
            summary: 'Ein kleiner Küstenort mit langer LGBTQ+ Geschichte, bekannt für Karneval und Pride.',
            intro: 'Sitges ist ein weiß getünchter Ort an der Küste südlich von Barcelona, mit Stränden, Promenade und einer kompakten Altstadt. Der Ort empfängt seit Jahrzehnten LGBTQ+ Gäste und lässt sich leicht mit einem Städtetrip nach Barcelona verbinden.',
            lgbt: 'Es gelten die spanischen Gesetze zur Ehe für alle und gegen Diskriminierung. Sitges ist einer der offensten LGBTQ+ freundlichen Orte am Mittelmeer.',
            when: 'Karneval (je nach Jahr im Februar oder März) und die Sitges Pride (meist im Juni) sind die Höhepunkte. Der Sommer ist Badesaison; der Winter ist ruhig.',
            entry: 'Es gelten die Schengen-Regeln. Die meisten Gäste fliegen nach Barcelona und fahren mit dem Zug oder Transfer weiter.',
            insurance: [
                "Wenn Sie Pride und Strand verbinden, prüfen Sie die Ausschlüsse für unbeaufsichtigte Gegenstände und den Selbstbehalt der Gepäckversicherung.",
                'Kleine Hotels haben oft strenge Stornobedingungen: Vergleichen Sie den Storno-Höchstbetrag mit dem, was Sie verlieren würden.',
                'Diebstahl am Strand ist häufig: Prüfen Sie, ob unbeaufsichtigte Gegenstände ausgeschlossen sind.',
                'Wenn Sie einen Roller oder ein Fahrrad mieten, prüfen Sie, ob Unfälle versichert sind und ob ein Führerschein verlangt wird.',
                'Zum Karneval kann ein verspäteter Flug die wichtigsten Nächte kosten: Prüfen Sie die Leistungen bei Verspätung und verpasster Abreise.'
            ]
        },
        berlin: {
            name: 'Berlin', country: 'Deutschland', metaTitle: 'Berlin LGBTQ+ und CSD: Reiseführer und Versicherungstipps | PrideFly',
            summary: 'Eine Hauptstadt mit tiefer queerer Geschichte, Schöneberg und dem berühmten Christopher Street Day im Juli.',
            intro: 'Berlin hat eine der reichsten LGBTQ+ Geschichten Europas, von den 1920er Jahren bis heute. Schöneberg rund um den Nollendorfplatz ist das traditionelle LGBTQ+ Viertel, Kreuzberg und Neukölln ergänzen eine jüngere, alternative Szene. Museen und Gedenkorte erzählen die Geschichte der Community.',
            lgbt: 'Deutschland führte 2017 die Ehe für alle ein und bietet umfassenden Schutz vor Diskriminierung. Berlin gilt als eine der offensten Städte der Welt.',
            when: 'Die Parade zum Christopher Street Day (CSD) in Berlin findet meist im Juli statt, vorher gibt es das Lesbisch-schwule Stadtfest in Schöneberg. Die Winter sind kalt und dunkel, aber reich an Kultur.',
            entry: 'Deutschland gehört zum Schengen-Raum. Wer ein Visum beantragt, muss eine im gesamten Schengen-Raum gültige Reisekrankenversicherung nachweisen.',
            insurance: [
                'Ohne EHIC werden Arztbesuch oder Krankenhausaufenthalt privat abgerechnet: Wählen Sie den Höchstbetrag für Behandlungskosten entsprechend.',
                'Nächte unterwegs und lange Events: Prüfen Sie, ob die Police Ausschlüsse im Zusammenhang mit Alkohol oder Drogen hat, und lesen Sie sie genau.',
                'Im Winter können Schnee und Eis Flüge stören: Prüfen Sie die Leistungen bei Verspätung und verpasstem Anschluss.',
                'Leihfahrräder sind sehr beliebt: Prüfen Sie die Haftpflichtdeckung, falls Sie jemanden verletzen oder etwas beschädigen.'
            ]
        },
        paris: {
            name: 'Paris', country: 'Frankreich', metaTitle: 'Paris LGBTQ+: Reiseführer und Tipps zur Reiseversicherung | PrideFly',
            summary: 'Le Marais, Museen und die Marche des Fiertés Ende Juni.',
            intro: 'Paris bietet mit dem Marais ein historisches LGBTQ+ Viertel mit Bars, Buchläden und Cafés, dazu die Museen und Spaziergänge, die die Stadt zu einer der meistbesuchten der Welt machen.',
            lgbt: 'Frankreich führte 2013 die Ehe und Adoption für gleichgeschlechtliche Paare ein. Paris gilt als offen, und der Marais ist ein sichtbares, etabliertes LGBTQ+ Viertel.',
            when: 'Die Pariser Pride (Marche des Fiertés) findet meist an einem Samstag Ende Juni statt. Frühling und September sind angenehm; der Sommer ist sehr voll.',
            entry: 'Frankreich gehört zum Schengen-Raum. Wer ein Visum beantragt, muss eine Reisekrankenversicherung mit mindestens 30.000 € Deckung nachweisen.',
            insurance: [
                'Streiks können in Frankreich Flüge und Züge treffen: Prüfen Sie, ob die Police Verspätungen oder Ausfälle durch Streiks abdeckt und wie sie diese definiert.',
                'Taschendiebe sind in der Metro und an Sehenswürdigkeiten häufig: Prüfen Sie die Gepäck-Höchstbeträge und die Selbstbeteiligung.',
                'Reisende aus der EU können die EHIC nutzen, in Frankreich zahlt man aber oft zuerst und bekommt nur einen Teil erstattet: Die Reiseversicherung kann den Rest übernehmen.',
                'Bei einer teuren Städtereise vergleichen Sie den Storno-Höchstbetrag mit dem, was Sie im Voraus zahlen.'
            ]
        },
        amsterdam: {
            name: 'Amsterdam', country: 'Niederlande', metaTitle: 'Amsterdam LGBTQ+ und Pride: Reiseführer und Versicherungstipps | PrideFly',
            summary: 'Das erste Land mit Ehe für alle, das Homomonument und die Canal Parade im August.',
            intro: 'Amsterdam ist kompakt, gut zu Fuß zu erkunden und eng mit der LGBTQ+ Geschichte verbunden. Das Homomonument nahe der Westerkerk erinnert an Menschen, die wegen ihrer Sexualität verfolgt wurden, und LGBTQ+ Lokale gibt es im ganzen Zentrum.',
            lgbt: 'Die Niederlande öffneten 2001 als erstes Land der Welt die Zivilehe für gleichgeschlechtliche Paare. Amsterdam ist für seine Offenheit bekannt.',
            when: 'Die Pride Amsterdam findet Ende Juli und Anfang August statt, mit der berühmten Canal Parade auf dem Wasser. Im Frühling ist Tulpenzeit; die Winter sind mild, aber nass.',
            entry: 'Die Niederlande gehören zum Schengen-Raum. Schiphol ist ein großes Drehkreuz, daher haben viele Reisen Umstiege.',
            insurance: [
                'Fahrräder sind überall: Prüfen Sie Unfall- und Haftpflichtdeckung und ob Sie für den Versicherungsschutz einen Helm tragen müssen.',
                'Unterkünfte zur Pride sind teuer und oft nicht erstattungsfähig: Vergleichen Sie den Storno-Höchstbetrag mit Ihren Kosten.',
                'Umstiege in Schiphol: Prüfen Sie die Leistung bei verpasstem Anschluss, wenn Sie mit getrennten Tickets reisen.',
                'Fahrrad- und Handydiebstahl sind häufig: Prüfen Sie die Selbstbeteiligung und ob Gegenstände abgeschlossen sein müssen.'
            ]
        },
        london: {
            name: 'London', country: 'Vereinigtes Königreich', metaTitle: 'London LGBTQ+, ETA und Tipps zur Reiseversicherung | PrideFly',
            summary: 'Soho, ein riesiges Kulturangebot und Pride in London im Sommer. Die meisten Gäste brauchen jetzt eine ETA.',
            intro: 'London hat eine riesige LGBTQ+ Szene, mit Soho als historischem Zentrum und Vierteln wie Vauxhall oder Dalston mit eigenem Charakter. Theater, Museen und Parks füllen leicht ein langes Wochenende.',
            lgbt: 'Die gleichgeschlechtliche Ehe ist in England und Wales seit 2014 legal, und das Vereinigte Königreich hat starke Gleichstellungsgesetze. London gilt als sehr offen.',
            when: 'Pride in London findet meist Ende Juni oder Anfang Juli statt. UK Black Pride und weitere Community-Events gibt es den ganzen Sommer über.',
            entry: 'Das Vereinigte Königreich gehört weder zur EU noch zum Schengen-Raum. Die meisten visumfreien Reisenden, auch EU-Bürgerinnen und -Bürger, brauchen jetzt vor der Reise eine elektronische Reisegenehmigung (ETA). EU-Bürger brauchen einen Reisepass (Personalausweise werden in der Regel nicht akzeptiert).',
            insurance: [
                'Die EHIC wird für medizinisch notwendige staatliche Versorgung im Vereinigten Königreich akzeptiert, deckt aber weder Rücktransport noch private Behandlung.',
                'Ohne ETA kann Ihnen das Boarding verweigert werden, und Policen decken fehlende Dokumente meist nicht: Beantragen Sie sie rechtzeitig.',
                'Bahnstreiks und Wetter können Pläne durchkreuzen: Prüfen Sie die Leistungen bei Verspätung und verpasster Abreise.',
                'London ist teuer: Wenn Sie Hotels und Shows im Voraus bezahlen, vergleichen Sie den Storno-Höchstbetrag mit der Gesamtsumme.'
            ]
        },
        'new-york': {
            name: 'New York', country: 'Vereinigte Staaten', metaTitle: 'New York LGBTQ+: Reiseführer und Versicherungstipps für die USA | PrideFly',
            summary: 'Stonewall, der NYC Pride March im Juni und eine der teuersten Gesundheitsversorgungen der Welt.',
            intro: 'Oft heißt es, die moderne LGBTQ+ Bürgerrechtsbewegung habe 1969 in New York im Stonewall Inn begonnen, das heute zum Stonewall National Monument gehört. Greenwich Village, Chelsea und Hell’s Kitchen haben starke LGBTQ+ Communities.',
            lgbt: 'Die gleichgeschlechtliche Ehe ist seit 2015 in den gesamten USA legal, und der Bundesstaat New York bietet starken Schutz. Regeln zu manchen Themen unterscheiden sich zwischen Bundesstaaten, behalten Sie das bei Weiterreisen im Blick.',
            when: 'Der NYC Pride March findet am letzten Sonntag im Juni statt und beschließt einen Monat voller Events. Der Herbst ist eine beliebte Reisezeit; die Winter können sehr kalt sein.',
            entry: 'Staatsangehörige von Ländern des Visa Waiver Program brauchen vor der Reise ein genehmigtes ESTA, alle anderen ein Visum. Achten Sie darauf, dass Name und Angaben genau mit dem Reisepass übereinstimmen.',
            insurance: [
                'Die Gesundheitsversorgung in den USA ist extrem teuer: Wählen Sie einen hohen Höchstbetrag für Behandlungskosten und prüfen Sie, ob der Rücktransport enthalten ist.',
                'Manche Policen verlangen, dass Sie vor dem Krankenhausbesuch die Notrufzentrale anrufen: Speichern Sie die Nummer vor dem Abflug.',
                'Winterstürme können Flüge streichen: Prüfen Sie die Leistungen bei Verspätung und verpasstem Anschluss.',
                'Wenn Sie ein Auto mieten, prüfen Sie, ob die Police die Selbstbeteiligung des Mietwagens abdeckt oder ob Sie eine eigene Deckung brauchen.'
            ]
        },
        miami: {
            name: 'Miami', country: 'Vereinigte Staaten', metaTitle: 'Miami LGBTQ+: Reiseführer und Versicherung in der Hurrikansaison | PrideFly',
            summary: 'Miami Beach, Art déco und Pride im Frühling, mit Hurrikansaison von Juni bis November.',
            intro: 'Miami Beach verbindet Art-déco-Architektur, lange Strände und eine lebendige LGBTQ+ Präsenz, vor allem in South Beach. Wilton Manors bei Fort Lauderdale ist eine weitere bekannte LGBTQ+ Community in der Nähe.',
            lgbt: 'Die Ehe für alle gilt in den gesamten USA. Florida hat in den letzten Jahren mehrere Gesetze erlassen, die LGBTQ+ Personen betreffen, insbesondere trans Personen, während Miami Beach selbst ein offenes Reiseziel bleibt. Prüfen Sie vor der Reise die aktuellen Hinweise.',
            when: 'Die Miami Beach Pride findet meist im Frühling statt. Winter und Frühling sind die beliebtesten Reisezeiten; die atlantische Hurrikansaison dauert von Juni bis November.',
            entry: 'Es gelten dieselben US-Einreiseregeln: ESTA für Staatsangehörige des Visa Waiver Program, Visum für alle anderen.',
            insurance: [
                'Buchen Sie in der Hurrikansaison? Prüfen Sie, ob die Police Stornierung oder Abbruch wegen eines benannten Sturms abdeckt und bis wann sie abgeschlossen sein muss, damit das gilt.',
                'Behandlungskosten in den USA sind sehr hoch: Wählen Sie einen hohen Höchstbetrag.',
                'Sonne, Hitze und Wassersport: Prüfen Sie die Ausschlüsse für bestimmte Wassersportarten.',
                'Diebstahl am Strand: Prüfen Sie, ob unbeaufsichtigte Gegenstände ausgeschlossen sind.'
            ]
        },
        'gran-canaria': {
            name: 'Gran Canaria', country: 'Spanien (Kanaren)', metaTitle: 'Gran Canaria LGBTQ+, Maspalomas Pride und Versicherungstipps | PrideFly',
            summary: 'Wintersonne in Maspalomas und Playa del Inglés, mit der Maspalomas Pride im Mai.',
            intro: 'Gran Canaria bietet ganzjährig Sonne, Dünen und Strände. Playa del Inglés und Maspalomas im Süden der Insel gehören zu den bekanntesten LGBTQ+ Urlaubsorten Europas, mit vielen Bars und Lokalen rund um das Yumbo Centrum.',
            lgbt: 'Es gelten die spanischen Gesetze zur Ehe für alle und gegen Diskriminierung. Der Süden der Insel ist sehr offen.',
            when: 'Die Maspalomas Pride findet meist im Mai statt, die Winter Pride im November. Der Winter ist Hochsaison für Nordeuropäer, die der Kälte entfliehen.',
            entry: 'Die Kanaren gehören zu Spanien und zum Schengen-Raum, haben aber besondere Zollregeln.',
            insurance: [
                'Reisende aus der EU können die EHIC im öffentlichen System nutzen, viele Privatkliniken in Urlaubsgebieten akzeptieren sie aber nicht: Mit einer Reisekrankenversicherung müssen Sie nicht in Vorleistung gehen.',
                'Lange Flüge aus Nordeuropa: Prüfen Sie die Leistungen bei Verspätung und verpasster Abreise.',
                'Sonne und Hitze: Die Behandlungskosten sollten Notfallversorgung umfassen.',
                'Wenn Sie ein Auto oder einen Roller mieten, prüfen Sie Unfall- und Haftpflichtdeckung.'
            ]
        },
        mykonos: {
            name: 'Mykonos', country: 'Griechenland', metaTitle: 'Mykonos LGBTQ+: Reiseführer und Reiseversicherung für Inseln | PrideFly',
            summary: 'Eine griechische Insel, bekannt für Strände und Nachtleben. Schwere medizinische Fälle werden oft aufs Festland verlegt.',
            intro: 'Mykonos auf den Kykladen verbindet weiß getünchte Gassen, Windmühlen und Strände mit internationalem Nachtleben. Die Insel empfängt seit Jahrzehnten LGBTQ+ Reisende, die Saison konzentriert sich auf den Sommer.',
            lgbt: 'Griechenland führte 2024 die gleichgeschlechtliche Ehe ein. Mykonos gehört zu den LGBTQ+ freundlichsten Orten des Landes.',
            when: 'Die Saison dauert von Mai bis Oktober, mit Höhepunkt im Juli und August. Außerhalb der Saison schließen viele Lokale.',
            entry: 'Griechenland gehört zum Schengen-Raum. Die meisten Gäste reisen über Athen an, per Flugzeug oder Fähre.',
            insurance: [
                'Die medizinische Versorgung auf der Insel ist begrenzt: Schwere Fälle müssen eventuell nach Athen verlegt werden. Stellen Sie sicher, dass Krankentransport und Rücktransport mit hohem Höchstbetrag enthalten sind.',
                'Fähren können wegen Wind (Meltemi) ausfallen: Prüfen Sie die Leistungen bei Verspätung und verpasstem Anschluss.',
                'Quad- und Rollerunfälle sind häufig: Prüfen Sie, ob sie versichert sind und ob Führerschein und Helm verlangt werden.',
                'Die Preise in der Hochsaison sind hoch: Vergleichen Sie den Storno-Höchstbetrag mit dem, was Sie im Voraus zahlen.'
            ]
        },
        rio: {
            name: 'Rio de Janeiro', country: 'Brasilien', metaTitle: 'Rio de Janeiro LGBTQ+: Reiseführer und Versicherungstipps | PrideFly',
            summary: 'Ipanema, Karneval und eine große LGBTQ+ Community, mit Sicherheitsvorkehrungen, die man ernst nehmen sollte.',
            intro: 'Rio de Janeiro ist eine der schönsten Städte der Welt, mit Stränden, Bergen und einem berühmten Karneval. Die Gegend um die Rua Farme de Amoedo in Ipanema ist ein bekannter LGBTQ+ Treffpunkt.',
            lgbt: 'Die gleichgeschlechtliche Ehe ist in Brasilien seit 2013 möglich, und Diskriminierung von LGBTQ+ Personen wird als Straftat behandelt. Gleichzeitig berichten Menschenrechtsorganisationen von hoher Gewalt gegen LGBTQ+ Personen, vor allem gegen trans Personen. Bleiben Sie also aufmerksam.',
            when: 'Der Karneval findet je nach Jahr im Februar oder März statt und ist die bekannteste und vollste Zeit. Die Pride-Parade in Copacabana wechselt jedes Jahr den Termin: Fragen Sie bei den Veranstaltern nach.',
            entry: 'EU-Bürgerinnen und -Bürger können Brasilien für kurze Aufenthalte visumfrei besuchen. Seit April 2025 brauchen Staatsangehörige der USA, Kanadas und Australiens ein E-Visum. Prüfen Sie die Regeln für Ihre Staatsangehörigkeit.',
            insurance: [
                'Gute Privatkrankenhäuser sind für Gäste teuer: Wählen Sie einen soliden Höchstbetrag für Behandlungskosten.',
                'Handy- und Taschendiebstahl ist in Menschenmengen und an Stränden häufig: Prüfen Sie die Höchstbeträge für Elektronik und ob eine Polizeianzeige verlangt wird.',
                'Zum Karneval sind Flüge und Unterkunft teuer und im Voraus bezahlt: Prüfen Sie die Storno-Höchstbeträge.',
                'Prüfen Sie, ob die Notrufzentrale rund um die Uhr auf Portugiesisch und in Ihrer Sprache erreichbar ist.'
            ]
        },
        'sao-paulo': {
            name: 'São Paulo', country: 'Brasilien', metaTitle: 'São Paulo LGBTQ+ und Pride-Parade: Reiseführer und Versicherungstipps | PrideFly',
            summary: 'Gastgeber einer der größten Pride-Paraden der Welt, auf der Avenida Paulista.',
            intro: 'São Paulo ist die größte Stadt Brasiliens, mit Restaurants, Museen und einem Nachtleben, das die ganze Woche nicht stillsteht. Die Gegend um die Rua Frei Caneca und die Avenida Paulista ist das Herz des LGBTQ+ São Paulo.',
            lgbt: 'Es gelten die brasilianischen Regeln zu Ehe und Diskriminierungsschutz. Wie in Rio berichten Menschenrechtsorganisationen von hoher Gewalt gegen LGBTQ+ Personen, treffen Sie also die üblichen Vorkehrungen, besonders nachts.',
            when: 'Die LGBT+ Pride-Parade von São Paulo findet meist im Juni auf der Avenida Paulista statt und gehört zu den größten der Welt. Die Stadt lässt sich das ganze Jahr besuchen.',
            entry: 'Es gelten dieselben Regeln wie im übrigen Brasilien: kein Visum für EU-Bürger bei kurzen Aufenthalten; E-Visum für Staatsangehörige der USA, Kanadas und Australiens seit April 2025.',
            insurance: [
                'Bei sehr großen Events gehen Dokumente oder Handys leicht verloren: Prüfen Sie die Gepäck-Höchstbeträge und die Leistung für Notfalldokumente.',
                'Die Privatkrankenhäuser in São Paulo sind gut, aber teuer: Wählen Sie einen passenden Höchstbetrag für Behandlungskosten.',
                'Starke Sommerregen können Überschwemmungen und Verspätungen verursachen: Prüfen Sie die Leistung bei Verspätung.',
                'Bei Reisen durch mehrere brasilianische Städte prüfen Sie, ob Inlandsflüge versichert sind.'
            ]
        },
        bangkok: {
            name: 'Bangkok', country: 'Thailand', metaTitle: 'Bangkok LGBTQ+: Einreise nach Thailand und Versicherungstipps | PrideFly',
            summary: 'Das thailändische Gesetz zur Ehe für alle trat 2025 in Kraft. Die Bangkok Pride findet im Juni statt.',
            intro: 'Bangkok verbindet Tempel, Märkte, Streetfood und ein großes LGBTQ+ Nachtleben, vor allem in Silom. Es ist auch das Tor zu den thailändischen Inseln und zum übrigen Südostasien.',
            lgbt: 'Thailands Gesetz zur Ehe für alle trat im Januar 2025 in Kraft, als erstes in Südostasien. Das Land ist für seine sichtbare LGBTQ+ Community bekannt, außerhalb der großen Städte können die Einstellungen aber konservativer sein.',
            when: 'Die Bangkok Pride findet im Juni statt. Von November bis Februar ist es kühler und trockener; der April ist der heißeste Monat, dann wird Songkran (das thailändische Neujahr) gefeiert.',
            entry: 'Viele Nationalitäten, darunter EU-Bürger, können für eine begrenzte Zeit visumfrei nach Thailand einreisen, die erlaubte Dauer hat sich aber zuletzt geändert. Alle ausländischen Gäste müssen vor der Ankunft online die Thailand Digital Arrival Card (TDAC) ausfüllen.',
            insurance: [
                'Die Privatkrankenhäuser in Bangkok sind hervorragend, aber teuer: Eine Reisekrankenversicherung ist unverzichtbar.',
                'Rollerunfälle gehören in Thailand zu den häufigsten Schadenursachen: Prüfen Sie, ob Motorräder versichert sind und ob Sie einen gültigen Führerschein und Helm brauchen.',
                'Langstreckenflüge mit Umstieg: Prüfen Sie die Leistung bei verpasstem Anschluss.',
                'Wenn Sie auf die Inseln fahren, prüfen Sie die Deckung für Wassersport und medizinische Evakuierung.'
            ]
        }
    },
    guides: {
        compare: {
            title: 'Reiseversicherungen vergleichen, Schritt für Schritt',
            metaTitle: 'Reiseversicherungen vergleichen (Checkliste für LGBTQ+ Reisende) | PrideFly',
            description: 'Eine praktische Checkliste zum Vergleich von Reiseversicherungen: Höchstbeträge, Rücktransport, Stornierung, Selbstbeteiligung, Ausschlüsse und wer als Partner oder Familie gilt.',
            intro: 'Reiseversicherungen nur nach dem Preis zu vergleichen ist der häufigste Fehler. Zwei Policen können gleich viel kosten und im Ernstfall zu sehr unterschiedlichen Rechnungen führen. Nutzen Sie diese Checkliste bei jedem Versicherer.',
            blocks: [
                { h: '1. Beginnen Sie mit der Reise, nicht mit dem Preis', p: ['Notieren Sie, wohin Sie reisen, wie lange, mit wem und wie viel Sie im Voraus bezahlen (Flüge, Unterkunft, Events). Diese vier Antworten entscheiden, welche Leistungen am wichtigsten sind.'] },
                { h: '2. Behandlungskosten und Rücktransport', p: ['Das ist die wichtigste Leistung. Prüfen Sie den Höchstbetrag für Behandlungskosten im Ausland und ob Rücktransport oder Krankentransport enthalten ist. Für die USA, Kanada oder Fernreisen wählen Sie hohe Höchstbeträge. Für ein Schengen-Visum muss die Police mindestens 30.000 € abdecken.'] },
                { h: '3. Die Selbstbeteiligung jeder Leistung', p: ['Die Selbstbeteiligung ist der Betrag, den Sie in jedem Schadenfall selbst zahlen. Sie kann bei Behandlungskosten, Gepäck und Stornierung unterschiedlich sein. Vergleichen Sie sie so sorgfältig wie den Preis: Eine günstigere Police mit hoher Selbstbeteiligung kann Sie mehr kosten. Siehe [unseren Ratgeber zur Selbstbeteiligung](guide:excess).'] },
                { h: '4. Stornierung: versicherte Gründe und Höchstbeträge', p: ['Die Stornoleistung zahlt nur bei den in der Police genannten Gründen (zum Beispiel einer schweren Erkrankung). Prüfen Sie die Liste, den Höchstbetrag und ob die Erkrankung von Partner oder Angehörigen abgedeckt ist und wie die Police diese definiert. Mehr unter [Stornierung und Verspätungen](guide:cancellation).'] },
                { h: '5. Wer versichert ist', p: ['Wenn Sie als Paar oder mit Freunden reisen, prüfen Sie, wie die Police „Partner“, „Familie“ und „Mitreisende“ definiert. Manche verlangen eine Ehe oder eine gemeinsame Adresse. Siehe [Paare und Wahlfamilie](guide:couples).'] },
                { h: '6. Ausschlüsse', list: ['Vorerkrankungen und ob sie angegeben werden müssen.', 'Sport und Aktivitäten (Roller, Tauchen, Skifahren).', 'Vorfälle im Zusammenhang mit Alkohol oder Drogen.', 'Reisen in Länder mit offizieller Reisewarnung.', 'Unbeaufsichtigt gelassene Wertsachen.'] },
                { h: '7. Notruf und Schadenmeldung', p: ['Prüfen Sie, ob es eine Notrufzentrale rund um die Uhr gibt, in welchen Sprachen, und wie Schäden gemeldet werden. Bewahren Sie Belege und Anzeigen auf: Fast jede Schadenmeldung braucht sie.'] },
                { h: 'Kurz-Checkliste', list: ['Höchstbetrag für Behandlungskosten passend zum Reiseziel', 'Rücktransport enthalten', 'Selbstbeteiligung jeder Leistung bekannt', 'Stornogründe und Höchstbetrag', 'Definition von Partner und Familie', 'Wichtigste Ausschlüsse gelesen', '24-Stunden-Notrufnummer gespeichert'] }
            ]
        },
        excess: {
            title: 'Die Selbstbeteiligung erklärt: was Sie selbst zahlen',
            metaTitle: 'Selbstbeteiligung bei der Reiseversicherung erklärt | PrideFly',
            description: 'Was die Selbstbeteiligung in der Reiseversicherung ist, wie sie bei Behandlungskosten, Gepäck und Stornierung funktioniert und warum Sie sie vor dem Abschluss immer prüfen sollten.',
            intro: 'Die Selbstbeteiligung ist der Teil eines Schadens, den Sie selbst zahlen, bevor der Versicherer den Rest übernimmt. Sie ist eine der wichtigsten Zahlen einer Police und eine der am leichtesten übersehenen. Bei PrideFly lassen wir sie nie weg.',
            blocks: [
                { h: 'So funktioniert es', p: ['Hat Ihre Police beim Gepäck 100 € Selbstbeteiligung und Sie melden 400 € für eine gestohlene Tasche, zahlt der Versicherer 300 € und Sie tragen 100 €. Diese Zahlen sind nur ein Beispiel: Jede Police legt ihre eigenen fest.'] },
                { h: 'Sie kann je nach Leistung anders sein', p: ['Dieselbe Police kann bei Behandlungskosten keine Selbstbeteiligung haben, beim Gepäck einen festen Betrag und bei der Stornierung einen Prozentsatz. Lesen Sie die Leistungstabelle Zeile für Zeile.'] },
                { h: 'Pro Schaden, pro Person oder pro Reise', p: ['Prüfen Sie, ob die Selbstbeteiligung pro Schaden, pro Person oder pro Reise gilt. Meldet ein Paar zwei Gepäckstücke, kann eine Selbstbeteiligung pro Person zweimal anfallen.'] },
                { h: 'Niedriger Preis, höhere Selbstbeteiligung', p: ['Günstigere Policen haben oft eine höhere Selbstbeteiligung. Manche Versicherer bieten an, sie gegen Aufpreis zu senken oder zu streichen. Vergleichen Sie die Gesamtkosten: Preis plus die Selbstbeteiligung, die Sie realistischerweise zahlen könnten.'] },
                { h: 'Unsere Regel', p: ['In unseren Ratgebern wird die Selbstbeteiligung immer genannt, nie weggelassen. Wenn Sie Angebote im HelloSafe-Vergleich vergleichen, suchen Sie die Selbstbeteiligung jeder Leistung und prüfen Sie sie vor dem Abschluss in den Vertragsunterlagen, auch wenn die Information in einer anderen Sprache ist.'] }
            ]
        },
        safety: {
            title: 'Sicher reisen in Länder, in denen LGBTQ+ sein strafbar ist',
            metaTitle: 'LGBTQ+ Reisesicherheit in Risikoländern | PrideFly',
            description: 'Sachliche, praktische Hinweise für LGBTQ+ Reisende in Länder, die gleichgeschlechtliche Beziehungen bestrafen oder LGBTQ+ Ausdruck einschränken, und was Sie bei der Reiseversicherung prüfen sollten.',
            intro: 'Viele LGBTQ+ Reisende besuchen Länder, arbeiten dort oder steigen dort um, in denen gleichgeschlechtliche Beziehungen illegal sind oder LGBTQ+ Ausdruck eingeschränkt wird. Dieser Ratgeber will Ihnen nicht sagen, wohin Sie nicht reisen sollen. Er soll Ihnen helfen, gut informiert zu entscheiden und sicherer zu reisen.',
            blocks: [
                { h: 'Kennen Sie die Gesetze am Reiseziel', p: ['Laut der Datenbank von ILGA World stellen noch Dutzende Länder einvernehmliche gleichgeschlechtliche Beziehungen unter Strafe. Darunter sind beliebte Urlaubs- oder Umsteigeziele wie die Vereinigten Arabischen Emirate, Katar, Marokko, Malaysia, die Malediven und Jamaika. In einigen Ländern, etwa Iran, Saudi-Arabien und Uganda, sieht das Gesetz in bestimmten Fällen die Todesstrafe vor.', 'Anderswo richtet sich das Gesetz gegen den Ausdruck statt gegen Beziehungen: Russland etwa hat die „internationale LGBT-Bewegung“ als extremistisch eingestuft, und Ungarn hat Pride-Versammlungen eingeschränkt. Trans und nicht-binäre Personen können bei Dokumenten und Kontrollen besonderen Risiken begegnen.'] },
                { h: 'Lesen Sie die offiziellen Reisehinweise', p: ['Die Reisehinweise der Regierungen haben meist einen Abschnitt für LGBTQ+ Reisende. Lesen Sie die Ihres Landes und, wenn hilfreich, auch andere: zum Beispiel die des Auswärtigen Amts, des britischen Foreign Office, des französischen Außenministeriums oder das portugiesische Portal das Comunidades. Tragen Sie sich in die Krisenvorsorgeliste Ihres Landes ein, wenn es eine gibt (in Deutschland: Elefand).'] },
                { h: 'Praktische Vorsichtsmaßnahmen', list: ['Vorsicht bei Dating-Apps: In manchen Ländern haben Polizei und Kriminelle sie für Fallen genutzt.', 'Überlegen Sie, was auf Ihrem Handy und in sozialen Netzwerken zu sehen ist, falls Geräte an der Grenze kontrolliert werden.', 'Buchen Sie Unterkünfte, die Paare akzeptieren; mit zwei Einzelbetten vermeiden Sie Fragen beim Check-in.', 'Haben Sie die Kontaktdaten Ihrer Botschaft oder Ihres Konsulats und der Notrufzentrale Ihres Versicherers dabei.', 'Teilen Sie Ihre Reiseroute mit einer Vertrauensperson.'] },
                { h: 'Reiseversicherung an diesen Reisezielen', p: ['Prüfen Sie, ob die Police gültig bleibt, wenn Ihre Regierung von allen oder nicht notwendigen Reisen in das Land abrät: Viele Policen schließen solche Regionen aus. Prüfen Sie auch, wie die Notrufzentrale Notfälle diskret behandelt und in welchen Sprachen.', 'Lesen Sie, wie die Police Vorfälle behandelt, die sich aus illegalen Handlungen ergeben. Fragen Sie den Versicherer direkt, wenn der Wortlaut unklar ist: Sie haben vor dem Abschluss Anspruch auf eine klare Antwort.'] },
                { h: 'Wenn etwas passiert', p: ['Wenden Sie sich so schnell wie möglich an Ihre Botschaft oder Ihr Konsulat und danach an die Notrufzentrale Ihres Versicherers. Bewahren Sie Kopien aller Dokumente und Anzeigen auf.'] }
            ]
        },
        visas: {
            title: 'Visa und Einreisebestimmungen: was die Reiseversicherung damit zu tun hat',
            metaTitle: 'Visa, ETIAS, ESTA, britische ETA und Reiseversicherung | PrideFly',
            description: 'Versicherungspflicht beim Schengen-Visum, die EU-Einreisesysteme (EES und ETIAS), das US-ESTA, die britische ETA und weitere Reisegenehmigungen, erklärt für LGBTQ+ Reisende.',
            intro: 'Immer mehr Länder verlangen vor der Reise eine Online-Genehmigung, und manche einen Nachweis über eine Reiseversicherung. Kümmern Sie sich lange vor der Abreise darum: Ein fehlendes Dokument ist selten versichert.',
            blocks: [
                { h: 'Schengen-Visum: Versicherung ist Pflicht', p: ['Wenn Sie ein Schengen-Visum brauchen, müssen Sie eine in allen Schengen-Staaten gültige Reisekrankenversicherung mit mindestens 30.000 € Deckung für medizinische Notfälle und Rücktransport für den gesamten Aufenthalt nachweisen. Lassen Sie sich vom Versicherer eine Bescheinigung ausstellen, die diese Punkte nennt.'] },
                { h: 'EES und ETIAS', p: ['Das Einreise-/Ausreisesystem der EU (EES) erfasst Reisende von außerhalb der EU an der Grenze mit Fingerabdrücken und Foto. ETIAS, eine Reisegenehmigung für visumfreie Reisende, soll im letzten Quartal 2026 mit einer Übergangszeit starten. Prüfen Sie den aktuellen Stand auf der offiziellen EU-Website travel-europe.europa.eu und meiden Sie inoffizielle Seiten mit Zusatzgebühren.'] },
                { h: 'USA: ESTA oder Visum', p: ['Staatsangehörige von Ländern des Visa Waiver Program brauchen ein genehmigtes ESTA, alle anderen ein Visum. Beantragen Sie es auf der offiziellen Regierungswebsite und prüfen Sie, ob alle Angaben mit dem Reisepass übereinstimmen.'] },
                { h: 'Vereinigtes Königreich: ETA', p: ['Die meisten visumfreien Reisenden, auch EU-Bürger, brauchen vor der Reise ins Vereinigte Königreich eine elektronische Reisegenehmigung. EU-Bürger müssen mit Reisepass reisen.'] },
                { h: 'Weitere Reiseziele', p: ['Kanada (eTA), Australien (ETA oder eVisitor), Brasilien (E-Visum für einige Nationalitäten seit 2025) und Thailand (digitale Einreisekarte) haben eigene Regeln. Manche Länder verlangen an der Grenze einen Versicherungs- oder Finanznachweis.'] },
                { h: 'Namen, Geschlechtseintrag und Dokumente', p: ['Der Name auf Ticket, Reisegenehmigung und Versicherung muss genau mit dem Reisepass übereinstimmen. Wenn Sie Namen oder Geschlechtseintrag geändert haben, reisen Sie mit dem aktualisierten Pass und achten Sie darauf, dass alle Buchungen ihn verwenden. Manche Länder erkennen den Geschlechtseintrag „X“ möglicherweise nicht an: Prüfen Sie das vor der Reise.'] },
                { h: 'HIV und Einreisebestimmungen', p: ['Einige wenige Länder haben noch HIV-bezogene Einreise- oder Aufenthaltsbeschränkungen, meist für lange Aufenthalte. Wenn Sie das betrifft, prüfen Sie vor dem Visumantrag offizielle Quellen oder Organisationen, die diese Regeln verfolgen.'] }
            ]
        },
        cancellation: {
            title: 'Reisestornierung, Verspätungen und verpasste Anschlüsse',
            metaTitle: 'Reiserücktritt und Flugverspätung: Leistungen erklärt | PrideFly',
            description: 'Was die Reiserücktrittsversicherung abdeckt, der Unterschied zwischen Versicherung und EU-Fluggastrechten und was Sie bei Pride-Reisen und Events prüfen sollten.',
            intro: 'Die Stornoleistung erstattet im Voraus bezahlte Kosten, die Sie verlieren, wenn Sie aus einem in der Police genannten Grund nicht reisen können. Die Verspätungsleistung hilft bei Zusatzkosten, wenn Ihre Reise gestört wird. Keine deckt alles ab, daher lohnt es sich, die Grenzen zu kennen.',
            blocks: [
                { h: 'Was die Stornierung meist abdeckt', p: ['Policen nennen die versicherten Gründe, etwa schwere Erkrankung, Unfall oder Tod der versicherten Person oder eines nahen Angehörigen oder bestimmte schwere Ereignisse zu Hause. Eine Meinungsänderung gehört nicht dazu. Lesen Sie die Liste und wie „naher Angehöriger“ definiert ist.'] },
                { h: 'Früh abschließen', p: ['Der Stornoschutz beginnt in der Regel mit dem Abschluss der Police. Wenn Sie eine Pride-Reise Monate im Voraus buchen, schützt Sie ein gleichzeitiger Abschluss länger. Manche Versicherer setzen eine Frist nach der Buchung.'] },
                { h: 'Wenn ein Event abgesagt wird', p: ['Wird ein Festival oder Pride-Event abgesagt oder verschoben, ist das für sich genommen oft kein versicherter Grund, die Reise zu stornieren. Prüfen Sie die Ticketbedingungen und die Liste der versicherten Gründe.'] },
                { h: 'Flugverspätungen: Versicherung und Ihre Rechte', p: ['Nach EU-Recht (Verordnung 261/2004) haben Fluggäste auf Flügen ab der EU, oder in die EU mit einer EU-Airline, bei langen Verspätungen oder Annullierungen unter Umständen Anspruch auf Betreuung und eine Ausgleichszahlung von 250 € bis 600 €, außer bei außergewöhnlichen Umständen. Diese wird bei der Airline geltend gemacht. Die Reiseversicherung kann je nach Police Zusatzkosten abdecken, etwa eine Hotelnacht oder einen verpassten Anschluss. Die EU diskutiert Änderungen dieser Regeln, prüfen Sie daher die geltende Fassung.'] },
                { h: 'Verpasste Anschlüsse', p: ['Wenn Sie mit getrennten Tickets reisen, haften die Airlines nicht für einen verpassten Anschluss. Manche Policen decken ihn ab, mit Bedingungen zur Mindestumsteigezeit.'] },
                { h: 'Checkliste', list: ['Versicherte Gründe und Definition von Angehörigen', 'Höchstbetrag pro Person', 'Selbstbeteiligung bei der Stornierung', 'Verspätung: ab wie vielen Stunden und wie viel', 'Verpasster Anschluss bei getrennten Tickets'] }
            ]
        },
        medical: {
            title: 'Medizinische Versorgung und Reisen mit Medikamenten',
            metaTitle: 'Reisekrankenversicherung und Reisen mit Medikamenten, auch HIV-Medikamenten | PrideFly',
            description: 'Wie die Reisekrankenversicherung funktioniert, Vorerkrankungen und die praktische Planung für Reisen mit Medikamenten, auch HIV-Therapie und PrEP. Keine medizinische Beratung.',
            intro: 'Behandlungskosten und Rücktransport sind der Kern der Reiseversicherung. Wenn Sie regelmäßig Medikamente nehmen, auch eine HIV-Therapie oder PrEP, vermeidet etwas Planung Probleme an der Grenze und im Ausland. Dieser Ratgeber behandelt die Reiseplanung und ist keine medizinische Beratung: Sprechen Sie mit Ihrer Ärztin oder Ihrem Arzt über Ihre Gesundheit.',
            blocks: [
                { h: 'Behandlungskosten und Rücktransport', p: ['Prüfen Sie den Höchstbetrag für Behandlungskosten, ob Krankentransport und Rücktransport enthalten sind und ob Sie vor einer Behandlung die Notrufzentrale anrufen müssen. In den USA und an anderen teuren Reisezielen machen hohe Höchstbeträge einen Unterschied.'] },
                { h: 'EHIC und Reiseversicherung', p: ['Wer in der EU lebt, sollte bei Reisen in Europa die Europäische Krankenversicherungskarte dabeihaben. Sie gibt Zugang zur öffentlichen Versorgung zu denselben Bedingungen wie für Einheimische, deckt aber weder Rücktransport, Privatkliniken noch Reisekosten. Die Reiseversicherung ergänzt sie.'] },
                { h: 'Vorerkrankungen', p: ['Viele Policen fragen nach Vorerkrankungen, und manche schließen sie aus oder begrenzen sie. Antworten Sie ehrlich: Eine nicht angegebene Erkrankung kann zur Ablehnung einer Leistung führen. Gesundheitsdaten, die Sie angeben, sind besonders geschützte Daten.'] },
                { h: 'Reisen mit Medikamenten', list: ['Nehmen Sie genug Medikamente für die ganze Reise und ein paar Tage mehr mit.', 'Tragen Sie sie im Handgepäck, in der Originalverpackung.', 'Haben Sie ein Rezept oder ein ärztliches Attest dabei, am besten auf Englisch, mit dem Wirkstoffnamen jedes Medikaments.', 'Prüfen Sie die Regeln des Reiseziels: Manche Länder begrenzen Mengen oder verbieten bestimmte Wirkstoffe.', 'Wenn Ihre Medikamente gekühlt werden müssen, planen Sie die Reise entsprechend.'] },
                { h: 'HIV-Therapie und PrEP', p: ['Menschen mit HIV können in die meisten Länder ohne Einschränkungen reisen, einige wenige haben aber noch HIV-bezogene Einreise- oder Aufenthaltsregeln, meist für lange Aufenthalte. Bei kurzen Reisen kommt es vor allem darauf an, genug Medikamente mitzunehmen, die Dokumente dabeizuhaben und zu wissen, wie Sie bei Verlust Hilfe bekommen. Prüfen Sie, wie Ihre Police bestehende Erkrankungen behandelt, und fragen Sie den Versicherer, wenn etwas unklar ist.'] },
                { h: 'Sexuelle Gesundheit auf Reisen', p: ['Informieren Sie sich, wo es am Reiseziel eine Klinik oder Apotheke gibt, und speichern Sie die Nummer der Notrufzentrale Ihres Versicherers, die Sie meist an medizinische Dienste vermitteln kann.'] }
            ]
        },
        baggage: {
            title: 'Gepäckversicherung: verlorenes, verspätetes und gestohlenes Gepäck',
            metaTitle: 'Gepäckversicherung bei Reisen erklärt | PrideFly',
            description: 'Was die Gepäckversicherung bei Verlust, Verspätung oder Diebstahl zahlt, Höchstbeträge pro Gegenstand, die Selbstbeteiligung und was am Flughafen zu tun ist.',
            intro: 'Die Gepäckversicherung hilft, wenn Ihr Gepäck verloren geht, beschädigt wird, verspätet ankommt oder gestohlen wird. Die Höchstbeträge sind oft niedriger als gedacht: Prüfen Sie sie, bevor Sie teure Outfits oder Elektronik einer Police anvertrauen.',
            blocks: [
                { h: 'Verspätetes Gepäck', p: ['Kommt Ihr Koffer verspätet, zahlen manche Policen nach einer Mindestwartezeit notwendige Einkäufe. Bewahren Sie die Belege und den am Flughafen erstellten Schadensbericht der Airline (PIR) auf.'] },
                { h: 'Verlorenes oder beschädigtes Gepäck', p: ['Zuerst haftet nach internationalen Regeln die Airline. Die Reiseversicherung kann den Rest übernehmen, bis zu ihrem Höchstbetrag und nach Abzug der Selbstbeteiligung. Melden Sie das Problem am Flughafen, bevor Sie die Gepäckausgabe verlassen.'] },
                { h: 'Diebstahl', p: ['Bei Diebstahl verlangen Versicherer meist eine Polizeianzeige innerhalb einer bestimmten Frist. Unbeaufsichtigte Gegenstände, etwa am Strand oder im Auto, sind oft ausgeschlossen.'] },
                { h: 'Höchstbeträge pro Gegenstand und Wertsachen', p: ['Die meisten Policen haben einen Höchstbetrag pro Gegenstand und einen niedrigeren für Wertsachen wie Handys, Kameras und Schmuck. Für Festival-Outfits oder teure Ausrüstung prüfen Sie, ob eine eigene Versicherung sinnvoller ist.'] },
                { h: 'Checkliste', list: ['Gesamthöchstbetrag für Gepäck', 'Höchstbeträge pro Gegenstand und für Wertsachen', 'Selbstbeteiligung beim Gepäck', 'Verspätung: ab wie vielen Stunden', 'Frist für die Polizeianzeige bei Diebstahl'] }
            ]
        },
        couples: {
            title: 'Paare, Wahlfamilie und Dokumente',
            metaTitle: 'Reiseversicherung für LGBTQ+ Paare und Wahlfamilie | PrideFly',
            description: 'Wie Reiseversicherungen Partner, Familie und Mitreisende definieren, Paar- und Familienpolicen und Reisen mit Dokumenten, die zu Ihrem Namen und Geschlecht passen.',
            intro: 'Viele LGBTQ+ Menschen reisen mit einer Partnerin oder einem Partner, mit der oder dem sie nicht verheiratet sind, oder mit ihrer Wahlfamilie: den Freundinnen und Freunden, die Familie sind. Policen haben ihre eigenen Definitionen, und die zählen, wenn Sie stornieren oder einen Schaden melden müssen.',
            blocks: [
                { h: "Vor der Buchung", p: ["Erkrankt vor der Abreise ein Freund, mit dem Sie ein Hotelzimmer teilen, prüfen Sie, wer als mitreisende Person gilt und ob eine gemeinsame Buchung erforderlich ist. Paare sollten nachlesen, welcher Nachweis für einen gemeinsamen Wohnsitz verlangt wird."] },
                { h: 'Wer gilt für den Versicherer als „Partner“?', p: ['Manche Policen decken nur Ehepartner ab; andere schließen eingetragene Lebenspartner oder Partner mit gemeinsamer Adresse ein, manchmal erst nach einer Mindestdauer. Wenn Sie nicht verheiratet sind, prüfen Sie die Definition, bevor Sie eine Paarpolice abschließen.'] },
                { h: 'Stornieren wegen eines geliebten Menschen', p: ['Die Stornierung deckt meist schwere Erkrankung oder Tod eines „nahen Angehörigen“ ab. Oft sind damit Ehepartner, Eltern, Kinder und Geschwister gemeint. Die Wahlfamilie zählt möglicherweise nicht. Wenn ein wichtiger Mensch nicht unter die Definition fällt, überlegen Sie, ihn als Mitreisenden zu versichern, oder fragen Sie den Versicherer.'] },
                { h: 'Paar-, Gruppen- und Familienpolicen', p: ['Paar- und Familienpolicen können günstiger sein als getrennte Policen. Prüfen Sie, ob eine „Familien“-Police rechtliche Bindungen oder eine gemeinsame Adresse verlangt und ob jede Person die vollen Höchstbeträge oder einen geteilten Höchstbetrag hat.'] },
                { h: 'Namen und Geschlechtseintrag', p: ['Ihr Name und Ihre Angaben müssen auf Tickets, Reisegenehmigungen und der Police mit dem Reisepass übereinstimmen. Wenn Ihr Pass nach einer Namens- oder Geschlechtsänderung noch nicht aktualisiert ist, buchen Sie mit dem Namen in dem Pass, mit dem Sie reisen. Nehmen Sie bei Bedarf unterstützende Dokumente mit.'] },
                { h: 'Medizinische Entscheidungen im Ausland', p: ['In manchen Ländern wird ein unverheirateter Partner im Krankenhaus möglicherweise nicht als Angehöriger anerkannt. Überlegen Sie, ein Dokument mitzunehmen, das festhält, wer kontaktiert werden soll, und wenn möglich rechtliche Dokumente, die Ihre Beziehung anerkennen.'] }
            ]
        },
        pride: {
            title: 'Pride-Reisen und Events: ein Planungsratgeber',
            metaTitle: 'Kalender für Pride-Reisen und Events mit Versicherungstipps | PrideFly',
            description: 'Wann die großen Pride-Events meist stattfinden, wie Sie eine Pride-Reise planen und was Sie bei der Reiseversicherung für große Events prüfen sollten.',
            intro: 'Pride-Reisen gehören zu den besonderen Reisen des Jahres und zu den gefragtesten: Flüge und Hotels sind ausgebucht, die Preise steigen. Planen Sie früh und wählen Sie eine Versicherung, die zu Ihren Vorauszahlungen passt.',
            blocks: [
                { h: "Vor der Buchung", p: ["Angenommen, die Parade fällt aus, der Flug findet aber statt. Prüfen Sie, ob dieser Rücktrittsgrund versichert ist. Addieren Sie die erstattungsfähigen Stornokosten und prüfen Sie, ob der Selbstbehalt pro Person oder Schadenfall gilt."] },
                { h: 'Wann die großen Events meist stattfinden', list: ['Februar/März: Karneval in Sitges und in Rio de Janeiro.', 'Mai: Maspalomas Pride auf Gran Canaria.', 'Juni: Lissabon, Paris, New York, São Paulo, Bangkok und viele weitere Städte.', 'Ende Juni/Juli: Madrid (MADO), London, Barcelona.', 'Juli: Christopher Street Day in Berlin.', 'Ende Juli/August: Pride Amsterdam und die Canal Parade.'] },
                { h: 'Termine prüfen', p: ['Die Termine ändern sich jedes Jahr: Prüfen Sie sie vor der Buchung immer bei den offiziellen Veranstaltern.'] },
                { h: 'Tipps für die Planung', list: ['Buchen Sie Flüge und Unterkunft früh und prüfen Sie die Stornobedingungen.', 'Wählen Sie eine Unterkunft nahe den Events oder mit guter Nachtverbindung.', 'Trinken Sie Wasser, nutzen Sie Sonnenschutz und machen Sie Pausen: Sommerevents sind lang und heiß.', 'Vereinbaren Sie mit Ihrer Gruppe einen Treffpunkt, falls die Handys ausfallen.'] },
                { h: 'Versicherung für Pride-Reisen', p: ['Vergleichen Sie den Storno-Höchstbetrag mit Ihren Vorauszahlungen, die Selbstbeteiligung bei Gepäck und Handys sowie die Behandlungskosten für Notfälle. Wird das Event abgesagt, ist das für sich genommen oft kein versicherter Grund: Lesen Sie die Police. Siehe auch [Stornierung und Verspätungen](guide:cancellation).'] },
                { h: 'WorldPride und EuroPride', p: ['WorldPride und EuroPride wechseln die Gastgeberstadt und ziehen Gäste aus aller Welt an. Wenn Sie hinfahren möchten, buchen Sie früh und prüfen Sie die Visa- und Einreiseregeln des Gastgeberlandes.'] }
            ]
        },
        capitals: {
            title: 'LGBTQ+ freundliche Hauptstädte für die nächste Städtereise',
            metaTitle: 'LGBTQ+ freundliche Hauptstädte in Europa und weltweit | PrideFly',
            description: 'Europäische und internationale Hauptstädte, die für ihre Offenheit gegenüber LGBTQ+ Reisenden bekannt sind, mit rechtlichem Kontext und Versicherungspunkten.',
            intro: 'In Hauptstädten sind Rechte, Communities und Kultur von LGBTQ+ Menschen oft am sichtbarsten. Diese Städte verbinden eine offene Atmosphäre mit guten Verbindungen. Jede hat eigene praktische Punkte für die Versicherung.',
            blocks: [
                { h: 'Lissabon, Madrid, Paris und Berlin', p: ['[Lissabon](dest:lisbon), [Madrid](dest:madrid), [Paris](dest:paris) und [Berlin](dest:berlin) liegen im Schengen-Raum und haben die Ehe für alle. Reisende aus der EU können die EHIC in der öffentlichen Versorgung nutzen, sie deckt aber keinen Rücktransport: Die Reiseversicherung schließt die Lücken.'] },
                { h: 'Amsterdam und London', p: ['[Amsterdam](dest:amsterdam) ist die Hauptstadt des ersten Landes, das 2001 die Ehe für gleichgeschlechtliche Paare öffnete. [London](dest:london) hat eine der größten Szenen der Welt, doch die meisten Gäste brauchen jetzt vor der Reise eine ETA.'] },
                { h: 'Weitere europäische Hauptstädte', p: ['Kopenhagen (Dänemark schuf 1989 als erstes Land die eingetragene Partnerschaft), Reykjavík (Island hat seit 2010 die Ehe für alle), Brüssel (Belgien, seit 2003), Dublin (Irland stimmte 2015 per Referendum für die Ehe für alle) und Wien (Österreich, seit 2019) sind ebenfalls gute Ziele.'] },
                { h: 'Außerhalb Europas', p: ['[Bangkok](dest:bangkok) ist die Hauptstadt des ersten Landes in Südostasien mit Ehe für alle (2025). Buenos Aires (Argentinien, 2010) und Mexiko-Stadt (das 2009 die gleichgeschlechtliche Ehe beschloss) gehören zu den offensten Hauptstädten Lateinamerikas. Für Fernreisen wählen Sie hohe Höchstbeträge für Behandlungskosten.'] },
                { h: 'Versicherung für Städtereisen', list: ['Diebstahl und Taschendiebe: Prüfen Sie die Höchstbeträge für Gepäck und Wertsachen sowie die Selbstbeteiligung.', 'Streiks und Verspätungen: Prüfen Sie die Verspätungsleistung.', 'Im Voraus bezahlte Hotels und Shows: Vergleichen Sie den Storno-Höchstbetrag mit der Gesamtsumme.'] }
            ]
        }
    }
};
export default de;
