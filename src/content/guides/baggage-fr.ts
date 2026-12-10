import type { Guide } from '../types';

// Bagages avec angle LGBTQ+ (PrEP, TAR, hormones, articles d’affirmation de genre, tenues de Pride). URL conservée : /fr/guides/bagages. Revu le 2026-12-10.
const g: Guide = {
    title: 'Assurance voyage bagages : bagages perdus, retardés et volés lors d’un voyage LGBTQ+',
    metaTitle: 'Assurance bagages : perte, retard, dommages et vol | Guide LGBTQ+ | PrideFly',
    description: 'Comment fonctionne la garantie bagages en cas de perte, de retard ou de vol, ce que paient les compagnies aériennes, les plafonds par objet et la franchise, ainsi que la PrEP, les traitements contre le VIH et les hormones en cabine, les articles d’affirmation de genre et les tenues de Pride.',
    intro: 'La garantie bagages intervient lorsque votre valise est perdue, endommagée, retardée ou volée. Pour les voyageurs LGBTQ+, une valise peut contenir plus que des vêtements : la PrEP ou un traitement contre le VIH, des hormones, un binder ou un packer, une perruque, la tenue prévue pour la Pride. Ce guide explique ce que vous doit la compagnie aérienne, ce qu’ajoute l’assurance voyage et comment préparer vos bagages et déclarer un sinistre pour qu’une valise perdue ne gâche pas le voyage.',
    answer: {
        h: 'La réponse courte',
        p: '**Gardez vos médicaments, comme la PrEP, le traitement contre le VIH (TAR) et les hormones, dans votre bagage cabine, et considérez la valise en soute comme remplaçable.** Si un bagage enregistré est perdu, endommagé ou retardé, la compagnie aérienne est responsable en premier lieu, jusqu’à environ 1 300 € selon les règles de l’UE, et vous devez réclamer par écrit dans un délai de 7 jours (21 jours pour un bagage retardé). L’assurance voyage peut couvrir le reste, dans la limite du plafond bagages et des plafonds par objet, franchise déduite. Conservez les factures des articles d’affirmation de genre et des tenues de Pride : ce sont des effets personnels et, sans preuve de leur valeur, les remboursements sont difficiles.'
    },
    midCta: {
        after: 1,
        title: 'Comparez les plafonds bagages avant de partir',
        text: 'Comparez côte à côte les plafonds bagages, les plafonds par objet et pour les objets de valeur, la garantie retard et la franchise dans le comparateur HelloSafe.'
    },
    blocks: [
        { h: 'Les médicaments voyagent en cabine', p: [
            'Les recommandations de santé britanniques pour les voyageurs (TravelHealthPro) conseillent de transporter les médicaments dans leur emballage d’origine, avec une copie de l’ordonnance et une lettre du prescripteur, dans le bagage cabine, et d’en mettre un peu en réserve en soute. Cela vaut pour la PrEP, le traitement antirétroviral (TAR) et les hormones. Une valise perdue est un désagrément ; des prises manquées sont un problème de santé.',
            'Certains pays restreignent certains médicaments ou exigent une autorisation pour les importer, et les règles peuvent différer de celles de votre pays. Renseignez-vous auprès de l’ambassade du pays de destination avant de partir, surtout pour les hormones injectables et les longs séjours. Notre guide [assurance voyage et VIH](guide:medical) explique comment déclarer une pathologie et voyager avec ses médicaments.'
        ] },
        { h: 'Bagages perdus, endommagés ou retardés : la compagnie paie d’abord', p: [
            'Selon les règles de l’UE, si votre bagage enregistré est perdu, endommagé ou retardé, la compagnie aérienne est responsable et vous avez droit à une indemnisation jusqu’à environ 1 300 €, d’après le portail L’Europe est à vous de l’UE. Signalez le problème à l’aéroport avant de quitter la zone de livraison des bagages et demandez le constat d’irrégularité bagage (PIR). Réclamez ensuite par écrit auprès de la compagnie dans un délai de 7 jours, ou de 21 jours à compter de la réception d’un bagage retardé.',
            'L’assurance voyage vient en complément : selon le contrat, elle peut couvrir la valeur au-delà de ce que paie la compagnie, ou payer plus vite pendant que la réclamation auprès de la compagnie est en cours. La plupart des assureurs demandent le PIR et la réponse de la compagnie.'
        ] },
        { h: 'Articles d’affirmation de genre : binders, packers, perruques et plus', p: [
            'Les binders, packers, prothèses mammaires, perruques, gaffs et articles similaires sont des effets personnels. La plupart des contrats ne les mentionnent pas : ils relèvent donc du plafond bagages général et du plafond par objet. Une bonne perruque ou des prothèses sur mesure peuvent coûter plus qu’un plafond par objet habituel : vérifiez ce montant.',
            'Pour faciliter le remboursement, gardez les factures ou les confirmations de commande, photographiez les articles avant le départ et gardez en cabine ce que vous utilisez tous les jours. Si le contrat n’est pas clair pour un article, interrogez l’assureur avant de souscrire et conservez la réponse par écrit. Vous ne devriez pas avoir à expliquer plus que la valeur de l’article et ce qui s’est passé.'
        ] },
        { h: 'Tenues de Pride, costumes et accessoires de festival', p: [
            'Les tenues pour la Pride, les costumes de drag, les harnais et les accessoires de festival sont en général couverts comme vêtements et effets personnels. Deux plafonds comptent : le plafond par objet (un costume coûteux peut compter comme un seul objet) et le plafond objets de valeur, qui couvre souvent bijoux, téléphones et appareils photo pour un montant plus faible. Les objets laissés sans surveillance, par exemple à la plage ou lors d’une fête, sont souvent exclus, et le vol exige généralement un dépôt de plainte dans un délai donné.'
        ] },
        { h: 'Si votre valise disparaît avant la Pride', list: [
            'À l’aéroport : signalez-le, obtenez le PIR et la référence du dossier, et indiquez une adresse locale pour la livraison de la valise.',
            'Achetez l’essentiel et conservez tous les tickets. De nombreux contrats remboursent les achats de première nécessité après un retard minimum (souvent un nombre d’heures fixé au contrat), et vous pouvez aussi demander à la compagnie le remboursement de frais raisonnables.',
            'Si votre tenue était dans la valise manquante, demandez à l’assureur avant d’en racheter une : certains contrats ne paient que l’essentiel pendant le retard et ne versent la valeur totale qu’une fois le bagage déclaré perdu.',
            'Réclamez par écrit auprès de la compagnie dans les 21 jours suivant la restitution d’un bagage retardé, ou dans les 7 jours en cas de dommage.',
            'Les médicaments nécessaires pendant le voyage ne doivent jamais être dans cette valise. S’ils y étaient, contactez une pharmacie ou un médecin sur place et l’assistance de votre assureur.'
        ] },
        { h: 'Plafonds par objet, objets de valeur et franchise', p: [
            'La plupart des contrats prévoient un plafond bagages total, un plafond plus bas par objet et un plafond séparé pour les objets de valeur. La franchise est déduite de chaque sinistre. Pour les couples sur un contrat commun, vérifiez si la franchise s’applique par personne ou par sinistre. Voir [la franchise expliquée](guide:excess).'
        ] },
        { h: 'Check-list', list: ['Plafond bagages total et plafond par objet', 'Plafond objets de valeur (téléphones, appareils photo, bijoux)', 'Retard de bagages : à partir de combien d’heures, et combien', 'Franchise bagages, par personne ou par sinistre', 'Délai de dépôt de plainte en cas de vol', 'Médicaments, hormones et articles du quotidien en cabine', 'Factures ou photos des perruques, binders, prothèses et tenues'] }
    ],
    faq: {
        title: 'Questions fréquentes',
        items: [
            { q: 'Peut-on souscrire une assurance voyage uniquement pour les bagages ?', a: 'La garantie bagages est généralement vendue au sein d’une assurance voyage, avec les frais médicaux et l’annulation, plutôt que seule. Certains assureurs proposent une couverture séparée pour les appareils ou les objets de valeur, et certaines assurances habitation couvrent les biens hors du domicile. Comparez ce que chaque option paie par objet et la franchise.' },
            { q: 'L’assurance voyage couvre-t-elle les bagages perdus ou volés ?', a: 'Oui, dans la limite du plafond bagages et des plafonds par objet du contrat, franchise déduite. Pour les bagages enregistrés perdus, la compagnie aérienne est responsable en premier lieu, jusqu’à environ 1 300 € selon les règles de l’UE. En cas de vol, les assureurs exigent généralement un dépôt de plainte dans un délai donné et excluent souvent les objets laissés sans surveillance.' },
            { q: 'La PrEP ou le traitement contre le VIH doivent-ils voyager en cabine ?', a: 'Oui. Les recommandations de santé britanniques pour les voyageurs conseillent de garder les médicaments en cabine, dans leur emballage d’origine, avec une copie de l’ordonnance et une lettre du prescripteur, et d’en mettre un peu en réserve en soute. Vérifiez les règles d’importation de médicaments du pays de destination.' },
            { q: 'Les binders, packers et perruques sont-ils couverts par l’assurance voyage ?', a: 'Ce sont des effets personnels : ils sont donc normalement couverts par la garantie bagages générale, dans la limite du plafond par objet. Gardez factures ou photos comme preuve de valeur et, en cas de doute, interrogez l’assureur par écrit.' },
            { q: 'Que puis-je réclamer si mon bagage est retardé ?', a: 'De nombreux contrats remboursent les achats de première nécessité après un retard minimum fixé au contrat. Conservez les tickets et le constat d’irrégularité bagage de la compagnie, et réclamez par écrit auprès de la compagnie dans les 21 jours suivant la restitution du bagage.' }
        ]
    },
    sources: {
        title: 'Sources',
        items: [
            { t: 'L’Europe est à vous (UE) : droits des passagers aériens, bagages perdus, endommagés ou retardés', u: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_fr.htm' },
            { t: 'TravelHealthPro (Royaume-Uni) : médicaments à l’étranger (en anglais)', u: 'https://travelhealthpro.org.uk/factsheet/43/medicines-abroad' }
        ],
        note: 'Les plafonds, délais et exclusions varient selon les contrats. Les points ci-dessus décrivent la pratique courante ; vérifiez toujours les conditions du contrat.'
    },
    reviewed: 'Revu le 10 décembre 2026.',
    modified: '2026-12-10',
    related: ['medical', 'pride', 'excess']
};
export default g;
