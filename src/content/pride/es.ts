import type { PrideLocale } from '../pride-events';

const es: PrideLocale = {
    t: {
        title: (f) => `${f.name} 2027: fechas y seguro de viaje`,
        metaTitle: (f) => `${f.name} 2027: fechas y seguro de viaje | PrideFly`,
        description: (f) => `${f.name} 2027 en ${f.place}: ${f.confirmed ? 'fechas confirmadas' : 'lo que se sabe de las fechas'} y qué debe cubrir el seguro de viaje: cancelación, multitudes y robos, gastos médicos y equipaje.`,
        answerH: 'La respuesta corta',
        answer: (f) => `${f.datesShort} **Contrata el seguro de viaje en cuanto reserves**, con una cobertura de cancelación ajustada a lo que pagas por adelantado, cobertura médica para urgencias y suficiente cobertura para el móvil y los objetos de valor entre la multitud. Que el organizador cancele o cambie de fecha el evento a menudo no está cubierto por sí solo: lee las condiciones.`,
        whenH: (f) => `¿Cuándo es el ${f.name} 2027?`,
        coverH: (f) => `Seguro de viaje para el ${f.name}: qué cubrir`,
        cover: [
            '**Cancelación:** reembolsa los gastos pagados por adelantado y no reembolsables si no puedes viajar por un motivo previsto en la póliza, como una enfermedad o un accidente. Contrátala al reservar, no justo antes de volar.',
            '**Gastos médicos:** asistencia urgente y repatriación. En la UE, la Tarjeta Sanitaria Europea da acceso a la sanidad pública, pero no cubre clínicas privadas ni la repatriación.',
            '**Robos entre la multitud:** comprueba el límite por objeto y la franquicia para móviles y objetos de valor, y denuncia los robos a la policía, normalmente en un plazo de 24 horas.',
            '**Equipaje y retrasos:** maletas perdidas o retrasadas en días de mucho movimiento y conexiones perdidas.',
            '**Exclusiones:** muchas pólizas rechazan o reducen los siniestros relacionados con un consumo excesivo de alcohol o drogas y los objetos dejados sin vigilancia.'
        ],
        changeH: 'Si el evento se cancela o cambia de fecha',
        change: 'El seguro de viaje te cubre a ti, no al evento: si no puedes ir porque estás enfermo, la cobertura de cancelación puede pagar; si el organizador cancela o cambia el evento y tu vuelo se mantiene, muchas pólizas no pagan. Elige tarifas flexibles y alojamiento con cancelación gratuita, y guarda las condiciones de las entradas de los eventos de pago.',
        tipsH: (f) => `Consejos prácticos para el ${f.name}`,
        moreH: 'Más fechas y guías del Orgullo',
        more: (dest) => `Consulta el calendario completo de 2027 en [seguro de viaje para eventos del Orgullo](guide:pride)${dest ? ` y nuestra [guía LGBTQ+ de la ciudad](dest:${dest})` : ''}. Sobre salud sexual y medicación, consulta [seguro de viaje con VIH](guide:medical).`,
        midTitle: (f) => `Compara seguros de viaje para el ${f.name}`,
        midText: 'Compara capitales de cancelación, cobertura de móvil y equipaje, capitales médicos y franquicia uno al lado de otro en el comparador de HelloSafe.',
        faqTitle: 'Preguntas frecuentes',
        faqWhen: (f) => `¿Cuándo es el ${f.name} 2027?`,
        faqNeed: (f) => ({ q: `¿Necesito seguro de viaje para el ${f.name}?`, a: 'No es obligatorio, pero es muy recomendable: los vuelos y el alojamiento se encarecen en la semana del Orgullo, las multitudes aumentan el riesgo de robo y una urgencia médica en el extranjero puede salir cara. La Tarjeta Sanitaria Europea ayuda en la sanidad pública de la UE, pero no sustituye al seguro de viaje.' }),
        faqCancel: (f) => ({ q: `¿Estoy cubierto si se cancela el ${f.name}?`, a: 'A menudo no. La cobertura de cancelación paga cuando no puedes viajar por un motivo que recoge la póliza, como una enfermedad. Un evento cancelado o aplazado por el organizador a menudo no es uno de esos motivos. Lee la lista de motivos de cancelación antes de contratar.' }),
        faqPhone: () => ({ q: '¿Está cubierto mi móvil si me lo roban en el Orgullo?', a: 'Solo hasta el límite por objeto de la póliza, menos la franquicia, y normalmente solo con denuncia policial. Los objetos dejados sin vigilancia suelen quedar excluidos. Mira si necesitas una cobertura para dispositivos.' }),
        sourcesTitle: 'Fuentes',
        sourcesNote: 'Fechas publicadas a 10 de diciembre de 2026; los organizadores pueden cambiarlas. Los puntos sobre seguros describen la práctica habitual, no una póliza concreta.',
        reviewed: 'Revisado el 10 de diciembre de 2026.'
    },
    events: {
        'pride-maspalomas': {
            name: 'Maspalomas Pride', place: 'Maspalomas, Gran Canaria (España)', confirmed: true,
            datesShort: 'El Maspalomas Pride by Freedom 2027 se celebra del 3 al 9 de mayo de 2027, según el organizador.',
            intro: 'El Maspalomas Pride by Freedom llena Playa del Inglés y el Yumbo Centrum, en el sur de Gran Canaria, con una semana de fiestas en piscinas, galas, desfile y noches de fiesta. Atrae a público internacional, y los hoteles cerca del Yumbo se llenan pronto.',
            dates: [
                '**Del 3 al 9 de mayo de 2027:** Maspalomas Pride by Freedom (web oficial del organizador).',
                '**Sábado 8 de mayo de 2027:** desfile de carrozas y manifestación, según el programa del organizador publicado en prensa.',
                '**Del 8 al 14 de noviembre de 2027:** Winter Pride Maspalomas, un evento distinto, según Gaycation.eu, que cita la web oficial del Winter Pride.'
            ],
            tips: [
                'En mayo hace calor y sol en el sur de Gran Canaria: lleva protector solar y agua para el desfile y las fiestas en piscinas.',
                'Muchas fiestas son de pago: revisa las condiciones de reembolso si se cancela un evento.',
                'Gran Canaria está en España y en la UE: la Tarjeta Sanitaria Europea funciona en la sanidad pública, no en clínicas privadas.',
                'Reserva el alojamiento pronto y elige cancelación gratuita.'
            ],
            changeNote: 'El tiempo puede cambiar los planes incluso en Canarias: en noviembre de 2026 se suspendieron los actos de clausura del Winter Pride después de que Gran Canaria suspendiera los eventos públicos por un temporal, según Gaycation.eu.',
            sources: [
                { t: 'Maspalomas Pride by Freedom 2027: web oficial', u: 'https://maspalomaspridebyfreedom.com/en', n: 'en inglés' },
                { t: 'Maspalomas Pride by Freedom: programa 2027', u: 'https://maspalomaspridebyfreedom.com/en/programa', n: 'en inglés' },
                { t: 'Gaycation.eu: Maspalomas fija sus dos Orgullos de 2027', u: 'https://gaycation.eu/gay-news/maspalomas-sets-its-two-prides-for-2027-3-to-9-may-and-8-to-14-november', n: '28 de noviembre de 2026, en inglés' }
            ]
        },
        'pride-lisbon': {
            name: 'Orgullo de Lisboa', place: 'Lisboa (Portugal)', confirmed: false,
            datesShort: 'Las fechas de 2027 del Orgullo de Lisboa no se habían publicado a 10 de diciembre de 2026. La marcha suele celebrarse en junio; en 2026 fue el sábado 6 de junio.',
            intro: 'El Orgullo de Lisboa tiene dos grandes momentos: la Marcha do Orgulho LGBTI+ de Lisboa, una marcha reivindicativa organizada por una coalición de colectivos y asociaciones, y el Arraial Lisboa Pride, una gran fiesta gratuita en la calle organizada por ILGA Portugal.',
            dates: [
                '**2027:** fechas aún no publicadas (a 10 de diciembre de 2026).',
                '**Marcha:** suele ser en junio. En 2026 fue el sábado 6 de junio, con salida en el Marquês de Pombal y bajando por la Avenida da Liberdade.',
                '**Arraial Lisboa Pride:** tradicionalmente en junio en el Terreiro do Paço, pero en 2026 ILGA Portugal anunció que no se celebraría en junio porque no se daban las condiciones necesarias.'
            ],
            tips: [
                'Espera a las fechas oficiales de 2027 antes de reservar vuelos no reembolsables, o elige tarifas flexibles.',
                'Lisboa tiene muchas cuestas y en junio puede hacer calor: calzado cómodo y agua el día de la marcha.',
                'Portugal está en la UE: la Tarjeta Sanitaria Europea funciona en la sanidad pública, pero no sustituye al seguro de viaje.'
            ],
            changeNote: 'Ya ha pasado en Lisboa: en mayo de 2026, ILGA Portugal anunció que el Arraial Lisboa Pride no se celebraría en junio como en años anteriores.',
            sources: [
                { t: 'ILGA Portugal: Arraial Lisboa Pride 2026, actualización', u: 'https://ilga-portugal.pt/arraial-lisboa-pride-2026-atualizacao/', n: '20 de mayo de 2026, en portugués' },
                { t: 'APAV: Marcha do Orgulho LGBTI+ de Lisboa 2026', u: 'https://apav.pt/marcha-do-orgulho-lgbti-de-lisboa', n: 'en portugués' },
                { t: 'Público: miles de personas marchan en Lisboa por los derechos LGBTI+', u: 'https://www.publico.pt/2026/06/06/sociedade/noticia/milhares-pessoas-marcham-lisboa-direitos-lgbti-retrocessos-2177357', n: '6 de junio de 2026, en portugués' }
            ]
        },
        'europride-turin': {
            name: 'EuroPride', place: 'Turín (Italia)', confirmed: true,
            datesShort: 'El EuroPride 2027 se celebra en Turín del 18 al 26 de junio de 2027, con el desfile y la ceremonia de clausura el sábado 26 de junio, según el organizador.',
            intro: 'El EuroPride cambia de ciudad europea cada año. En 2027 se celebra en Turín, con una semana de actos culturales, políticos y comunitarios que termina con el desfile del EuroPride por la ciudad.',
            dates: [
                '**Del viernes 18 al sábado 26 de junio de 2027:** semana del EuroPride en Turín (organizador).',
                '**Sábado 26 de junio de 2027:** desfile del EuroPride y ceremonia de clausura.'
            ],
            tips: [
                'El aeropuerto de Turín (TRN) tiene conexiones con grandes ciudades europeas; los aeropuertos de Milán Malpensa y Milán Bérgamo están conectados con Turín en autobús lanzadera, según el organizador.',
                'A finales de junio puede hacer calor en el norte de Italia: lleva agua y busca sombra el día del desfile.',
                'Italia está en la UE y en el espacio Schengen: la Tarjeta Sanitaria Europea funciona en la sanidad pública. Si necesitas visado Schengen, consulta [seguro de viaje para el visado Schengen](guide:schengen).'
            ],
            sources: [
                { t: 'EuroPride 2027 Turín: web oficial', u: 'https://www.europride2027.eu/en/', n: 'en inglés' },
                { t: 'EuroPride 2027 Turín: programa', u: 'https://www.europride2027.eu/en/program/', n: 'en inglés' }
            ]
        },
        'pride-madrid': {
            name: 'Orgullo de Madrid (MADO)', place: 'Madrid (España)', confirmed: false,
            datesShort: 'El Orgullo de Madrid (MADO) se celebra entre finales de junio y principios de julio. La web oficial de turismo de Madrid sitúa el pregón el miércoles 30 de junio de 2027, pendiente de confirmar.',
            intro: 'El MADO, las fiestas del Orgullo de Madrid, llena Chueca y el centro de la ciudad de conciertos gratuitos y fiestas en la calle, y la gran manifestación del Orgullo atrae a gente de toda España y del extranjero.',
            dates: [
                '**Provisional, pendiente de confirmar:** pregón el miércoles 30 de junio de 2027 en la plaza de Pedro Zerolo, según esMadrid, la web de turismo de la ciudad.',
                '**Provisional:** escenarios de conciertos del 30 de junio al 4 de julio de 2027 (Pedro Zerolo, plaza del Rey, Puerta del Sol y plaza de España), también pendientes de confirmar según esMadrid.',
                '**Manifestación del Orgullo:** tradicionalmente un sábado durante las fiestas; la fecha de 2027 no se había publicado a 10 de diciembre de 2026.'
            ],
            tips: [
                'A principios de julio suele hacer mucho calor en Madrid: lleva agua, busca sombra y haz pausas.',
                'Chueca se llena muchísimo por la noche: lleva el móvil en un bolso con cremallera o en un bolsillo delantero.',
                'Espera a las fechas confirmadas antes de reservar viajes no reembolsables, o elige tarifas flexibles.',
                'Si vienes de otro país de la UE, la Tarjeta Sanitaria Europea funciona en la sanidad pública.'
            ],
            sources: [
                { t: 'esMadrid: pregón del MADO 2027 (fecha provisional)', u: 'https://www.esmadrid.com/agenda/fiestas-del-orgullo-lgtbiqa-madrid/pregon-oficial-mado-fiestas-orgullo' }
            ]
        },
        'pride-berlin': {
            name: 'Orgullo de Berlín (CSD)', place: 'Berlín (Alemania)', confirmed: true,
            datesShort: 'El Christopher Street Day (CSD) de Berlín 2027 es el sábado 24 de julio de 2027, según el organizador, Berliner CSD e.V.',
            intro: 'El Christopher Street Day (CSD) de Berlín es a la vez una manifestación política y una enorme fiesta en la calle, con camiones, grupos a pie y escenarios. Según Berlin.de, suele reunir a cerca de un millón de personas.',
            dates: [
                '**Sábado 24 de julio de 2027:** manifestación del CSD en Berlín (Berliner CSD e.V.).',
                '**Primer trimestre de 2027:** se abren las inscripciones para camiones, grupos a pie y actuaciones, según el organizador.',
                '**Recorrido:** en 2026 fue de la Leipziger Straße, por Potsdamer Platz y Nollendorfplatz, hasta la Columna de la Victoria, con el acto final en la Puerta de Brandeburgo. Consulta el recorrido de 2027 cuando se publique.'
            ],
            tips: [
                'Usa el transporte público: se cortan las calles del recorrido y hay muchísima gente.',
                'A finales de julio puede hacer calor: lleva agua y busca sombra.',
                'Alemania está en la UE: la Tarjeta Sanitaria Europea funciona en la sanidad pública.',
                'Los hoteles se llenan pronto el fin de semana del CSD: reserva con cancelación gratuita si puedes.'
            ],
            sources: [
                { t: 'Berliner CSD e.V.: fechas e inscripciones', u: 'https://csd-berlin.de/service', n: 'en alemán' },
                { t: 'Berlin.de: Christopher Street Day 2027', u: 'https://www.berlin.de/en/events/2096878-2842498-csd-christopher-street-day.en.html', n: 'en inglés' },
                { t: 'Berliner CSD e.V.: programa y recorrido de 2026', u: 'https://csd-berlin.de/en/news/berlin-csd-unveils-program-for-the-biggest-csd-weekend-in-its-history', n: '17 de julio de 2026, en inglés' }
            ]
        },
        'pride-amsterdam': {
            name: 'Orgullo de Ámsterdam', place: 'Ámsterdam (Países Bajos)', confirmed: true,
            datesShort: 'El Orgullo de Ámsterdam (Pride Amsterdam) 2027 se celebra del 31 de julio al 8 de agosto de 2027, con el Canal Parade el sábado 7 de agosto, según el organizador.',
            intro: 'Pride Amsterdam dura más de una semana cada verano, con la Pride Walk, el Pride Park, fiestas en la calle y el famoso Canal Parade, en el que barcos decorados recorren los canales de la ciudad.',
            dates: [
                '**Del 31 de julio al 8 de agosto de 2027:** Pride Amsterdam (organizador).',
                '**Sábado 7 de agosto de 2027, de 12:00 a 18:00:** Canal Parade, por el recorrido Oosterdok – Nieuwe Herengracht – Amstel – Prinsengracht – Westerdok.',
                '**Viernes 6 y sábado 7 de agosto de 2027:** fiestas callejeras del Pride.'
            ],
            tips: [
                'El día del desfile hay muchísima gente en los canales: llega pronto y acuerda un punto de encuentro.',
                'Cuidado con las bicicletas y guarda bien los objetos de valor.',
                'El alojamiento es caro y se agota pronto durante el Pride: elige cancelación gratuita.',
                'Los Países Bajos están en la UE: la Tarjeta Sanitaria Europea funciona en la sanidad pública.'
            ],
            sources: [
                { t: 'Pride Amsterdam: web oficial', u: 'https://pride.amsterdam/en/', n: 'en inglés' },
                { t: 'Pride Amsterdam: Canal Parade 2027', u: 'https://pride.amsterdam/en/event/canal-parade/', n: 'en inglés' }
            ]
        }
    }
};
export default es;
