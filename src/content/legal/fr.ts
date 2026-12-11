import type { LegalPages } from '../types';
import { OPERATOR as O, PARTNER as P, HOSTING, MAIL } from './data';

const updated = 'Dernière mise à jour : 11 décembre 2026.';
const hs = `**${P.legalName}** (« ${P.name} »), ${P.registry}, dont le siège est situé ${P.address}, France, intermédiaire d’assurance (courtier) immatriculé à l’ORIAS sous le n° ${P.orias} (vérifiable sur [orias.fr](${P.oriasUrl})) et soumis au contrôle de l’Autorité de contrôle prudentiel et de résolution (ACPR)`;

const pages: LegalPages = {
    legal: {
        title: 'Mentions légales', metaTitle: 'Mentions légales | PrideFly', updated,
        description: 'Mentions légales de pridefly.com : éditeur, rôle de PrideFly comme plateforme de marketing et de publicité et coordonnées de HelloSafe, l’intermédiaire d’assurance.',
        blocks: [
            { h: 'Éditeur du site', p: [`Le site pridefly.com (« PrideFly ») est édité par **${O.legalName}**, dont le siège est situé ${O.address}, Portugal, numéro d’identification fiscale portugais (NIPC) ${O.nipc}. Contact : ${MAIL}.`] },
            { h: 'Ce qu’est PrideFly', p: [
                'PrideFly est une marque et une **plateforme de marketing et de publicité** sur l’assurance voyage pour les voyageurs LGBTQ+. Nous publions des guides et affichons sur le site le comparateur d’assurance voyage de notre partenaire HelloSafe.',
                `**${O.legalName}, à travers PrideFly, exerce une activité de marketing et de publicité sur l’assurance voyage. Les assurances et la plateforme de comparaison sont celles de HelloSafe, l’intermédiaire d’assurance. HelloSafe et les assureurs répondent des produits d’assurance présentés sur le site, de la souscription, du paiement et des sinistres.**`
            ] },
            { h: 'Intermédiaire d’assurance : HelloSafe', p: [
                `Les contrats présentés sur le site sont commercialisés par ${hs}.`,
                'La comparaison, la souscription et le paiement se font sur la plateforme HelloSafe. Le contrat d’assurance est conclu entre le client et l’assureur indiqué dans l’offre, par l’intermédiaire de HelloSafe. Les questions sur un achat, un contrat ou un sinistre doivent être adressées à HelloSafe ou à l’assureur.'
            ] },
            { h: 'Hébergement', p: [`Le site est hébergé par ${HOSTING}, États-Unis ([netlify.com](https://www.netlify.com)).`] },
            { h: 'Informations sur ce site', p: ['Nos guides apportent une information générale. Pour un conseil juridique, médical ou en assurance, adressez-vous à un professionnel qualifié. Les lois, les conditions d’entrée et les conditions des contrats évoluent : vérifiez toujours auprès des sources officielles et dans les documents du contrat avant de voyager ou de souscrire. Les sites tiers vers lesquels nous renvoyons répondent de leur propre contenu.'] },
            { h: 'Propriété intellectuelle', p: [`Les textes, la marque, le logo et le design de PrideFly appartiennent à ${O.legalName}. Les marques HelloSafe et des assureurs appartiennent à leurs titulaires respectifs.`] },
            { h: 'Règlement des litiges', p: ['Les consommateurs peuvent recourir à un organisme de règlement extrajudiciaire des litiges, comme le Centre d’arbitrage des litiges de consommation de Lisbonne ([centroarbitragemlisboa.pt](https://www.centroarbitragemlisboa.pt)) ou le CNIACC ([cniacc.pt](https://www.cniacc.pt)). Plus d’informations dans nos [conditions générales](page:terms).'] }
        ]
    },
    privacy: {
        title: 'Politique de confidentialité', metaTitle: 'Politique de confidentialité | PrideFly', updated,
        description: 'Comment pridefly.com traite les données personnelles, ce que fait le comparateur HelloSafe intégré au site et quels sont vos droits.',
        blocks: [
            { h: '1. Responsable du traitement', p: [
                `Le responsable du traitement des données collectées sur pridefly.com est **${O.legalName}**, ${O.address}, Portugal, NIPC ${O.nipc}. Contact pour la confidentialité : ${MAIL}.`,
                `PrideFly est une plateforme de marketing et de publicité sur l’assurance voyage. **Les assurances sont vendues par HelloSafe et les contrats d’assurance sont conclus entre le client et l’assureur.** La comparaison, la souscription, le paiement et la gestion des contrats sont assurés par ${P.legalName} (« ${P.name} »), l’intermédiaire d’assurance, qui traite les données que vous lui communiquez en tant que responsable de traitement indépendant, selon sa propre politique de confidentialité.`
            ] },
            { h: '2. Le comparateur HelloSafe', p: [
                'La page [Comparer](page:compare) affiche le comparateur HelloSafe dans un cadre (iframe) chargé directement depuis hellosafe.com. Les informations que vous saisissez dans le comparateur (pays de résidence, destination, dates, âges et options et, si vous souscrivez, identité, coordonnées, données de paiement et éventuelles données de santé) sont envoyées directement à HelloSafe. **HelloSafe est seule à recevoir et à conserver ces données.**',
                'Lorsque le cadre se charge, votre navigateur se connecte aux serveurs de HelloSafe, qui reçoivent votre adresse IP et des données techniques du navigateur et peuvent utiliser les cookies ou le stockage local nécessaires à la comparaison et à la souscription, selon la politique de confidentialité et la politique cookies de HelloSafe.',
                'L’adresse du cadre comprend notre référence de partenaire, afin que HelloSafe puisse attribuer à PrideFly les ventes réalisées depuis le site. HelloSafe peut nous informer de ces ventes et annulations (identifiant de la vente, assureur, montants et statut) pour le paiement de notre commission, sans les données personnelles des voyageurs.',
                "Ce point concerne le comparateur du site. Lorsque vous utilisez PrideFly via un assistant d’IA, les informations du voyage transitent par notre serveur avant d’être transmises à HelloSafe, comme décrit au point 3."
            ] },
            { h: "3. Le connecteur PrideFly pour les assistants d’IA (ChatGPT, Claude)", p: [
                "PrideFly propose un connecteur (un serveur MCP à l’adresse pridefly.com/mcp) qui permet à des assistants d’IA comme ChatGPT et Claude de comparer les offres d’assurance voyage de HelloSafe et de consulter les guides PrideFly. Lorsque vous demandez des offres à un assistant, celui-ci envoie à notre serveur uniquement les informations du voyage nécessaires au devis : type de voyage, dates de départ et de retour, pays de résidence (et État américain, le cas échéant), pays de destination, âges des voyageurs et, en option, le prix, la date d’achat et la devise du voyage ainsi que les options annulation et sports à risques. Le connecteur ne demande ni noms, ni coordonnées, ni données de santé, ni données de paiement.",
                "Notre serveur utilise ces informations uniquement pour obtenir les offres de HelloSafe via son API et, si vous choisissez une offre, pour créer le lien d’achat HelloSafe. Il renvoie à l’assistant les offres (prix, garanties, franchises et documents contractuels), la référence de la session de devis HelloSafe et les informations du voyage utilisées pour le devis, dont l’assistant a besoin pour créer le lien d’achat. Les notes internes et les numéros de référence internes des assureurs sont retirés des conditions avant leur renvoi.",
                "**PrideFly ne conserve pas ces informations : elles sont traitées en mémoire uniquement pendant chaque requête (quelques secondes) et ne sont écrites dans aucune base de données ni dans aucun journal.** HelloSafe les reçoit via son API en tant que responsable de traitement indépendant et les conserve selon sa propre politique de confidentialité ; les sessions de devis et les liens d’achat HelloSafe expirent automatiquement. L’achat lui-même (identité, coordonnées et paiement) a lieu uniquement sur le site de HelloSafe.",
                "L’assistant d’IA que vous utilisez (par exemple OpenAI pour ChatGPT ou Anthropic pour Claude) traite votre conversation, y compris les informations que vous lui donnez, selon sa propre politique de confidentialité. Notre hébergeur enregistre uniquement des données techniques des requêtes (point 4)."
            ] },
            { h: '4. Données techniques', p: ['Comme tout site web, notre hébergeur (Netlify) enregistre des données techniques nécessaires au fonctionnement et à la sécurité (adresse IP, type de navigateur, pages demandées, date et heure), conservées pendant de courtes durées à des fins de diagnostic et de prévention des abus.'] },
            { h: '5. Contact par email', p: [`Si vous nous écrivez à ${MAIL}, nous traitons les données que vous nous envoyez (nom, email et message) pour vous répondre.`] },
            { h: '6. Cookies et statistiques', p: ['Le site PrideFly fonctionne sans cookie : il mesure les visites avec un compteur propre, à la place d’outils tiers de mesure d’audience (comme Google Analytics ou Google Tag Manager), et se compose de pages de lecture, sans formulaire et sans compte. Les polices de caractères sont servies par le site lui-même.', 'Nous utilisons notre propre compteur de visites, sans cookies. Pour chaque page vue, il enregistre la page, l’origine de la visite (site de provenance ou campagne), la durée, le pays (déduit par l’hébergeur à partir de l’adresse IP, qui est supprimée) et le type d’appareil. Sur la page Comparer, il enregistre aussi les événements que le comparateur HelloSafe transmet à la page (prix affichés, offre choisie et vente confirmée, avec type de voyage, assureur, prix et référence de la vente), sans données personnelles des voyageurs. L’adresse IP et l’identification du navigateur sont supprimées, et ces statistiques sont anonymes.', 'Les seuls cookies ou données de stockage local susceptibles d’être utilisés sont ceux de HelloSafe, à l’intérieur du comparateur, décrits au point 2.'] },
            { h: '7. Finalités et bases légales', list: [
                'Afficher le comparateur HelloSafe à votre demande : intérêt légitime à fournir le service demandé (art. 6, par. 1, point f, du RGPD).',
                "Répondre, via le connecteur pour assistants d’IA, à votre demande d’offres d’assurance voyage ou de lien d’achat : mesures précontractuelles prises à votre demande et intérêt légitime (art. 6, par. 1, b) et f) du RGPD).",
                'Mesurer les visites du site et l’utilisation du comparateur, au moyen de statistiques sans données personnelles, pour améliorer le contenu : intérêt légitime (art. 6, par. 1, point f, du RGPD).',
                'Recevoir de HelloSafe les ventes liées à notre référence, pour facturer notre commission : intérêt légitime (art. 6, par. 1, point f).',
                'Fonctionnement, sécurité du site et prévention des abus : intérêt légitime (art. 6, par. 1, point f).',
                'Répondre à vos messages : intérêt légitime et mesures prises à votre demande.',
                'Obligations légales, fiscales et comptables : obligation légale (art. 6, par. 1, point c).'
            ] },
            { h: '8. Avec qui nous partageons des données', list: [
                `**HelloSafe** (${P.legalName}, ${P.registry}, ${P.address}, France) : reçoit directement, via le comparateur intégré au site, les informations que vous saisissez et, si vous souscrivez, les données nécessaires à l’achat. Ces données sont traitées exclusivement par HelloSafe et les assureurs, selon leurs propres politiques de confidentialité.`,
                "**HelloSafe, via le connecteur pour assistants d’IA** : reçoit de notre serveur, via son API, les informations du voyage décrites au point 3, pour calculer les offres et créer le lien d’achat.",
                'Prestataires agissant pour notre compte (sous-traitants) : hébergement du site (Netlify), la base de données des statistiques de visites (Supabase) et notre fournisseur de messagerie.',
                'Autorités, lorsque la loi l’exige.',
                'Les données personnelles sont utilisées uniquement pour les finalités décrites et partagées exclusivement avec les destinataires indiqués dans ce point.'
            ] },
            { h: '9. Transferts hors de l’Espace économique européen', p: ['Certains prestataires, comme Netlify, peuvent traiter des données hors de l’EEE, notamment aux États-Unis. Dans ce cas, les transferts reposent sur une décision d’adéquation de la Commission européenne (y compris le cadre de protection des données UE-États-Unis, lorsque le prestataire est certifié) ou sur des clauses contractuelles types approuvées par la Commission.'] },
            { h: '10. Durées de conservation', list: [
                'Enregistrements des ventes et annulations communiqués par HelloSafe : pendant la durée légale de conservation des pièces comptables (10 ans).',
                "Informations du voyage reçues via le connecteur pour assistants d’IA : non conservées par PrideFly ; traitées uniquement pendant chaque requête (quelques secondes). Les sessions de devis et les liens d’achat expirent automatiquement chez HelloSafe.",
                "Statistiques de visites et du comparateur (point 6) : anonymes, sans données personnelles ; elles ne permettent d’identifier personne.",
                'Emails : le temps nécessaire pour traiter la demande, puis jusqu’à 3 ans.',
                'Journaux techniques de l’hébergement : selon les durées du prestataire, en général courtes.'
            ] },
            { h: '11. Vos droits', p: [`Vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou la portabilité de vos données et vous opposer au traitement fondé sur l’intérêt légitime en écrivant à ${MAIL}. Pour les données traitées sur la plateforme HelloSafe, contactez HelloSafe. Vous pouvez aussi introduire une réclamation auprès de l’autorité portugaise de protection des données, la CNPD ([cnpd.pt](https://www.cnpd.pt)), ou de l’autorité de contrôle du pays où vous résidez (en France, la CNIL).`] },
            { h: '12. Modifications', p: ['Nous pouvons mettre à jour cette politique, par exemple si nous ajoutons des outils de mesure au site. La version en vigueur est toujours celle publiée sur cette page, avec la date de la dernière mise à jour.'] }
        ]
    },
    terms: {
        title: 'Conditions générales d’utilisation', metaTitle: 'Conditions générales d’utilisation | PrideFly', updated,
        description: 'Conditions d’utilisation de PrideFly, plateforme de marketing et de publicité sur l’assurance voyage. L’intermédiaire d’assurance est HelloSafe.',
        blocks: [
            { h: '1. Qui sommes-nous', p: [`Le site pridefly.com (« PrideFly » ou le « site ») est édité par **${O.legalName}**, dont le siège est situé ${O.address}, Portugal, NIPC ${O.nipc} (« nous »). Contact : ${MAIL}. En utilisant le site, vous acceptez ces conditions.`] },
            { h: '2. Ce qu’est PrideFly', p: [
                'PrideFly est une **plateforme de marketing et de publicité** sur l’assurance voyage. Nous publions des guides pour les voyageurs LGBTQ+ et affichons sur le site le comparateur d’assurance voyage de notre partenaire HelloSafe.',
                '**PrideFly est une plateforme de marketing et de publicité sur l’assurance voyage. Les assurances et la plateforme de comparaison sont celles de HelloSafe, l’intermédiaire d’assurance, et HelloSafe et les assureurs répondent des produits d’assurance présentés sur le site.** Les primes, les contrats et les sinistres sont gérés par HelloSafe et les assureurs.',
                'Nos guides et autres contenus sont des informations générales. Pour un conseil ou une recommandation personnalisée sur une assurance, adressez-vous à HelloSafe ou à l’assureur. Avant de souscrire, lisez le document d’information sur le produit d’assurance (IPID) et les conditions générales et particulières du contrat choisi.'
            ] },
            { h: '3. Qui est l’intermédiaire d’assurance', p: [
                `L’intermédiaire d’assurance est ${hs}.`,
                'La comparaison et la souscription ont lieu dans le comparateur HelloSafe intégré au site, qui fonctionne sur la plateforme HelloSafe. C’est là que vous recevez l’information précontractuelle, que vous souscrivez et payez le contrat, et que la relation contractuelle est régie par les conditions et la politique de confidentialité de HelloSafe. Le contrat d’assurance est conclu entre vous et l’assureur indiqué dans l’offre, par l’intermédiaire de HelloSafe. Les questions sur la souscription, le contrat, les modifications, les résiliations ou les sinistres doivent être adressées à HelloSafe ou à l’assureur.'
            ] },
            { h: '4. Offres, prix et franchise', list: [
                'Les offres et les prix sont obtenus en temps réel par HelloSafe, à partir des informations de voyage que vous saisissez. Le prix et les conditions définitifs sont ceux confirmés sur la plateforme HelloSafe au moment de l’achat.',
                'Le comparateur comprend les offres mises à disposition par HelloSafe pour le voyage que vous décrivez. **Il présente une sélection des assurances voyage du marché.**',
                '**Vérifiez toujours la franchise** (la part de chaque sinistre qui reste à votre charge), les garanties et les exclusions de chaque offre. En cas de différence entre un résumé et les documents du contrat (IPID, conditions générales et particulières), les documents du contrat prévalent.',
                'L’ordre des offres est défini exclusivement par HelloSafe.'
            ] },
            { h: '5. Notre rémunération', p: ['PrideFly est rémunérée exclusivement par HelloSafe, par une commission sur chaque contrat souscrit depuis le site. Le prix que vous payez est le même que sur la plateforme HelloSafe.'] },
            { h: '6. Responsabilité', p: ['Nous nous efforçons de maintenir les informations du site exactes et à jour ; des erreurs et des interruptions peuvent survenir. Les contrats d’assurance sont conclus entre le client et l’assureur, HelloSafe agissant comme intermédiaire, et les produits d’assurance, leur exécution, la souscription, le paiement et la gestion des sinistres relèvent de HelloSafe et des assureurs. Les sites tiers vers lesquels nous renvoyons répondent de leur propre contenu. Toute responsabilité que la loi rend obligatoire, notamment envers les consommateurs, demeure pleinement applicable.'] },
            { h: '7. Utilisation du site', p: ['Vous vous engagez à utiliser le site de manière licite et à saisir des informations de voyage exactes. Vous ne pouvez pas extraire, copier en masse, revendre ou redistribuer les prix et offres affichés, ni utiliser des moyens automatisés qui nuisent au fonctionnement du site.'] },
            { h: '8. Propriété intellectuelle', p: [`Les contenus du site (textes, guides, marque, logo et design) appartiennent à ${O.legalName} ou sont utilisés avec autorisation. Les noms et logos de HelloSafe et des assureurs appartiennent à leurs titulaires respectifs.`] },
            { h: '9. Réclamations et litiges', list: [
                `Au sujet du site : écrivez à ${MAIL} ou utilisez le [livre de réclamations électronique portugais](https://www.livroreclamacoes.pt).`,
                'Au sujet d’un achat ou d’un contrat d’assurance : contactez HelloSafe ou l’assureur, selon les procédures de réclamation indiquées dans leurs documents.',
                'Pour les litiges de consommation relatifs au site, vous pouvez recourir à un organisme de règlement extrajudiciaire des litiges, comme le Centre d’arbitrage des litiges de consommation de Lisbonne ([centroarbitragemlisboa.pt](https://www.centroarbitragemlisboa.pt)) ou le CNIACC ([cniacc.pt](https://www.cniacc.pt)). Si vous résidez dans un autre pays de l’UE, le réseau des Centres européens des consommateurs peut vous aider à trouver l’organisme compétent.'
            ] },
            { h: '10. Droit applicable et modifications', p: ['Ces conditions sont régies par le droit portugais, sans préjudice des règles impératives de protection des consommateurs du pays où vous résidez. Nous pouvons modifier ces conditions ; la version en vigueur est celle publiée sur cette page.'] }
        ]
    }
};
export default pages;
