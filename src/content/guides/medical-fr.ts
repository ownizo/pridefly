import type { Guide } from '../types';

// Guide « Assurance voyage avec le VIH » (clé `medical`, URL conservée : /fr/guides/soins-medicaux-et-medicaments). Revu le 2026-12-10.
const medical: Guide = {
    title: 'Assurance voyage avec le VIH : que déclarer, garanties et médicaments',
    metaTitle: 'Assurance voyage VIH : déclarer, garanties et médicaments | PrideFly',
    description: 'Peut-on souscrire une assurance voyage avec le VIH ? En général oui. Que déclarer, ce qui est couvert, emporter son traitement et la PrEP, pays aux règles d’entrée liées au VIH.',
    intro: 'Vivre avec le VIH ne vous empêche ni de voyager ni de souscrire une assurance voyage. La plupart des personnes séropositives peuvent être couvertes, et de nombreux contrats prennent en charge les sinistres liés au VIH, surtout quand le traitement est stable. L’essentiel est de déclarer le VIH quand l’assureur pose la question, de lire les exclusions et la franchise, et de préparer ses médicaments. Ce guide est une information pour préparer le voyage, pas un conseil médical ou juridique : pour votre santé, parlez-en à votre consultation VIH ou à votre médecin.',
    answer: {
        h: 'La réponse courte',
        p: '**Oui, on peut généralement souscrire une assurance voyage avec le VIH.** Le VIH est en principe traité comme une maladie préexistante : vous devez donc le déclarer chaque fois que l’assureur vous interroge sur votre santé. La couverture et le prix dépendent de l’assureur et de votre situation : avec un traitement stable, le surcoût est souvent faible, alors qu’une situation instable peut coûter plus cher ou être plus difficile à assurer. Comparez les offres, lisez les questions médicales et les exclusions, et vérifiez la franchise avant d’acheter.'
    },
    midCta: {
        after: 2,
        title: 'Prêt à comparer les assurances voyage ?',
        text: 'Répondez honnêtement aux questions médicales et comparez les offres côte à côte dans le comparateur HelloSafe. Pour chaque offre, vérifiez les exclusions et la franchise.'
    },
    blocks: [
        { h: 'Faut-il déclarer le VIH à l’assureur ?', p: [
            'Dans la plupart des cas, oui. Le VIH est normalement traité comme une maladie préexistante : quand l’assureur vous interroge sur vos antécédents médicaux, vous devez l’indiquer. Si on vous pose la question et que vous l’omettez, l’assureur peut refuser un sinistre lié au VIH et peut résilier le contrat. Si vous choisissez un contrat qui exclut les maladies préexistantes, vous pouvez aussi avoir du mal à être remboursé pour une maladie sans rapport avec le VIH.',
            'Ce que vous déclarez est une donnée de santé, que la réglementation sur la protection des données traite comme une donnée personnelle sensible. L’assureur s’en sert pour décider s’il vous couvre et à quel prix. Certains assureurs ne demandent pas de déclarer le VIH si vous remplissez certaines conditions, comme un traitement stable et une charge virale indétectable. Ces règles sont propres à chaque assureur : lisez les conditions au lieu de les supposer.'
        ] },
        { h: 'Ce que l’assureur peut demander', p: [
            'Préparez les réponses avant de demander un devis. Selon l’association aidsmap, les personnes dont le traitement est stable, avec une charge virale indétectable et plus de 350 CD4, obtiennent souvent une couverture pour un surcoût modeste. Si votre situation est moins stable, par exemple si vous attendez des résultats d’analyses ou avez été hospitalisé récemment, la couverture peut coûter plus cher ou être plus difficile à trouver.'
        ], list: [
            'Si vous avez commencé ou changé de traitement contre le VIH récemment (par exemple au cours des trois derniers mois), ou si vous prévoyez d’en changer.',
            'Vos derniers résultats de CD4 et de charge virale, si vous les connaissez.',
            'Si on vous a conseillé de commencer un traitement et que vous avez choisi de ne pas le faire.',
            'Vos autres pathologies et tous les médicaments que vous prenez, y compris ceux qui servent à prévenir l’infection, comme la PrEP.'
        ] },
        { h: 'Ce qu’une assurance voyage couvre en général, et ce qu’elle peut ne pas couvrir', p: [
            'Un bon contrat couvre en général les frais médicaux urgents à l’étranger, le transport sanitaire et le rapatriement, l’annulation ou l’interruption du voyage pour les motifs garantis, et les bagages perdus ou volés, qui peuvent inclure vos médicaments. Ce qui peut ne pas être couvert :'
        ], list: [
            'Les maladies préexistantes non déclarées, ou que le contrat exclut totalement. L’assurance voyage incluse avec un compte bancaire ou une carte de paiement les exclut souvent.',
            'Les soins courants ou programmés. L’assurance voyage sert aux urgences imprévues : elle ne paie donc généralement pas vos consultations régulières, vos analyses ni le coût de votre traitement habituel.',
            'Les frais au-delà des plafonds, et la franchise que vous avez acceptée.',
            'Ce qui figure dans les exclusions générales, comme voyager contre les recommandations officielles. Lisez la liste.'
        ] },
        { h: 'Plafonds et franchise à comparer', p: [
            'Comparez le plafond des frais médicaux (choisissez un plafond élevé pour les États-Unis et les autres destinations chères), la présence du rapatriement et la franchise de chaque garantie. Les contrats qui acceptent les maladies existantes peuvent coûter plus cher ou avoir une franchise plus élevée : l’offre la moins chère n’est donc pas toujours la meilleure. Voir [la franchise expliquée](guide:excess) et [comment comparer les assurances voyage](guide:compare).'
        ] },
        { h: 'Voyager avec un traitement contre le VIH et la PrEP', list: [
            'Emportez assez de médicaments pour tout le voyage, plus quelques jours en cas de retard. À l’étranger, il peut être difficile de s’en procurer sur place.',
            'Gardez-les dans votre bagage cabine, dans leur emballage d’origine étiqueté. Certaines personnes répartissent leur traitement entre deux bagages, au cas où l’un serait perdu.',
            'Emportez une lettre de votre médecin ou de votre consultation, sur papier à en-tête, indiquant chaque médicament (de préférence par sa dénomination commune internationale), la dose et la fréquence, avec vos nom et date de naissance. La lettre n’a pas besoin de mentionner le VIH.',
            'Vérifiez les règles de chaque pays visité ou traversé. Beaucoup limitent la quantité de médicaments sur ordonnance, souvent à environ trois mois de traitement.',
            'Demandez tôt à votre consultation comment gérer le décalage horaire et si une alternative est possible pour le voyage.'
        ], p: [
            'PrEP : aidsmap ne connaît aucun pays qui interdise de voyager avec la PrEP. Mais dans les pays qui appliquent des restrictions liées au VIH, les agents peuvent confondre la PrEP avec un traitement du VIH, et une lettre du médecin expliquant qu’elle sert à la prévention peut aider.'
        ] },
        { h: 'Pays aux règles d’entrée, de séjour ou de résidence liées au VIH', p: [
            'La plupart des pays n’ont aucune règle liée au VIH pour les touristes, et beaucoup les ont supprimées : les États-Unis ont levé leur interdiction d’entrée en 2010, et la Chine a aussi levé la sienne. Mais ce n’est pas le cas de tous. En juillet 2026, le HIV Justice Network a indiqué que 49 pays et territoires appliquent encore une restriction liée au VIH à l’entrée, au séjour ou à la résidence : 33 avec des restrictions partielles (par exemple un test ou une déclaration du VIH pour une demande de visa de travail, d’études ou de résidence) et 16 avec des restrictions sévères (par exemple interdiction d’entrée, tests obligatoires ou expulsion). Le Yellow Book 2026 des CDC américains indique aussi qu’environ 50 pays imposent encore des tests ou restreignent l’entrée, le séjour ou la résidence selon le statut sérologique.',
            'Les courts séjours touristiques sont en général moins touchés que le travail, les études ou les longs séjours, mais les règles peuvent être floues, changer et être appliquées de façon inégale. Dans son communiqué de 2025, le HIV Justice Network citait le Bhoutan, Brunei, l’Égypte, l’Iran, le Koweït, la Malaisie, la Russie et les Émirats arabes unis parmi les pays aux mesures sévères, et l’Australie, le Canada, le Kazakhstan, les Philippines, l’Arabie saoudite et Singapour parmi ceux aux restrictions partielles. Une charge virale indétectable n’est pas prise en compte par ces règles.',
            'Avant de réserver, vérifiez votre destination, et les pays où vous faites escale, dans la base [Positive Destinations](https://www.positivedestinations.info/countries-database/) (anciennement hivtravel.org). En cas de doute, interrogez l’ambassade ou le consulat : vous pouvez le faire sans donner votre nom ni votre statut. Dans les pays où le VIH peut mener à l’expulsion, l’accès aux soins peut aussi être plus difficile ou poser des problèmes juridiques, et certains pays ont des lois qui criminalisent la non-divulgation, l’exposition ou la transmission du VIH. Voir aussi [visas et conditions d’entrée](guide:visas) et [sécurité en voyage pour les personnes LGBTQ+](guide:safety).'
        ] },
        { h: 'Carte européenne d’assurance maladie et assurance voyage', p: [
            'La carte européenne d’assurance maladie donne accès aux soins publics médicalement nécessaires, y compris pour les maladies préexistantes, aux mêmes conditions que les résidents du pays. Elle ne couvre ni le rapatriement, ni les cliniques privées, ni les frais du voyage : elle complète l’assurance voyage sans la remplacer.'
        ] },
        { h: 'Liste de contrôle avant le départ', list: [
            'Déclarez le VIH et tous vos médicaments quand l’assureur le demande, et gardez une copie de vos réponses et des documents du contrat.',
            'Vérifiez le plafond médical, le rapatriement, la franchise et les exclusions.',
            'Mettez vos médicaments dans le bagage cabine, avec une lettre du médecin.',
            'Vérifiez les règles liées au VIH de chaque pays, escales comprises.',
            'Notez le numéro d’assistance 24 h/24 de l’assureur et l’adresse d’une clinique ou d’une pharmacie à destination.',
            'Pour un voyage long-courrier, parlez-en à votre consultation VIH bien à l’avance, six semaines ou plus, pour les vaccins et les médicaments.'
        ] }
    ],
    faq: {
        title: 'Questions fréquentes',
        items: [
            { q: 'Puis-je souscrire une assurance voyage si j’ai le VIH ?', a: 'Oui, dans la plupart des cas. De nombreux assureurs couvrent les personnes séropositives, surtout quand le traitement est stable. Certains appliquent un surcoût et certains contrats généraux excluent totalement les maladies préexistantes : comparez les offres et lisez comment chacune traite les maladies existantes.' },
            { q: 'Dois-je dire à mon assureur voyage que j’ai le VIH ?', a: 'En général oui, quand on vous interroge sur vos pathologies. L’omettre peut entraîner le refus d’un sinistre ou la résiliation du contrat. Certains assureurs n’exigent pas la déclaration du VIH dans des circonstances précises ; lisez les conditions de chaque contrat.' },
            { q: 'Le VIH rend-il l’assurance voyage plus chère ?', a: 'Cela peut arriver, mais pas toujours. Avec un traitement stable, le surcoût est souvent faible, alors qu’une situation instable ou d’autres pathologies peuvent l’augmenter. Comparez plusieurs offres et regardez la franchise autant que le prix.' },
            { q: 'Dois-je déclarer la PrEP ?', a: 'Indiquez tous les médicaments que vous prenez quand l’assureur le demande, y compris ceux qui réduisent le risque d’infection, comme la PrEP. La PrEP est un médicament préventif, pas un diagnostic ; la façon dont l’assureur la traite dépend de ses questions : lisez-les et demandez en cas de doute.' },
            { q: 'Puis-je emporter mon traitement contre le VIH et la PrEP en bagage cabine ?', a: 'Oui, c’est la méthode recommandée : dans l’emballage d’origine, avec une lettre du médecin qui n’a pas besoin de mentionner le VIH. Vérifiez les limites de quantité et les règles de chaque pays où vous entrez ou faites escale.' },
            { q: 'Quels pays restreignent l’entrée des personnes séropositives ?', a: 'Selon le HIV Justice Network (juillet 2026), 49 pays et territoires appliquent encore des restrictions liées au VIH à l’entrée, au séjour ou à la résidence, le plus souvent pour le travail, les études et les longs séjours. Vérifiez votre destination dans la base [Positive Destinations](https://www.positivedestinations.info/countries-database/) avant de réserver.' },
            { q: 'L’assurance voyage couvre-t-elle le traitement du VIH à l’étranger ?', a: 'Elle couvre en général les urgences imprévues, y compris celles liées au VIH, si vous l’avez déclaré et que le contrat ne l’exclut pas. Elle ne paie pas, en général, les consultations de routine ni votre traitement habituel. Vérifiez les plafonds médicaux et les exclusions.' }
        ]
    },
    sources: {
        title: 'Sources',
        items: [
            { t: 'aidsmap : Travel insurance for people with HIV', u: 'https://www.aidsmap.com/about-hiv/travel-insurance-people-hiv', n: 'revu le 5 février 2026, en anglais' },
            { t: 'aidsmap : Travelling with HIV medication', u: 'https://aidsmap.com/about-hiv/social-legal-issues/travelling-with-hiv-medication/', n: 'en anglais' },
            { t: 'aidsmap : Travel restrictions for people with HIV', u: 'https://aidsmap.com/about-hiv/social-legal-issues/travel-restrictions-for-people-with-hiv/', n: 'octobre 2023, en anglais' },
            { t: 'HIV Justice Network : Positive Destinations, base de données par pays', u: 'https://www.positivedestinations.info/countries-database/', n: 'en anglais' },
            { t: 'HIV Justice Network : nouvelle analyse des restrictions de voyage liées au VIH', u: 'https://www.hivjustice.net/news/new-analysis-finds-hiv-travel-restrictions-are-shifting-from-border-bans-to-hidden-migration-barriers-as-global-progress-stalls/', n: '30 juillet 2026, en anglais' },
            { t: 'HIV Justice Network : étude mondiale sur les restrictions de voyage', u: 'https://www.hivjustice.net/news/global-study-reveals-50-countries-still-enforce-hiv-related-travel-restrictions/', n: 'communiqué de 2025, en anglais' },
            { t: 'CDC Yellow Book 2026 : Travelers with HIV', u: 'https://www.ncbi.nlm.nih.gov/books/NBK620942/', n: 'en anglais' },
            { t: 'Gouvernement du Canada : VIH et sida, conseils de santé aux voyageurs', u: 'https://www.canada.ca/fr/sante-publique/services/maladies/vih-et-sida/conseils-sante-voyageurs.html' },
            { t: 'VIHclic : Voyager avec son traitement', u: 'https://vihclic.fr/fiches-conseils/medecins/voyages/', n: 'fiche de 2017' },
            { t: 'ONUSIDA et PNUD : Still not welcome, HIV-related travel restrictions', u: 'https://www.unaids.org/sites/default/files/infographic_hiv-related-travel-restrictions_en.pdf', n: 'données de 2019, dépassées par les chiffres ci-dessus ; en anglais' }
        ],
        note: 'Plusieurs sources sont en anglais. Les exemples de pratiques des assureurs viennent surtout du marché britannique : les contrats, les prix et les règles varient selon le pays et l’assureur, et les règles de voyage changent. Vérifiez la version actuelle avant de partir.'
    },
    reviewed: 'Revu le 10 décembre 2026. Les chiffres et les règles sont datés et peuvent changer.',
    modified: '2026-12-10'
};
export default medical;
