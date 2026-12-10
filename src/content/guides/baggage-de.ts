import type { Guide } from '../types';

// Gepäck mit LGBTQ+-Bezug (PrEP, ART, Hormone, geschlechtsangleichende Hilfsmittel, Pride-Outfits). URL beibehalten: /de/ratgeber/gepaeck. Geprüft am 2026-12-10.
const g: Guide = {
    title: 'Gepäckversicherung auf Reisen: verlorenes, verspätetes und gestohlenes Gepäck auf LGBTQ+ Reisen',
    metaTitle: 'Gepäckversicherung: Verlust, Verspätung, Schaden und Diebstahl | LGBTQ+ Ratgeber | PrideFly',
    description: 'Wie die Gepäckversicherung bei Verlust, Verspätung oder Diebstahl zahlt, was Airlines leisten, Höchstbeträge pro Gegenstand und Selbstbeteiligung, dazu PrEP, HIV-Medikamente und Hormone im Handgepäck, Binder, Packer und Perücken sowie Pride-Outfits.',
    intro: 'Die Gepäckversicherung zahlt, wenn Ihr Koffer verloren geht, beschädigt wird, verspätet ankommt oder gestohlen wird. Für LGBTQ+ Reisende enthält ein Koffer oft mehr als Kleidung: PrEP oder HIV-Medikamente, Hormone, einen Binder oder Packer, eine Perücke, das Outfit für den CSD oder die Pride. Dieser Ratgeber erklärt, was die Fluggesellschaft Ihnen schuldet, was die Reiseversicherung ergänzt und wie Sie packen und Schäden melden, damit ein verlorener Koffer die Reise nicht ruiniert.',
    answer: {
        h: 'Die kurze Antwort',
        p: '**Packen Sie Medikamente wie PrEP, HIV-Therapie (ART) und Hormone ins Handgepäck und betrachten Sie den aufgegebenen Koffer als ersetzbar.** Geht aufgegebenes Gepäck verloren, wird es beschädigt oder verspätet, haftet zuerst die Fluggesellschaft, nach EU-Regeln bis zu rund 1.300 €, und Sie müssen innerhalb von 7 Tagen schriftlich reklamieren (bei verspätetem Gepäck innerhalb von 21 Tagen). Die Reiseversicherung kann den Rest übernehmen, bis zur Gepäck-Höchstsumme und den Höchstbeträgen pro Gegenstand, abzüglich der Selbstbeteiligung. Bewahren Sie Belege für geschlechtsangleichende Hilfsmittel und Pride-Outfits auf: Sie zählen zu den persönlichen Sachen, und ohne Wertnachweis wird die Erstattung schwierig.'
    },
    midCta: {
        after: 1,
        title: 'Gepäckleistungen vor dem Flug vergleichen',
        text: 'Vergleichen Sie im HelloSafe-Vergleichsrechner Gepäck-Höchstsummen, Grenzen pro Gegenstand und für Wertsachen, Leistungen bei Verspätung und die Selbstbeteiligung.'
    },
    blocks: [
        { h: 'Medikamente gehören ins Handgepäck', p: [
            'Die britischen Reisegesundheitsempfehlungen (TravelHealthPro) raten, Medikamente in der Originalverpackung der Apotheke mit einer Kopie des Rezepts und einem ärztlichen Schreiben im Handgepäck mitzunehmen und einen Vorrat im aufgegebenen Gepäck. Das gilt für PrEP, antiretrovirale Therapie (ART) und Hormone. Ein verlorener Koffer ist ärgerlich; verpasste Einnahmen sind ein Gesundheitsproblem.',
            'Manche Länder beschränken bestimmte Medikamente oder verlangen eine Genehmigung für die Einfuhr, und die Regeln können von denen Ihres Heimatlandes abweichen. Erkundigen Sie sich vor der Reise bei der Botschaft des Ziellandes, vor allem bei injizierbaren Hormonen und längeren Reisen. Unser Ratgeber [Reiseversicherung mit HIV](guide:medical) erklärt, wie Sie Vorerkrankungen angeben und mit Medikamenten reisen.'
        ] },
        { h: 'Verlorenes, beschädigtes oder verspätetes Gepäck: zuerst zahlt die Airline', p: [
            'Nach EU-Regeln haftet die Fluggesellschaft, wenn Ihr aufgegebenes Gepäck verloren geht, beschädigt wird oder verspätet ankommt, und Sie haben Anspruch auf eine Entschädigung von bis zu rund 1.300 €, so das EU-Portal Ihr Europa. Melden Sie den Schaden am Flughafen, bevor Sie die Gepäckausgabe verlassen, und lassen Sie sich die Schadensanzeige (Property Irregularity Report, PIR) geben. Reklamieren Sie dann schriftlich bei der Airline innerhalb von 7 Tagen, bei verspätetem Gepäck innerhalb von 21 Tagen nach Erhalt.',
            'Die Reiseversicherung kommt hinzu: Je nach Vertrag kann sie den Wert über der Airline-Entschädigung übernehmen oder schneller zahlen, während die Reklamation bei der Airline läuft. Die meisten Versicherer verlangen den PIR und die Antwort der Airline.'
        ] },
        { h: 'Geschlechtsangleichende Hilfsmittel: Binder, Packer, Perücken und mehr', p: [
            'Binder, Packer, Brustprothesen, Perücken, Gaffs und ähnliche Hilfsmittel sind persönliche Sachen. Die meisten Verträge nennen sie nicht ausdrücklich, daher fallen sie unter die allgemeine Gepäck-Höchstsumme und die Grenze pro Gegenstand. Eine hochwertige Perücke oder maßgefertigte Brustprothesen können mehr kosten als eine übliche Grenze pro Gegenstand, prüfen Sie diesen Betrag also.',
            'Damit die Erstattung einfach ist, heben Sie Belege oder Bestellbestätigungen auf, fotografieren Sie die Gegenstände vor der Reise und nehmen Sie alles, was Sie täglich brauchen, ins Handgepäck. Ist der Vertrag bei einem Gegenstand unklar, fragen Sie den Versicherer vor Abschluss und lassen Sie sich die Antwort schriftlich geben. Sie sollten nicht mehr erklären müssen als den Wert und was passiert ist.'
        ] },
        { h: 'Pride-Outfits, Kostüme und Festival-Ausrüstung', p: [
            'Outfits für Pride und CSD, Drag-Kostüme, Harnesses und Festival-Accessoires sind in der Regel als Kleidung und persönliche Gegenstände versichert. Zwei Grenzen zählen: die Grenze pro Gegenstand (ein teures Kostüm kann als ein Gegenstand gelten) und die Grenze für Wertsachen, die Schmuck, Handys und Kameras oft nur mit einem niedrigeren Betrag abdeckt. Unbeaufsichtigt gelassene Gegenstände, etwa am Strand oder auf einer Party, sind häufig ausgeschlossen, und bei Diebstahl ist meist eine Anzeige bei der Polizei innerhalb einer Frist nötig.'
        ] },
        { h: 'Wenn Ihr Koffer vor der Pride fehlt', list: [
            'Am Flughafen: Schaden melden, PIR und Aktenzeichen geben lassen und eine Adresse vor Ort für die Zustellung angeben.',
            'Kaufen Sie das Nötigste und heben Sie alle Belege auf. Viele Verträge zahlen Ersatzkäufe nach einer Mindestverspätung (oft eine im Vertrag festgelegte Stundenzahl), und auch die Airline kann um Erstattung angemessener Kosten gebeten werden.',
            'War Ihr Outfit im fehlenden Koffer, fragen Sie den Versicherer, bevor Sie Ersatz kaufen: Manche Verträge zahlen bei Verspätung nur das Nötigste und den vollen Wert erst, wenn das Gepäck als verloren gilt.',
            'Reklamieren Sie schriftlich bei der Airline innerhalb von 21 Tagen nach Erhalt des verspäteten Gepäcks, bei Beschädigung innerhalb von 7 Tagen.',
            'Medikamente, die Sie auf der Reise brauchen, gehören nie in diesen Koffer. Waren sie darin, wenden Sie sich an eine Apotheke oder Ärztin vor Ort und an den Notruf Ihres Versicherers.'
        ] },
        { h: 'Grenzen pro Gegenstand, Wertsachen und Selbstbeteiligung', p: [
            'Die meisten Verträge haben eine Gepäck-Höchstsumme, eine niedrigere Grenze pro Gegenstand und eine eigene Grenze für Wertsachen. Die Selbstbeteiligung wird von jedem Schaden abgezogen. Für Paare mit gemeinsamem Vertrag: Prüfen Sie, ob die Selbstbeteiligung pro Person oder pro Schadenfall gilt. Siehe [Selbstbeteiligung erklärt](guide:excess).'
        ] },
        { h: 'Checkliste', list: ['Gepäck-Höchstsumme und Grenze pro Gegenstand', 'Grenze für Wertsachen (Handys, Kameras, Schmuck)', 'Gepäckverspätung: ab wie vielen Stunden und wie viel', 'Selbstbeteiligung beim Gepäck, pro Person oder pro Schadenfall', 'Frist für die Diebstahlsanzeige', 'Medikamente, Hormone und täglich benötigte Hilfsmittel im Handgepäck', 'Belege oder Fotos von Perücken, Bindern, Prothesen und Outfits'] }
    ],
    faq: {
        title: 'Häufige Fragen',
        items: [
            { q: 'Kann ich eine Reiseversicherung nur für das Gepäck abschließen?', a: 'Gepäckschutz wird meist als Teil einer Reiseversicherung zusammen mit Auslandskranken- und Rücktrittsschutz verkauft, seltener einzeln. Manche Versicherer bieten eigene Policen für Elektronik oder Wertsachen an, und manche Hausratversicherungen decken Sachen außerhalb der Wohnung ab. Vergleichen Sie, was jede Option pro Gegenstand zahlt, und die Selbstbeteiligung.' },
            { q: 'Zahlt die Reiseversicherung bei verlorenem oder gestohlenem Gepäck?', a: 'Ja, bis zur Gepäck-Höchstsumme und den Grenzen pro Gegenstand, abzüglich der Selbstbeteiligung. Bei verlorenem aufgegebenem Gepäck haftet zuerst die Airline, nach EU-Regeln bis zu rund 1.300 €. Bei Diebstahl verlangen Versicherer meist eine Polizeianzeige innerhalb einer Frist und schließen unbeaufsichtigte Gegenstände oft aus.' },
            { q: 'Gehören PrEP oder HIV-Medikamente ins Handgepäck?', a: 'Ja. Britische Reisegesundheitsempfehlungen raten, Medikamente in der Originalverpackung mit Rezeptkopie und ärztlichem Schreiben im Handgepäck zu transportieren und einen Vorrat im aufgegebenen Gepäck. Prüfen Sie die Einfuhrregeln des Ziellandes.' },
            { q: 'Sind Binder, Packer und Perücken über die Reiseversicherung abgedeckt?', a: 'Sie zählen zu den persönlichen Sachen und sind daher normalerweise über den allgemeinen Gepäckschutz versichert, bis zur Grenze pro Gegenstand. Bewahren Sie Belege oder Fotos als Wertnachweis auf und fragen Sie im Zweifel schriftlich beim Versicherer nach.' },
            { q: 'Was bekomme ich, wenn mein Gepäck verspätet ist?', a: 'Viele Verträge zahlen Ersatzkäufe nach einer im Vertrag festgelegten Mindestverspätung. Heben Sie Belege und die Schadensanzeige der Airline auf und reklamieren Sie schriftlich bei der Airline innerhalb von 21 Tagen nach Erhalt des Gepäcks.' }
        ]
    },
    sources: {
        title: 'Quellen',
        items: [
            { t: 'Ihr Europa (EU): Fluggastrechte, verlorenes, beschädigtes oder verspätetes Gepäck', u: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_de.htm' },
            { t: 'TravelHealthPro (Vereinigtes Königreich): Medikamente im Ausland (auf Englisch)', u: 'https://travelhealthpro.org.uk/factsheet/43/medicines-abroad' }
        ],
        note: 'Grenzen, Fristen und Ausschlüsse unterscheiden sich je nach Vertrag. Die Punkte oben beschreiben die übliche Praxis; prüfen Sie immer die Versicherungsbedingungen.'
    },
    reviewed: 'Geprüft am 10. Dezember 2026.',
    modified: '2026-12-10',
    related: ['medical', 'pride', 'excess']
};
export default g;
