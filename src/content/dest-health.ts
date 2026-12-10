import type { Locale } from '../routes';

// Secção "Saúde, Pride e seguro" nas páginas de destino. Factos de saúde só de fontes oficiais (verificadas a 2026-12-10):
// eu: Your Europe (CESD/EHIC) + GOV.UK (GHIC); uk: NHS (visitantes da UE); us/br/th: conselhos de viagem do FCDO (GOV.UK), secção Health.
export type HealthCat = 'eu' | 'uk' | 'us' | 'br' | 'th';
export const DEST_HEALTH: Record<string, HealthCat> = {
    lisbon: 'eu', madrid: 'eu', barcelona: 'eu', sitges: 'eu', berlin: 'eu', paris: 'eu', amsterdam: 'eu', 'gran-canaria': 'eu', mykonos: 'eu',
    london: 'uk', 'new-york': 'us', miami: 'us', rio: 'br', 'sao-paulo': 'br', bangkok: 'th'
};
const U = {
    ehic: (l: string) => `https://europa.eu/youreurope/citizens/health/unplanned-healthcare/temporary-stays/index_${l}.htm`,
    ghic: 'https://www.gov.uk/global-health-insurance-card',
    nhs: 'https://www.nhs.uk/nhs-services/visiting-or-moving-to-england/visitors-from-eu-countries-norway-iceland-liechtenstein-or-switzerland/',
    us: 'https://www.gov.uk/foreign-travel-advice/usa/health',
    br: 'https://www.gov.uk/foreign-travel-advice/brazil/health',
    th: 'https://www.gov.uk/foreign-travel-advice/thailand/health'
};
type Src = { t: string; u: string };
export type DestHealthText = {
    /** H1 da página de destino: {name}. */
    h1: string;
    /** Acrescentado à meta description (summary). */
    metaSuffix: string;
    h: string;
    cats: Record<HealthCat, { p: string; src: Src[] }>;
    /** {event} = ligação para a página do evento Pride. */
    pride: string;
    prideHub: string;
    meds: string;
    cta: string;
    sourcesLabel: string;
};
export const DEST_HEALTH_TEXT: Record<Locale, DestHealthText> = {
    en: {
        h1: '{name}: LGBTQ+ travel guide and travel insurance',
        metaSuffix: 'LGBTQ+ tips, healthcare and travel insurance checks.',
        h: 'Healthcare, Pride and your travel insurance in {name}',
        cats: {
            eu: { p: 'If you are insured in an EU country, your European Health Insurance Card (EHIC) gives you medically necessary state healthcare in {name} on the same terms as people insured locally. UK residents can use a UK GHIC in the same way. Neither card covers private healthcare or transport home after a serious illness or accident, and the UK government says the GHIC is not a replacement for travel insurance. If you travel from outside Europe, check your medical cover before you go.', src: [{ t: 'Your Europe: health cover for temporary stays', u: U.ehic('en') }, { t: 'GOV.UK: UK Global Health Insurance Card', u: U.ghic }] },
            uk: { p: 'Visitors from EU countries can use their EHIC for treatment that becomes medically necessary during a visit to England. According to the NHS, the EHIC is not an alternative to travel insurance: it does not cover private healthcare, being flown back home, or lost or stolen property. The NHS also says that visitors to England may have to pay for NHS healthcare, depending on their circumstances, so medical cover matters.', src: [{ t: 'NHS: visitors from EU countries', u: U.nhs }] },
            us: { p: 'The UK Foreign Office warns that medical treatment in the US is expensive, and that some hospitals ask non-US residents for a deposit when admitted. It advises having adequate travel health insurance and funds for treatment and repatriation. Choose a high medical limit, and read our [travel insurance guide for the USA](guide:usa).', src: [{ t: 'GOV.UK (FCDO): USA, health', u: U.us }] },
            br: { p: 'According to the UK Foreign Office, foreign nationals can get emergency treatment in Brazilian public hospitals, which are often overcrowded, while private hospitals will not accept you unless you can show enough money or insurance to cover your treatment. Carry your policy details and the assistance number at all times.', src: [{ t: 'GOV.UK (FCDO): Brazil, health', u: U.br }] },
            th: { p: 'According to the UK Foreign Office, all hospitals in Thailand require a guarantee of payment before treating patients, and private hospitals are of a high standard but can be expensive. Make sure your policy includes medical expenses and evacuation, and keep the assistance number to hand.', src: [{ t: 'GOV.UK (FCDO): Thailand, health', u: U.th }] }
        },
        pride: 'Going for Pride? Our guide to {event} covers the dates, the crowds and what to check in your insurance, from theft to cancellation.',
        prideHub: 'Planning around Pride? Our [Pride travel guide](guide:pride) lists the main events and what to check in your insurance.',
        meds: 'Travelling with PrEP, HIV treatment or hormones? Keep them in your hand luggage with your prescription: see [baggage cover](guide:baggage) and [travel insurance with HIV](guide:medical).',
        cta: 'Compare travel insurance for {name}',
        sourcesLabel: 'Sources:'
    },
    pt: {
        h1: '{name}: guia de viagem LGBTQ+ e seguro de viagem',
        metaSuffix: 'Dicas LGBTQ+, saúde e o que verificar no seguro de viagem.',
        h: 'Saúde, Pride e o seu seguro de viagem em {name}',
        cats: {
            eu: { p: 'Se está segurado num país da UE, o Cartão Europeu de Seguro de Doença (CESD) dá-lhe acesso aos cuidados de saúde públicos clinicamente necessários em {name}, nas mesmas condições que as pessoas seguradas no local. Os residentes no Reino Unido podem usar o cartão GHIC da mesma forma. Nenhum destes cartões cobre cuidados de saúde privados nem o regresso a casa após uma doença ou um acidente grave, e o governo britânico afirma que o GHIC não substitui o seguro de viagem. Se viaja de fora da Europa, confirme a sua cobertura médica antes de partir.', src: [{ t: 'A sua Europa: cobertura de saúde em estadias temporárias', u: U.ehic('pt') }, { t: 'GOV.UK: cartão GHIC do Reino Unido (em inglês)', u: U.ghic }] },
            uk: { p: 'Os visitantes de países da UE podem usar o CESD para tratamentos que se tornem clinicamente necessários durante uma visita a Inglaterra. Segundo o NHS, o CESD não é uma alternativa ao seguro de viagem: não cobre cuidados de saúde privados, o repatriamento nem bens perdidos ou furtados. O NHS indica também que os visitantes podem ter de pagar os cuidados do NHS em Inglaterra, consoante a sua situação, por isso a cobertura médica conta.', src: [{ t: 'NHS: visitantes de países da UE (em inglês)', u: U.nhs }] },
            us: { p: 'O Ministério dos Negócios Estrangeiros britânico alerta que os cuidados médicos nos EUA são caros e que alguns hospitais pedem uma caução a quem não reside nos EUA no momento do internamento. Recomenda ter um seguro de viagem com despesas médicas adequado e fundos para tratamentos e repatriamento. Escolha um limite médico alto e leia o nosso [guia de seguro de viagem para os EUA](guide:usa).', src: [{ t: 'GOV.UK (FCDO): EUA, saúde (em inglês)', u: U.us }] },
            br: { p: 'Segundo o Ministério dos Negócios Estrangeiros britânico, os estrangeiros têm direito a tratamento de urgência nos hospitais públicos brasileiros, que estão muitas vezes sobrelotados, enquanto os hospitais privados só o aceitam se mostrar dinheiro ou seguro suficiente para cobrir o tratamento. Leve sempre consigo os dados da apólice e o número de assistência.', src: [{ t: 'GOV.UK (FCDO): Brasil, saúde (em inglês)', u: U.br }] },
            th: { p: 'Segundo o Ministério dos Negócios Estrangeiros britânico, todos os hospitais na Tailândia exigem uma garantia de pagamento antes de tratar os doentes, e os hospitais privados têm um nível elevado mas podem ser caros. Confirme que a apólice inclui despesas médicas e evacuação e tenha o número de assistência à mão.', src: [{ t: 'GOV.UK (FCDO): Tailândia, saúde (em inglês)', u: U.th }] }
        },
        pride: 'Vai ao Pride? O nosso guia sobre {event} explica as datas, as multidões e o que verificar no seguro, do furto ao cancelamento.',
        prideHub: 'Vai planear a viagem em função do Pride? O nosso [guia de viagem para o Pride](guide:pride) reúne os principais eventos e o que verificar no seguro.',
        meds: 'Viaja com PrEP, tratamento para o VIH ou hormonas? Leve-os na bagagem de mão com a receita: veja [cobertura de bagagem](guide:baggage) e [seguro de viagem com VIH](guide:medical).',
        cta: 'Comparar seguros de viagem para {name}',
        sourcesLabel: 'Fontes:'
    },
    es: {
        h1: '{name}: guía de viaje LGBTQ+ y seguro de viaje',
        metaSuffix: 'Consejos LGBTQ+, sanidad y qué revisar en el seguro de viaje.',
        h: 'Sanidad, Pride y tu seguro de viaje en {name}',
        cats: {
            eu: { p: 'Si estás asegurado en un país de la UE, la Tarjeta Sanitaria Europea (TSE) te da acceso a la asistencia sanitaria pública médicamente necesaria en {name}, en las mismas condiciones que las personas aseguradas allí. Los residentes en el Reino Unido pueden usar la tarjeta GHIC de la misma forma. Ninguna de las dos cubre la sanidad privada ni el traslado a casa tras una enfermedad o un accidente grave, y el gobierno británico afirma que la GHIC no sustituye al seguro de viaje. Si viajas desde fuera de Europa, revisa tu cobertura médica antes de salir.', src: [{ t: 'Tu Europa: cobertura sanitaria en estancias temporales', u: U.ehic('es') }, { t: 'GOV.UK: tarjeta GHIC del Reino Unido (en inglés)', u: U.ghic }] },
            uk: { p: 'Los visitantes de países de la UE pueden usar la TSE para el tratamiento que resulte médicamente necesario durante una visita a Inglaterra. Según el NHS, la TSE no es una alternativa al seguro de viaje: no cubre la sanidad privada, la repatriación ni los objetos perdidos o robados. El NHS indica también que los visitantes pueden tener que pagar la atención del NHS en Inglaterra según su situación, así que la cobertura médica importa.', src: [{ t: 'NHS: visitantes de países de la UE (en inglés)', u: U.nhs }] },
            us: { p: 'El Ministerio de Asuntos Exteriores británico advierte de que la atención médica en EE. UU. es cara y de que algunos hospitales piden un depósito a los no residentes al ingresar. Recomienda tener un seguro de viaje con gastos médicos adecuado y fondos para el tratamiento y la repatriación. Elige un límite médico alto y lee nuestra [guía de seguro de viaje para EE. UU.](guide:usa).', src: [{ t: 'GOV.UK (FCDO): EE. UU., salud (en inglés)', u: U.us }] },
            br: { p: 'Según el Ministerio de Asuntos Exteriores británico, los extranjeros tienen derecho a atención de urgencia en los hospitales públicos de Brasil, que suelen estar saturados, mientras que los hospitales privados no te atienden si no demuestras dinero o un seguro suficiente para cubrir el tratamiento. Lleva siempre los datos de la póliza y el número de asistencia.', src: [{ t: 'GOV.UK (FCDO): Brasil, salud (en inglés)', u: U.br }] },
            th: { p: 'Según el Ministerio de Asuntos Exteriores británico, todos los hospitales de Tailandia exigen una garantía de pago antes de atender a los pacientes, y los hospitales privados tienen un nivel alto pero pueden ser caros. Comprueba que la póliza incluye gastos médicos y evacuación y ten a mano el número de asistencia.', src: [{ t: 'GOV.UK (FCDO): Tailandia, salud (en inglés)', u: U.th }] }
        },
        pride: '¿Vas al Pride? Nuestra guía sobre {event} explica las fechas, las multitudes y qué revisar en el seguro, del robo a la cancelación.',
        prideHub: '¿Organizas el viaje en torno al Pride? Nuestra [guía de viaje al Pride](guide:pride) reúne los principales eventos y qué revisar en el seguro.',
        meds: '¿Viajas con PrEP, tratamiento para el VIH u hormonas? Llévalos en el equipaje de mano con la receta: consulta [cobertura de equipaje](guide:baggage) y [seguro de viaje con VIH](guide:medical).',
        cta: 'Comparar seguros de viaje para {name}',
        sourcesLabel: 'Fuentes:'
    },
    fr: {
        h1: '{name} : guide de voyage LGBTQ+ et assurance voyage',
        metaSuffix: 'Conseils LGBTQ+, santé et points à vérifier dans l’assurance voyage.',
        h: 'Santé, Pride et votre assurance voyage à {name}',
        cats: {
            eu: { p: 'Si vous êtes assuré dans un pays de l’UE, la carte européenne d’assurance maladie (CEAM) vous donne accès aux soins publics médicalement nécessaires à {name}, aux mêmes conditions que les assurés locaux. Les résidents du Royaume-Uni peuvent utiliser la carte GHIC de la même manière. Aucune de ces cartes ne couvre les soins privés ni le retour au domicile après une maladie ou un accident grave, et le gouvernement britannique précise que la GHIC ne remplace pas une assurance voyage. Si vous venez d’un pays hors d’Europe, vérifiez votre couverture médicale avant de partir.', src: [{ t: 'L’Europe est à vous : couverture santé lors d’un séjour temporaire', u: U.ehic('fr') }, { t: 'GOV.UK : carte GHIC du Royaume-Uni (en anglais)', u: U.ghic }] },
            uk: { p: 'Les visiteurs venant de pays de l’UE peuvent utiliser leur CEAM pour les soins devenus médicalement nécessaires pendant un séjour en Angleterre. Selon le NHS, la CEAM n’est pas une alternative à l’assurance voyage : elle ne couvre ni les soins privés, ni le rapatriement, ni les biens perdus ou volés. Le NHS précise aussi que les visiteurs peuvent devoir payer les soins du NHS en Angleterre selon leur situation : la garantie frais médicaux compte.', src: [{ t: 'NHS : visiteurs venant de pays de l’UE (en anglais)', u: U.nhs }] },
            us: { p: 'Le ministère britannique des Affaires étrangères prévient que les soins médicaux aux États-Unis sont chers et que certains hôpitaux demandent un dépôt aux non-résidents lors de l’admission. Il conseille d’avoir une assurance voyage avec frais médicaux adaptée et des fonds pour les soins et le rapatriement. Choisissez un plafond médical élevé et lisez notre [guide d’assurance voyage pour les États-Unis](guide:usa).', src: [{ t: 'GOV.UK (FCDO) : États-Unis, santé (en anglais)', u: U.us }] },
            br: { p: 'Selon le ministère britannique des Affaires étrangères, les étrangers ont droit aux soins d’urgence dans les hôpitaux publics brésiliens, souvent surchargés, tandis que les hôpitaux privés ne vous accepteront que si vous prouvez disposer de fonds ou d’une assurance suffisants. Gardez toujours sur vous les références du contrat et le numéro d’assistance.', src: [{ t: 'GOV.UK (FCDO) : Brésil, santé (en anglais)', u: U.br }] },
            th: { p: 'Selon le ministère britannique des Affaires étrangères, tous les hôpitaux thaïlandais exigent une garantie de paiement avant de soigner un patient, et les hôpitaux privés sont de bon niveau mais peuvent être chers. Vérifiez que le contrat inclut les frais médicaux et l’évacuation, et gardez le numéro d’assistance à portée de main.', src: [{ t: 'GOV.UK (FCDO) : Thaïlande, santé (en anglais)', u: U.th }] }
        },
        pride: 'Vous venez pour la Pride ? Notre guide sur {event} présente les dates, l’affluence et ce qu’il faut vérifier dans votre assurance, du vol à l’annulation.',
        prideHub: 'Vous organisez votre voyage autour d’une Pride ? Notre [guide voyage Pride](guide:pride) présente les principaux événements et ce qu’il faut vérifier dans votre assurance.',
        meds: 'Vous voyagez avec la PrEP, un traitement contre le VIH ou des hormones ? Gardez-les en cabine avec l’ordonnance : voir [garantie bagages](guide:baggage) et [assurance voyage et VIH](guide:medical).',
        cta: 'Comparer les assurances voyage pour {name}',
        sourcesLabel: 'Sources :'
    },
    de: {
        h1: '{name}: LGBTQ+ Reiseführer und Reiseversicherung',
        metaSuffix: 'LGBTQ+ Tipps, Gesundheit und was die Reiseversicherung abdecken sollte.',
        h: 'Gesundheit, Pride und Ihre Reiseversicherung in {name}',
        cats: {
            eu: { p: 'Sind Sie in einem EU-Land versichert, erhalten Sie mit der Europäischen Krankenversicherungskarte (EHIC) medizinisch notwendige staatliche Gesundheitsleistungen in {name} zu denselben Bedingungen wie dort Versicherte. Wer im Vereinigten Königreich lebt, kann die britische GHIC genauso nutzen. Keine der beiden Karten deckt private Behandlung oder den Rücktransport nach schwerer Krankheit oder einem Unfall, und die britische Regierung betont, dass die GHIC keine Reiseversicherung ersetzt. Reisen Sie von außerhalb Europas an, prüfen Sie Ihren Krankenschutz vor der Abreise.', src: [{ t: 'Ihr Europa: Krankenversicherungsschutz bei vorübergehendem Aufenthalt', u: U.ehic('de') }, { t: 'GOV.UK: britische GHIC (auf Englisch)', u: U.ghic }] },
            uk: { p: 'Besucher aus EU-Ländern können ihre EHIC für Behandlungen nutzen, die während eines Aufenthalts in England medizinisch notwendig werden. Laut NHS ist die EHIC keine Alternative zur Reiseversicherung: Sie deckt keine private Behandlung, keinen Rückflug nach Hause und keine verlorenen oder gestohlenen Sachen. Der NHS weist außerdem darauf hin, dass Besucher in England unter Umständen für NHS-Leistungen zahlen müssen, daher zählt der Krankenschutz.', src: [{ t: 'NHS: Besucher aus EU-Ländern (auf Englisch)', u: U.nhs }] },
            us: { p: 'Das britische Außenministerium warnt, dass medizinische Behandlung in den USA teuer ist und manche Krankenhäuser von Nicht-Einwohnern bei der Aufnahme eine Anzahlung verlangen. Es rät zu einer ausreichenden Reisekrankenversicherung und Mitteln für Behandlung und Rücktransport. Wählen Sie eine hohe Deckungssumme und lesen Sie unseren [Ratgeber zur Reiseversicherung für die USA](guide:usa).', src: [{ t: 'GOV.UK (FCDO): USA, Gesundheit (auf Englisch)', u: U.us }] },
            br: { p: 'Laut britischem Außenministerium haben Ausländer Anspruch auf Notfallbehandlung in öffentlichen Krankenhäusern in Brasilien, die oft überfüllt sind, während Privatkliniken Sie nur aufnehmen, wenn Sie ausreichend Geld oder eine Versicherung für die Behandlung nachweisen. Tragen Sie Ihre Vertragsdaten und die Notrufnummer immer bei sich.', src: [{ t: 'GOV.UK (FCDO): Brasilien, Gesundheit (auf Englisch)', u: U.br }] },
            th: { p: 'Laut britischem Außenministerium verlangen alle Krankenhäuser in Thailand vor der Behandlung eine Zahlungsgarantie, und Privatkliniken haben einen hohen Standard, können aber teuer sein. Prüfen Sie, ob Ihr Vertrag Behandlungskosten und Evakuierung einschließt, und halten Sie die Notrufnummer bereit.', src: [{ t: 'GOV.UK (FCDO): Thailand, Gesundheit (auf Englisch)', u: U.th }] }
        },
        pride: 'Sie reisen zur Pride? Unser Ratgeber zu {event} erklärt Termine, Andrang und was Ihre Versicherung abdecken sollte, von Diebstahl bis Stornierung.',
        prideHub: 'Sie planen Ihre Reise rund um eine Pride? Unser [Pride-Reiseratgeber](guide:pride) nennt die wichtigsten Events und was Ihre Versicherung abdecken sollte.',
        meds: 'Sie reisen mit PrEP, HIV-Therapie oder Hormonen? Nehmen Sie sie mit Rezept ins Handgepäck: siehe [Gepäckversicherung](guide:baggage) und [Reiseversicherung mit HIV](guide:medical).',
        cta: 'Reiseversicherungen für {name} vergleichen',
        sourcesLabel: 'Quellen:'
    }
};
