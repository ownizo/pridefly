import type { Guide } from '../types';

// Page d'intention d'achat : assurance voyage pour les États-Unis. Revue le 2026-12-10.
const g: Guide = {
    title: 'Assurance voyage pour les États-Unis : frais médicaux, garanties et ESTA',
    metaTitle: 'Assurance voyage États-Unis : quelle couverture choisir | PrideFly',
    description: 'Pourquoi la couverture médicale compte le plus aux États-Unis, comment choisir les plafonds, les règles de l’ESTA et de la mention du sexe, et comment déclarer PrEP, VIH et autres maladies.',
    intro: 'Les États-Unis sont l’un des endroits les plus chers au monde pour avoir besoin d’un médecin. La carte européenne d’assurance maladie n’y fonctionne pas, les hôpitaux peuvent exiger un paiement ou un dépôt et il n’existe aucun système public pour les visiteurs. Pour un voyage aux États-Unis, la partie médicale de l’assurance voyage est celle qui compte le plus.',
    answer: {
        h: 'La réponse courte',
        p: '**Pour les États-Unis, choisissez une assurance avec un plafond de frais médicaux élevé, le rapatriement et une assistance 24 h/24 capable de traiter avec les hôpitaux américains.** Il n’existe pas de minimum légal pour les visiteurs, mais le gouvernement britannique prévient que les soins sont chers et que certains hôpitaux demandent un dépôt aux non-résidents. Déclarez vos maladies préexistantes et vos traitements habituels, y compris la PrEP et un traitement contre le VIH. L’ESTA ou le visa vous permet de voyager, mais n’inclut aucune assurance.'
    },
    midCta: {
        after: 1,
        title: 'Comparer les assurances voyage pour les États-Unis',
        text: 'Comparez plafonds médicaux, rapatriement, franchise et garantie annulation côte à côte sur le comparateur HelloSafe avant de réserver.'
    },
    blocks: [
        { h: 'Pourquoi la couverture médicale compte tant aux États-Unis', p: [
            'Selon le ministère britannique des Affaires étrangères, les soins médicaux aux États-Unis sont chers, il n’existe aucun accord particulier pour les visiteurs et certains hôpitaux demandent un dépôt aux non-résidents à l’admission. Il conseille de transmettre toute demande de paiement d’abord à votre assureur voyage. Le ministère allemand des Affaires étrangères indique que les soins sont chers et payables d’avance ou sur place, et recommande une assurance qui couvre l’évacuation sanitaire.',
            'Les distances peuvent aussi être grandes : dans les zones rurales ou les parcs nationaux, l’hôpital le plus proche peut être loin. Le transport médical et le rapatriement comptent donc.'
        ] },
        { h: 'Les garanties à regarder', list: [
            '**Frais médicaux :** il n’y a pas de minimum officiel. Choisissez le plafond le plus élevé possible et comparez d’abord les polices sur ce point.',
            '**Rapatriement et transport médical :** vérifiez qu’ils sont inclus, sans plafond bas.',
            '**Paiement direct :** certains assureurs paient directement l’hôpital, pour éviter que vous avanciez les frais. Demandez comment cela fonctionne aux États-Unis.',
            '**Franchise :** vérifiez ce que vous payez par sinistre. Voir [la franchise expliquée](guide:excess).',
            '**Annulation :** si vous avez payé vols, hôtels ou billets à l’avance, adaptez le plafond annulation à ce que vous perdriez.',
            '**Responsabilité civile :** utile dans un pays où les procédures peuvent coûter cher.'
        ] },
        { h: 'ESTA ou visa : ce qu’il faut savoir', p: [
            'Les citoyens des pays du programme d’exemption de visa, comme la France, la Belgique ou la Suisse, ont besoin d’un ESTA approuvé avant de partir ; les autres ont besoin d’un visa. Faites la demande sur le [site officiel de l’ESTA](https://esta.cbp.dhs.gov/) et non sur des sites intermédiaires qui facturent des frais. Les frais d’ESTA sont de 40 dollars depuis le 30 septembre 2025, selon l’ambassade des États-Unis à Londres. Un ESTA ou un visa valide ne garantit pas l’entrée : c’est l’agent à la frontière qui décide.',
            'Ni l’ESTA ni le visa touristique n’exigent d’assurance voyage. C’est justement pour cela qu’on l’oublie facilement, et le coût d’une hospitalisation serait alors à votre charge.'
        ] },
        { h: 'Mention du sexe et documents', p: [
            'Le ministère allemand des Affaires étrangères indique que les demandes d’ESTA et de visa pour les États-Unis doivent mentionner le sexe attribué à la naissance, « masculin » ou « féminin », y compris pour les personnes dont le passeport porte un « X » ou dont la mention actuelle diffère de celle de naissance ; il conseille alors d’emporter l’acte de naissance. Le gouvernement britannique recommande aux personnes dont le passeport indique un sexe différent de celui enregistré à la naissance de contacter l’ambassade des États-Unis. Vérifiez les règles en vigueur pour votre nationalité avant de faire la demande. La police doit porter votre nom exactement comme sur le passeport. Voir [visas et conditions d’entrée](guide:visas).'
        ] },
        { h: 'PrEP, VIH et autres traitements', p: [
            'Les États-Unis ont levé en 2010 l’interdiction d’entrée des personnes vivant avec le VIH, et le VIH n’est plus un motif de refus d’entrée pour les visiteurs. Déclarez le VIH, la PrEP et les autres maladies ou traitements lorsque l’assureur le demande, pour que les urgences liées soient couvertes. Transportez vos médicaments dans leur emballage d’origine avec un certificat médical. Certains médicaments sur ordonnance ne peuvent pas entrer aux États-Unis, et une ordonnance de votre pays peut ne pas être acceptée dans les pharmacies américaines : emportez de quoi tenir tout le voyage. Voir [assurance voyage et VIH](guide:medical).'
        ] },
        { h: 'Voyager aux États-Unis en tant que personne LGBTQ+', p: [
            'Le gouvernement britannique note que l’attitude envers les personnes LGBT+ varie beaucoup d’une région à l’autre des États-Unis et conseille de vérifier les lois des États et des villes que vous visiterez. Des villes comme New York et Miami ont des communautés LGBTQ+ importantes et visibles. Voir [sécurité en voyage pour les personnes LGBTQ+](guide:safety) et nos pages [New York](dest:new-york) et [Miami](dest:miami).'
        ] },
        { h: 'Liste de contrôle avant le départ', list: [
            'Plafond médical élevé, rapatriement et transport médical.',
            'Maladies préexistantes et traitements déclarés, y compris la PrEP ou un traitement contre le VIH.',
            'Garantie annulation adaptée à ce que vous avez payé d’avance.',
            'ESTA ou visa approuvé sur le site officiel, avec votre nom exactement comme sur le passeport.',
            'Le numéro d’assistance 24 h/24 de l’assureur enregistré dans le téléphone et noté sur papier.'
        ] }
    ],
    faq: {
        title: 'Questions fréquentes',
        items: [
            { q: 'L’assurance voyage est-elle obligatoire pour entrer aux États-Unis ?', a: 'Ce n’est pas une condition de l’ESTA ni du visa touristique, mais les soins médicaux aux États-Unis sont chers et les visiteurs n’ont pas de couverture publique : une assurance voyage avec une bonne couverture médicale est fortement conseillée.' },
            { q: 'Quel plafond de frais médicaux faut-il pour les États-Unis ?', a: 'Il n’y a pas de minimum officiel. Comme les soins sont chers et que les hôpitaux peuvent demander un dépôt, choisissez le plafond médical le plus élevé possible, avec rapatriement et transport médical inclus, et vérifiez la franchise.' },
            { q: 'La carte européenne d’assurance maladie fonctionne-t-elle aux États-Unis ?', a: 'Non. La carte européenne d’assurance maladie ne fonctionne que dans les pays de l’UE, en Islande, au Liechtenstein, en Norvège et en Suisse. Aux États-Unis, il vous faut une assurance voyage privée.' },
            { q: 'L’ESTA comprend-il une assurance voyage ?', a: 'Non. L’ESTA est seulement une autorisation de voyage du programme d’exemption de visa et ne comprend aucune assurance.' },
            { q: 'Puis-je emporter ma PrEP ou mon traitement VIH aux États-Unis ?', a: 'Oui. Gardez-les dans leur emballage d’origine, avec un certificat médical et assez de médicaments pour tout le voyage, car une ordonnance de votre pays peut ne pas être acceptée dans les pharmacies américaines. Les États-Unis n’ont plus d’interdiction d’entrée liée au VIH depuis 2010.' },
            { q: 'L’assurance couvre-t-elle une maladie préexistante aux États-Unis ?', a: 'Seulement si vous la déclarez et que l’assureur l’accepte. Les maladies non déclarées sont un motif fréquent de refus de sinistre, et les factures aux États-Unis peuvent être très élevées.' }
        ]
    },
    sources: {
        title: 'Sources',
        items: [
            { t: 'Gouvernement britannique (FCDO) : conseils aux voyageurs, États-Unis, santé', u: 'https://www.gov.uk/foreign-travel-advice/usa/health', n: 'en anglais' },
            { t: 'Gouvernement britannique (FCDO) : États-Unis, conditions d’entrée', u: 'https://www.gov.uk/foreign-travel-advice/usa/entry-requirements', n: 'en anglais' },
            { t: 'Gouvernement britannique (FCDO) : États-Unis, sécurité (LGBT+)', u: 'https://www.gov.uk/foreign-travel-advice/usa/safety-and-security', n: 'en anglais' },
            { t: 'Ministère allemand des Affaires étrangères : conseils aux voyageurs, États-Unis', u: 'https://www.auswaertiges-amt.de/de/service/laender/usa-node/usavereinigtestaatensicherheit-201382', n: 'en allemand, version du 10 décembre 2026' },
            { t: 'Ambassade des États-Unis à Londres : ESTA et nouveaux frais', u: 'https://uk.usembassy.gov/cbps-electronic-system-for-travel-authorization-esta/', n: 'en anglais' },
            { t: 'Service des douanes et de la protection des frontières des États-Unis : site officiel de l’ESTA', u: 'https://esta.cbp.dhs.gov/' },
            { t: 'CDC Yellow Book 2026 : voyageurs vivant avec le VIH', u: 'https://www.ncbi.nlm.nih.gov/books/NBK620942/', n: 'en anglais' }
        ],
        note: 'Les règles d’entrée peuvent changer sans préavis. Vérifiez les sites officiels pour votre nationalité peu avant le départ.'
    },
    reviewed: 'Revu le 10 décembre 2026.',
    modified: '2026-12-10',
    related: ['medical', 'visas', 'safety']
};
export default g;
