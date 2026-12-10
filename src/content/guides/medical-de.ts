import type { Guide } from '../types';

// Ratgeber „Reiseversicherung mit HIV“ (Schlüssel `medical`, URL bleibt: /de/ratgeber/medizinische-versorgung-und-medikamente). Geprüft am 2026-12-10.
const medical: Guide = {
    title: 'Reiseversicherung mit HIV: Was Sie angeben müssen, Leistungen und Medikamente',
    metaTitle: 'Reiseversicherung mit HIV: Angaben, Leistungen, Medikamente | PrideFly',
    description: 'Gibt es eine Reiseversicherung mit HIV? In der Regel ja. Was Sie angeben müssen, was versichert ist, Medikamente und PrEP mitnehmen, Länder mit HIV-Einreiseregeln.',
    intro: 'Ein Leben mit HIV hindert Sie weder am Reisen noch am Abschluss einer Reiseversicherung. Die meisten Menschen mit HIV können sich versichern, und viele Tarife zahlen auch HIV-bezogene Schäden, besonders wenn die Therapie stabil ist. Wichtig ist, HIV anzugeben, wenn der Versicherer danach fragt, die Ausschlüsse und die Selbstbeteiligung zu lesen und die Medikamente zu planen. Dieser Ratgeber ist eine Information zur Reiseplanung, keine medizinische oder rechtliche Beratung: Für Ihre Gesundheit sprechen Sie mit Ihrer HIV-Schwerpunktpraxis oder Ihrer Ärztin bzw. Ihrem Arzt.',
    answer: {
        h: 'Die kurze Antwort',
        p: '**Ja, eine Reiseversicherung mit HIV ist in der Regel möglich.** HIV wird normalerweise als Vorerkrankung behandelt, deshalb sollten Sie es angeben, wenn der Versicherer nach Ihrer Gesundheit fragt. Leistungen und Preis hängen vom Versicherer und von Ihrer Situation ab: Wer stabil behandelt wird, zahlt oft nur einen kleinen Aufschlag, eine instabile Situation kann teurer oder schwerer versicherbar sein. Vergleichen Sie Angebote, lesen Sie die Gesundheitsfragen und die Ausschlüsse und prüfen Sie die Selbstbeteiligung, bevor Sie abschließen.'
    },
    midCta: {
        after: 2,
        title: 'Bereit, Reiseversicherungen zu vergleichen?',
        text: 'Beantworten Sie die Gesundheitsfragen ehrlich und vergleichen Sie die Angebote nebeneinander im HelloSafe-Vergleich. Prüfen Sie bei jedem Angebot die Ausschlüsse und die Selbstbeteiligung.'
    },
    blocks: [
        { h: 'Muss man HIV bei der Reiseversicherung angeben?', p: [
            'In den meisten Fällen ja. HIV wird normalerweise als Vorerkrankung behandelt; wenn der Versicherer nach Ihrer Krankengeschichte fragt, sollten Sie es angeben. Wenn Sie gefragt werden und es weglassen, kann der Versicherer einen HIV-bezogenen Schaden ablehnen und den Vertrag kündigen. Wählen Sie einen Tarif, der Vorerkrankungen ausschließt, kann es außerdem schwierig werden, auch eine Erkrankung erstattet zu bekommen, die nichts mit HIV zu tun hat.',
            'Ihre Angaben sind Gesundheitsdaten, die das Datenschutzrecht als besonders sensible personenbezogene Daten behandelt. Der Versicherer nutzt sie, um zu entscheiden, ob und zu welchem Preis er Sie versichert. Einige Versicherer verlangen die Angabe von HIV nicht, wenn bestimmte Bedingungen erfüllt sind, etwa eine stabile Therapie und eine nicht nachweisbare Viruslast. Solche Regeln sind von Versicherer zu Versicherer verschieden: Lesen Sie die Bedingungen, statt sie vorauszusetzen.'
        ] },
        { h: 'Was der Versicherer fragen kann', p: [
            'Halten Sie die Antworten bereit, bevor Sie ein Angebot anfordern. Nach Angaben der Organisation aidsmap bekommen Menschen mit stabiler Therapie, nicht nachweisbarer Viruslast und mehr als 350 CD4-Zellen oft Versicherungsschutz für nur einen geringen Aufpreis. Ist Ihre Situation weniger stabil, etwa weil Sie auf Testergebnisse warten oder kürzlich im Krankenhaus waren, kann der Schutz teurer oder schwerer zu finden sein.'
        ], list: [
            'Ob Sie die HIV-Therapie vor Kurzem begonnen oder gewechselt haben (zum Beispiel in den letzten drei Monaten) oder einen Wechsel planen.',
            'Ihre letzten CD4-Werte und Ihre Viruslast, wenn Sie sie kennen.',
            'Ob Ihnen zu einer Therapie geraten wurde und Sie sich dagegen entschieden haben.',
            'Andere Erkrankungen und alle Medikamente, die Sie nehmen, auch solche zur Vorbeugung einer Infektion, wie die PrEP.'
        ] },
        { h: 'Was eine Reiseversicherung meist abdeckt und was nicht', p: [
            'Ein guter Tarif deckt in der Regel dringende Behandlungskosten im Ausland, Krankentransport und Rücktransport, Reiserücktritt oder Reiseabbruch aus versicherten Gründen sowie verlorenes oder gestohlenes Gepäck, das auch Ihre Medikamente umfassen kann. Was fehlen kann:'
        ], list: [
            'Nicht angegebene Vorerkrankungen oder Vorerkrankungen, die der Tarif ganz ausschließt. Reiseschutz, der kostenlos mit einem Bankkonto oder einer Kreditkarte kommt, schließt sie oft aus.',
            'Routine- oder geplante Behandlungen. Die Reiseversicherung ist für unerwartete Notfälle gedacht; sie zahlt deshalb meist weder Ihre regelmäßigen Termine und Tests noch Ihre gewohnten Medikamente.',
            'Kosten über den Höchstbeträgen und die vereinbarte Selbstbeteiligung.',
            'Alles, was in den allgemeinen Ausschlüssen steht, etwa Reisen entgegen amtlichen Reisewarnungen. Lesen Sie die Liste.'
        ] },
        { h: 'Höchstbeträge und Selbstbeteiligung vergleichen', p: [
            'Vergleichen Sie den Höchstbetrag für Behandlungskosten (wählen Sie für die USA und andere teure Reiseziele einen hohen Betrag), ob der Rücktransport enthalten ist und die Selbstbeteiligung jeder Leistung. Tarife, die bestehende Erkrankungen einschließen, können mehr kosten oder eine höhere Selbstbeteiligung haben; das billigste Angebot ist also nicht immer das beste. Siehe [die Selbstbeteiligung erklärt](guide:excess) und [Reiseversicherungen vergleichen](guide:compare).'
        ] },
        { h: 'HIV-Medikamente und PrEP mitnehmen', list: [
            'Nehmen Sie genug Medikamente für die ganze Reise mit, plus einige zusätzliche Tage für Verspätungen. An manchen Orten ist es schwer, Ihre Medikamente vor Ort zu bekommen.',
            'Tragen Sie sie im Handgepäck, in der original beschrifteten Verpackung. Manche teilen den Vorrat auf zwei Gepäckstücke auf, falls eines verloren geht.',
            'Führen Sie ein Schreiben Ihrer Ärztin, Ihres Arztes oder Ihrer Praxis auf Briefpapier mit, in dem jedes Medikament, die Dosis und die Einnahmehäufigkeit stehen, dazu Ihr Name und Ihr Geburtsdatum. Das Schreiben muss HIV nicht erwähnen.',
            'Prüfen Sie die Regeln jedes Landes, das Sie besuchen oder in dem Sie umsteigen. Viele begrenzen die Menge verschreibungspflichtiger Medikamente, oft auf etwa drei Monate.',
            'Fragen Sie früh in Ihrer Praxis, wie Sie mit der Zeitumstellung umgehen und ob es für die Reise eine Alternative gibt.'
        ], p: [
            'PrEP: aidsmap kennt kein Land, das Reisenden die Mitnahme von PrEP verbietet. In Ländern mit HIV-bezogenen Einschränkungen können Beamte die PrEP aber für eine HIV-Therapie halten; ein ärztliches Schreiben, dass sie der Vorbeugung dient, kann helfen.'
        ] },
        { h: 'Länder mit HIV-bezogenen Einreise-, Aufenthalts- oder Wohnsitzregeln', p: [
            'Die meisten Länder haben für Touristen keine HIV-bezogenen Regeln, und viele haben sie abgeschafft: Die USA haben ihr HIV-Einreiseverbot 2010 aufgehoben, und auch China hat seines gestrichen. Aber nicht alle Länder haben das getan. Im Juli 2026 meldete das HIV Justice Network, dass 49 Länder und Gebiete weiterhin eine HIV-bezogene Einschränkung für Einreise, Aufenthalt oder Wohnsitz anwenden: 33 mit teilweisen Einschränkungen (etwa ein HIV-Test oder eine Angabe beim Antrag auf ein Arbeits-, Studien- oder Aufenthaltsvisum) und 16 mit schweren (etwa Einreiseverbote, Zwangstests oder Abschiebung). Auch das CDC Yellow Book 2026 nennt rund 50 Länder, die weiterhin Tests verlangen oder Einreise, Aufenthalt oder Wohnsitz wegen des HIV-Status einschränken.',
            'Kurze Touristenaufenthalte sind meist weniger betroffen als Arbeit, Studium oder lange Aufenthalte, aber die Regeln können unklar sein, sich ändern und ungleich angewendet werden. In seiner Mitteilung von 2025 nannte das HIV Justice Network Bhutan, Brunei, Ägypten, den Iran, Kuwait, Malaysia, Russland und die Vereinigten Arabischen Emirate unter den Ländern mit schweren Maßnahmen, und Australien, Kanada, Kasachstan, die Philippinen, Saudi-Arabien und Singapur unter denen mit teilweisen Einschränkungen. Eine nicht nachweisbare Viruslast wird von diesen Regeln nicht berücksichtigt.',
            'Prüfen Sie vor der Buchung Ihr Reiseziel und Länder, in denen Sie umsteigen, in der Datenbank [Positive Destinations](https://www.positivedestinations.info/countries-database/) (früher hivtravel.org). Im Zweifel fragen Sie die Botschaft oder das Konsulat: Das geht, ohne Ihren Namen oder Ihren HIV-Status zu nennen. In Ländern, in denen HIV zur Abschiebung führen kann, kann auch der Zugang zu medizinischer Versorgung schwieriger sein oder rechtliche Probleme verursachen, und einige Länder haben Gesetze, die das Nichtmitteilen, die Exposition oder die Übertragung von HIV strafbar machen. Die Deutsche Aidshilfe empfiehlt, bei Fernreisen die wichtigen Fragen, darunter Einreiseregeln, Medikamente und Auslandsversicherung, spätestens zwei bis drei Monate vor Reisebeginn zu klären. Siehe auch [Visa und Einreisebestimmungen](guide:visas) und [Sicherheit auf Reisen für LGBTQ+](guide:safety).'
        ] },
        { h: 'EHIC und Reiseversicherung', p: [
            'Die Europäische Krankenversicherungskarte (EHIC) gibt Zugang zur medizinisch notwendigen staatlichen Versorgung, auch bei Vorerkrankungen, zu den gleichen Bedingungen wie für Einheimische. Sie deckt weder Rücktransport noch Privatkliniken noch Reisekosten und ergänzt die Reiseversicherung, ersetzt sie aber nicht.'
        ] },
        { h: 'Checkliste vor der Abreise', list: [
            'Geben Sie HIV und alle Ihre Medikamente an, wenn der Versicherer fragt, und bewahren Sie eine Kopie Ihrer Antworten und der Vertragsunterlagen auf.',
            'Prüfen Sie Höchstbetrag für Behandlungskosten, Rücktransport, Selbstbeteiligung und Ausschlüsse.',
            'Packen Sie die Medikamente ins Handgepäck, mit einem ärztlichen Schreiben.',
            'Prüfen Sie die HIV-bezogenen Regeln jedes Landes, auch der Umsteigeländer.',
            'Speichern Sie die 24-Stunden-Notrufnummer des Versicherers und die Adresse einer Klinik oder Apotheke am Reiseziel.',
            'Sprechen Sie bei Fernreisen rechtzeitig, sechs Wochen oder mehr vorher, mit Ihrer HIV-Praxis über Impfungen und Medikamente.'
        ] }
    ],
    faq: {
        title: 'Häufige Fragen',
        items: [
            { q: 'Kann ich mit HIV eine Reiseversicherung abschließen?', a: 'Ja, in den meisten Fällen. Viele Versicherer versichern Menschen mit HIV, besonders bei stabiler Therapie. Manche verlangen einen Aufschlag, und manche allgemeine Tarife schließen Vorerkrankungen ganz aus: Vergleichen Sie Angebote und lesen Sie, wie jeder Tarif bestehende Erkrankungen behandelt.' },
            { q: 'Muss ich meinem Reiseversicherer sagen, dass ich HIV habe?', a: 'In der Regel ja, wenn nach Erkrankungen gefragt wird. Wer es weglässt, riskiert, dass ein Schaden abgelehnt oder der Vertrag gekündigt wird. Manche Versicherer verlangen die Angabe von HIV unter bestimmten Umständen nicht; lesen Sie die Bedingungen jedes Tarifs.' },
            { q: 'Macht HIV die Reiseversicherung teurer?', a: 'Es kann, muss aber nicht. Bei stabiler Therapie ist der Aufschlag oft gering, eine instabile Situation oder andere Erkrankungen können mehr ausmachen. Vergleichen Sie mehrere Angebote und achten Sie auch auf die Selbstbeteiligung, nicht nur auf den Preis.' },
            { q: 'Muss ich die PrEP angeben?', a: 'Geben Sie alle Medikamente an, die Sie nehmen, wenn der Versicherer danach fragt, auch solche, die das Infektionsrisiko senken, wie die PrEP. Die PrEP ist ein Vorbeugemittel, keine Diagnose; wie der Versicherer sie behandelt, hängt von seinen Fragen ab. Lesen Sie sie und fragen Sie nach, wenn etwas unklar ist.' },
            { q: 'Kann ich HIV-Medikamente und PrEP im Handgepäck mitnehmen?', a: 'Ja, das ist der empfohlene Weg: in der Originalverpackung, mit einem ärztlichen Schreiben, das HIV nicht erwähnen muss. Prüfen Sie Mengenbegrenzungen und Regeln jedes Landes, das Sie besuchen oder in dem Sie umsteigen.' },
            { q: 'Welche Länder schränken die Einreise von Menschen mit HIV ein?', a: 'Laut HIV Justice Network (Juli 2026) wenden 49 Länder und Gebiete weiterhin HIV-bezogene Einschränkungen für Einreise, Aufenthalt oder Wohnsitz an, am häufigsten für Arbeit, Studium und lange Aufenthalte. Prüfen Sie Ihr Reiseziel vor der Buchung in der Datenbank [Positive Destinations](https://www.positivedestinations.info/countries-database/).' },
            { q: 'Zahlt die Reiseversicherung die HIV-Behandlung im Ausland?', a: 'Sie deckt in der Regel unerwartete Notfälle ab, auch HIV-bezogene, wenn Sie HIV angegeben haben und der Tarif es nicht ausschließt. Routinetermine und Ihre gewohnten Medikamente zahlt sie meist nicht. Prüfen Sie die Höchstbeträge und die Ausschlüsse.' }
        ]
    },
    sources: {
        title: 'Quellen',
        items: [
            { t: 'Deutsche Aidshilfe: HIV und Reisen', u: 'https://www.aidshilfe.de/de/hiv-reisen' },
            { t: 'aidsmap: Travel insurance for people with HIV', u: 'https://www.aidsmap.com/about-hiv/travel-insurance-people-hiv', n: 'geprüft am 5. Februar 2026, auf Englisch' },
            { t: 'aidsmap: Travelling with HIV medication', u: 'https://aidsmap.com/about-hiv/social-legal-issues/travelling-with-hiv-medication/', n: 'auf Englisch' },
            { t: 'aidsmap: Travel restrictions for people with HIV', u: 'https://aidsmap.com/about-hiv/social-legal-issues/travel-restrictions-for-people-with-hiv/', n: 'Oktober 2023, auf Englisch' },
            { t: 'HIV Justice Network: Positive Destinations, Länderdatenbank', u: 'https://www.positivedestinations.info/countries-database/', n: 'auf Englisch' },
            { t: 'HIV Justice Network: neue Analyse der HIV-Reisebeschränkungen', u: 'https://www.hivjustice.net/news/new-analysis-finds-hiv-travel-restrictions-are-shifting-from-border-bans-to-hidden-migration-barriers-as-global-progress-stalls/', n: '30. Juli 2026, auf Englisch' },
            { t: 'HIV Justice Network: globale Studie zu Reisebeschränkungen', u: 'https://www.hivjustice.net/news/global-study-reveals-50-countries-still-enforce-hiv-related-travel-restrictions/', n: 'Mitteilung von 2025, auf Englisch' },
            { t: 'CDC Yellow Book 2026: Travelers with HIV', u: 'https://www.ncbi.nlm.nih.gov/books/NBK620942/', n: 'auf Englisch' },
            { t: 'UNAIDS und UNDP: Still not welcome, HIV-related travel restrictions', u: 'https://www.unaids.org/sites/default/files/infographic_hiv-related-travel-restrictions_en.pdf', n: 'Daten von 2019, durch die obigen Zahlen überholt; auf Englisch' }
        ],
        note: 'Viele Quellen sind englischsprachig. Die Beispiele zur Praxis der Versicherer stammen vor allem aus dem britischen Markt: Tarife, Preise und Regeln unterscheiden sich je nach Land und Versicherer, und Reiseregeln ändern sich. Prüfen Sie die aktuelle Fassung, bevor Sie reisen.'
    },
    reviewed: 'Geprüft am 10. Dezember 2026. Zahlen und Regeln sind datiert und können sich ändern.',
    modified: '2026-12-10'
};
export default medical;
