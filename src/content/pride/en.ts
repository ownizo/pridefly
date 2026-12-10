import type { PrideLocale } from '../pride-events';

const en: PrideLocale = {
    t: {
        title: (f) => `${f.name} 2027: dates and travel insurance`,
        metaTitle: (f) => `${f.name} 2027: dates and travel insurance tips | PrideFly`,
        description: (f) => `${f.name} 2027 in ${f.place}: ${f.confirmed ? 'confirmed dates' : 'what is known about the dates'}, and what travel insurance should cover for cancellation, crowds and theft, medical care and baggage.`,
        answerH: 'The short answer',
        answer: (f) => `${f.datesShort} **Buy travel insurance as soon as you book**, with cancellation cover that matches what you prepay, medical cover for emergencies and enough cover for your phone and valuables in the crowds. An event cancelled or moved by the organiser is often not a covered reason on its own: check the wording.`,
        whenH: (f) => `When is ${f.name} 2027?`,
        coverH: (f) => `Travel insurance for ${f.name}: what to cover`,
        cover: [
            '**Cancellation:** refunds prepaid, non-refundable costs if you cannot travel for a reason the policy lists, such as illness or injury. Buy it when you book, not just before you fly.',
            '**Medical:** emergency treatment and repatriation. In the EU, the EHIC gives access to public healthcare but does not cover private clinics or repatriation.',
            '**Theft in crowds:** check the single-item limit and excess for phones and valuables, and report thefts to the police, usually within 24 hours.',
            '**Baggage and delays:** lost or delayed luggage on busy travel days, and missed connections.',
            '**Exclusions:** many policies refuse or reduce claims linked to excessive alcohol or drug use, and items left unattended.'
        ],
        changeH: 'If the event is cancelled or changes date',
        change: 'Travel insurance usually covers you, not the event: if you cannot go because you are ill, cancellation cover can pay; if the organiser cancels or moves the event and your flight still operates, many policies will not pay. Prefer flexible fares and free-cancellation accommodation, and keep the ticket terms of any paid events.',
        tipsH: (f) => `Practical tips for ${f.name}`,
        moreH: 'More Pride dates and guides',
        more: (dest) => `See the full 2027 calendar in [travel insurance for Pride events](guide:pride)${dest ? `, and our [LGBTQ+ guide to the city](dest:${dest})` : ''}. For sexual health and medication, see [travel insurance with HIV](guide:medical).`,
        midTitle: (f) => `Compare travel insurance for ${f.name}`,
        midText: 'Compare cancellation limits, phone and baggage cover, medical limits and the excess side by side in the HelloSafe comparator.',
        faqTitle: 'Frequently asked questions',
        faqWhen: (f) => `When is ${f.name} 2027?`,
        faqNeed: (f) => ({ q: `Do I need travel insurance for ${f.name}?`, a: 'It is not compulsory, but it is strongly recommended: flights and accommodation are expensive during Pride week, crowds increase the risk of theft, and a medical emergency abroad can be costly. The EHIC helps with public healthcare in the EU but does not replace travel insurance.' }),
        faqCancel: (f) => ({ q: `Am I covered if ${f.name} is cancelled?`, a: 'Often not. Cancellation cover pays when you cannot travel for a reason the policy lists, such as illness. An event cancelled or moved by its organiser is often not one of those reasons. Read the list of cancellation reasons before you buy.' }),
        faqPhone: () => ({ q: 'Is my phone covered if it is stolen at Pride?', a: 'Only up to the policy’s single-item limit, minus the excess, and usually only with a police report. Items left unattended are often excluded. Check whether you need extra gadget cover.' }),
        sourcesTitle: 'Sources',
        sourcesNote: 'Dates as published on 10 December 2026; organisers can change them. Insurance points describe common practice, not a specific policy.',
        reviewed: 'Reviewed on 10 December 2026.'
    },
    events: {
        'pride-maspalomas': {
            name: 'Maspalomas Pride', place: 'Maspalomas, Gran Canaria (Spain)', confirmed: true,
            datesShort: 'Maspalomas Pride by Freedom 2027 runs from 3 to 9 May 2027, according to the organiser.',
            intro: 'Maspalomas Pride by Freedom fills Playa del Inglés and the Yumbo Centrum, in the south of Gran Canaria, with a week of pool parties, galas, a parade and nights out. It draws an international crowd, and hotels close to the Yumbo fill early.',
            dates: [
                '**3 to 9 May 2027:** Maspalomas Pride by Freedom (organiser’s official website).',
                '**Saturday 8 May 2027:** parade of floats and demonstration, as reported from the organiser’s programme.',
                '**8 to 14 November 2027:** Winter Pride Maspalomas, a separate event, according to Gaycation.eu citing the official Winter Pride website.'
            ],
            tips: [
                'May is warm and sunny in the south of Gran Canaria: plan sun protection and water for the parade and pool parties.',
                'Many parties are ticketed: check refund terms if an event is cancelled.',
                'Gran Canaria is in Spain and the EU: the EHIC works in public healthcare, not in private clinics.',
                'Book accommodation early and prefer free cancellation.'
            ],
            changeNote: 'Weather can change plans even in the Canaries: in November 2026 the closing events of Winter Pride were called off after Gran Canaria suspended public events because of a storm, Gaycation.eu reported.',
            sources: [
                { t: 'Maspalomas Pride by Freedom 2027: official website', u: 'https://maspalomaspridebyfreedom.com/en' },
                { t: 'Maspalomas Pride by Freedom: programme 2027', u: 'https://maspalomaspridebyfreedom.com/en/programa' },
                { t: 'Gaycation.eu: Maspalomas sets its two Prides for 2027', u: 'https://gaycation.eu/gay-news/maspalomas-sets-its-two-prides-for-2027-3-to-9-may-and-8-to-14-november', n: '28 November 2026' }
            ]
        },
        'pride-lisbon': {
            name: 'Lisbon Pride', place: 'Lisbon (Portugal)', confirmed: false,
            datesShort: 'The 2027 dates for Lisbon Pride had not been published on 10 December 2026. The Pride march usually takes place in June; in 2026 it was on Saturday 6 June.',
            intro: 'Lisbon’s Pride has two main moments: the Marcha do Orgulho LGBTI+ de Lisboa, a political march organised by a coalition of groups and associations, and the Arraial Lisboa Pride, a large free street festival organised by ILGA Portugal.',
            dates: [
                '**2027:** dates not yet published (as of 10 December 2026).',
                '**Pride march:** usually in June. In 2026 it took place on Saturday 6 June, starting at Marquês de Pombal and going down Avenida da Liberdade.',
                '**Arraial Lisboa Pride:** traditionally in June at Terreiro do Paço, but in 2026 ILGA Portugal announced it would not take place in June because the necessary conditions had not been met.'
            ],
            tips: [
                'Wait for the official 2027 dates before booking non-refundable flights, or choose flexible fares.',
                'Lisbon is hilly and June can be hot: comfortable shoes and water help on march day.',
                'Portugal is in the EU: the EHIC works in public healthcare but does not replace travel insurance.'
            ],
            changeNote: 'This has already happened in Lisbon: in May 2026 ILGA Portugal announced that the Arraial Lisboa Pride would not take place in June as in previous years.',
            sources: [
                { t: 'ILGA Portugal: Arraial Lisboa Pride 2026 update', u: 'https://ilga-portugal.pt/arraial-lisboa-pride-2026-atualizacao/', n: '20 May 2026, in Portuguese' },
                { t: 'APAV: Marcha do Orgulho LGBTI+ de Lisboa 2026', u: 'https://apav.pt/marcha-do-orgulho-lgbti-de-lisboa', n: 'in Portuguese' },
                { t: 'Público: thousands march in Lisbon for LGBTI+ rights', u: 'https://www.publico.pt/2026/06/06/sociedade/noticia/milhares-pessoas-marcham-lisboa-direitos-lgbti-retrocessos-2177357', n: '6 June 2026, in Portuguese' }
            ]
        },
        'europride-turin': {
            name: 'EuroPride', place: 'Turin (Italy)', confirmed: true,
            datesShort: 'EuroPride 2027 takes place in Turin from 18 to 26 June 2027, with the parade and closing ceremony on Saturday 26 June, according to the organiser.',
            intro: 'EuroPride moves to a different European city every year. In 2027 it is in Turin, with a week of cultural, political and community events that ends with the EuroPride parade through the city.',
            dates: [
                '**Friday 18 to Saturday 26 June 2027:** EuroPride Week in Turin (organiser).',
                '**Saturday 26 June 2027:** EuroPride parade and closing ceremony.'
            ],
            tips: [
                'Turin Airport (TRN) has connections to major European cities; Milan Malpensa and Milan Bergamo airports are linked to Turin by shuttle bus, the organiser says.',
                'Late June in northern Italy can be hot: plan water and shade for parade day.',
                'Italy is in the EU and the Schengen area: the EHIC works in public healthcare. If you need a Schengen visa, see [Schengen visa travel insurance](guide:schengen).'
            ],
            sources: [
                { t: 'EuroPride 2027 Turin: official website', u: 'https://www.europride2027.eu/en/' },
                { t: 'EuroPride 2027 Turin: programme', u: 'https://www.europride2027.eu/en/program/' }
            ]
        },
        'pride-madrid': {
            name: 'Madrid Pride (MADO)', place: 'Madrid (Spain)', confirmed: false,
            datesShort: 'Madrid Pride (MADO) takes place between late June and early July. Madrid’s official tourism site lists the opening speech on Wednesday 30 June 2027, pending confirmation.',
            intro: 'MADO, Madrid’s Pride festival, fills Chueca and the city centre with free concerts and street parties, and the city’s big Pride demonstration draws crowds from all over Spain and abroad.',
            dates: [
                '**Provisional, pending confirmation:** the opening speech (pregón) on Wednesday 30 June 2027 in Plaza de Pedro Zerolo, according to esMadrid, the city’s tourism site.',
                '**Provisional:** concert stages from 30 June to 4 July 2027 (Pedro Zerolo, Plaza del Rey, Puerta del Sol and Plaza de España), also listed by esMadrid as pending confirmation.',
                '**Pride demonstration:** traditionally on a Saturday during the festival; the 2027 date had not been published on 10 December 2026.'
            ],
            tips: [
                'Madrid is usually very hot in early July: plan water, shade and breaks.',
                'Chueca gets extremely crowded at night: keep your phone in a zipped bag or front pocket.',
                'Wait for confirmed dates before booking non-refundable travel, or choose flexible fares.',
                'Spain is in the EU: the EHIC works in public healthcare.'
            ],
            sources: [
                { t: 'esMadrid: MADO 2027 opening speech (provisional date)', u: 'https://www.esmadrid.com/agenda/fiestas-del-orgullo-lgtbiqa-madrid/pregon-oficial-mado-fiestas-orgullo', n: 'in Spanish' }
            ]
        },
        'pride-berlin': {
            name: 'Berlin Pride (CSD)', place: 'Berlin (Germany)', confirmed: true,
            datesShort: 'Berlin’s Christopher Street Day (CSD) 2027 is on Saturday 24 July 2027, according to the organiser, Berliner CSD e.V.',
            intro: 'Berlin’s Christopher Street Day (CSD) is both a political demonstration and a huge street party, with trucks, walking groups and stages. According to Berlin.de, about one million people usually take part.',
            dates: [
                '**Saturday 24 July 2027:** CSD demonstration in Berlin (Berliner CSD e.V.).',
                '**First quarter of 2027:** registration opens for trucks, walking groups and stage acts, the organiser says.',
                '**Route:** in 2026 it ran from Leipziger Straße via Potsdamer Platz and Nollendorfplatz to the Victory Column, with the final rally at the Brandenburg Gate. Check the 2027 route when it is published.'
            ],
            tips: [
                'Use public transport: roads along the route close and the crowds are very large.',
                'Late July can be hot: carry water and plan shade.',
                'Germany is in the EU: the EHIC works in public healthcare.',
                'Hotels fill early for CSD weekend: book with free cancellation if you can.'
            ],
            sources: [
                { t: 'Berliner CSD e.V.: dates and registration', u: 'https://csd-berlin.de/service', n: 'in German' },
                { t: 'Berlin.de: Christopher Street Day 2027', u: 'https://www.berlin.de/en/events/2096878-2842498-csd-christopher-street-day.en.html' },
                { t: 'Berliner CSD e.V.: 2026 programme and route', u: 'https://csd-berlin.de/en/news/berlin-csd-unveils-program-for-the-biggest-csd-weekend-in-its-history', n: '17 July 2026' }
            ]
        },
        'pride-amsterdam': {
            name: 'Pride Amsterdam', place: 'Amsterdam (Netherlands)', confirmed: true,
            datesShort: 'Pride Amsterdam 2027 runs from 31 July to 8 August 2027, with the Canal Parade on Saturday 7 August, according to the organiser.',
            intro: 'Pride Amsterdam runs for more than a week every summer, with the Pride Walk, Pride Park, street parties and the famous Canal Parade, when decorated boats sail through the city’s canals.',
            dates: [
                '**31 July to 8 August 2027:** Pride Amsterdam (organiser).',
                '**Saturday 7 August 2027, 12:00 to 18:00:** Canal Parade, on the route Oosterdok – Nieuwe Herengracht – Amstel – Prinsengracht – Westerdok.',
                '**Friday 6 and Saturday 7 August 2027:** Pride street parties.'
            ],
            tips: [
                'Crowds along the canals are dense on parade day: arrive early and agree a meeting point.',
                'Watch out for bikes, and keep valuables zipped away.',
                'Accommodation is expensive and fills early during Pride: prefer free cancellation.',
                'The Netherlands is in the EU: the EHIC works in public healthcare.'
            ],
            sources: [
                { t: 'Pride Amsterdam: official website', u: 'https://pride.amsterdam/en/' },
                { t: 'Pride Amsterdam: Canal Parade 2027', u: 'https://pride.amsterdam/en/event/canal-parade/' }
            ]
        }
    }
};
export default en;
