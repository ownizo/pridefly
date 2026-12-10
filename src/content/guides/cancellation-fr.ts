import type { Guide } from '../types';

// Annulation avec angle LGBTQ+. URL conservée : /fr/guides/annulations-et-retards. Revu le 2026-12-10.
const g: Guide = {
    title: 'Annulation de voyage, retards de vol et correspondances manquées : l’assurance pour la Pride et les voyages LGBTQ+',
    metaTitle: 'Assurance annulation et retard de vol pour la Pride et les voyages LGBTQ+ | PrideFly',
    description: 'L’assurance voyage couvre-t-elle les vols annulés, les retards et les correspondances manquées ? Droits des passagers dans l’UE, que faire si une Pride est annulée ou interdite, avis aux voyageurs liés à des lois anti-LGBTQ+ et garantie annulation toutes causes.',
    intro: 'La garantie annulation rembourse les frais payés à l’avance que vous perdez si vous ne pouvez pas partir pour un motif prévu au contrat. La garantie retard aide à couvrir les frais supplémentaires quand votre voyage est perturbé. Pour les voyageurs LGBTQ+, un voyage s’organise souvent autour d’une date : une Pride, un festival, un mariage. D’où d’autres questions : et si l’événement est annulé, reporté ou interdit, ou si la destination adopte des lois anti-LGBTQ+ après votre réservation ? Aucune garantie standard ne paie tout, il vaut donc la peine de connaître les limites.',
    answer: {
        h: 'La réponse courte',
        p: '**La garantie annulation standard ne paie que pour les motifs prévus au contrat, comme une maladie grave, et une Pride annulée ou une nouvelle loi anti-LGBTQ+ n’en fait généralement pas partie à elle seule.** En cas de long retard ou d’annulation de vol, les règles de l’UE (règlement 261/2004) peuvent vous donner droit à 250 € à 600 € versés par la compagnie aérienne. L’assurance voyage peut ajouter les frais supplémentaires et les correspondances manquées. Si vous voulez pouvoir annuler quel que soit le motif, cherchez une garantie annulation toutes causes (« cancel for any reason », CFAR), qui ne rembourse en général que 50 % à 75 % et impose des conditions strictes.'
    },
    midCta: {
        after: 2,
        title: 'Comparez les plafonds d’annulation',
        text: 'Comparez côte à côte les plafonds d’annulation, les motifs couverts, la garantie retard et la franchise dans le comparateur HelloSafe.'
    },
    blocks: [
        { h: 'Ce que couvre généralement la garantie annulation', p: [
            'Les contrats énumèrent les motifs couverts, comme une maladie grave, un accident ou le décès de l’assuré ou d’un proche, ou certains événements graves au domicile. Changer d’avis n’en fait pas partie. Lisez la liste et la définition de « proche » : le partenaire est souvent inclus, la famille choisie rarement. Voir [couples et famille choisie](guide:couples).'
        ] },
        { h: 'Souscrivez tôt, surtout pour une Pride', p: [
            'La garantie annulation commence en général à la souscription. Si vous réservez un voyage pour une Pride des mois à l’avance, souscrire l’assurance en même temps vous protège plus longtemps. Certains assureurs fixent un délai après la réservation, et les options annulation toutes causes ont généralement un délai de souscription court.'
        ] },
        { h: 'Si une Pride est annulée, reportée ou interdite', p: [
            'Si une Pride ou un festival est annulé ou reporté, ce n’est souvent pas, à lui seul, un motif couvert pour annuler le voyage. Vérifiez d’abord les conditions des billets : organisateurs, compagnies aériennes et hôtels peuvent proposer un remboursement ou un report. Les événements peuvent aussi faire face à des restrictions légales : en mars 2025, la Hongrie a adopté une loi interdisant les marches des fiertés, selon la BBC, et les organisateurs ont annoncé qu’ils défileraient malgré tout. Consultez le site officiel de l’événement peu avant le départ.',
            'Notre [guide voyage Pride](guide:pride) renvoie vers les sites officiels des principales Prides et explique l’assurance pour chacune.'
        ] },
        { h: 'Avis aux voyageurs et lois anti-LGBTQ+', p: [
            'Si votre gouvernement déconseille tout voyage ou les voyages non essentiels vers une destination, beaucoup de contrats cessent de couvrir les séjours sur place. Certains contrats peuvent couvrir l’annulation si cet avis est publié après la souscription ; d’autres non. Une nouvelle loi visant les personnes LGBTQ+, sans avis officiel déconseillant le voyage, n’est généralement pas un motif couvert. Consultez les conseils aux voyageurs de votre pays avant de réserver et avant de partir, et lisez [voyager en sécurité dans les pays à risque](guide:safety).'
        ] },
        { h: 'Annulation toutes causes (CFAR)', p: [
            'La CFAR est une option qui permet d’annuler pour un motif que le contrat ne prévoit pas. Selon l’association américaine des régulateurs de l’assurance (NAIC), elle rembourse en général une partie du coût du voyage (50 % à 75 %), doit être souscrite dans un délai donné après la réservation, impose d’assurer la totalité du coût du voyage et exige généralement d’annuler au moins 48 heures avant le départ. Sa disponibilité varie selon les pays et les assureurs : vérifiez ce qui est proposé là où vous vivez.'
        ] },
        { h: 'Retards et vols annulés : l’assurance et vos droits', p: [
            'Selon les règles de l’UE (règlement 261/2004), les passagers des vols au départ de l’UE, ou à destination de l’UE sur une compagnie européenne, peuvent avoir droit à une assistance et à une indemnisation de 250 € à 600 € en cas de long retard ou d’annulation, sauf circonstances extraordinaires, d’après le portail L’Europe est à vous de l’UE. Elle se réclame auprès de la compagnie. L’assurance voyage peut ajouter une prise en charge des frais supplémentaires, comme une nuit d’hôtel ou une correspondance manquée, selon le contrat. L’UE discute de modifications de ces règles : vérifiez la version en vigueur.'
        ] },
        { h: 'Correspondances manquées', p: [
            'Si vous voyagez avec des billets séparés, les compagnies ne sont pas responsables d’une correspondance manquée. Certains contrats la couvrent, avec des conditions de temps de correspondance minimum. Si vous rejoignez une Pride avec un horaire serré, prévoyez si possible une journée de marge.'
        ] },
        { h: 'Check-list', list: ['Motifs couverts et définition des proches et du partenaire', 'Montant maximal par personne', 'Franchise annulation', 'Que se passe-t-il si les avis officiels changent après la souscription', 'CFAR disponible ? Délai de souscription et pourcentage remboursé', 'Retard : à partir de combien d’heures, et combien', 'Correspondance manquée avec billets séparés'] }
    ],
    faq: {
        title: 'Questions fréquentes',
        items: [
            { q: 'L’assurance voyage couvre-t-elle les vols annulés ?', a: 'Selon les règles de l’UE, si la compagnie annule, elle doit proposer un remboursement ou un réacheminement et peut devoir une indemnisation. L’assurance voyage peut couvrir les frais supplémentaires, comme l’hôtel ou des réservations perdues, selon le contrat. Réclamez d’abord auprès de la compagnie.' },
            { q: 'Suis-je couvert si une Pride est annulée ?', a: 'En général pas avec la seule garantie annulation standard, car l’annulation d’un événement est rarement un motif prévu. Vérifiez les conditions des billets et des réservations, et envisagez une garantie annulation toutes causes si l’événement est la raison principale du voyage.' },
            { q: 'Qu’est-ce que l’assurance annulation toutes causes ?', a: 'Une option qui permet d’annuler pour des motifs que le contrat ne prévoit pas. Selon la NAIC, elle rembourse en général 50 % à 75 % du coût du voyage, doit être souscrite peu après la réservation et exige généralement d’annuler au moins 48 heures avant le départ.' },
            { q: 'L’assurance correspondance manquée couvre-t-elle les billets séparés ?', a: 'Certains contrats oui, avec des conditions comme un temps de correspondance minimum. Les compagnies ne sont pas responsables des correspondances manquées sur billets séparés.' },
            { q: 'Puis-je annuler si un pays adopte une loi anti-LGBTQ+ ?', a: 'En général pas avec la garantie standard, sauf si votre gouvernement déconseille ensuite de s’y rendre et que le contrat couvre ce cas. La garantie annulation toutes causes est la principale option si vous voulez de la souplesse.' }
        ]
    },
    sources: {
        title: 'Sources',
        items: [
            { t: 'L’Europe est à vous (UE) : droits des passagers aériens', u: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_fr.htm' },
            { t: 'NAIC : assurance voyage, annulation toutes causes (en anglais)', u: 'https://content.naic.org/insurance-topics/travel-insurance' },
            { t: 'BBC News (19 mars 2025) : la Hongrie interdit les marches des fiertés (en anglais)', u: 'https://www.bbc.co.uk/news/articles/c5y0zrg9kpno' }
        ],
        note: 'Les garanties varient selon les contrats et les marchés. Vérifiez toujours la rédaction du contrat.'
    },
    reviewed: 'Revu le 10 décembre 2026.',
    modified: '2026-12-10',
    related: ['pride', 'safety', 'couples']
};
export default g;
