import type { Guide } from '../types';

// Franchise avec angle LGBTQ+ (couples, famille choisie, exemples de voyages Pride). URL conservée : /fr/guides/franchise-expliquee. Revu le 2026-12-10.
const g: Guide = {
    title: 'La franchise en assurance voyage expliquée : ce qui reste à votre charge, en couple, en famille choisie et à la Pride',
    metaTitle: 'Franchise en assurance voyage expliquée (couples LGBTQ+ et voyages Pride) | PrideFly',
    description: 'Ce qu’est la franchise en assurance voyage, comment elle s’applique aux frais médicaux, aux bagages et à l’annulation, par personne ou par sinistre sur un contrat commun pour couples et famille choisie, avec des exemples de voyages Pride.',
    intro: 'La franchise est la part d’un sinistre qui reste à votre charge avant que l’assureur ne paie le reste. C’est l’un des chiffres les plus importants d’un contrat, et l’un des plus faciles à manquer. Pour les couples, amis et familles choisies LGBTQ+ qui voyagent ensemble, elle compte encore plus : sur un contrat commun, la franchise peut être appliquée une fois, ou une fois par personne. Chez PrideFly, elle est toujours indiquée.',
    answer: {
        h: 'La réponse courte',
        p: '**La franchise en assurance voyage est le montant fixe (ou le pourcentage) déduit de chaque sinistre.** Elle peut différer entre frais médicaux, bagages et annulation, et s’appliquer par sinistre, par personne ou par voyage. Sur un contrat commun pour un couple ou un groupe d’amis, une franchise par personne peut être payée deux fois ou plus pour le même incident. Un contrat moins cher avec une franchise élevée peut finir par coûter plus : comparez prix et franchise ensemble.'
    },
    midCta: {
        after: 2,
        title: 'Regardez la franchise avant le prix',
        text: 'Comparez côte à côte la franchise des frais médicaux, des bagages et de l’annulation dans le comparateur HelloSafe, puis vérifiez-la dans les documents du contrat.'
    },
    blocks: [
        { h: 'Ce que signifie la franchise en assurance voyage', p: [
            'Si votre contrat prévoit une franchise de 100 € sur les bagages et que vous réclamez 400 € pour un sac volé, l’assureur paie 300 € et 100 € restent à votre charge. Ces chiffres ne sont qu’un exemple : chaque contrat fixe ses propres montants.'
        ] },
        { h: 'Elle peut changer d’une garantie à l’autre', p: [
            'Un même contrat peut ne prévoir aucune franchise sur les frais médicaux, une franchise fixe sur les bagages et un pourcentage sur l’annulation. Lisez le tableau des garanties ligne par ligne et vérifiez si certaines garanties (par exemple le retard de bagages) sont sans franchise.'
        ] },
        { h: 'Par sinistre, par personne ou par voyage : couples et famille choisie', p: [
            'C’est là que voyager ensemble change le calcul. Une franchise **par sinistre** est payée une fois par incident. Une franchise **par personne** est payée par chaque assuré qui déclare un sinistre : un couple dont les sacs sont volés en même temps peut donc la payer deux fois. Une franchise **par voyage** est payée une seule fois, quel que soit le nombre de sinistres.',
            'Les contrats couple exigent souvent que les partenaires vivent à la même adresse, et les contrats famille peuvent définir la famille de façon restrictive. Si vous voyagez avec un partenaire avec qui vous ne vivez pas, ou avec votre famille choisie, vous pouvez avoir des contrats séparés, chacun avec sa franchise. Lisez [couples et famille choisie](guide:couples) avant de choisir.'
        ] },
        { h: 'Exemples chiffrés lors d’un voyage Pride', p: [
            'Les chiffres ci-dessous sont hypothétiques et servent à montrer le fonctionnement des règles. Votre contrat aura ses propres montants.'
        ], list: [
            'Deux partenaires venus pour un week-end de Pride se font voler leurs deux téléphones dans la foule : un sinistre de 600 €. Contrat commun, franchise de 100 € par sinistre : l’assureur paie 500 €. Même contrat, franchise de 100 € par personne : l’assureur paie 400 €.',
            'L’un de vous se tord la cheville lors d’une soirée de la Pride et consulte un médecin privé pour 250 €. Franchise médicale de 50 € : l’assureur paie 200 €. Sans franchise médicale, il paie 250 €.',
            'Une amie du groupe doit annuler un voyage de 900 € pour une maladie couverte. Franchise annulation de 10 % : l’assureur paie 810 €. Franchise fixe de 150 € : il paie 750 €.'
        ] },
        { h: 'Prix plus bas, franchise plus élevée', p: [
            'Les contrats les moins chers ont souvent une franchise plus élevée. Certains assureurs permettent de payer plus pour la réduire ou la supprimer. Comparez le coût total : le prix plus la franchise que vous pourriez réellement payer si quelque chose tourne mal pendant un week-end de Pride animé, quand les vols et les petites blessures sont plus probables.'
        ] },
        { h: 'Notre règle', p: [
            'Dans nos guides, la franchise est toujours mentionnée et toujours visible. Lorsque vous comparez des offres dans le comparateur HelloSafe, repérez la franchise de chaque garantie et vérifiez-la dans les documents du contrat avant de souscrire, même si l’information est dans une autre langue.'
        ] },
        { h: 'Check-list', list: ['Franchise sur les frais médicaux, les bagages et l’annulation', 'Par sinistre, par personne ou par voyage', 'Qui est assuré sur un contrat commun (partenaire, famille, amis)', 'Possibilité de réduire ou supprimer la franchise, et son coût', 'Coût total : prix plus une franchise réaliste'] }
    ],
    faq: {
        title: 'Questions fréquentes',
        items: [
            { q: 'Qu’est-ce que la franchise en assurance voyage ?', a: 'C’est la part de chaque sinistre qui reste à votre charge. Si la franchise est de 100 € et que vous réclamez 400 €, l’assureur paie 300 €. Les contrats peuvent fixer des franchises différentes pour les frais médicaux, les bagages et l’annulation.' },
            { q: 'Sur un contrat couple, la franchise est-elle par personne ou par sinistre ?', a: 'Cela dépend du contrat. Une franchise par sinistre est payée une fois par incident ; une franchise par personne est payée par chaque assuré qui déclare un sinistre, si bien qu’un couple peut la payer deux fois pour le même vol. Le tableau des garanties indique laquelle s’applique.' },
            { q: 'Peut-on supprimer la franchise en assurance voyage ?', a: 'Certains assureurs proposent le rachat ou la réduction de la franchise moyennant une prime supplémentaire. Comparez ce surcoût avec la franchise que vous paieriez réellement.' },
            { q: 'Une famille choisie peut-elle partager un contrat et une franchise ?', a: 'Parfois, si l’assureur propose une assurance de groupe. Les contrats famille et couple ont souvent des définitions strictes, comme vivre à la même adresse ; des amis ou une famille choisie peuvent donc avoir besoin de contrats individuels ou de groupe, chacun avec sa franchise.' }
        ]
    },
    sources: {
        title: 'À propos de ces exemples',
        items: [],
        note: 'Les exemples utilisent des chiffres hypothétiques pour illustrer le fonctionnement des règles de franchise. Montants et règles varient selon les contrats ; vérifiez toujours le tableau des garanties.'
    },
    reviewed: 'Revu le 10 décembre 2026.',
    modified: '2026-12-10',
    related: ['couples', 'compare', 'baggage']
};
export default g;
