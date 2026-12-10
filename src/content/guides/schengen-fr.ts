import type { Guide } from '../types';

// Page d'intention d'achat : assurance voyage pour le visa Schengen. Revue le 2026-12-10.
const g: Guide = {
    title: 'Assurance voyage pour le visa Schengen : conditions et comment choisir',
    metaTitle: 'Assurance voyage visa Schengen : la règle des 30 000 € | PrideFly',
    description: 'L’assurance voyage exigée pour un visa Schengen : au moins 30 000 € de couverture médicale, valable dans tous les pays Schengen, pour tout le séjour, rapatriement compris. Ce que vérifient les consulats et comment comparer.',
    intro: 'Si vous avez besoin d’un visa pour venir dans l’espace Schengen, l’assurance voyage médicale n’est pas facultative : c’est l’un des documents que le consulat vérifie avant de délivrer le visa. Les règles figurent dans le droit de l’UE et sont les mêmes dans les 29 pays Schengen. Ce guide explique ce que la police doit couvrir, ce que regardent les consulats et comment éviter un refus pour un détail.',
    answer: {
        h: 'La réponse courte',
        p: '**Pour un visa Schengen, il vous faut une assurance voyage médicale d’au moins 30 000 €, valable dans tous les pays Schengen et pendant toute la durée du séjour.** Elle doit couvrir les soins médicaux d’urgence, les soins hospitaliers urgents et le rapatriement pour raisons médicales ou en cas de décès. En principe, elle se souscrit dans votre pays de résidence. Demandez à l’assureur une attestation qui reprend ces points : c’est ce que lit le consulat.'
    },
    midCta: {
        after: 1,
        title: 'Comparer des assurances conformes aux règles Schengen',
        text: 'Comparez les offres côte à côte sur le comparateur HelloSafe. Avant de souscrire, vérifiez que l’attestation indique 30 000 € ou plus, tous les pays Schengen, vos dates exactes et le rapatriement.'
    },
    blocks: [
        { h: 'Ce qu’exige le code des visas de l’UE', p: [
            'Les règles figurent à l’article 15 du code des visas de l’UE (règlement 810/2009). Le demandeur d’un visa de court séjour doit prouver qu’il dispose d’une assurance maladie en voyage adéquate et valide, qui couvre :'
        ], list: [
            'le rapatriement pour raisons médicales, les soins médicaux d’urgence, les soins hospitaliers urgents et le décès ;',
            'un montant minimal de **30 000 €** ;',
            '**l’ensemble du territoire** des pays Schengen (ou au moins les pays couverts par un visa à validité territoriale limitée) ;',
            '**toute la durée** du séjour ou du transit prévu.'
        ] },
        { h: 'Visa à entrée unique ou à entrées multiples', p: [
            'Pour un visa à une ou deux entrées, l’assurance doit couvrir le ou les séjours demandés. Pour un visa à entrées multiples, elle doit couvrir la première visite prévue, et vous signez dans le formulaire une déclaration indiquant que vous savez qu’une assurance sera nécessaire pour les séjours suivants. Prévoyez une nouvelle couverture pour chaque séjour ultérieur.'
        ] },
        { h: 'Ce que vérifient les consulats', list: [
            'Que le montant atteint au moins 30 000 € et inclut les soins urgents, l’hospitalisation et le rapatriement.',
            'Que la couverture est valable dans tous les pays Schengen, et pas seulement dans le pays où vous déposez la demande.',
            'Que les dates correspondent à votre itinéraire, jours de voyage compris.',
            'Que votre nom correspond exactement à celui du passeport.',
            'Que les sinistres pourraient être réglés dans un pays Schengen. Les consulats en tiennent compte : une police d’un assureur actif dans l’UE est l’option la plus simple.'
        ], p: [
            'En principe, l’assurance se souscrit dans votre pays de résidence ; si ce n’est pas possible, vous pouvez la souscrire ailleurs. Une autre personne, par exemple votre partenaire ou un ami qui vous invite, peut la souscrire à votre nom, aux mêmes conditions. Certains consulats et centres de visas ont aussi leur propre liste de documents : consultez celle qui s’applique à votre demande.'
        ] },
        { h: 'Qui a besoin de cette assurance', p: [
            'L’exigence s’applique aux personnes qui ont besoin d’un visa Schengen pour un court séjour (jusqu’à 90 jours sur toute période de 180 jours), par exemple les ressortissants du Maroc, de l’Algérie, de la Tunisie ou du Sénégal. Les ressortissants de pays exemptés de visa, comme le Canada, les États-Unis ou le Royaume-Uni, n’ont pas à présenter d’assurance voyage pour entrer, même si elle reste fortement conseillée. L’UE publie la [liste des pays dont les ressortissants doivent avoir un visa](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en) (en anglais). Si vous vivez dans un pays Schengen avec un titre de séjour, vous n’avez généralement pas besoin de visa pour les courts séjours dans l’espace Schengen.'
        ] },
        { h: 'Couples et famille choisie', p: [
            'Si vous êtes le conjoint ou le partenaire non européen d’un citoyen de l’UE qui vit dans un autre pays de l’UE ou s’y rend, les règles de libre circulation peuvent vous donner droit à un visa gratuit et à une procédure accélérée. Selon l’arrêt Coman de la Cour de justice de l’UE (2018), un conjoint de même sexe est un « conjoint » au sens de ces droits de libre circulation, même dans les pays qui n’autorisent pas le mariage entre personnes de même sexe. Les partenaires enregistrés sont concernés lorsque le pays de destination assimile le partenariat enregistré au mariage ; les partenaires en relation durable peuvent demander des facilités, sans automatisme. Demandez au consulat quels documents il exigera. Voir aussi [couples, famille choisie et documents](guide:couples).'
        ] },
        { h: 'Au-delà du minimum', p: [
            'Les 30 000 € sont un minimum légal, pas une recommandation. Une hospitalisation suivie d’un rapatriement peut coûter plus cher : un plafond médical plus élevé mérite réflexion. Le minimum ne dit rien non plus de l’annulation, des bagages ou de la responsabilité civile : si vous avez payé vols et hébergement à l’avance, voyez si ces garanties vous intéressent. Certaines polices remboursent la prime en cas de refus de visa : lisez les conditions.'
        ] },
        { h: 'Maladies préexistantes, PrEP et VIH', p: [
            'Déclarez vos maladies et vos traitements habituels lorsque l’assureur vous le demande, y compris un traitement contre le VIH ou la PrEP. Sinon, un sinistre lié peut être refusé. Notre guide [assurance voyage et VIH](guide:medical) explique quoi déclarer et renvoie vers une base de données des règles d’entrée liées au VIH dans chaque pays.'
        ] },
        { h: 'Liste de contrôle avant la demande', list: [
            'Couverture de 30 000 € ou plus pour les soins urgents, l’hospitalisation et le rapatriement (y compris en cas de décès).',
            'Validité dans tous les pays Schengen, chaque jour du séjour, jours de voyage compris.',
            'Votre nom exactement comme sur le passeport.',
            'Une attestation ou un document de police à imprimer ou à joindre à la demande.',
            'La franchise et le numéro d’assistance 24 h/24 de l’assureur.'
        ] }
    ],
    faq: {
        title: 'Questions fréquentes',
        items: [
            { q: 'Quel montant de couverture faut-il pour l’assurance voyage du visa Schengen ?', a: 'Au moins 30 000 € pour les soins médicaux d’urgence, les soins hospitaliers urgents et le rapatriement pour raisons médicales ou en cas de décès, valables dans tous les pays Schengen pendant tout le séjour. C’est l’article 15 du code des visas de l’UE qui le prévoit.' },
            { q: 'Peut-on souscrire l’assurance visa Schengen en ligne ?', a: 'Oui, si la police remplit les conditions et que vous pouvez présenter l’attestation au consulat. En principe, elle se souscrit dans votre pays de résidence, et les consulats vérifient que les sinistres pourraient être réglés dans un pays Schengen.' },
            { q: 'L’assurance doit-elle couvrir tous les pays Schengen ?', a: 'Oui. Elle doit être valable dans tout l’espace Schengen, et pas seulement dans le pays où vous déposez la demande, sauf si votre visa a une validité territoriale limitée ; elle doit alors couvrir au moins les pays concernés.' },
            { q: 'Faut-il une assurance voyage pour un visa Schengen à entrées multiples ?', a: 'Vous devez présenter une assurance pour la première visite prévue et signer une déclaration indiquant que vous savez qu’une assurance sera nécessaire pour les séjours suivants. Souscrivez une nouvelle couverture pour chaque voyage ultérieur.' },
            { q: 'Mon partenaire qui vit en France peut-il souscrire l’assurance pour moi ?', a: 'Oui. Les règles de l’UE permettent à une autre personne de souscrire l’assurance au nom du demandeur, aux mêmes conditions. Vérifiez que votre nom et les dates figurent correctement sur l’attestation.' },
            { q: 'Les Canadiens ont-ils besoin d’une assurance pour entrer dans l’espace Schengen ?', a: 'Pas comme condition d’entrée, car ils n’ont pas besoin de visa Schengen pour un court séjour. L’assurance voyage reste toutefois fortement conseillée. Les voyageurs exemptés de visa devront obtenir une autorisation ETIAS lorsque ce système entrera en service ; vérifiez son statut sur le site officiel de l’UE.' }
        ]
    },
    sources: {
        title: 'Sources',
        items: [
            { t: 'Code des visas de l’UE, règlement (CE) nº 810/2009, article 15 (version consolidée)', u: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02009R0810-20200202' },
            { t: 'Commission européenne : demander un visa Schengen', u: 'https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en', n: 'en anglais' },
            { t: 'L’Europe est à vous : documents de voyage pour les membres de la famille non européens', u: 'https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-family/index_fr.htm' },
            { t: 'Cour de justice de l’UE : arrêt Coman, communiqué de presse 80/18', u: 'https://curia.europa.eu/jcms/upload/docs/application/pdf/2018-06/cp180080fr.pdf', n: '5 juin 2018' }
        ],
        note: 'Cette page explique les règles générales de l’UE. Les consulats et centres de visas peuvent demander des documents supplémentaires ; vérifiez toujours la liste propre à votre demande.'
    },
    reviewed: 'Revu le 10 décembre 2026.',
    modified: '2026-12-10',
    related: ['visas', 'couples', 'medical']
};
export default g;
