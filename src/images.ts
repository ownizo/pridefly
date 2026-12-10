// Fotografias do site (hero, destinos e guias). Ficheiros WebP em public/images/.
// Créditos e licenças completos em docs/image-credits.md. As fotos reais vêm do Wikimedia Commons;
// as marcadas com kind 'ai' foram criadas por IA (realistas, sem texto, logótipos nem pessoas reais).
import type { Locale } from './routes';

type Alt = Record<Locale, string>;
export type SiteImage = {
    /** Caminho base sem largura nem extensão, ex.: /images/destinations/lisbon */
    base: string;
    widths: number[];
    /** Proporção do ficheiro (largura / altura). */
    ratio: number;
    alt: Alt;
    kind: 'photo' | 'ai';
    author?: string;
    license?: string;
    licenseUrl?: string;
    sourceUrl?: string;
};

const commons = (file: string) => 'https://commons.wikimedia.org/wiki/File:' + file;
const LIC: Record<string, string> = {
    'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
    'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
    'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
    'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
    'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
    CC0: 'https://creativecommons.org/publicdomain/zero/1.0/'
};
const photo = (base: string, author: string, license: string, file: string, alt: Alt): SiteImage =>
    ({ base, widths: [480, 800, 1200], ratio: 3 / 2, alt, kind: 'photo', author, license, licenseUrl: LIC[license], sourceUrl: commons(file) });
const ai = (base: string, alt: Alt): SiteImage => ({ base, widths: [480, 800, 1152], ratio: 3 / 2, alt, kind: 'ai' });

export const HERO_IMAGE: SiteImage = {
    base: '/images/hero/hero-couple-airport', widths: [640, 1024], ratio: 4 / 3, kind: 'ai',
    alt: {
        pt: 'Casal de dois homens de mãos dadas com malas de cabine, num terminal de aeroporto ao pôr do sol, a caminho do avião',
        en: 'Two men holding hands with carry-on suitcases in an airport terminal at sunset, walking towards their plane',
        es: 'Pareja de dos hombres de la mano con maletas de cabina en una terminal de aeropuerto al atardecer, camino del avión',
        fr: 'Couple de deux hommes main dans la main avec leurs valises cabine dans un terminal d’aéroport au coucher du soleil',
        de: 'Zwei Männer Hand in Hand mit Handgepäckkoffern in einem Flughafenterminal bei Sonnenuntergang, auf dem Weg zum Flugzeug'
    }
};

export const DEST_IMAGES: Record<string, SiteImage> = {
    lisbon: photo('/images/destinations/lisbon', 'Ingo Mehling', 'CC BY-SA 4.0', 'Lissabon_-_Santa_Luzia_-_Alfama_-_2.jpg', {
        pt: 'Telhados de Alfama, em Lisboa, vistos do miradouro de Santa Luzia, com o Tejo ao fundo',
        en: 'Rooftops of Alfama in Lisbon seen from the Santa Luzia viewpoint, with the Tagus behind',
        es: 'Tejados de Alfama, en Lisboa, desde el mirador de Santa Luzia, con el Tajo al fondo',
        fr: 'Toits de l’Alfama à Lisbonne vus du belvédère de Santa Luzia, avec le Tage au loin',
        de: 'Dächer der Alfama in Lissabon vom Aussichtspunkt Santa Luzia, im Hintergrund der Tejo'
    }),
    madrid: photo('/images/destinations/madrid', 'Szombat78', 'CC0', 'Chueca_metro_street_sign_Madrid_with_exif.jpg', {
        pt: 'Sinal do metro de Chueca, em Madrid, com as cores do arco-íris',
        en: 'Chueca metro sign in Madrid in rainbow colours',
        es: 'Cartel del metro de Chueca, en Madrid, con los colores del arcoíris',
        fr: 'Panneau du métro Chueca à Madrid aux couleurs de l’arc-en-ciel',
        de: 'Metro-Schild Chueca in Madrid in Regenbogenfarben'
    }),
    barcelona: photo('/images/destinations/barcelona', 'zenilorac (obra derivada: IgnisFatu)', 'CC BY 2.0', 'Sagrada_Familia,_Torre_Mapfre_y_Hotel_Arts.jpg', {
        pt: 'Vista sobre Barcelona com a Sagrada Família, as torres junto ao mar e o Mediterrâneo',
        en: 'View over Barcelona with the Sagrada Família, the seafront towers and the Mediterranean',
        es: 'Vista de Barcelona con la Sagrada Familia, las torres del frente marítimo y el Mediterráneo',
        fr: 'Vue sur Barcelone avec la Sagrada Família, les tours du front de mer et la Méditerranée',
        de: 'Blick über Barcelona mit der Sagrada Família, den Türmen am Meer und dem Mittelmeer'
    }),
    sitges: photo('/images/destinations/sitges', 'Mike McBey', 'CC BY 2.0', 'Sitges_in_summer_-_51602633539.jpg', {
        pt: 'Praia de Sitges no verão, com a igreja de Sant Bartomeu e Santa Tecla sobre o mar',
        en: 'Sitges beach in summer, with the church of Sant Bartomeu i Santa Tecla above the sea',
        es: 'Playa de Sitges en verano, con la iglesia de Sant Bartomeu i Santa Tecla sobre el mar',
        fr: 'Plage de Sitges en été, avec l’église Sant Bartomeu i Santa Tecla au-dessus de la mer',
        de: 'Strand von Sitges im Sommer mit der Kirche Sant Bartomeu i Santa Tecla über dem Meer'
    }),
    berlin: photo('/images/destinations/berlin', 'Thomas Wolf, www.foto-tw.de', 'CC BY-SA 3.0', 'Brandenburger_Tor_abends.jpg', {
        pt: 'Porta de Brandemburgo, em Berlim, iluminada ao anoitecer',
        en: 'Brandenburg Gate in Berlin lit up at dusk',
        es: 'Puerta de Brandeburgo, en Berlín, iluminada al anochecer',
        fr: 'La porte de Brandebourg à Berlin illuminée au crépuscule',
        de: 'Das Brandenburger Tor in Berlin, beleuchtet in der Abenddämmerung'
    }),
    paris: photo('/images/destinations/paris', 'Nicolas Halftermeyer', 'CC BY-SA 3.0', 'Eiffel_Tower_by_the_Seine_river,_Paris,_2_March_2014.jpg', {
        pt: 'Torre Eiffel junto ao rio Sena, em Paris, num dia de céu azul',
        en: 'The Eiffel Tower by the Seine in Paris on a clear day',
        es: 'La torre Eiffel junto al Sena, en París, en un día despejado',
        fr: 'La tour Eiffel au bord de la Seine à Paris par temps clair',
        de: 'Der Eiffelturm an der Seine in Paris bei klarem Himmel'
    }),
    amsterdam: photo('/images/destinations/amsterdam', 'Ronn', 'CC BY-SA 4.0', 'Amsterdam_Gay_Pride_2015_-_01.jpg', {
        pt: 'Bandeira arco-íris numa fachada de tijolo junto a um canal de Amesterdão, durante o Pride',
        en: 'Rainbow flag on a brick canal house in Amsterdam during Pride',
        es: 'Bandera arcoíris en una fachada de ladrillo junto a un canal de Ámsterdam durante el Pride',
        fr: 'Drapeau arc-en-ciel sur une maison de canal en brique à Amsterdam pendant la Pride',
        de: 'Regenbogenfahne an einem Grachtenhaus aus Backstein in Amsterdam während der Pride'
    }),
    london: photo('/images/destinations/london', 'Diliff', 'CC BY-SA 3.0', 'Tower_bridge_London_Twilight_-_November_2006.jpg', {
        pt: 'Tower Bridge, em Londres, iluminada ao crepúsculo sobre o Tamisa',
        en: 'Tower Bridge in London lit up at twilight over the Thames',
        es: 'Tower Bridge, en Londres, iluminado al anochecer sobre el Támesis',
        fr: 'Tower Bridge à Londres illuminé au crépuscule au-dessus de la Tamise',
        de: 'Die Tower Bridge in London in der Dämmerung über der Themse'
    }),
    'gran-canaria': photo('/images/destinations/gran-canaria', 'Himarerme', 'PD', 'Dunas_de_Maspalomas.jpg', {
        pt: 'Dunas de Maspalomas, em Gran Canaria, com o mar ao fundo',
        en: 'The Maspalomas dunes in Gran Canaria with the sea behind',
        es: 'Dunas de Maspalomas, en Gran Canaria, con el mar al fondo',
        fr: 'Les dunes de Maspalomas à Grande Canarie, avec la mer au loin',
        de: 'Die Dünen von Maspalomas auf Gran Canaria mit dem Meer im Hintergrund'
    }),
    mykonos: photo('/images/destinations/mykonos', 'dronepicr', 'CC BY 2.0', 'The_windmills_in_Mykonos,_Greece_-_50661524068.jpg', {
        pt: 'Moinhos de vento de Mykonos sobre a vila branca e o mar Egeu',
        en: 'The Mykonos windmills above the white town and the Aegean Sea',
        es: 'Molinos de viento de Mykonos sobre el pueblo blanco y el mar Egeo',
        fr: 'Les moulins de Mykonos au-dessus du village blanc et de la mer Égée',
        de: 'Die Windmühlen von Mykonos über dem weißen Ort und der Ägäis'
    }),
    'new-york': photo('/images/destinations/new-york', 'Gryffindor', 'CC BY-SA 3.0', 'Stonewall_Inn_New_York_002.JPG', {
        pt: 'Fachada do Stonewall Inn, em Nova Iorque, com bandeiras arco-íris',
        en: 'The Stonewall Inn in New York with rainbow flags on its façade',
        es: 'Fachada del Stonewall Inn, en Nueva York, con banderas arcoíris',
        fr: 'La façade du Stonewall Inn à New York, ornée de drapeaux arc-en-ciel',
        de: 'Die Fassade des Stonewall Inn in New York mit Regenbogenfahnen'
    }),
    miami: photo('/images/destinations/miami', 'Radomianin', 'CC BY-SA 4.0', 'Lifeguard_stand,_Miami_Beach.jpg', {
        pt: 'Posto de nadador-salvador colorido na areia de Miami Beach',
        en: 'Colourful lifeguard stand on the sand at Miami Beach',
        es: 'Caseta de socorrista de colores en la arena de Miami Beach',
        fr: 'Poste de maître-nageur coloré sur le sable de Miami Beach',
        de: 'Bunter Rettungsschwimmerturm am Strand von Miami Beach'
    }),
    rio: photo('/images/destinations/rio', 'Wilfredo Rodríguez (Wilfredor)', 'CC0', 'Rio_skyline_and_Cristo_Redentor_from_Sugarloaf_Mountain,_Brazil.jpg', {
        pt: 'Baía de Guanabara e Rio de Janeiro ao pôr do sol, vistos do Pão de Açúcar',
        en: 'Guanabara Bay and Rio de Janeiro at sunset, seen from Sugarloaf Mountain',
        es: 'La bahía de Guanabara y Río de Janeiro al atardecer, desde el Pan de Azúcar',
        fr: 'La baie de Guanabara et Rio de Janeiro au coucher du soleil, depuis le Pain de Sucre',
        de: 'Guanabara-Bucht und Rio de Janeiro bei Sonnenuntergang, vom Zuckerhut aus'
    }),
    'sao-paulo': photo('/images/destinations/sao-paulo', 'ProtoplasmaKid', 'CC BY-SA 4.0', 'Vista_a%C3%A9rea_de_la_Avenida_Paulista_de_S%C3%A3o_Paulo_06.jpg', {
        pt: 'Vista aérea da Avenida Paulista, em São Paulo, com o edifício vermelho do MASP',
        en: 'Aerial view of Avenida Paulista in São Paulo with the red MASP building',
        es: 'Vista aérea de la Avenida Paulista, en São Paulo, con el edificio rojo del MASP',
        fr: 'Vue aérienne de l’avenue Paulista à São Paulo, avec le bâtiment rouge du MASP',
        de: 'Luftbild der Avenida Paulista in São Paulo mit dem roten MASP-Gebäude'
    }),
    bangkok: photo('/images/destinations/bangkok', 'Tee-12838', 'CC BY-SA 4.0', 'Wat_Arun_Ratchawararam_and_the_Royal_Barge_Procession.jpg', {
        pt: 'Templo Wat Arun, em Banguecoque, ao pôr do sol sobre o rio Chao Phraya',
        en: 'Wat Arun temple in Bangkok at sunset over the Chao Phraya river',
        es: 'Templo Wat Arun, en Bangkok, al atardecer sobre el río Chao Phraya',
        fr: 'Le temple Wat Arun à Bangkok au coucher du soleil sur le Chao Phraya',
        de: 'Der Tempel Wat Arun in Bangkok bei Sonnenuntergang am Chao Phraya'
    })
};

export const GUIDE_IMAGES: Record<string, SiteImage> = {
    compare: ai('/images/guides/compare', {
        pt: 'Casal de duas mulheres à mesa da cozinha a planear uma viagem num portátil, com passaportes e um caderno',
        en: 'Two women at a kitchen table planning a trip on a laptop, with passports and a notebook',
        es: 'Pareja de dos mujeres en la mesa de la cocina planificando un viaje en un portátil, con pasaportes y una libreta',
        fr: 'Couple de deux femmes à la table de la cuisine préparant un voyage sur un ordinateur portable, avec passeports et carnet',
        de: 'Zwei Frauen am Küchentisch planen eine Reise am Laptop, mit Reisepässen und Notizbuch'
    }),
    excess: ai('/images/guides/excess', {
        pt: 'Mãos a rever as condições de uma apólice com uma calculadora, óculos, moedas e um passaporte',
        en: 'Hands reviewing policy terms with a calculator, glasses, coins and a passport',
        es: 'Manos revisando las condiciones de una póliza con una calculadora, gafas, monedas y un pasaporte',
        fr: 'Mains relisant les conditions d’un contrat avec une calculatrice, des lunettes, des pièces et un passeport',
        de: 'Hände prüfen Versicherungsbedingungen mit Taschenrechner, Brille, Münzen und Reisepass'
    }),
    safety: ai('/images/guides/safety', {
        pt: 'Pessoa viajante com mochila a consultar o mapa no telemóvel numa rua antiga ao anoitecer',
        en: 'Traveller with a backpack checking a map on their phone in an old street at dusk',
        es: 'Persona viajera con mochila consultando el mapa en el móvil en una calle antigua al anochecer',
        fr: 'Voyageur·se avec sac à dos consultant une carte sur son téléphone dans une vieille rue au crépuscule',
        de: 'Reisende Person mit Rucksack schaut in einer Altstadtgasse in der Dämmerung auf die Karte im Handy'
    }),
    visas: photo('/images/guides/visas', 'Aatu Dorochenko', 'CC BY-SA 4.0', 'E2A0423.jpg', {
        pt: 'Passaporte e cartão de embarque em cima de uma mala, num terminal de aeroporto',
        en: 'Passport and boarding pass on top of a suitcase in an airport terminal',
        es: 'Pasaporte y tarjeta de embarque sobre una maleta en una terminal de aeropuerto',
        fr: 'Passeport et carte d’embarquement posés sur une valise dans un terminal d’aéroport',
        de: 'Reisepass und Bordkarte auf einem Koffer in einem Flughafenterminal'
    }),
    cancellation: photo('/images/guides/cancellation', 'Stimpy', 'CC BY-SA 4.0', 'Departure_board_in_gates_A_at_Zurich_International_Airport.jpg', {
        pt: 'Painel de partidas de um aeroporto com a lista de voos e horários',
        en: 'Airport departures board listing flights and times',
        es: 'Panel de salidas de un aeropuerto con la lista de vuelos y horarios',
        fr: 'Tableau des départs d’un aéroport avec la liste des vols et horaires',
        de: 'Abflugtafel eines Flughafens mit Flügen und Abflugzeiten'
    }),
    medical: ai('/images/guides/medical', {
        pt: 'Estojo de viagem com medicação em blister, frasco de comprimidos, termómetro e garrafa de água sobre lençóis brancos',
        en: 'Travel pouch with blister-packed medication, a pill bottle, a thermometer and a water bottle on white sheets',
        es: 'Neceser de viaje con medicación en blíster, bote de pastillas, termómetro y botella de agua sobre sábanas blancas',
        fr: 'Trousse de voyage avec médicaments sous blister, flacon, thermomètre et gourde sur des draps blancs',
        de: 'Reisetasche mit Tabletten im Blister, Medikamentendose, Thermometer und Wasserflasche auf weißer Bettwäsche'
    }),
    baggage: photo('/images/guides/baggage', 'Billy Hathorn', 'CC BY 3.0', 'Luggage_awaiting_loading_at_airport_IMG_3140.JPG', {
        pt: 'Malas de viagem à espera no chão de um terminal de aeroporto',
        en: 'Suitcases waiting on the floor of an airport terminal',
        es: 'Maletas esperando en el suelo de una terminal de aeropuerto',
        fr: 'Valises posées au sol dans un terminal d’aéroport',
        de: 'Koffer warten auf dem Boden eines Flughafenterminals'
    }),
    couples: ai('/images/guides/couples', {
        pt: 'Casal de dois homens abraçado numa varanda sobre uma vila à beira-mar, com passaportes e café',
        en: 'Two men embracing on a balcony above a seaside town, holding passports and coffee',
        es: 'Pareja de dos hombres abrazados en un balcón sobre un pueblo costero, con pasaportes y café',
        fr: 'Couple de deux hommes enlacés sur un balcon surplombant une ville côtière, passeports et café en main',
        de: 'Zwei Männer umarmen sich auf einem Balkon über einem Küstenort, mit Reisepässen und Kaffee'
    }),
    pride: photo('/images/guides/pride', 'vic_burton', 'CC BY-SA 2.0', 'Flags,_Brighton_Pride_2013_(9431928500).jpg', {
        pt: 'Bandeiras arco-íris e Union Jack ao vento contra o céu azul no Brighton Pride',
        en: 'Rainbow and Union flags flying against a blue sky at Brighton Pride',
        es: 'Banderas arcoíris y británicas ondeando contra el cielo azul en el Brighton Pride',
        fr: 'Drapeaux arc-en-ciel et britanniques flottant sous un ciel bleu à la Brighton Pride',
        de: 'Regenbogen- und britische Fahnen vor blauem Himmel bei der Brighton Pride'
    }),
    capitals: photo('/images/guides/capitals', 'Spielvogel', 'CC BY-SA 4.0', 'Paris_LGBT_rainbow_pedestrian_crossing.jpg', {
        pt: 'Passadeira com as cores do arco-íris no bairro do Marais, em Paris',
        en: 'Rainbow pedestrian crossing in the Marais district of Paris',
        es: 'Paso de peatones con los colores del arcoíris en el barrio del Marais, en París',
        fr: 'Passage piéton arc-en-ciel dans le quartier du Marais à Paris',
        de: 'Regenbogen-Zebrastreifen im Pariser Viertel Marais'
    })
};
// Páginas novas reutilizam fotos já licenciadas: visto Schengen = foto de vistos; EUA = Nova Iorque; eventos Pride = cidade do evento.
Object.assign(GUIDE_IMAGES, {
    schengen: GUIDE_IMAGES.visas,
    usa: DEST_IMAGES['new-york'],
    'pride-maspalomas': DEST_IMAGES['gran-canaria'],
    'pride-lisbon': DEST_IMAGES.lisbon,
    'europride-turin': GUIDE_IMAGES.pride,
    'pride-madrid': DEST_IMAGES.madrid,
    'pride-berlin': DEST_IMAGES.berlin,
    'pride-amsterdam': DEST_IMAGES.amsterdam
});

export const srcset = (img: SiteImage) => img.widths.map((w) => `${img.base}-${w}.webp ${w}w`).join(', ');
export const src = (img: SiteImage, w = img.widths[1] ?? img.widths[0]) => `${img.base}-${w}.webp`;

/** Nota por baixo das grelhas de cartões com fotos (o crédito completo está na página de cada destino ou guia). */
export const PHOTO_NOTE: Record<Locale, string> = {
    pt: 'Fotos: Wikimedia Commons e imagens ilustrativas criadas com IA. Autor e licença de cada foto na respetiva página.',
    en: 'Photos: Wikimedia Commons and illustrative images created with AI. Author and licence of each photo on its page.',
    es: 'Fotos: Wikimedia Commons e imágenes ilustrativas creadas con IA. Autor y licencia de cada foto en su página.',
    fr: 'Photos : Wikimedia Commons et images d’illustration créées par IA. Auteur et licence de chaque photo sur sa page.',
    de: 'Fotos: Wikimedia Commons und mit KI erstellte Illustrationsbilder. Urheber und Lizenz jedes Fotos auf der jeweiligen Seite.'
};
