import type { PrideLocale, PrideEventFacts } from '../pride-events';

// Article défini : tous les noms ci-dessous sont féminins (« la Pride », « la Marche ») ; élision devant une voyelle.
const la = (f: PrideEventFacts) => (/^[AEIOUÉ]/i.test(f.name) ? `l’${f.name}` : `la ${f.name}`);

const fr: PrideLocale = {
    t: {
        title: (f) => `${f.name} 2027 : dates et assurance voyage`,
        metaTitle: (f) => `${f.name} 2027 : dates et assurance voyage | PrideFly`,
        description: (f) => `${f.name} 2027 à ${f.place} : ${f.confirmed ? 'dates confirmées' : 'ce que l’on sait des dates'} et ce que l’assurance voyage doit couvrir : annulation, foule et vols, frais médicaux et bagages.`,
        answerH: 'La réponse courte',
        answer: (f) => `${f.datesShort} **Souscrivez l’assurance voyage dès la réservation**, avec une garantie annulation adaptée à ce que vous payez d’avance, une couverture médicale pour les urgences et une couverture suffisante pour le téléphone et les objets de valeur dans la foule. L’annulation ou le report de l’événement par l’organisateur n’est souvent pas couvert à lui seul : lisez les conditions.`,
        whenH: (f) => `Quand a lieu ${la(f)} 2027 ?`,
        coverH: (f) => `Assurance voyage pour ${la(f)} : que couvrir`,
        cover: [
            '**Annulation :** rembourse les frais payés d’avance et non remboursables si vous ne pouvez pas partir pour un motif prévu par la police, comme une maladie ou un accident. Souscrivez-la à la réservation, pas juste avant le vol.',
            '**Frais médicaux :** soins urgents et rapatriement. Dans l’UE, la carte européenne d’assurance maladie donne accès aux soins publics, mais ne couvre ni les cliniques privées ni le rapatriement.',
            '**Vols dans la foule :** vérifiez le plafond par objet et la franchise pour les téléphones et objets de valeur, et déclarez les vols à la police, généralement sous 24 heures.',
            '**Bagages et retards :** bagages perdus ou retardés lors des jours chargés, et correspondances manquées.',
            '**Exclusions :** beaucoup de polices refusent ou réduisent les sinistres liés à une consommation excessive d’alcool ou de drogues, et les objets laissés sans surveillance.'
        ],
        changeH: 'Si l’événement est annulé ou change de date',
        change: 'L’assurance voyage vous couvre vous, pas l’événement : si vous ne pouvez pas partir parce que vous êtes malade, la garantie annulation peut payer ; si l’organisateur annule ou déplace l’événement et que votre vol est maintenu, beaucoup de polices ne paient pas. Préférez les tarifs flexibles et l’hébergement avec annulation gratuite, et conservez les conditions des billets d’événements payants.',
        tipsH: (f) => `Conseils pratiques pour ${la(f)}`,
        moreH: 'Autres dates et guides Pride',
        more: (dest) => `Retrouvez le calendrier complet 2027 dans [assurance voyage pour les Prides](guide:pride)${dest ? ` et notre [guide LGBTQ+ de la ville](dest:${dest})` : ''}. Pour la santé sexuelle et les traitements, voir [assurance voyage et VIH](guide:medical).`,
        midTitle: (f) => `Comparer les assurances voyage pour ${la(f)}`,
        midText: 'Comparez plafonds d’annulation, couverture du téléphone et des bagages, plafonds médicaux et franchise côte à côte sur le comparateur HelloSafe.',
        faqTitle: 'Questions fréquentes',
        faqWhen: (f) => `Quand a lieu ${la(f)} 2027 ?`,
        faqNeed: (f) => ({ q: `Faut-il une assurance voyage pour ${la(f)} ?`, a: 'Elle n’est pas obligatoire, mais elle est fortement conseillée : vols et hébergement coûtent cher la semaine de la Pride, la foule augmente le risque de vol et une urgence médicale à l’étranger peut coûter cher. La carte européenne d’assurance maladie aide pour les soins publics dans l’UE, mais ne remplace pas l’assurance voyage.' }),
        faqCancel: (f) => ({ q: `Suis-je couvert si ${la(f)} est annulée ?`, a: 'Souvent non. La garantie annulation paie lorsque vous ne pouvez pas partir pour un motif prévu par la police, comme une maladie. Un événement annulé ou reporté par l’organisateur n’en fait souvent pas partie. Lisez la liste des motifs d’annulation avant de souscrire.' }),
        faqPhone: () => ({ q: 'Mon téléphone est-il couvert s’il est volé pendant la Pride ?', a: 'Seulement jusqu’au plafond par objet de la police, moins la franchise, et généralement seulement avec un dépôt de plainte. Les objets laissés sans surveillance sont souvent exclus. Voyez si une garantie appareils est nécessaire.' }),
        sourcesTitle: 'Sources',
        sourcesNote: 'Dates publiées au 10 décembre 2026 ; les organisateurs peuvent les modifier. Les points sur l’assurance décrivent la pratique courante, pas une police précise.',
        reviewed: 'Revu le 10 décembre 2026.'
    },
    events: {
        'pride-maspalomas': {
            name: 'Maspalomas Pride', place: 'Maspalomas, Grande Canarie (Espagne)', confirmed: true,
            datesShort: 'La Maspalomas Pride by Freedom 2027 a lieu du 3 au 9 mai 2027, selon l’organisateur.',
            intro: 'La Maspalomas Pride by Freedom remplit Playa del Inglés et le Yumbo Centrum, dans le sud de la Grande Canarie, d’une semaine de pool parties, de galas, d’un défilé et de soirées. Elle attire un public international, et les hôtels proches du Yumbo se remplissent tôt.',
            dates: [
                '**Du 3 au 9 mai 2027 :** Maspalomas Pride by Freedom (site officiel de l’organisateur).',
                '**Samedi 8 mai 2027 :** défilé de chars et manifestation, d’après le programme de l’organisateur relayé par la presse.',
                '**Du 8 au 14 novembre 2027 :** Winter Pride Maspalomas, un événement distinct, selon Gaycation.eu, qui cite le site officiel de la Winter Pride.'
            ],
            tips: [
                'En mai, il fait chaud et ensoleillé dans le sud de la Grande Canarie : prévoyez crème solaire et eau pour le défilé et les pool parties.',
                'Beaucoup de soirées sont payantes : vérifiez les conditions de remboursement en cas d’annulation.',
                'La Grande Canarie fait partie de l’Espagne et de l’UE : la carte européenne d’assurance maladie fonctionne dans le public, pas dans les cliniques privées.',
                'Réservez l’hébergement tôt et préférez l’annulation gratuite.'
            ],
            changeNote: 'La météo peut changer les plans, même aux Canaries : en novembre 2026, les événements de clôture de la Winter Pride ont été annulés après la suspension des événements publics à la Grande Canarie à cause d’une tempête, selon Gaycation.eu.',
            sources: [
                { t: 'Maspalomas Pride by Freedom 2027 : site officiel', u: 'https://maspalomaspridebyfreedom.com/en', n: 'en anglais' },
                { t: 'Maspalomas Pride by Freedom : programme 2027', u: 'https://maspalomaspridebyfreedom.com/en/programa', n: 'en anglais' },
                { t: 'Gaycation.eu : Maspalomas fixe ses deux Prides 2027', u: 'https://gaycation.eu/gay-news/maspalomas-sets-its-two-prides-for-2027-3-to-9-may-and-8-to-14-november', n: '28 novembre 2026, en anglais' }
            ]
        },
        'pride-lisbon': {
            name: 'Marche des fiertés de Lisbonne', place: 'Lisbonne (Portugal)', confirmed: false,
            datesShort: 'Les dates 2027 de la Pride de Lisbonne n’étaient pas publiées au 10 décembre 2026. La marche a généralement lieu en juin ; en 2026, elle s’est tenue le samedi 6 juin.',
            intro: 'La Pride de Lisbonne a deux grands temps forts : la Marcha do Orgulho LGBTI+ de Lisboa, une marche militante organisée par une coalition de collectifs et d’associations, et l’Arraial Lisboa Pride, une grande fête de rue gratuite organisée par ILGA Portugal.',
            dates: [
                '**2027 :** dates pas encore publiées (au 10 décembre 2026).',
                '**Marche :** généralement en juin. En 2026, elle a eu lieu le samedi 6 juin, au départ du Marquês de Pombal, en descendant l’Avenida da Liberdade.',
                '**Arraial Lisboa Pride :** traditionnellement en juin sur le Terreiro do Paço, mais en 2026 ILGA Portugal a annoncé qu’il n’aurait pas lieu en juin, faute des conditions nécessaires.'
            ],
            tips: [
                'Attendez les dates officielles 2027 avant de réserver des vols non remboursables, ou choisissez des tarifs flexibles.',
                'Lisbonne est vallonnée et juin peut être chaud : chaussures confortables et eau le jour de la marche.',
                'Le Portugal fait partie de l’UE : la carte européenne d’assurance maladie fonctionne dans le public, mais ne remplace pas l’assurance voyage.'
            ],
            changeNote: 'C’est déjà arrivé à Lisbonne : en mai 2026, ILGA Portugal a annoncé que l’Arraial Lisboa Pride n’aurait pas lieu en juin comme les années précédentes.',
            sources: [
                { t: 'ILGA Portugal : Arraial Lisboa Pride 2026, mise à jour', u: 'https://ilga-portugal.pt/arraial-lisboa-pride-2026-atualizacao/', n: '20 mai 2026, en portugais' },
                { t: 'APAV : Marcha do Orgulho LGBTI+ de Lisboa 2026', u: 'https://apav.pt/marcha-do-orgulho-lgbti-de-lisboa', n: 'en portugais' },
                { t: 'Público : des milliers de personnes marchent à Lisbonne pour les droits LGBTI+', u: 'https://www.publico.pt/2026/06/06/sociedade/noticia/milhares-pessoas-marcham-lisboa-direitos-lgbti-retrocessos-2177357', n: '6 juin 2026, en portugais' }
            ]
        },
        'europride-turin': {
            name: 'EuroPride', place: 'Turin (Italie)', confirmed: true,
            datesShort: 'L’EuroPride 2027 a lieu à Turin du 18 au 26 juin 2027, avec le défilé et la cérémonie de clôture le samedi 26 juin, selon l’organisateur.',
            intro: 'L’EuroPride change de ville européenne chaque année. En 2027, elle a lieu à Turin, avec une semaine d’événements culturels, politiques et associatifs qui se termine par le défilé de l’EuroPride dans la ville.',
            dates: [
                '**Du vendredi 18 au samedi 26 juin 2027 :** semaine de l’EuroPride à Turin (organisateur).',
                '**Samedi 26 juin 2027 :** défilé de l’EuroPride et cérémonie de clôture.'
            ],
            tips: [
                'L’aéroport de Turin (TRN) est relié à de grandes villes européennes ; les aéroports de Milan Malpensa et Milan Bergame sont reliés à Turin par navette, selon l’organisateur.',
                'Fin juin, il peut faire chaud dans le nord de l’Italie : prévoyez eau et ombre le jour du défilé.',
                'L’Italie fait partie de l’UE et de l’espace Schengen : la carte européenne d’assurance maladie fonctionne dans le public. Si vous avez besoin d’un visa Schengen, voir [assurance voyage pour le visa Schengen](guide:schengen).'
            ],
            sources: [
                { t: 'EuroPride 2027 Turin : site officiel', u: 'https://www.europride2027.eu/en/', n: 'en anglais' },
                { t: 'EuroPride 2027 Turin : programme', u: 'https://www.europride2027.eu/en/program/', n: 'en anglais' }
            ]
        },
        'pride-madrid': {
            name: 'Marche des fiertés de Madrid (MADO)', place: 'Madrid (Espagne)', confirmed: false,
            datesShort: 'La Pride de Madrid (MADO) a lieu entre fin juin et début juillet. Le site touristique officiel de Madrid place l’ouverture (pregón) le mercredi 30 juin 2027, à confirmer.',
            intro: 'Le MADO, la fête des fiertés de Madrid, remplit Chueca et le centre-ville de concerts gratuits et de fêtes de rue, et la grande manifestation des fiertés attire des participants de toute l’Espagne et de l’étranger.',
            dates: [
                '**Provisoire, à confirmer :** ouverture (pregón) le mercredi 30 juin 2027 sur la place Pedro Zerolo, selon esMadrid, le site touristique de la ville.',
                '**Provisoire :** scènes de concerts du 30 juin au 4 juillet 2027 (Pedro Zerolo, Plaza del Rey, Puerta del Sol et Plaza de España), également à confirmer selon esMadrid.',
                '**Manifestation des fiertés :** traditionnellement un samedi pendant la fête ; la date 2027 n’était pas publiée au 10 décembre 2026.'
            ],
            tips: [
                'Début juillet, il fait généralement très chaud à Madrid : prévoyez eau, ombre et pauses.',
                'Chueca est extrêmement bondée le soir : gardez votre téléphone dans un sac zippé ou une poche avant.',
                'Attendez les dates confirmées avant de réserver un voyage non remboursable, ou choisissez des tarifs flexibles.',
                'L’Espagne fait partie de l’UE : la carte européenne d’assurance maladie fonctionne dans le public.'
            ],
            sources: [
                { t: 'esMadrid : pregón du MADO 2027 (date provisoire)', u: 'https://www.esmadrid.com/agenda/fiestas-del-orgullo-lgtbiqa-madrid/pregon-oficial-mado-fiestas-orgullo', n: 'en espagnol' }
            ]
        },
        'pride-berlin': {
            name: 'Marche des fiertés de Berlin (CSD)', place: 'Berlin (Allemagne)', confirmed: true,
            datesShort: 'Le Christopher Street Day (CSD) de Berlin 2027 a lieu le samedi 24 juillet 2027, selon l’organisateur, Berliner CSD e.V.',
            intro: 'Le Christopher Street Day (CSD) de Berlin est à la fois une manifestation politique et une immense fête de rue, avec des chars, des groupes à pied et des scènes. Selon Berlin.de, environ un million de personnes y participent habituellement.',
            dates: [
                '**Samedi 24 juillet 2027 :** manifestation du CSD à Berlin (Berliner CSD e.V.).',
                '**Premier trimestre 2027 :** ouverture des inscriptions pour les chars, les groupes à pied et les artistes, selon l’organisateur.',
                '**Parcours :** en 2026, il allait de la Leipziger Straße, via Potsdamer Platz et Nollendorfplatz, jusqu’à la colonne de la Victoire, avec le rassemblement final à la porte de Brandebourg. Vérifiez le parcours 2027 dès sa publication.'
            ],
            tips: [
                'Prenez les transports en commun : les rues du parcours sont fermées et la foule est très dense.',
                'Fin juillet, il peut faire chaud : emportez de l’eau et prévoyez de l’ombre.',
                'L’Allemagne fait partie de l’UE : la carte européenne d’assurance maladie fonctionne dans le public.',
                'Les hôtels se remplissent tôt le week-end du CSD : réservez avec annulation gratuite si possible.'
            ],
            sources: [
                { t: 'Berliner CSD e.V. : dates et inscriptions', u: 'https://csd-berlin.de/service', n: 'en allemand' },
                { t: 'Berlin.de : Christopher Street Day 2027', u: 'https://www.berlin.de/en/events/2096878-2842498-csd-christopher-street-day.en.html', n: 'en anglais' },
                { t: 'Berliner CSD e.V. : programme et parcours 2026', u: 'https://csd-berlin.de/en/news/berlin-csd-unveils-program-for-the-biggest-csd-weekend-in-its-history', n: '17 juillet 2026, en anglais' }
            ]
        },
        'pride-amsterdam': {
            name: 'Pride d’Amsterdam', place: 'Amsterdam (Pays-Bas)', confirmed: true,
            datesShort: 'La Pride d’Amsterdam 2027 a lieu du 31 juillet au 8 août 2027, avec la Canal Parade le samedi 7 août, selon l’organisateur.',
            intro: 'Pride Amsterdam dure plus d’une semaine chaque été, avec la Pride Walk, le Pride Park, des fêtes de rue et la célèbre Canal Parade, où des bateaux décorés défilent sur les canaux de la ville.',
            dates: [
                '**Du 31 juillet au 8 août 2027 :** Pride Amsterdam (organisateur).',
                '**Samedi 7 août 2027, de 12 h à 18 h :** Canal Parade, sur le parcours Oosterdok – Nieuwe Herengracht – Amstel – Prinsengracht – Westerdok.',
                '**Vendredi 6 et samedi 7 août 2027 :** fêtes de rue de la Pride.'
            ],
            tips: [
                'Le jour de la parade, la foule est très dense le long des canaux : arrivez tôt et convenez d’un point de rendez-vous.',
                'Attention aux vélos et gardez vos objets de valeur bien fermés.',
                'L’hébergement est cher et complet tôt pendant la Pride : préférez l’annulation gratuite.',
                'Les Pays-Bas font partie de l’UE : la carte européenne d’assurance maladie fonctionne dans le public.'
            ],
            sources: [
                { t: 'Pride Amsterdam : site officiel', u: 'https://pride.amsterdam/en/', n: 'en anglais' },
                { t: 'Pride Amsterdam : Canal Parade 2027', u: 'https://pride.amsterdam/en/event/canal-parade/', n: 'en anglais' }
            ]
        }
    }
};
export default fr;
