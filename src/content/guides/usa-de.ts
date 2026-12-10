import type { Guide } from '../types';

// Kaufintention: Reiseversicherung für die USA. Geprüft am 2026-12-10.
const g: Guide = {
    title: 'Reiseversicherung für die USA: Behandlungskosten, Deckungssummen und ESTA',
    metaTitle: 'Reiseversicherung USA: welche Deckung Sie brauchen | PrideFly',
    description: 'Warum die Auslandsreisekrankenversicherung für die USA am wichtigsten ist, wie Sie Deckungssummen wählen, was bei ESTA und Geschlechtseintrag gilt und wie Sie PrEP, HIV und Vorerkrankungen angeben.',
    intro: 'Die USA gehören zu den teuersten Ländern der Welt, wenn man einen Arzt braucht. Die Europäische Krankenversicherungskarte (EHIC) gilt dort nicht, Krankenhäuser können Vorkasse oder eine Anzahlung verlangen, und für Besucher gibt es kein öffentliches System. Bei einer USA-Reise ist der Krankenschutz der wichtigste Teil der Reiseversicherung.',
    answer: {
        h: 'Die kurze Antwort',
        p: '**Wählen Sie für die USA eine Auslandsreisekrankenversicherung mit hoher Deckungssumme, Rücktransport und einer 24-Stunden-Notrufzentrale, die mit US-Krankenhäusern umgehen kann.** Eine gesetzliche Mindestdeckung für Besucher gibt es nicht, aber das Auswärtige Amt weist darauf hin, dass Behandlungen sehr teuer sind und in der Regel vorab oder sofort bezahlt werden müssen. Geben Sie Vorerkrankungen und regelmäßige Medikamente an, auch PrEP und HIV-Therapie. ESTA oder Visum erlauben die Reise, enthalten aber keine Versicherung.'
    },
    midCta: {
        after: 1,
        title: 'Reiseversicherungen für die USA vergleichen',
        text: 'Vergleichen Sie Deckungssummen, Rücktransport, Selbstbeteiligung und Reiserücktritt nebeneinander im HelloSafe-Vergleichsrechner, bevor Sie buchen.'
    },
    blocks: [
        { h: 'Warum der Krankenschutz in den USA so wichtig ist', p: [
            'Laut Auswärtigem Amt sind medizinische Behandlungen in den USA sehr teuer und werden in der Regel per Vorkasse oder sofort bezahlt; es empfiehlt eine Auslandsreisekrankenversicherung, die auch einen medizinischen Rücktransport abdeckt. Das britische Außenministerium (FCDO) schreibt, dass es für Besucher keine besonderen Vereinbarungen gibt und manche Krankenhäuser von Nicht-Residenten bei der Aufnahme eine Anzahlung verlangen; Zahlungsaufforderungen sollten Sie zuerst an Ihren Reiseversicherer weiterleiten.',
            'Auch die Entfernungen können groß sein: In ländlichen Gegenden oder Nationalparks kann das nächste Krankenhaus weit weg sein. Krankentransport und Rücktransport zählen deshalb.'
        ] },
        { h: 'Worauf Sie achten sollten', list: [
            '**Behandlungskosten:** Es gibt keine offizielle Mindestsumme. Wählen Sie die höchste Deckung, die Sie bekommen, und vergleichen Sie Policen zuerst in diesem Punkt.',
            '**Rücktransport und Krankentransport:** Prüfen Sie, ob sie ohne niedrige Obergrenze enthalten sind.',
            '**Direktabrechnung:** Manche Versicherer zahlen direkt an das Krankenhaus, damit Sie nicht in Vorleistung gehen müssen. Fragen Sie, wie das in den USA funktioniert.',
            '**Selbstbeteiligung:** Prüfen Sie, was Sie pro Schadenfall selbst zahlen. Siehe [Selbstbeteiligung erklärt](guide:excess).',
            '**Reiserücktritt:** Wenn Sie Flüge, Hotels oder Tickets vorab bezahlt haben, passen Sie die Rücktrittsdeckung an das an, was Sie verlieren würden.',
            '**Haftpflicht:** sinnvoll in einem Land, in dem Schadenersatzklagen teuer werden können.'
        ] },
        { h: 'ESTA oder Visum: was Sie wissen sollten', p: [
            'Staatsangehörige der Länder des Visa Waiver Program, etwa Deutschland, Österreich und die Schweiz, brauchen vor der Reise eine genehmigte ESTA; alle anderen ein Visum. Beantragen Sie die ESTA auf der [offiziellen ESTA-Website](https://esta.cbp.dhs.gov/), nicht über Vermittlerseiten, die Zusatzgebühren verlangen. Die ESTA-Gebühr beträgt laut US-Botschaft in London seit dem 30. September 2025 40 US-Dollar. Eine gültige ESTA oder ein Visum garantiert keine Einreise: Darüber entscheidet der Grenzbeamte.',
            'Weder ESTA noch Touristenvisum verlangen eine Reiseversicherung. Gerade deshalb wird sie leicht vergessen, und die Kosten eines Krankenhausaufenthalts müssten Sie dann selbst tragen.'
        ] },
        { h: 'Geschlechtseintrag und Dokumente', p: [
            'Das Auswärtige Amt weist darauf hin, dass in ESTA- und Visumanträgen für die USA das bei Geburt zugewiesene Geschlecht, „männlich“ oder „weiblich“, anzugeben ist, auch bei Personen mit „X“ im Pass oder einem vom Geburtseintrag abweichenden Geschlechtseintrag; in diesen Fällen empfiehlt es, die Geburtsurkunde mitzuführen. Das britische Außenministerium rät Personen, deren Pass ein anderes Geschlecht als bei der Geburt ausweist, sich an die US-Botschaft zu wenden. Prüfen Sie die aktuell geltenden Regeln für Ihre Staatsangehörigkeit vor dem Antrag. Die Police muss Ihren Namen genau wie im Pass tragen. Siehe [Visa und Einreisebestimmungen](guide:visas).'
        ] },
        { h: 'PrEP, HIV und andere Medikamente', p: [
            'Die USA haben 2010 das Einreiseverbot für Menschen mit HIV aufgehoben; HIV ist für Besucher kein Grund mehr, die Einreise zu verweigern. Geben Sie HIV, PrEP und andere Erkrankungen oder Medikamente an, wenn der Versicherer danach fragt, damit damit zusammenhängende Notfälle gedeckt sind. Nehmen Sie Medikamente in der Originalverpackung mit einer ärztlichen Bescheinigung mit. Manche verschreibungspflichtigen Medikamente dürfen nicht in die USA eingeführt werden, und ein Rezept aus Ihrem Land wird in US-Apotheken möglicherweise nicht akzeptiert: Nehmen Sie genug für die ganze Reise mit. Siehe [Reiseversicherung mit HIV](guide:medical).'
        ] },
        { h: 'Als LGBTQ+ Person in den USA reisen', p: [
            'Das britische Außenministerium stellt fest, dass die Einstellung gegenüber LGBT+ Personen in den USA regional stark variiert, und rät, die Gesetze der Bundesstaaten und Städte zu prüfen, die Sie besuchen. Städte wie New York und Miami haben große, sichtbare LGBTQ+ Communitys. Siehe [Reisesicherheit für LGBTQ+ Reisende](guide:safety) sowie unsere Seiten zu [New York](dest:new-york) und [Miami](dest:miami).'
        ] },
        { h: 'Checkliste vor dem Abflug', list: [
            'Hohe Deckungssumme für Behandlungskosten, Rücktransport und Krankentransport.',
            'Vorerkrankungen und Medikamente angegeben, auch PrEP oder HIV-Therapie.',
            'Reiserücktrittsdeckung passend zu dem, was Sie vorab bezahlt haben.',
            'ESTA oder Visum über die offizielle Seite genehmigt, Name genau wie im Pass.',
            'Die 24-Stunden-Notrufnummer des Versicherers im Handy und auf Papier.'
        ] }
    ],
    faq: {
        title: 'Häufige Fragen',
        items: [
            { q: 'Ist eine Reiseversicherung für die Einreise in die USA Pflicht?', a: 'Sie ist keine Voraussetzung für ESTA oder Touristenvisum. Da Behandlungen in den USA aber sehr teuer sind und Besucher keinen öffentlichen Versicherungsschutz haben, ist eine Auslandsreisekrankenversicherung dringend zu empfehlen.' },
            { q: 'Welche Deckungssumme brauche ich für die USA?', a: 'Es gibt keine offizielle Mindestsumme. Da Behandlungen teuer sind und Krankenhäuser Vorkasse verlangen können, wählen Sie die höchste verfügbare Deckung mit Rücktransport und Krankentransport und prüfen Sie die Selbstbeteiligung.' },
            { q: 'Gilt die Europäische Krankenversicherungskarte in den USA?', a: 'Nein. Die EHIC gilt nur in den EU-Ländern, Island, Liechtenstein, Norwegen und der Schweiz. In den USA brauchen Sie eine private Auslandsreisekrankenversicherung.' },
            { q: 'Ist in der ESTA eine Reiseversicherung enthalten?', a: 'Nein. Die ESTA ist nur eine Reisegenehmigung im Rahmen des Visa Waiver Program und enthält keinerlei Versicherung.' },
            { q: 'Darf ich PrEP oder HIV-Medikamente in die USA mitnehmen?', a: 'Ja. Führen Sie sie in der Originalverpackung mit, mit ärztlicher Bescheinigung und genug für die ganze Reise, denn ein Rezept aus Ihrem Land wird in US-Apotheken möglicherweise nicht akzeptiert. Ein HIV-bedingtes Einreiseverbot gibt es in den USA seit 2010 nicht mehr.' },
            { q: 'Zahlt die Versicherung bei einer Vorerkrankung in den USA?', a: 'Nur wenn Sie sie angeben und der Versicherer sie akzeptiert. Nicht angegebene Vorerkrankungen sind ein häufiger Grund für abgelehnte Schadenfälle, und Rechnungen in den USA können sehr hoch sein.' }
        ]
    },
    sources: {
        title: 'Quellen',
        items: [
            { t: 'Auswärtiges Amt: USA, Reise- und Sicherheitshinweise', u: 'https://www.auswaertiges-amt.de/de/service/laender/usa-node/usavereinigtestaatensicherheit-201382', n: 'Stand 10. Dezember 2026' },
            { t: 'Britisches Außenministerium (FCDO): USA, Gesundheit', u: 'https://www.gov.uk/foreign-travel-advice/usa/health', n: 'auf Englisch' },
            { t: 'Britisches Außenministerium (FCDO): USA, Einreisebestimmungen', u: 'https://www.gov.uk/foreign-travel-advice/usa/entry-requirements', n: 'auf Englisch' },
            { t: 'Britisches Außenministerium (FCDO): USA, Sicherheit (LGBT+)', u: 'https://www.gov.uk/foreign-travel-advice/usa/safety-and-security', n: 'auf Englisch' },
            { t: 'US-Botschaft London: ESTA und Gebührenänderung', u: 'https://uk.usembassy.gov/cbps-electronic-system-for-travel-authorization-esta/', n: 'auf Englisch' },
            { t: 'US-Grenzschutzbehörde (CBP): offizielle ESTA-Website', u: 'https://esta.cbp.dhs.gov/' },
            { t: 'CDC Yellow Book 2026: Reisende mit HIV', u: 'https://www.ncbi.nlm.nih.gov/books/NBK620942/', n: 'auf Englisch' }
        ],
        note: 'Einreisebestimmungen können sich kurzfristig ändern. Prüfen Sie kurz vor der Reise die offiziellen Seiten für Ihre Staatsangehörigkeit.'
    },
    reviewed: 'Geprüft am 10. Dezember 2026.',
    modified: '2026-12-10',
    related: ['medical', 'visas', 'safety']
};
export default g;
