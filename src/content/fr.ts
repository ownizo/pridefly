import type { Content } from './types';
import legalPages from './legal/fr';

const fr: Content = {
    ui: {
        nav: { destinations: 'Destinations', guides: 'Guides', compare: 'Comparer', about: 'À propos' },
        skip: 'Aller au contenu', language: 'Langue', reviewed: 'Dernière mise à jour : décembre 2026', readMore: 'Lire la suite', home: 'Accueil',
        tags: { capital: 'Capitale', beach: 'Plages et îles', city: 'City break', events: 'Grands événements Pride' },
        regions: { europe: 'Europe', americas: 'Amériques', asia: 'Asie' },
        footerNote: 'PrideFly est une plateforme de marketing et de publicité sur l’assurance voyage. Nous ne sommes ni assureur ni intermédiaire d’assurance, nous ne vendons pas d’assurance et nous ne sommes pas responsables des produits présentés. Le comparateur et les contrats sont fournis par HelloSafe (HELLO SAFE SAS, ORIAS n° 21008038), l’intermédiaire d’assurance. Les garanties, les prix, les exclusions et la franchise sont toujours fixés par l’assureur dans les documents du contrat : lisez-les avant de souscrire.',
        footerLegal: 'Mentions légales', footerPrivacy: 'Confidentialité', footerTerms: 'Conditions générales', rights: 'Tous droits réservés.',
        notFoundTitle: 'Page introuvable', notFoundText: 'Cette page n’existe pas ou a été déplacée. Essayez les destinations ou les guides.'
    },
    home: {
        metaTitle: 'PrideFly — comparateur d’assurance voyage pour les voyageurs LGBTQ+',
        description: 'Comparez les assurances voyage en pensant aux voyageurs LGBTQ+ : guides des destinations, visas, annulations, frais médicaux, couples et famille choisie, et la franchise expliquée clairement.',
        kicker: 'L’assurance voyage, pensée pour notre façon de voyager',
        h1: "Comparez les assurances voyage pour votre prochain séjour LGBTQ+",
        lead: 'PrideFly aide les voyageurs LGBTQ+ à comprendre et à comparer les assurances voyage : quelles garanties comptent pour chaque destination, ce qu’il faut vérifier pour votre partenaire et votre famille choisie, et combien vous resterait à payer en cas de sinistre. Des informations claires, sans mauvaise surprise dans les petites lignes.',
        ctaCompare: 'Comparer les assurances', ctaGuides: 'Lire les guides',
        helpTitle: 'Ce que PrideFly vous apporte',
        help: [
            { t: 'Choisir les bonnes garanties', d: 'Frais médicaux, rapatriement, annulation, retards et bagages : à quoi sert chaque garantie et de combien vous pourriez avoir besoin selon votre destination.' },
            { t: 'Voyager en sécurité partout', d: 'Des conseils pratiques et respectueux pour les pays où être LGBTQ+ est légal et célébré, et pour ceux où ce n’est pas le cas.' },
            { t: 'Couples et famille choisie', d: 'Qui est considéré comme « famille » ou « partenaire » dans un contrat compte pour l’annulation et pour voyager ensemble. Nous vous montrons où regarder.' },
            { t: 'Pas de franchise cachée', d: 'Nous vous rappelons toujours de vérifier la franchise (ce qui reste à votre charge en cas de sinistre) et nous expliquons comment elle fonctionne. Elle n’est jamais passée sous silence.' }
        ],
        destTitle: 'Destinations LGBTQ+ les plus prisées', destLead: 'Villes, capitales et îles que notre communauté adore, avec les points d’assurance qui comptent pour chacune.',
        guidesTitle: 'Les guides avant de partir', guidesLead: 'Visas, annulations, médicaments, documents et voyages Pride, écrits pour les voyageurs LGBTQ+.',
        compareTitle: 'Comparez les assurances voyage avec HelloSafe',
        compareText: "La comparaison et la souscription se font auprès de HelloSafe. PrideFly peut percevoir une commission si vous souscrivez via ce comparateur.",
        compareCta: 'Ouvrir le comparateur',
        excessTitle: 'Vérifiez toujours la franchise',
        excessText: 'La franchise est la part de chaque sinistre qui reste à votre charge. Deux contrats au même prix peuvent vous laisser des factures très différentes. Avant de choisir une offre dans le comparateur, vérifiez toujours la franchise dans les documents du contrat.',
        trustTitle: 'Notre façon de travailler',
        trust: [
            'Nous sommes une plateforme de marketing et de publicité. L’assurance est souscrite via HelloSafe, l’intermédiaire d’assurance, et l’assureur, jamais auprès de PrideFly.',
            'Nous n’inventons ni prix, ni avis, ni notes. Les offres et les prix du comparateur viennent de HelloSafe en temps réel.',
            'Nos guides sont écrits pour les voyageurs LGBTQ+ et mis à jour régulièrement. Vérifiez toujours les conditions d’entrée auprès des sources officielles.'
        ]
    },
    destIndex: {
        metaTitle: 'Destinations LGBTQ+ friendly et conseils d’assurance voyage | PrideFly',
        description: 'Lisbonne, Madrid, Berlin, Amsterdam, New York, Mykonos, Rio, Bangkok et plus : contexte LGBTQ+, dates des Pride, conditions d’entrée et conseils d’assurance voyage pour chaque destination.',
        h1: 'Destinations LGBTQ+ friendly',
        lead: 'Chaque guide de destination présente le contexte LGBTQ+ local, la meilleure période pour partir, les conditions d’entrée et les points de l’assurance voyage à vérifier avant de réserver.',
        capitalsTitle: 'Capitales',
        cautionTitle: 'Vous partez dans un pays moins accueillant ?',
        cautionText: 'Certains pays pénalisent encore les relations entre personnes de même sexe ou restreignent l’expression LGBTQ+. Lisez notre guide sécurité avant de partir.'
    },
    destPage: {
        lgbt: 'Contexte LGBTQ+', when: 'Quand partir et Pride', entry: 'Entrée et documents', insurance: 'Assurance voyage : ce qu’il faut vérifier',
        excessTitle: 'N’oubliez pas la franchise',
        excessText: 'Avant de choisir un contrat pour ce voyage, vérifiez la franchise sur les frais médicaux, les bagages et l’annulation. C’est le montant qui reste à votre charge à chaque sinistre, et il peut beaucoup varier d’une offre à l’autre.',
        sources: 'Les lois et les conditions d’entrée évoluent. Vérifiez-les dans les conseils aux voyageurs de votre pays et auprès des sources officielles de la destination avant de partir.',
        related: 'Guides utiles pour ce voyage', ctaTitle: 'Vous comparez pour ce voyage ?', ctaText: 'Comparez les offres dans le comparateur HelloSafe et utilisez notre liste de contrôle. Pour chaque offre, vérifiez toujours la franchise.'
    },
    guidesIndex: {
        metaTitle: 'Guides d’assurance voyage pour les voyageurs LGBTQ+ | PrideFly',
        description: 'Des guides pratiques pour les voyageurs LGBTQ+ : comparer les assurances voyage, la franchise, la sécurité, les visas, les annulations, les médicaments, les bagages, les couples et les voyages Pride.',
        h1: 'Guides pour les voyageurs LGBTQ+',
        lead: 'Tout ce qu’il faut savoir avant de souscrire une assurance voyage et avant de prendre l’avion, en termes simples.'
    },
    compare: {
        metaTitle: 'Comparer les assurances voyage | PrideFly',
        description: 'Comparez les assurances voyage avec le comparateur de HelloSafe, l’intermédiaire d’assurance : offres et prix en temps réel. Vérifiez toujours les garanties, les exclusions et la franchise.',
        h1: 'Comparer les assurances voyage', lead: 'Indiquez les détails de votre voyage et comparez les offres d’assurance voyage côte à côte, avec des prix en temps réel.',
        badge: 'Comparateur HelloSafe',
        partner: 'Le comparateur est fourni par **HelloSafe** (HELLO SAFE SAS, ORIAS n° 21008038), l’intermédiaire d’assurance. La comparaison, la souscription et le paiement se font sur la plateforme HelloSafe. PrideFly est une plateforme de marketing et de publicité : elle n’est pas intermédiaire d’assurance, ne vend pas d’assurance et n’est pas responsable des produits. En savoir plus dans nos [conditions générales](page:terms) et notre [politique de confidentialité](page:privacy).',
        credit: 'Comparateur d’assurance voyage fourni par {0}',
        excessTitle: 'Avant de choisir, regardez la franchise',
        excessText: 'Pour chaque offre, vérifiez la franchise de chaque garantie (frais médicaux, bagages, annulation). C’est le montant qui reste à votre charge à chaque sinistre, et il peut beaucoup varier entre des offres au prix proche. En cas de doute, ouvrez les documents du contrat avant de souscrire.',
        willTitle: 'Ce qu’il faut comparer dans chaque offre',
        will: [
            'Les plafonds de frais médicaux et de rapatriement',
            'La franchise de chaque type de sinistre : vérifiez-la toujours',
            'L’annulation et l’interruption de voyage : motifs couverts et plafonds',
            'Les retards, les correspondances manquées et les bagages',
            'Qui est couvert : partenaire, famille choisie et compagnons de voyage',
            'Les principales exclusions, en termes simples'
        ],
        meanwhileTitle: 'Avant de comparer',
        meanwhile: 'Lisez notre guide pas à pas pour comparer les assurances voyage et notre explication de la franchise. Ils valent pour n’importe quel assureur.'
    },
    about: {
        title: 'À propos de PrideFly', metaTitle: 'À propos de PrideFly', description: 'Qui est derrière PrideFly et comment fonctionne le site.',
        blocks: [
            { h: 'Pourquoi PrideFly existe', p: ['Les voyageurs LGBTQ+ se posent des questions auxquelles les sites d’assurance généralistes répondent rarement : mon ou ma partenaire sera-t-il couvert si nous ne sommes pas mariés ? Que se passe-t-il si j’ai besoin d’aide dans un pays où ma relation n’est pas reconnue ? Puis-je voyager avec mes médicaments ? PrideFly rassemble ces réponses et vous aide à comparer les assurances voyage en les gardant à l’esprit.'] },
            { h: 'Ce que nous sommes, et ce que nous ne sommes pas', p: ['PrideFly est une plateforme de marketing et de publicité sur l’assurance voyage. Nous ne vendons pas d’assurance, nous ne sommes ni assureur ni intermédiaire d’assurance, et nous ne sommes pas responsables des produits présentés. Le comparateur du site est celui de HelloSafe (HELLO SAFE SAS, ORIAS n° 21008038), l’intermédiaire d’assurance, et tout contrat est souscrit via HelloSafe, selon ses conditions et celles de l’assureur.', 'PrideFly est rémunérée par HelloSafe par une commission lorsque vous souscrivez une assurance depuis le site. Cela ne change pas le prix que vous payez.'] },
            { h: 'Qui gère le site', p: ['PrideFly est géré par Ownizo, Unipessoal Lda., une société portugaise qui gère aussi d’autres sites d’information sur l’assurance voyage. Les détails figurent dans les mentions légales.'] },
            { h: 'Nos règles éditoriales', list: ['Des guides originaux écrits pour les voyageurs LGBTQ+, sans stéréotypes.', 'Aucun prix, avis, note ou statistique inventé.', 'La franchise est toujours mentionnée, jamais cachée.', 'Les conditions d’entrée et les lois sont résumées avec soin, et nous renvoyons toujours aux sources officielles.'] }
        ]
    },
    ...legalPages,
    destinations: {
        lisbon: {
            name: 'Lisbonne', country: 'Portugal', metaTitle: 'Lisbonne LGBTQ+ : guide de voyage et conseils d’assurance | PrideFly',
            summary: 'Une capitale détendue et accueillante, avec la Pride en juin et une ambiance animée à Príncipe Real et au Bairro Alto.',
            intro: 'Lisbonne associe collines, lumière du fleuve et une vie sociale décontractée. La scène LGBTQ+ se concentre à Príncipe Real et au Bairro Alto, avec des bars animés jusque tard, et les plages de la ligne de Cascais et de la Costa da Caparica sont toutes proches.',
            lgbt: 'Le Portugal a légalisé le mariage entre personnes de même sexe en 2010 et l’adoption par les couples de même sexe en 2016, et dispose de solides protections contre les discriminations. Lisbonne est en général très accueillante, et les gestes d’affection en public sont courants dans le centre.',
            when: 'Juin est le mois le plus animé : la marche des fiertés et la fête Arraial Lisboa Pride coïncident avec les fêtes populaires de la ville. Le printemps et le début de l’automne sont doux et moins fréquentés.',
            entry: 'Le Portugal fait partie de l’espace Schengen. Les citoyens de l’UE voyagent avec leur carte d’identité ; beaucoup d’autres nationalités entrent sans visa pour un court séjour, mais doivent passer par les nouveaux systèmes d’enregistrement de l’UE. Les demandeurs de visa doivent présenter une assurance voyage couvrant les frais médicaux.',
            insurance: [
                "Pour l’Arraial, vérifiez le plafond par objet pour votre téléphone et la franchise en cas de vol.",
                'Les voyageurs de l’UE doivent emporter la carte européenne d’assurance maladie (CEAM) : elle donne accès aux soins publics, mais ne couvre ni le rapatriement ni les cliniques privées.',
                'Juin est la haute saison : vérifiez la garantie annulation si vous réservez tôt vols et hébergement pour la Pride.',
                'Les pickpockets sont fréquents dans les tramways et aux belvédères : vérifiez les plafonds bagages et effets personnels et la franchise par objet.',
                'Les rues pavées et pentues provoquent beaucoup de chutes : assurez-vous que les frais médicaux couvrent les urgences et le suivi.'
            ]
        },
        madrid: {
            name: 'Madrid', country: 'Espagne', metaTitle: 'Madrid LGBTQ+ et Pride (MADO) : guide et conseils d’assurance | PrideFly',
            summary: 'Le berceau du MADO, l’une des plus grandes Pride d’Europe, autour du quartier de Chueca.',
            intro: 'Madrid est une capitale qui vit dehors et tard. Chueca est depuis des décennies le cœur du Madrid LGBTQ+, avec ses cafés, boutiques et terrasses, et la ville allie musées de renommée mondiale et vie nocturne pleine d’énergie.',
            lgbt: 'L’Espagne a légalisé le mariage entre personnes de même sexe en 2005, parmi les premiers pays au monde. Madrid a accueilli la WorldPride en 2017 et est considérée comme très accueillante.',
            when: 'La Pride de Madrid (MADO) a lieu fin juin et début juillet, avec un grand défilé le samedi. Les étés sont très chauds ; le printemps et l’automne sont plus agréables pour visiter.',
            entry: 'L’Espagne fait partie de l’espace Schengen. À la frontière, les visiteurs non européens peuvent devoir justifier d’un hébergement, d’un billet retour et de ressources suffisantes. Les demandeurs de visa doivent présenter une assurance voyage couvrant les frais médicaux.',
            insurance: [
                "Pour le MADO, additionnez les nuits d’hôtel non remboursables et comparez ce montant au plafond d’annulation par personne.",
                'Pendant le MADO, vols et hôtels affichent complet : vérifiez ce que verse le contrat si vous devez annuler pour un motif couvert, et la franchise annulation.',
                'Coups de chaleur et déshydratation sont de vrais risques en juillet : les frais médicaux doivent couvrir les urgences.',
                'Les foules attirent les pickpockets : vérifiez si téléphones et espèces sont couverts et le plafond par objet.',
                'Si vous ne résidez pas dans l’UE, la santé privée en Espagne peut coûter cher : choisissez un plafond médical adapté.'
            ]
        },
        barcelona: {
            name: 'Barcelone', country: 'Espagne', metaTitle: 'Barcelone LGBTQ+ : guide de voyage et conseils d’assurance | PrideFly',
            summary: 'Plage, architecture et le quartier « Gaixample », avec la Pride en été et de grands festivals LGBTQ+.',
            intro: 'Barcelone mêle Gaudí, plages méditerranéennes et un quartier LGBTQ+ animé dans l’Eixample, souvent surnommé « Gaixample ». La ville est aussi une bonne base pour Sitges, à environ 40 minutes en train.',
            lgbt: 'L’Espagne connaît l’égalité du mariage depuis 2005 et la Catalogne a sa propre loi contre les discriminations qui protège les personnes LGBTQ+. Barcelone est en général très accueillante.',
            when: 'La Pride de Barcelone a généralement lieu entre fin juin et juillet, et la ville accueille de grands festivals LGBTQ+ en été. Août est très chaud et bondé ; mai, juin et septembre sont plus équilibrés.',
            entry: 'Barcelone fait partie de l’espace Schengen : les mêmes règles que dans le reste de l’Espagne s’appliquent. Gardez bien votre passeport ou votre carte d’identité, leur remplacement prend du temps.',
            insurance: [
                'Barcelone connaît beaucoup de vols à la tire : vérifiez la garantie bagages, le plafond pour les objets de valeur et si le vol doit être déclaré à la police dans un délai.',
                'Perdre son passeport oblige à tout réorganiser : vérifiez si le contrat couvre les frais d’obtention d’un document d’urgence.',
                'Les billets de festival ne sont généralement pas couverts par l’annulation standard : lisez la liste des frais couverts.',
                'Les sports nautiques peuvent nécessiter une option : vérifiez la liste des activités exclues.'
            ]
        },
        sitges: {
            name: 'Sitges', country: 'Espagne', metaTitle: 'Sitges LGBTQ+ : Carnaval, Pride et conseils d’assurance | PrideFly',
            summary: 'Une petite ville balnéaire à la longue histoire LGBTQ+, célèbre pour son Carnaval et sa Pride.',
            intro: 'Sitges est une ville blanche sur la côte au sud de Barcelone, avec ses plages, sa promenade et un centre historique compact. Elle accueille les visiteurs LGBTQ+ depuis des décennies et se combine facilement avec un séjour à Barcelone.',
            lgbt: 'Les lois espagnoles sur l’égalité du mariage et contre les discriminations s’appliquent. Sitges est l’un des lieux les plus ouvertement LGBTQ+ friendly de la Méditerranée.',
            when: 'Le Carnaval (février ou mars selon les années) et la Sitges Pride (généralement en juin) sont les temps forts. L’été est la saison des plages ; l’hiver est calme.',
            entry: 'Les règles Schengen s’appliquent. La plupart des visiteurs arrivent à l’aéroport de Barcelone puis prennent le train ou un transfert.',
            insurance: [
                "Si vous combinez Pride et plage, vérifiez les exclusions pour les objets laissés sans surveillance et la franchise bagages.",
                'Les petits hôtels ont souvent des conditions d’annulation strictes : comparez le plafond annulation à ce que vous perdriez.',
                'Les vols sur la plage sont fréquents : vérifiez si les objets laissés sans surveillance sont exclus.',
                'Si vous louez un scooter ou un vélo, vérifiez si les accidents sont couverts et si un permis est exigé.',
                'Pendant le Carnaval, un vol retardé peut vous faire manquer les grandes soirées : vérifiez les garanties retard et départ manqué.'
            ]
        },
        berlin: {
            name: 'Berlin', country: 'Allemagne', metaTitle: 'Berlin LGBTQ+ et CSD : guide de voyage et conseils d’assurance | PrideFly',
            summary: 'Une capitale à l’histoire queer profonde, le quartier de Schöneberg et le célèbre Christopher Street Day en juillet.',
            intro: 'Berlin possède l’une des histoires LGBTQ+ les plus riches d’Europe, des années 1920 à aujourd’hui. Schöneberg, autour de Nollendorfplatz, est le quartier LGBTQ+ traditionnel, tandis que Kreuzberg et Neukölln offrent une scène plus jeune et alternative. Musées et mémoriaux racontent l’histoire de la communauté.',
            lgbt: 'L’Allemagne a ouvert le mariage aux couples de même sexe en 2017 et dispose de larges protections contre les discriminations. Berlin est considérée comme l’une des villes les plus ouvertes au monde.',
            when: 'Le défilé du Christopher Street Day (CSD) de Berlin a généralement lieu en juillet, précédé de la fête de rue lesbienne et gay de Schöneberg. Les hivers sont froids et sombres, mais riches en culture.',
            entry: 'L’Allemagne fait partie de l’espace Schengen. Les demandeurs de visa doivent présenter une assurance voyage couvrant les frais médicaux, valable dans tout l’espace Schengen.',
            insurance: [
                'Sans CEAM, une consultation ou une hospitalisation est facturée au tarif privé : choisissez votre plafond de frais médicaux en conséquence.',
                'Sorties nocturnes et événements tardifs : vérifiez si le contrat prévoit des exclusions liées à l’alcool ou aux drogues et lisez-les attentivement.',
                'En hiver, la neige et le verglas peuvent perturber les vols : vérifiez les garanties retard et correspondance manquée.',
                'Le vélo de location est très courant : vérifiez la responsabilité civile si vous blessez quelqu’un ou causez des dégâts.'
            ]
        },
        paris: {
            name: 'Paris', country: 'France', metaTitle: 'Paris LGBTQ+ : guide de voyage et conseils d’assurance | PrideFly',
            summary: 'Le Marais, les musées et la Marche des Fiertés fin juin.',
            intro: 'Paris offre un quartier LGBTQ+ historique, le Marais, avec ses bars, ses librairies et ses cafés, en plus des musées et des promenades qui en font l’une des villes les plus visitées au monde.',
            lgbt: 'La France a ouvert le mariage et l’adoption aux couples de même sexe en 2013. Paris est en général accueillante, et le Marais est un quartier LGBTQ+ visible et bien établi.',
            when: 'La Marche des Fiertés de Paris a généralement lieu un samedi de fin juin. Le printemps et septembre sont agréables ; l’été est très fréquenté.',
            entry: 'La France fait partie de l’espace Schengen. Les demandeurs de visa doivent présenter une assurance voyage couvrant les frais médicaux à hauteur d’au moins 30 000 €.',
            insurance: [
                'Les grèves peuvent perturber vols et trains en France : vérifiez si le contrat couvre les retards ou annulations dus aux grèves et comment il les définit.',
                'Les pickpockets sont fréquents dans le métro et autour des monuments : vérifiez les plafonds bagages et la franchise.',
                'Les voyageurs de l’UE peuvent utiliser la CEAM, mais en France on avance souvent les frais et on n’est remboursé qu’en partie : l’assurance voyage peut couvrir le reste.',
                'Pour un séjour coûteux, comparez le plafond annulation au total que vous payez à l’avance.'
            ]
        },
        amsterdam: {
            name: 'Amsterdam', country: 'Pays-Bas', metaTitle: 'Amsterdam LGBTQ+ et Pride : guide et conseils d’assurance | PrideFly',
            summary: 'Le premier pays à ouvrir le mariage aux couples de même sexe, le Homomonument et la Canal Parade en août.',
            intro: 'Amsterdam est compacte, se visite à pied et est profondément liée à l’histoire LGBTQ+. Le Homomonument, près de la Westerkerk, rend hommage aux personnes persécutées en raison de leur sexualité, et les lieux LGBTQ+ sont répartis dans tout le centre.',
            lgbt: 'Les Pays-Bas ont été le premier pays au monde à ouvrir le mariage civil aux couples de même sexe, en 2001. Amsterdam est réputée pour son ouverture.',
            when: 'La Pride Amsterdam a lieu fin juillet et début août, avec la célèbre Canal Parade sur l’eau. Le printemps est la saison des tulipes ; les hivers sont doux mais humides.',
            entry: 'Les Pays-Bas font partie de l’espace Schengen. L’aéroport de Schiphol est un grand hub, beaucoup de voyages comportent donc des correspondances.',
            insurance: [
                'Le vélo est partout : vérifiez les garanties accident corporel et responsabilité civile, et si le port du casque est exigé pour être couvert.',
                'L’hébergement pendant la Pride est cher et souvent non remboursable : comparez le plafond annulation à vos frais.',
                'Correspondances à Schiphol : vérifiez la garantie correspondance manquée si vous voyagez avec des billets séparés.',
                'Les vols de vélos et de téléphones sont fréquents : vérifiez la franchise et si les objets doivent être attachés.'
            ]
        },
        london: {
            name: 'Londres', country: 'Royaume-Uni', metaTitle: 'Londres LGBTQ+, ETA et conseils d’assurance | PrideFly',
            summary: 'Soho, une offre culturelle immense et Pride in London en été. La plupart des visiteurs ont désormais besoin d’une ETA.',
            intro: 'Londres a une scène LGBTQ+ immense, avec Soho comme centre historique et des quartiers comme Vauxhall ou Dalston, chacun avec son caractère. Théâtres, musées et parcs remplissent sans peine un long week-end.',
            lgbt: 'Le mariage entre personnes de même sexe est légal en Angleterre et au pays de Galles depuis 2014, et le Royaume-Uni a de solides lois sur l’égalité. Londres est en général très accueillante.',
            when: 'Pride in London a généralement lieu fin juin ou début juillet. UK Black Pride et d’autres événements communautaires se déroulent tout l’été.',
            entry: 'Le Royaume-Uni ne fait partie ni de l’UE ni de l’espace Schengen. La plupart des visiteurs dispensés de visa, y compris les citoyens de l’UE, doivent désormais obtenir une autorisation de voyage électronique (ETA) avant le départ. Les citoyens de l’UE doivent voyager avec un passeport (la carte d’identité n’est en général pas acceptée).',
            insurance: [
                'La CEAM est acceptée pour les soins publics médicalement nécessaires au Royaume-Uni, mais elle ne couvre ni le rapatriement ni les soins privés.',
                'Sans ETA, l’embarquement peut vous être refusé, et les contrats ne couvrent généralement pas l’absence de documents : faites la demande à l’avance.',
                'Grèves des trains et météo peuvent bouleverser vos plans : vérifiez les garanties retard et départ manqué.',
                'Londres est chère : si vous payez d’avance hôtels et spectacles, comparez le plafond annulation au total.'
            ]
        },
        'new-york': {
            name: 'New York', country: 'États-Unis', metaTitle: 'New York LGBTQ+ : guide et conseils d’assurance pour les États-Unis | PrideFly',
            summary: 'Stonewall, la NYC Pride March en juin et parmi les soins de santé les plus chers du monde.',
            intro: 'On dit souvent que le mouvement moderne pour les droits LGBTQ+ est né à New York, au Stonewall Inn, en 1969, aujourd’hui intégré au Stonewall National Monument. Greenwich Village, Chelsea et Hell’s Kitchen accueillent de fortes communautés LGBTQ+.',
            lgbt: 'Le mariage entre personnes de même sexe est légal dans tous les États-Unis depuis 2015, et l’État de New York offre de solides protections. Les règles sur certains sujets varient d’un État à l’autre : gardez-le en tête si vous voyagez plus loin.',
            when: 'La NYC Pride March a lieu le dernier dimanche de juin et clôt un mois d’événements. L’automne est une période très prisée ; les hivers peuvent être très froids.',
            entry: 'Les ressortissants des pays du Visa Waiver Program doivent obtenir un ESTA avant le départ ; les autres ont besoin d’un visa. Vérifiez que le nom et les informations correspondent exactement à votre passeport.',
            insurance: [
                'Les soins aux États-Unis sont extrêmement chers : choisissez un plafond de frais médicaux élevé et vérifiez que le rapatriement est inclus.',
                'Certains contrats exigent d’appeler l’assistance avant d’aller à l’hôpital : enregistrez le numéro avant de partir.',
                'Les tempêtes d’hiver peuvent annuler des vols : vérifiez les garanties retard et correspondance manquée.',
                'Si vous louez une voiture, vérifiez si le contrat couvre la franchise de location ou s’il vous faut une garantie séparée.'
            ]
        },
        miami: {
            name: 'Miami', country: 'États-Unis', metaTitle: 'Miami LGBTQ+ : guide et assurance en saison des ouragans | PrideFly',
            summary: 'Miami Beach, l’Art déco et la Pride au printemps, avec une saison des ouragans de juin à novembre.',
            intro: 'Miami Beach allie architecture Art déco, longues plages et une présence LGBTQ+ animée, surtout à South Beach. Wilton Manors, près de Fort Lauderdale, est une autre communauté LGBTQ+ connue de la région.',
            lgbt: 'L’égalité du mariage s’applique dans tous les États-Unis. La Floride a adopté ces dernières années plusieurs lois touchant les personnes LGBTQ+, en particulier les personnes trans, même si Miami Beach reste une destination accueillante. Consultez les conseils à jour avant de partir.',
            when: 'La Miami Beach Pride a généralement lieu au printemps. L’hiver et le printemps sont les saisons les plus prisées ; la saison des ouragans de l’Atlantique s’étend de juin à novembre.',
            entry: 'Les mêmes règles d’entrée aux États-Unis s’appliquent : ESTA pour les ressortissants du Visa Waiver Program, visa pour les autres.',
            insurance: [
                'Vous réservez pendant la saison des ouragans ? Vérifiez si le contrat couvre l’annulation ou l’interruption due à une tempête nommée, et jusqu’à quand il faut souscrire pour en bénéficier.',
                'Les frais médicaux aux États-Unis sont très élevés : choisissez un plafond médical élevé.',
                'Soleil, chaleur et activités nautiques : vérifiez les exclusions de certains sports nautiques.',
                'Vols sur la plage : vérifiez si les objets laissés sans surveillance sont exclus.'
            ]
        },
        'gran-canaria': {
            name: 'Gran Canaria', country: 'Espagne (Canaries)', metaTitle: 'Gran Canaria LGBTQ+, Maspalomas Pride et conseils d’assurance | PrideFly',
            summary: 'Le soleil d’hiver à Maspalomas et Playa del Inglés, avec la Maspalomas Pride en mai.',
            intro: 'Gran Canaria offre du soleil toute l’année, des dunes et des plages. Playa del Inglés et Maspalomas, au sud de l’île, comptent parmi les zones de vacances LGBTQ+ les plus connues d’Europe, avec de nombreux bars et lieux autour du Yumbo Centre.',
            lgbt: 'Les lois espagnoles sur l’égalité du mariage et contre les discriminations s’appliquent. Le sud de l’île est très accueillant.',
            when: 'La Maspalomas Pride a généralement lieu en mai, et la Winter Pride en novembre. L’hiver est la haute saison pour les Européens du Nord qui fuient le froid.',
            entry: 'Les Canaries font partie de l’Espagne et de l’espace Schengen, mais ont des règles douanières particulières.',
            insurance: [
                'Les voyageurs de l’UE peuvent utiliser la CEAM dans le système public, mais beaucoup de cliniques privées des zones touristiques ne l’acceptent pas : la garantie frais médicaux évite d’avancer les frais.',
                'Longs vols depuis l’Europe du Nord : vérifiez les garanties retard et départ manqué.',
                'Soleil et chaleur : les frais médicaux doivent couvrir les urgences.',
                'Si vous louez une voiture ou un scooter, vérifiez les garanties accident et responsabilité civile.'
            ]
        },
        mykonos: {
            name: 'Mykonos', country: 'Grèce', metaTitle: 'Mykonos LGBTQ+ : guide et assurance voyage pour les îles | PrideFly',
            summary: 'Une île grecque célèbre pour ses plages et sa vie nocturne. Les cas médicaux graves sont souvent transférés vers le continent.',
            intro: 'Mykonos, dans les Cyclades, associe ruelles blanchies à la chaux, moulins et plages à une vie nocturne internationale. Elle accueille les voyageurs LGBTQ+ depuis des décennies, et la saison se concentre en été.',
            lgbt: 'La Grèce a légalisé le mariage entre personnes de même sexe en 2024. Mykonos est l’un des endroits les plus LGBTQ+ friendly du pays.',
            when: 'La saison va de mai à octobre, avec un pic en juillet et en août. Hors saison, beaucoup d’établissements ferment.',
            entry: 'La Grèce fait partie de l’espace Schengen. La plupart des visiteurs arrivent via Athènes, en avion ou en ferry.',
            insurance: [
                'Les structures de santé de l’île sont limitées : les cas graves peuvent nécessiter un transfert vers Athènes. Vérifiez que le transport médical et le rapatriement sont inclus avec un plafond élevé.',
                'Les ferries peuvent être annulés à cause du vent (le meltem) : vérifiez les garanties retard et correspondance manquée.',
                'Les accidents de quad et de scooter sont fréquents : vérifiez s’ils sont couverts et si permis et casque sont exigés.',
                'Les prix en haute saison sont élevés : comparez le plafond annulation à ce que vous payez d’avance.'
            ]
        },
        rio: {
            name: 'Rio de Janeiro', country: 'Brésil', metaTitle: 'Rio de Janeiro LGBTQ+ : guide de voyage et conseils d’assurance | PrideFly',
            summary: 'Ipanema, le Carnaval et une grande communauté LGBTQ+, avec des précautions de sécurité à prendre au sérieux.',
            intro: 'Rio de Janeiro est l’une des plus belles villes du monde, avec ses plages, ses montagnes et son célèbre Carnaval. Le secteur de la Rua Farme de Amoedo, à Ipanema, est un lieu de rencontre LGBTQ+ bien connu.',
            lgbt: 'Le mariage entre personnes de même sexe est possible au Brésil depuis 2013, et la discrimination envers les personnes LGBTQ+ est traitée comme un délit. Dans le même temps, les organisations de défense des droits signalent un niveau élevé de violences contre les personnes LGBTQ+, en particulier les personnes trans : restez vigilant.',
            when: 'Le Carnaval a lieu en février ou en mars selon les années ; c’est la période la plus célèbre et la plus fréquentée. La marche des fiertés de Rio, à Copacabana, change de date chaque année : vérifiez auprès des organisateurs.',
            entry: 'Les citoyens de l’UE peuvent se rendre au Brésil sans visa pour un court séjour. Depuis avril 2025, les ressortissants des États-Unis, du Canada et de l’Australie ont besoin d’un visa électronique. Vérifiez les règles pour votre nationalité.',
            insurance: [
                'Les bons hôpitaux privés sont chers pour les visiteurs : choisissez un plafond de frais médicaux solide.',
                'Les vols de téléphones et de sacs sont fréquents dans la foule et sur les plages : vérifiez les plafonds pour l’électronique et si un dépôt de plainte est exigé.',
                'Pendant le Carnaval, vols et hébergement sont payés d’avance et coûteux : vérifiez les plafonds annulation.',
                'Vérifiez si l’assistance répond en portugais et dans votre langue 24 heures sur 24.'
            ]
        },
        'sao-paulo': {
            name: 'São Paulo', country: 'Brésil', metaTitle: 'São Paulo LGBTQ+ et sa Pride : guide et conseils d’assurance | PrideFly',
            summary: 'L’une des plus grandes marches des fiertés au monde, sur l’Avenida Paulista.',
            intro: 'São Paulo est la plus grande ville du Brésil, avec ses restaurants, ses musées et une vie nocturne qui ne s’arrête pas de la semaine. Le secteur de la Rua Frei Caneca et de l’Avenida Paulista est le cœur du São Paulo LGBTQ+.',
            lgbt: 'Les protections brésiliennes en matière de mariage et de lutte contre les discriminations s’appliquent. Comme à Rio, les organisations de défense des droits signalent un niveau élevé de violences contre les personnes LGBTQ+ : prenez les précautions habituelles, surtout la nuit.',
            when: 'La marche des fiertés LGBT+ de São Paulo a généralement lieu en juin sur l’Avenida Paulista et compte parmi les plus grandes au monde. La ville se visite toute l’année.',
            entry: 'Les mêmes règles que pour le reste du Brésil : pas de visa pour les citoyens de l’UE en court séjour ; visa électronique pour les ressortissants des États-Unis, du Canada et de l’Australie depuis avril 2025.',
            insurance: [
                'Lors des très grands événements, perdre ses papiers ou son téléphone est courant : vérifiez les plafonds bagages et la prise en charge des documents d’urgence.',
                'Les hôpitaux privés de São Paulo sont bons mais chers : choisissez un plafond médical adapté.',
                'Les fortes pluies d’été peuvent provoquer inondations et retards : vérifiez la garantie retard.',
                'Pour un voyage combinant plusieurs villes brésiliennes, vérifiez que les vols intérieurs sont couverts.'
            ]
        },
        bangkok: {
            name: 'Bangkok', country: 'Thaïlande', metaTitle: 'Bangkok LGBTQ+ : entrée en Thaïlande et conseils d’assurance | PrideFly',
            summary: 'La loi thaïlandaise sur l’égalité du mariage est entrée en vigueur en 2025. La Bangkok Pride a lieu en juin.',
            intro: 'Bangkok associe temples, marchés, cuisine de rue et une grande vie nocturne LGBTQ+, surtout à Silom. C’est aussi la porte d’entrée vers les îles thaïlandaises et le reste de l’Asie du Sud-Est.',
            lgbt: 'La loi thaïlandaise sur l’égalité du mariage est entrée en vigueur en janvier 2025, une première en Asie du Sud-Est. Le pays est connu pour la visibilité de sa communauté LGBTQ+, même si les mentalités peuvent être plus conservatrices hors des grandes villes.',
            when: 'La Bangkok Pride a lieu en juin. De novembre à février, c’est la saison la plus fraîche et la plus sèche ; avril est le mois le plus chaud et celui de Songkran (le Nouvel An thaï).',
            entry: 'De nombreuses nationalités, dont les citoyens de l’UE, peuvent entrer en Thaïlande sans visa pour une durée limitée, mais la durée autorisée a changé récemment. Tous les visiteurs étrangers doivent remplir en ligne la Thailand Digital Arrival Card (TDAC) avant l’arrivée.',
            insurance: [
                'Les hôpitaux privés de Bangkok sont excellents mais chers : une garantie frais médicaux est indispensable.',
                'Les accidents de scooter sont l’une des principales causes de sinistres en Thaïlande : vérifiez si les deux-roues sont couverts et s’il faut un permis valide et un casque.',
                'Vols long-courriers avec correspondances : vérifiez la garantie correspondance manquée.',
                'Si vous allez dans les îles, vérifiez la couverture des sports nautiques et de l’évacuation médicale.'
            ]
        }
    },
    guides: {
        compare: {
            title: 'Comment comparer les assurances voyage, étape par étape',
            metaTitle: 'Comment comparer les assurances voyage (check-list LGBTQ+) | PrideFly',
            description: 'Une check-list pratique pour comparer les assurances voyage : plafonds médicaux, rapatriement, annulation, franchise, exclusions et qui est considéré comme partenaire ou famille.',
            intro: 'Comparer les assurances voyage uniquement sur le prix est l’erreur la plus courante. Deux contrats peuvent coûter le même prix et vous laisser des factures très différentes en cas de problème. Utilisez cette check-list avec n’importe quel assureur.',
            blocks: [
                { h: '1. Partez du voyage, pas du prix', p: ['Notez où vous allez, pour combien de temps, avec qui et combien vous payez d’avance (vols, hébergement, événements). Ces quatre réponses déterminent les garanties les plus importantes.'] },
                { h: '2. Frais médicaux et rapatriement', p: ['C’est la garantie la plus importante. Vérifiez le plafond de frais médicaux à l’étranger et que le rapatriement ou le transport médical est inclus. Pour les États-Unis, le Canada ou les destinations long-courrier, choisissez des plafonds élevés. Pour une demande de visa Schengen, le contrat doit couvrir au moins 30 000 €.'] },
                { h: '3. La franchise de chaque garantie', p: ['La franchise est ce qui reste à votre charge à chaque sinistre. Elle peut différer pour les frais médicaux, les bagages et l’annulation. Comparez-la avec autant de soin que le prix : un contrat moins cher avec une franchise élevée peut vous coûter plus. Voir [notre guide de la franchise](guide:excess).'] },
                { h: '4. Annulation : motifs couverts et plafonds', p: ['L’annulation ne joue que pour les motifs prévus au contrat (par exemple une maladie grave). Vérifiez la liste, le montant maximal et si la maladie de votre partenaire ou d’un proche est couverte, et comment le contrat les définit. Plus d’infos dans [annulations et retards](guide:cancellation).'] },
                { h: '5. Qui est couvert', p: ['Si vous voyagez en couple ou entre amis, regardez comment le contrat définit « partenaire », « famille » et « compagnon de voyage ». Certains exigent d’être mariés ou de vivre à la même adresse. Voir [couples et famille choisie](guide:couples).'] },
                { h: '6. Exclusions', list: ['Les maladies préexistantes et l’obligation de les déclarer.', 'Les sports et activités (scooter, plongée, ski).', 'Les incidents liés à l’alcool ou aux drogues.', 'Les voyages vers des pays déconseillés par les autorités.', 'Les objets de valeur laissés sans surveillance.'] },
                { h: '7. Assistance et sinistres', p: ['Vérifiez qu’il existe une assistance 24 h/24, dans quelles langues, et comment déclarer un sinistre. Gardez reçus et procès-verbaux : presque tous les sinistres en exigent.'] },
                { h: 'Check-list express', list: ['Plafond médical adapté à la destination', 'Rapatriement inclus', 'Franchise connue pour chaque garantie', 'Motifs et plafond d’annulation', 'Définition du partenaire et de la famille', 'Principales exclusions lues', 'Numéro d’assistance 24 h/24 enregistré'] }
            ]
        },
        excess: {
            title: 'La franchise expliquée : ce qui reste à votre charge',
            metaTitle: 'La franchise en assurance voyage expliquée | PrideFly',
            description: 'Ce qu’est la franchise en assurance voyage, comment elle s’applique aux frais médicaux, aux bagages et à l’annulation, et pourquoi il faut toujours la vérifier avant de souscrire.',
            intro: 'La franchise est la part d’un sinistre qui reste à votre charge avant que l’assureur ne paie le reste. C’est l’un des chiffres les plus importants d’un contrat, et l’un des plus faciles à manquer. Chez PrideFly, nous ne l’omettons jamais.',
            blocks: [
                { h: 'Comment ça marche', p: ['Si votre contrat prévoit une franchise de 100 € sur les bagages et que vous déclarez 400 € pour un sac volé, l’assureur verse 300 € et 100 € restent à votre charge. Ces chiffres ne sont qu’un exemple : chaque contrat fixe les siens.'] },
                { h: 'Elle peut varier selon la garantie', p: ['Un même contrat peut n’avoir aucune franchise sur les frais médicaux, une franchise fixe sur les bagages et un pourcentage sur l’annulation. Lisez le tableau des garanties ligne par ligne.'] },
                { h: 'Par sinistre, par personne ou par voyage', p: ['Vérifiez si la franchise s’applique par sinistre, par personne ou par voyage. Pour un couple qui déclare deux bagages, une franchise par personne peut être payée deux fois.'] },
                { h: 'Prix plus bas, franchise plus haute', p: ['Les contrats les moins chers ont souvent une franchise plus élevée. Certains assureurs permettent de payer plus pour la réduire ou la supprimer. Comparez le coût total : le prix plus la franchise que vous pourriez réellement payer.'] },
                { h: 'Notre règle', p: ['Dans nos guides, la franchise est toujours mentionnée, jamais omise. Lorsque vous comparez des offres dans le comparateur HelloSafe, cherchez la franchise de chaque garantie et vérifiez-la dans les documents du contrat avant de souscrire, même lorsque l’information est dans une autre langue.'] }
            ]
        },
        safety: {
            title: 'Voyager en sécurité dans les pays où être LGBTQ+ est pénalisé',
            metaTitle: 'Sécurité des voyageurs LGBTQ+ dans les pays à risque | PrideFly',
            description: 'Des conseils factuels et pratiques pour les voyageurs LGBTQ+ qui se rendent dans des pays pénalisant les relations entre personnes de même sexe ou restreignant l’expression LGBTQ+, et ce qu’il faut vérifier dans votre assurance voyage.',
            intro: 'De nombreux voyageurs LGBTQ+ visitent, travaillent ou transitent dans des pays où les relations entre personnes de même sexe sont illégales ou où l’expression LGBTQ+ est restreinte. Ce guide n’a pas pour but de vous dire où ne pas aller. Il vise à vous aider à décider en connaissance de cause et à voyager plus sereinement.',
            blocks: [
                { h: 'Connaître la loi du pays', p: ['Selon la base de données d’ILGA World, des dizaines de pays pénalisent encore les relations consenties entre personnes de même sexe. On y trouve des destinations de vacances ou de transit prisées, comme les Émirats arabes unis, le Qatar, le Maroc, la Malaisie, les Maldives et la Jamaïque. Dans quelques pays, comme l’Iran, l’Arabie saoudite et l’Ouganda, la loi prévoit la peine de mort dans certains cas.', 'Ailleurs, la loi vise l’expression plutôt que les relations : la Russie, par exemple, a classé le « mouvement LGBT international » comme extrémiste, et la Hongrie a restreint les marches des fiertés. Les personnes trans et non binaires peuvent rencontrer des risques spécifiques lors des contrôles de documents.'] },
            { h: 'Lire les conseils officiels aux voyageurs', p: ['Les conseils aux voyageurs des gouvernements comportent généralement une rubrique pour les voyageurs LGBTQ+. Consultez ceux de votre pays et, si utile, ceux d’autres pays : par exemple France Diplomatie, le Foreign Office britannique, l’Auswärtiges Amt allemand ou le Portal das Comunidades portugais. Inscrivez votre voyage sur le service d’enregistrement de votre pays s’il en existe un (en France, Ariane).'] },
                { h: 'Précautions pratiques', list: ['Prudence avec les applis de rencontre : dans certains pays, police et malfaiteurs s’en sont servi pour tendre des pièges.', 'Pensez au contenu de votre téléphone et de vos réseaux sociaux si les appareils peuvent être contrôlés à la frontière.', 'Réservez un hébergement qui accepte les couples ; avec des lits jumeaux, vous évitez les questions à l’arrivée.', 'Gardez sur vous les coordonnées de votre ambassade ou consulat et de l’assistance de votre assureur.', 'Partagez votre itinéraire avec une personne de confiance.'] },
                { h: 'L’assurance voyage dans ces destinations', p: ['Vérifiez si le contrat reste valable lorsque votre gouvernement déconseille tout voyage, ou les voyages non essentiels, vers la destination : beaucoup de contrats excluent ces zones. Regardez aussi comment l’assistance gère les urgences en toute discrétion et dans quelles langues.', 'Lisez comment le contrat traite les incidents résultant d’actes illégaux. Interrogez directement l’assureur si la formulation n’est pas claire : vous avez droit à une réponse claire avant de souscrire.'] },
                { h: 'En cas de problème', p: ['Contactez au plus vite votre ambassade ou consulat, puis l’assistance de votre assureur. Gardez une copie de tous les documents et procès-verbaux.'] }
            ]
        },
        visas: {
            title: 'Visas et conditions d’entrée : le rôle de l’assurance voyage',
            metaTitle: 'Visas, ETIAS, ESTA, ETA britannique et assurance voyage | PrideFly',
            description: 'L’assurance exigée pour le visa Schengen, les systèmes d’entrée de l’UE (EES et ETIAS), l’ESTA américain, l’ETA britannique et les autres autorisations de voyage expliqués aux voyageurs LGBTQ+.',
            intro: 'De plus en plus de pays exigent une autorisation en ligne avant le départ, et certains demandent une attestation d’assurance voyage. Réglez ces points bien avant le départ : un document manquant est rarement couvert par l’assurance.',
            blocks: [
                { h: 'Visa Schengen : l’assurance est obligatoire', p: ['Si vous avez besoin d’un visa Schengen, vous devez présenter une assurance voyage couvrant les frais médicaux, valable dans tous les pays Schengen, avec au moins 30 000 € de couverture pour les urgences médicales et le rapatriement, pour toute la durée du séjour. Demandez à l’assureur une attestation mentionnant ces points.'] },
                { h: 'EES et ETIAS', p: ['Le système d’entrée/sortie de l’UE (EES) enregistre à la frontière les visiteurs non européens, avec empreintes digitales et photo. ETIAS, une autorisation de voyage pour les visiteurs exemptés de visa, doit démarrer au dernier trimestre 2026, avec une période de transition. Vérifiez la situation actuelle sur le site officiel de l’UE, travel-europe.europa.eu, et évitez les sites non officiels qui facturent des frais supplémentaires.'] },
                { h: 'États-Unis : ESTA ou visa', p: ['Les ressortissants des pays du Visa Waiver Program ont besoin d’un ESTA approuvé ; les autres d’un visa. Faites la demande sur le site officiel du gouvernement et vérifiez que chaque information correspond à votre passeport.'] },
                { h: 'Royaume-Uni : ETA', p: ['La plupart des visiteurs dispensés de visa, y compris les citoyens de l’UE, doivent obtenir une autorisation de voyage électronique avant de se rendre au Royaume-Uni. Les citoyens de l’UE doivent voyager avec un passeport.'] },
                { h: 'Autres destinations', p: ['Le Canada (AVE/eTA), l’Australie (ETA ou eVisitor), le Brésil (visa électronique pour certaines nationalités depuis 2025) et la Thaïlande (carte d’arrivée numérique) ont leurs propres règles. Certains pays exigent à la frontière une preuve d’assurance ou de ressources.'] },
                { h: 'Noms, mention du genre et documents', p: ['Le nom sur votre billet, votre autorisation et votre assurance doit correspondre exactement à votre passeport. Si vous avez changé de nom ou de mention de genre, voyagez avec le passeport à jour et vérifiez que toutes les réservations l’utilisent. Certains pays peuvent ne pas reconnaître la mention de genre « X » : renseignez-vous avant de partir.'] },
                { h: 'VIH et conditions d’entrée', p: ['Un petit nombre de pays maintiennent des restrictions d’entrée ou de séjour liées au VIH, généralement pour les longs séjours. Si cela vous concerne, consultez les sources officielles ou les organisations qui suivent ces règles avant de demander un visa.'] }
            ]
        },
        cancellation: {
            title: 'Annulation de voyage, retards et correspondances manquées',
            metaTitle: 'Garanties annulation et retard de vol expliquées | PrideFly',
            description: 'Ce que couvre l’assurance annulation, la différence entre l’assurance et les droits des passagers dans l’UE, et ce qu’il faut vérifier pour les voyages et événements Pride.',
            intro: 'La garantie annulation rembourse les frais payés d’avance que vous perdez si vous ne pouvez pas partir pour un motif prévu au contrat. La garantie retard aide à couvrir les frais supplémentaires quand votre voyage est perturbé. Aucune ne couvre tout : mieux vaut connaître leurs limites.',
            blocks: [
                { h: 'Ce que couvre généralement l’annulation', p: ['Les contrats énumèrent les motifs couverts, comme une maladie grave, un accident ou le décès de l’assuré ou d’un proche, ou certains événements graves au domicile. Changer d’avis n’en fait pas partie. Lisez la liste et la définition de « proche ».'] },
                { h: 'Souscrivez tôt', p: ['La garantie annulation commence généralement à la souscription. Si vous réservez un voyage Pride des mois à l’avance, souscrire en même temps vous protège plus longtemps. Certains assureurs fixent un délai après la réservation.'] },
                { h: 'Si un événement est annulé', p: ['Si un festival ou un événement Pride est annulé ou reporté, ce n’est souvent pas, à lui seul, un motif couvert pour annuler votre voyage. Vérifiez les conditions du billet et la liste des motifs couverts.'] },
                { h: 'Retards de vol : l’assurance et vos droits', p: ['Selon les règles de l’UE (règlement 261/2004), les passagers des vols au départ de l’UE, ou à destination de l’UE sur une compagnie européenne, peuvent avoir droit à une assistance et à une indemnisation de 250 € à 600 € en cas de long retard ou d’annulation, sauf circonstances extraordinaires. Elle se réclame auprès de la compagnie. L’assurance voyage peut ajouter une prise en charge des frais supplémentaires, comme une nuit d’hôtel ou une correspondance manquée, selon le contrat. L’UE discute de modifications de ces règles : vérifiez la version en vigueur.'] },
                { h: 'Correspondances manquées', p: ['Si vous voyagez avec des billets séparés, les compagnies ne sont pas responsables d’une correspondance manquée. Certains contrats la couvrent, sous conditions de temps de correspondance minimum.'] },
                { h: 'Check-list', list: ['Motifs couverts et définition des proches', 'Montant maximal par personne', 'Franchise sur l’annulation', 'Retard : à partir de combien d’heures, et pour quel montant', 'Correspondance manquée avec billets séparés'] }
            ]
        },
        medical: {
            title: 'Frais médicaux et voyager avec ses médicaments',
            metaTitle: 'Frais médicaux en voyage et médicaments, y compris contre le VIH | PrideFly',
            description: 'Comment fonctionne la garantie frais médicaux en voyage, les maladies préexistantes, et l’organisation pratique pour voyager avec des médicaments, y compris un traitement contre le VIH et la PrEP. Pas de conseil médical.',
            intro: 'Les frais médicaux et le rapatriement sont au cœur de l’assurance voyage. Si vous suivez un traitement régulier, y compris contre le VIH ou une PrEP, un peu d’organisation évite des problèmes à la frontière et à l’étranger. Ce guide porte sur l’organisation du voyage, ce n’est pas un conseil médical : parlez de votre santé avec votre médecin.',
            blocks: [
                { h: 'Frais médicaux et rapatriement', p: ['Vérifiez le plafond des frais médicaux, si le transport médical et le rapatriement sont inclus, et si vous devez appeler l’assistance avant tout soin. Aux États-Unis et dans d’autres destinations chères, des plafonds élevés font la différence.'] },
                { h: 'CEAM et assurance voyage', p: ['Les résidents de l’UE doivent emporter la carte européenne d’assurance maladie lors de leurs voyages en Europe. Elle donne accès aux soins publics aux mêmes conditions que les résidents, mais ne couvre ni le rapatriement, ni les cliniques privées, ni les frais de voyage. L’assurance voyage la complète.'] },
                { h: 'Maladies préexistantes', p: ['Beaucoup de contrats demandent de déclarer les maladies préexistantes, et certains les excluent ou les limitent. Répondez honnêtement : une maladie non déclarée peut entraîner un refus de prise en charge. Les informations médicales que vous déclarez sont des données sensibles protégées par la loi.'] },
                { h: 'Voyager avec ses médicaments', list: ['Emportez assez de médicaments pour tout le voyage, plus quelques jours.', 'Gardez-les en bagage cabine, dans leur emballage d’origine.', 'Ayez sur vous l’ordonnance ou un certificat médical, idéalement en anglais, avec le nom générique de chaque médicament.', 'Vérifiez les règles du pays : certains limitent les quantités ou interdisent certaines substances.', 'Si vos médicaments doivent rester au frais, prévoyez le trajet.'] },
                { h: 'Traitement contre le VIH et PrEP', p: ['Les personnes vivant avec le VIH peuvent se rendre dans la plupart des pays sans restriction, mais quelques-uns ont encore des règles d’entrée ou de séjour liées au VIH, généralement pour les longs séjours. Pour un court voyage, l’essentiel est d’emporter assez de traitement, d’avoir vos documents et de savoir comment obtenir de l’aide en cas de perte. Vérifiez comment votre contrat traite les maladies existantes et interrogez l’assureur si un point n’est pas clair.'] },
                { h: 'Santé sexuelle en voyage', p: ['Repérez une clinique ou une pharmacie sur place et enregistrez le numéro d’assistance de votre assureur, qui peut généralement vous orienter vers des services médicaux.'] }
            ]
        },
        baggage: {
            title: 'Garantie bagages : bagages perdus, retardés ou volés',
            metaTitle: 'La garantie bagages en assurance voyage expliquée | PrideFly',
            description: 'Ce que paie la garantie bagages en cas de perte, de retard ou de vol, les plafonds par objet, la franchise et ce qu’il faut faire à l’aéroport.',
            intro: 'La garantie bagages intervient lorsque votre valise est perdue, endommagée, retardée ou volée. Les plafonds sont souvent plus bas qu’on ne le pense : vérifiez-les avant de confier à un contrat des tenues coûteuses ou de l’électronique.',
            blocks: [
                { h: 'Bagages retardés', p: ['Si votre valise arrive en retard, certains contrats remboursent les achats de première nécessité au-delà d’un délai minimum. Gardez les tickets et le constat de la compagnie (PIR) établi à l’aéroport.'] },
                { h: 'Bagages perdus ou endommagés', p: ['La compagnie aérienne est responsable en premier lieu, selon les règles internationales. L’assurance voyage peut couvrir le reste, dans la limite de son plafond et après la franchise. Signalez le problème à l’aéroport avant de quitter la zone de livraison des bagages.'] },
                { h: 'Vol', p: ['En cas de vol, les assureurs exigent généralement un dépôt de plainte dans un délai fixé. Les objets laissés sans surveillance, par exemple sur la plage ou dans une voiture, sont souvent exclus.'] },
                { h: 'Plafonds par objet et objets de valeur', p: ['La plupart des contrats prévoient un plafond par objet et un plafond plus bas pour les objets de valeur comme les téléphones, appareils photo et bijoux. Pour des tenues de festival ou du matériel coûteux, voyez si une garantie séparée est plus adaptée.'] },
                { h: 'Check-list', list: ['Plafond bagages total', 'Plafonds par objet et objets de valeur', 'Franchise bagages', 'Retard : à partir de combien d’heures', 'Délai de dépôt de plainte en cas de vol'] }
            ]
        },
        couples: {
            title: 'Couples, famille choisie et documents',
            metaTitle: 'Assurance voyage pour couples LGBTQ+ et famille choisie | PrideFly',
            description: 'Comment l’assurance voyage définit le partenaire, la famille et les compagnons de voyage, les contrats couple et famille, et voyager avec des documents conformes à votre nom et à votre genre.',
            intro: 'Beaucoup de personnes LGBTQ+ voyagent avec un ou une partenaire sans être mariées, ou avec leur famille choisie : les amis qui sont une famille. Les contrats ont leurs propres définitions, et elles comptent lorsqu’il faut annuler ou déclarer un sinistre.',
            blocks: [
                { h: "Avant de réserver", p: ["Si un ami qui partage votre chambre tombe malade avant le départ, vérifiez la définition de compagnon de voyage et si vous devez figurer sur la même réservation. En couple, vérifiez quel justificatif de domicile commun est demandé."] },
                { h: 'Qui est « partenaire » pour l’assureur ?', p: ['Certains contrats ne couvrent que le conjoint marié ; d’autres incluent le partenaire de PACS ou le concubin vivant à la même adresse, parfois depuis une durée minimale. Si vous n’êtes pas mariés, vérifiez la définition avant de souscrire un contrat couple.'] },
                { h: 'Annuler à cause d’un être cher', p: ['L’annulation couvre généralement la maladie grave ou le décès d’un « proche ». Il s’agit souvent du conjoint, des parents, des enfants et des frères et sœurs. La famille choisie peut ne pas compter. Si une personne importante pour vous n’entre pas dans la définition, envisagez de l’assurer comme compagnon de voyage ou interrogez l’assureur.'] },
                { h: 'Contrats couple, groupe et famille', p: ['Les contrats couple et famille peuvent coûter moins cher que des contrats séparés. Vérifiez si un contrat « famille » exige des liens juridiques ou une adresse commune, et si chaque personne bénéficie des plafonds complets ou d’un plafond partagé.'] },
                { h: 'Noms et mention du genre', p: ['Votre nom et vos informations doivent correspondre à votre passeport sur les billets, les autorisations et le contrat. Si votre passeport n’a pas encore été mis à jour après un changement de nom ou de genre, réservez avec le nom du passeport avec lequel vous voyagerez. Emportez des justificatifs si c’est utile.'] },
                { h: 'Décisions médicales à l’étranger', p: ['Dans certains pays, un partenaire non marié peut ne pas être reconnu comme proche à l’hôpital. Pensez à emporter un document indiquant qui contacter et, si possible, des documents juridiques reconnaissant votre relation.'] }
            ]
        },
        pride: {
            title: 'Voyages et événements Pride : le guide pour s’organiser',
            metaTitle: 'Calendrier des voyages et événements Pride, conseils d’assurance | PrideFly',
            description: 'Quand ont généralement lieu les grands événements Pride, comment organiser un voyage Pride et ce qu’il faut vérifier dans votre assurance voyage pour les événements très fréquentés.',
            intro: 'Les voyages Pride comptent parmi les plus spéciaux de l’année, et parmi les plus courus : vols et hôtels affichent complet et les prix grimpent. Organisez-vous tôt et choisissez une assurance adaptée à ce que vous payez d’avance.',
            blocks: [
                { h: "Avant de réserver", p: ["Imaginez que le défilé soit annulé mais que votre vol soit maintenu. Cherchez ce motif dans la garantie annulation. Additionnez les frais admissibles non remboursables et vérifiez si la franchise s’applique par personne ou par sinistre."] },
                { h: 'Quand ont lieu les grands événements', list: ['Février/mars : Carnaval de Sitges et Carnaval de Rio de Janeiro.', 'Mai : Maspalomas Pride, à Gran Canaria.', 'Juin : Lisbonne, Paris, New York, São Paulo, Bangkok et bien d’autres villes.', 'Fin juin/juillet : Madrid (MADO), Londres, Barcelone.', 'Juillet : Christopher Street Day de Berlin.', 'Fin juillet/août : Pride Amsterdam et la Canal Parade.'] },
                { h: 'Vérifiez les dates', p: ['Les dates changent chaque année : vérifiez-les toujours auprès des organisateurs officiels avant de réserver.'] },
                { h: 'Conseils d’organisation', list: ['Réservez vols et hébergement tôt et vérifiez les conditions d’annulation.', 'Choisissez un hébergement proche des événements ou bien desservi la nuit.', 'Buvez de l’eau, mettez de la crème solaire et faites des pauses : les événements d’été sont longs et chauds.', 'Convenez d’un point de rendez-vous avec votre groupe au cas où les téléphones ne fonctionneraient plus.'] },
                { h: 'L’assurance pour un voyage Pride', p: ['Comparez le plafond annulation à ce que vous payez d’avance, la franchise sur les bagages et les téléphones, et les frais médicaux pour les urgences. Si l’événement est annulé, ce n’est souvent pas, à lui seul, un motif couvert : lisez le contrat. Voir aussi [annulations et retards](guide:cancellation).'] },
                { h: 'WorldPride et EuroPride', p: ['La WorldPride et l’EuroPride changent de ville hôte et attirent des visiteurs du monde entier. Si vous prévoyez d’y aller, réservez tôt et vérifiez les règles de visa et d’entrée du pays hôte.'] }
            ]
        },
        capitals: {
            title: 'Capitales LGBTQ+ friendly pour votre prochain city break',
            metaTitle: 'Capitales LGBTQ+ friendly en Europe et dans le monde | PrideFly',
            description: 'Les capitales européennes et mondiales réputées pour bien accueillir les voyageurs LGBTQ+, avec le contexte juridique et les points d’assurance voyage de chacune.',
            intro: 'C’est souvent dans les capitales que les droits, les communautés et la culture LGBTQ+ sont les plus visibles. Ces villes allient ambiance accueillante et bonnes liaisons. Chacune a ses points pratiques en matière d’assurance.',
            blocks: [
                { h: 'Lisbonne, Madrid, Paris et Berlin', p: ['[Lisbonne](dest:lisbon), [Madrid](dest:madrid), [Paris](dest:paris) et [Berlin](dest:berlin) font partie de l’espace Schengen et ont l’égalité du mariage. Les voyageurs de l’UE peuvent utiliser la CEAM dans les soins publics, mais elle ne couvre pas le rapatriement : l’assurance voyage comble les manques.'] },
                { h: 'Amsterdam et Londres', p: ['[Amsterdam](dest:amsterdam) est la capitale du premier pays à avoir ouvert le mariage aux couples de même sexe, en 2001. [Londres](dest:london) possède l’une des plus grandes scènes du monde, mais la plupart des visiteurs ont désormais besoin d’une ETA avant le départ.'] },
                { h: 'D’autres capitales européennes', p: ['Copenhague (le Danemark a été le premier pays à créer le partenariat enregistré, en 1989), Reykjavik (l’Islande a l’égalité du mariage depuis 2010), Bruxelles (Belgique, depuis 2003), Dublin (l’Irlande a approuvé l’égalité du mariage par référendum en 2015) et Vienne (Autriche, depuis 2019) sont aussi de bons choix.'] },
                { h: 'Hors d’Europe', p: ['[Bangkok](dest:bangkok) est la capitale du premier pays d’Asie du Sud-Est à reconnaître l’égalité du mariage (2025). Buenos Aires (Argentine, 2010) et Mexico (qui a approuvé le mariage entre personnes de même sexe en 2009) comptent parmi les capitales les plus accueillantes d’Amérique latine. Pour les capitales long-courrier, choisissez des plafonds médicaux élevés.'] },
                { h: 'L’assurance pour un city break', list: ['Vols et pickpockets : vérifiez les plafonds bagages et objets de valeur, et la franchise.', 'Grèves et retards : vérifiez la garantie retard.', 'Hôtels et spectacles payés d’avance : comparez le plafond annulation au total.'] }
            ]
        }
    }
};
export default fr;
