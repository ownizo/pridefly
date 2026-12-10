import type { PrideLocale, PrideEventFacts } from '../pride-events';

// Artikel: "der CSD" (maskulin), sonst "die Pride/EuroPride" (feminin).
const masc = (f: PrideEventFacts) => f.name.startsWith('CSD');
const nom = (f: PrideEventFacts) => (masc(f) ? `der ${f.name}` : `die ${f.name}`);
const akk = (f: PrideEventFacts) => (masc(f) ? `den ${f.name}` : `die ${f.name}`);

const de: PrideLocale = {
    t: {
        title: (f) => `${f.name} 2027: Termine und Reiseversicherung`,
        metaTitle: (f) => `${f.name} 2027: Termine und Reiseversicherung | PrideFly`,
        description: (f) => `${f.name} 2027 in ${f.place}: ${f.confirmed ? 'bestätigte Termine' : 'was über die Termine bekannt ist'} und was die Reiseversicherung abdecken sollte: Reiserücktritt, Gedränge und Diebstahl, Behandlungskosten und Gepäck.`,
        answerH: 'Die kurze Antwort',
        answer: (f) => `${f.datesShort} **Schließen Sie die Reiseversicherung direkt bei der Buchung ab**, mit Reiserücktrittsschutz passend zu Ihren Vorauszahlungen, Krankenschutz für Notfälle und genügend Deckung für Handy und Wertsachen im Gedränge. Eine Absage oder Verschiebung durch den Veranstalter ist für sich allein oft nicht versichert: Lesen Sie die Bedingungen.`,
        whenH: (f) => `Wann ist ${nom(f)} 2027?`,
        coverH: (f) => `Reiseversicherung für ${akk(f)}: was abgedeckt sein sollte`,
        cover: [
            '**Reiserücktritt:** erstattet nicht erstattbare Vorauszahlungen, wenn Sie aus einem versicherten Grund wie Krankheit oder Unfall nicht reisen können. Schließen Sie ihn bei der Buchung ab, nicht erst kurz vor dem Flug.',
            '**Behandlungskosten:** Notfallbehandlung und Rücktransport. In der EU gibt die Europäische Krankenversicherungskarte (EHIC) Zugang zur öffentlichen Versorgung, deckt aber weder Privatkliniken noch Rücktransport.',
            '**Diebstahl im Gedränge:** Prüfen Sie Höchstbetrag pro Gegenstand und Selbstbeteiligung für Handys und Wertsachen, und zeigen Sie Diebstähle bei der Polizei an, meist innerhalb von 24 Stunden.',
            '**Gepäck und Verspätungen:** verlorenes oder verspätetes Gepäck an vollen Reisetagen und verpasste Anschlüsse.',
            '**Ausschlüsse:** Viele Policen lehnen Schäden im Zusammenhang mit übermäßigem Alkohol- oder Drogenkonsum und unbeaufsichtigte Gegenstände ab oder kürzen die Leistung.'
        ],
        changeH: 'Wenn das Event abgesagt oder verschoben wird',
        change: 'Die Reiseversicherung versichert Sie, nicht das Event: Wenn Sie krank sind und nicht reisen können, kann der Reiserücktrittsschutz zahlen; sagt der Veranstalter das Event ab oder verschiebt es und Ihr Flug findet statt, zahlen viele Policen nicht. Wählen Sie flexible Tarife und Unterkünfte mit kostenloser Stornierung, und heben Sie die Ticketbedingungen kostenpflichtiger Events auf.',
        tipsH: (f) => `Praktische Tipps für ${akk(f)}`,
        moreH: 'Weitere Pride-Termine und Ratgeber',
        more: (dest) => `Den vollständigen Kalender 2027 finden Sie unter [Reiseversicherung für Pride-Events](guide:pride)${dest ? `, dazu unseren [LGBTQ+ Stadtführer](dest:${dest})` : ''}. Zu sexueller Gesundheit und Medikamenten siehe [Reiseversicherung mit HIV](guide:medical).`,
        midTitle: (f) => `Reiseversicherungen für ${akk(f)} vergleichen`,
        midText: 'Vergleichen Sie Rücktrittssummen, Handy- und Gepäckschutz, Deckungssummen für Behandlungskosten und Selbstbeteiligung nebeneinander im HelloSafe-Vergleichsrechner.',
        faqTitle: 'Häufige Fragen',
        faqWhen: (f) => `Wann ist ${nom(f)} 2027?`,
        faqNeed: (f) => ({ q: `Brauche ich eine Reiseversicherung für ${akk(f)}?`, a: 'Pflicht ist sie nicht, aber dringend zu empfehlen: Flüge und Unterkünfte sind in der Pride-Woche teuer, das Gedränge erhöht das Diebstahlrisiko, und ein medizinischer Notfall im Ausland kann teuer werden. Die EHIC hilft in der öffentlichen Versorgung in der EU, ersetzt aber keine Reiseversicherung.' }),
        faqCancel: (f) => ({ q: `Bin ich versichert, wenn ${nom(f)} abgesagt wird?`, a: 'Oft nicht. Der Reiserücktrittsschutz zahlt, wenn Sie aus einem in der Police genannten Grund wie Krankheit nicht reisen können. Eine vom Veranstalter abgesagte oder verschobene Veranstaltung gehört oft nicht dazu. Lesen Sie die Liste der Rücktrittsgründe vor dem Abschluss.' }),
        faqPhone: () => ({ q: 'Ist mein Handy versichert, wenn es auf der Pride gestohlen wird?', a: 'Nur bis zum Höchstbetrag pro Gegenstand, abzüglich Selbstbeteiligung, und meist nur mit Polizeianzeige. Unbeaufsichtigte Gegenstände sind oft ausgeschlossen. Prüfen Sie, ob Sie einen zusätzlichen Elektronikschutz brauchen.' }),
        sourcesTitle: 'Quellen',
        sourcesNote: 'Termine Stand 10. Dezember 2026; Veranstalter können sie ändern. Die Hinweise zur Versicherung beschreiben die übliche Praxis, keine bestimmte Police.',
        reviewed: 'Geprüft am 10. Dezember 2026.'
    },
    events: {
        'pride-maspalomas': {
            name: 'Maspalomas Pride', place: 'Maspalomas, Gran Canaria (Spanien)', confirmed: true,
            datesShort: 'Die Maspalomas Pride by Freedom 2027 findet laut Veranstalter vom 3. bis 9. Mai 2027 statt.',
            intro: 'Die Maspalomas Pride by Freedom füllt Playa del Inglés und das Yumbo Centrum im Süden Gran Canarias mit einer Woche voller Poolpartys, Galas, Parade und Partynächte. Sie zieht ein internationales Publikum an, und Hotels nahe dem Yumbo sind früh ausgebucht.',
            dates: [
                '**3. bis 9. Mai 2027:** Maspalomas Pride by Freedom (offizielle Website des Veranstalters).',
                '**Samstag, 8. Mai 2027:** Parade mit Festwagen und Demonstration, laut dem in der Presse wiedergegebenen Programm des Veranstalters.',
                '**8. bis 14. November 2027:** Winter Pride Maspalomas, eine eigene Veranstaltung, laut Gaycation.eu unter Berufung auf die offizielle Website der Winter Pride.'
            ],
            tips: [
                'Im Mai ist es im Süden Gran Canarias warm und sonnig: Planen Sie Sonnenschutz und Wasser für Parade und Poolpartys ein.',
                'Viele Partys sind kostenpflichtig: Prüfen Sie die Erstattungsbedingungen, falls ein Event ausfällt.',
                'Gran Canaria gehört zu Spanien und zur EU: Die EHIC gilt in der öffentlichen Versorgung, nicht in Privatkliniken.',
                'Buchen Sie die Unterkunft früh und möglichst mit kostenloser Stornierung.'
            ],
            changeNote: 'Das Wetter kann Pläne selbst auf den Kanaren ändern: Im November 2026 wurden die Abschlussveranstaltungen der Winter Pride abgesagt, nachdem Gran Canaria wegen eines Sturms öffentliche Veranstaltungen ausgesetzt hatte, berichtete Gaycation.eu.',
            sources: [
                { t: 'Maspalomas Pride by Freedom 2027: offizielle Website', u: 'https://maspalomaspridebyfreedom.com/en', n: 'auf Englisch' },
                { t: 'Maspalomas Pride by Freedom: Programm 2027', u: 'https://maspalomaspridebyfreedom.com/en/programa', n: 'auf Englisch' },
                { t: 'Gaycation.eu: Maspalomas legt seine zwei Prides für 2027 fest', u: 'https://gaycation.eu/gay-news/maspalomas-sets-its-two-prides-for-2027-3-to-9-may-and-8-to-14-november', n: '28. November 2026, auf Englisch' }
            ]
        },
        'pride-lisbon': {
            name: 'Lissabon Pride', place: 'Lissabon (Portugal)', confirmed: false,
            datesShort: 'Die Termine der Lissabon Pride 2027 waren am 10. Dezember 2026 noch nicht veröffentlicht. Die Demo findet meist im Juni statt; 2026 war sie am Samstag, 6. Juni.',
            intro: 'Die Pride in Lissabon hat zwei Höhepunkte: die Marcha do Orgulho LGBTI+ de Lisboa, eine politische Demonstration, die ein Bündnis aus Gruppen und Vereinen organisiert, und das Arraial Lisboa Pride, ein großes kostenloses Straßenfest von ILGA Portugal.',
            dates: [
                '**2027:** Termine noch nicht veröffentlicht (Stand 10. Dezember 2026).',
                '**Demo:** meist im Juni. 2026 fand sie am Samstag, 6. Juni, statt, mit Start am Marquês de Pombal und über die Avenida da Liberdade.',
                '**Arraial Lisboa Pride:** traditionell im Juni auf dem Terreiro do Paço; 2026 kündigte ILGA Portugal jedoch an, dass es nicht im Juni stattfindet, weil die nötigen Voraussetzungen fehlten.'
            ],
            tips: [
                'Warten Sie auf die offiziellen Termine 2027, bevor Sie nicht erstattbare Flüge buchen, oder wählen Sie flexible Tarife.',
                'Lissabon ist hügelig und im Juni kann es heiß sein: Bequeme Schuhe und Wasser helfen am Tag der Demo.',
                'Portugal gehört zur EU: Die EHIC gilt in der öffentlichen Versorgung, ersetzt aber keine Reiseversicherung.'
            ],
            changeNote: 'In Lissabon ist das schon passiert: Im Mai 2026 kündigte ILGA Portugal an, dass das Arraial Lisboa Pride nicht wie in den Vorjahren im Juni stattfindet.',
            sources: [
                { t: 'ILGA Portugal: Arraial Lisboa Pride 2026, Update', u: 'https://ilga-portugal.pt/arraial-lisboa-pride-2026-atualizacao/', n: '20. Mai 2026, auf Portugiesisch' },
                { t: 'APAV: Marcha do Orgulho LGBTI+ de Lisboa 2026', u: 'https://apav.pt/marcha-do-orgulho-lgbti-de-lisboa', n: 'auf Portugiesisch' },
                { t: 'Público: Tausende demonstrieren in Lissabon für LGBTI+ Rechte', u: 'https://www.publico.pt/2026/06/06/sociedade/noticia/milhares-pessoas-marcham-lisboa-direitos-lgbti-retrocessos-2177357', n: '6. Juni 2026, auf Portugiesisch' }
            ]
        },
        'europride-turin': {
            name: 'EuroPride', place: 'Turin (Italien)', confirmed: true,
            datesShort: 'Die EuroPride 2027 findet laut Veranstalter vom 18. bis 26. Juni 2027 in Turin statt, mit Parade und Abschlussfeier am Samstag, 26. Juni.',
            intro: 'Die EuroPride wechselt jedes Jahr die europäische Gastgeberstadt. 2027 ist Turin an der Reihe, mit einer Woche voller kultureller, politischer und Community-Veranstaltungen, die mit der EuroPride-Parade durch die Stadt endet.',
            dates: [
                '**Freitag, 18. bis Samstag, 26. Juni 2027:** EuroPride-Woche in Turin (Veranstalter).',
                '**Samstag, 26. Juni 2027:** EuroPride-Parade und Abschlussfeier.'
            ],
            tips: [
                'Der Flughafen Turin (TRN) hat Verbindungen zu großen europäischen Städten; die Flughäfen Mailand-Malpensa und Mailand-Bergamo sind laut Veranstalter per Shuttlebus mit Turin verbunden.',
                'Ende Juni kann es in Norditalien heiß sein: Planen Sie am Paradetag Wasser und Schatten ein.',
                'Italien gehört zur EU und zum Schengen-Raum: Die EHIC gilt in der öffentlichen Versorgung. Wenn Sie ein Schengen-Visum brauchen, siehe [Reiseversicherung für das Schengen-Visum](guide:schengen).'
            ],
            sources: [
                { t: 'EuroPride 2027 Turin: offizielle Website', u: 'https://www.europride2027.eu/en/', n: 'auf Englisch' },
                { t: 'EuroPride 2027 Turin: Programm', u: 'https://www.europride2027.eu/en/program/', n: 'auf Englisch' }
            ]
        },
        'pride-madrid': {
            name: 'Madrid Pride (MADO)', place: 'Madrid (Spanien)', confirmed: false,
            datesShort: 'Die Madrid Pride (MADO) findet zwischen Ende Juni und Anfang Juli statt. Die offizielle Tourismusseite Madrids nennt für die Eröffnung (Pregón) Mittwoch, den 30. Juni 2027, noch unbestätigt.',
            intro: 'Das MADO, Madrids Pride-Festival, füllt Chueca und die Innenstadt mit kostenlosen Konzerten und Straßenpartys, und die große Pride-Demonstration zieht Menschen aus ganz Spanien und dem Ausland an.',
            dates: [
                '**Vorläufig, unbestätigt:** Eröffnung (Pregón) am Mittwoch, 30. Juni 2027, auf der Plaza de Pedro Zerolo, laut esMadrid, der Tourismusseite der Stadt.',
                '**Vorläufig:** Konzertbühnen vom 30. Juni bis 4. Juli 2027 (Pedro Zerolo, Plaza del Rey, Puerta del Sol und Plaza de España), laut esMadrid ebenfalls noch unbestätigt.',
                '**Pride-Demonstration:** traditionell an einem Samstag während des Festivals; der Termin 2027 war am 10. Dezember 2026 noch nicht veröffentlicht.'
            ],
            tips: [
                'Anfang Juli ist es in Madrid meist sehr heiß: Planen Sie Wasser, Schatten und Pausen ein.',
                'Chueca ist abends extrem voll: Tragen Sie Ihr Handy in einer Tasche mit Reißverschluss oder vorne in der Hosentasche.',
                'Warten Sie auf bestätigte Termine, bevor Sie nicht erstattbar buchen, oder wählen Sie flexible Tarife.',
                'Spanien gehört zur EU: Die EHIC gilt in der öffentlichen Versorgung.'
            ],
            sources: [
                { t: 'esMadrid: Pregón MADO 2027 (vorläufiger Termin)', u: 'https://www.esmadrid.com/agenda/fiestas-del-orgullo-lgtbiqa-madrid/pregon-oficial-mado-fiestas-orgullo', n: 'auf Spanisch' }
            ]
        },
        'pride-berlin': {
            name: 'CSD Berlin', place: 'Berlin', confirmed: true,
            datesShort: 'Der Christopher Street Day (CSD) Berlin 2027 ist laut Veranstalter Berliner CSD e.V. am Samstag, 24. Juli 2027.',
            intro: 'Der Christopher Street Day (CSD) in Berlin ist politische Demonstration und riesige Straßenparty zugleich, mit Trucks, Fußgruppen und Bühnen. Laut Berlin.de nehmen üblicherweise rund eine Million Menschen teil.',
            dates: [
                '**Samstag, 24. Juli 2027:** CSD-Demonstration in Berlin (Berliner CSD e.V.).',
                '**Erstes Quartal 2027:** Start der Anmeldung für Trucks, Fußgruppen und Bühnenacts, so der Veranstalter.',
                '**Route:** 2026 ging es von der Leipziger Straße über Potsdamer Platz und Nollendorfplatz zur Siegessäule, mit Abschlusskundgebung am Brandenburger Tor. Prüfen Sie die Route 2027, sobald sie veröffentlicht ist.'
            ],
            tips: [
                'Nutzen Sie öffentliche Verkehrsmittel: Straßen entlang der Route sind gesperrt und das Gedränge ist sehr groß.',
                'Ende Juli kann es heiß sein: Nehmen Sie Wasser mit und planen Sie Schatten ein.',
                'Wenn Sie aus einem anderen EU-Land anreisen, gilt die EHIC in der öffentlichen Versorgung.',
                'Hotels sind am CSD-Wochenende früh ausgebucht: Buchen Sie möglichst mit kostenloser Stornierung.'
            ],
            sources: [
                { t: 'Berliner CSD e.V.: Termine und Anmeldung', u: 'https://csd-berlin.de/service' },
                { t: 'Berlin.de: Christopher Street Day 2027', u: 'https://www.berlin.de/en/events/2096878-2842498-csd-christopher-street-day.en.html', n: 'auf Englisch' },
                { t: 'Berliner CSD e.V.: Programm und Route 2026', u: 'https://csd-berlin.de/en/news/berlin-csd-unveils-program-for-the-biggest-csd-weekend-in-its-history', n: '17. Juli 2026, auf Englisch' }
            ]
        },
        'pride-amsterdam': {
            name: 'Pride Amsterdam', place: 'Amsterdam (Niederlande)', confirmed: true,
            datesShort: 'Die Pride Amsterdam 2027 findet laut Veranstalter vom 31. Juli bis 8. August 2027 statt, mit der Canal Parade am Samstag, 7. August.',
            intro: 'Pride Amsterdam dauert jeden Sommer mehr als eine Woche, mit Pride Walk, Pride Park, Straßenfesten und der berühmten Canal Parade, bei der geschmückte Boote durch die Grachten der Stadt fahren.',
            dates: [
                '**31. Juli bis 8. August 2027:** Pride Amsterdam (Veranstalter).',
                '**Samstag, 7. August 2027, 12 bis 18 Uhr:** Canal Parade auf der Route Oosterdok – Nieuwe Herengracht – Amstel – Prinsengracht – Westerdok.',
                '**Freitag, 6., und Samstag, 7. August 2027:** Pride-Straßenfeste.'
            ],
            tips: [
                'Am Paradetag ist es entlang der Grachten sehr voll: Kommen Sie früh und vereinbaren Sie einen Treffpunkt.',
                'Achten Sie auf Fahrräder und verstauen Sie Wertsachen sicher.',
                'Unterkünfte sind während der Pride teuer und früh ausgebucht: Wählen Sie kostenlose Stornierung.',
                'Die Niederlande gehören zur EU: Die EHIC gilt in der öffentlichen Versorgung.'
            ],
            sources: [
                { t: 'Pride Amsterdam: offizielle Website', u: 'https://pride.amsterdam/en/', n: 'auf Englisch' },
                { t: 'Pride Amsterdam: Canal Parade 2027', u: 'https://pride.amsterdam/en/event/canal-parade/', n: 'auf Englisch' }
            ]
        }
    }
};
export default de;
