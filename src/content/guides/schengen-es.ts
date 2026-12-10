import type { Guide } from '../types';

// Página de intención de compra: seguro de viaje para el visado Schengen. Revisado el 2026-12-10.
const g: Guide = {
    title: 'Seguro de viaje para el visado Schengen: requisitos y cómo elegirlo',
    metaTitle: 'Seguro de viaje para visado Schengen: la regla de 30.000 € | PrideFly',
    description: 'Qué seguro de viaje exige el visado Schengen: al menos 30.000 € de cobertura médica, válido en todos los países Schengen, durante toda la estancia y con repatriación. Qué comprueban los consulados y cómo comparar.',
    intro: 'Si necesitas visado para visitar el espacio Schengen, el seguro de viaje con asistencia médica no es opcional: es uno de los documentos que el consulado comprueba antes de concederte el visado. Las normas están en el derecho de la UE y son las mismas en los 29 países Schengen. Esta guía explica qué debe incluir la póliza, qué miran los consulados y cómo evitar una denegación por un detalle.',
    answer: {
        h: 'La respuesta corta',
        p: '**Para un visado Schengen necesitas un seguro de viaje con asistencia médica de al menos 30.000 €, válido en todos los países Schengen y durante toda tu estancia.** Debe cubrir la asistencia médica urgente, el tratamiento hospitalario de urgencia y la repatriación por motivos médicos o por fallecimiento. En principio, se contrata en tu país de residencia. Pide a la aseguradora un certificado que recoja estos puntos, porque es lo que lee el consulado.'
    },
    midCta: {
        after: 1,
        title: 'Compara seguros que cumplen las normas Schengen',
        text: 'Compara ofertas una al lado de otra en el comparador de HelloSafe. Antes de contratar, comprueba que el certificado indica 30.000 € o más, todos los países Schengen, tus fechas exactas y la repatriación.'
    },
    blocks: [
        { h: 'Qué exige el Código de visados de la UE', p: [
            'Las normas están en el artículo 15 del Código de visados de la UE (Reglamento 810/2009). Quien solicita un visado de corta duración debe demostrar que tiene un seguro médico de viaje adecuado y válido que cubra:'
        ], list: [
            'la repatriación por motivos médicos, la asistencia médica urgente, el tratamiento hospitalario de urgencia y el fallecimiento;',
            'un mínimo de **30.000 €**;',
            '**todo el territorio** de los países Schengen (o, al menos, los países que cubre un visado de validez territorial limitada);',
            'el **periodo completo** de la estancia o el tránsito previstos.'
        ] },
        { h: 'Visados de una entrada y de entradas múltiples', p: [
            'En un visado de una o dos entradas, el seguro debe cubrir la estancia o estancias que solicitas. En un visado de entradas múltiples, debe cubrir la primera visita prevista, y en el formulario firmas una declaración de que sabes que necesitarás seguro para los viajes siguientes. Cuenta con contratar una nueva cobertura para cada estancia posterior.'
        ] },
        { h: 'Qué comprueban los consulados', list: [
            'Que el importe es de al menos 30.000 € y que incluye asistencia urgente, hospitalización y repatriación.',
            'Que la cobertura es válida en todos los países Schengen, no solo en el país donde presentas la solicitud.',
            'Que las fechas coinciden con tu itinerario, incluidos los días de viaje.',
            'Que tu nombre coincide exactamente con el del pasaporte.',
            'Que las reclamaciones se podrían cobrar en un país Schengen. Los consulados lo valoran, así que una póliza de una aseguradora que opera en la UE es la opción más sencilla.'
        ], p: [
            'En principio, el seguro se contrata en tu país de residencia; si no es posible, puedes contratarlo en otro país. Otra persona, por ejemplo tu pareja o un amigo al que visitas, puede contratarlo a tu nombre, con las mismas condiciones. Algunos consulados y centros de visados tienen además sus propias listas de documentos: revisa la que corresponde a tu solicitud.'
        ] },
        { h: 'Quién necesita este seguro', p: [
            'El requisito se aplica a quienes necesitan visado Schengen para una estancia corta (hasta 90 días en cualquier periodo de 180 días). Los nacionales de países exentos de visado, como México, Argentina, Colombia o Estados Unidos, no tienen que presentar un seguro de viaje para entrar, aunque sigue siendo muy recomendable. La UE publica la [lista de países cuyos nacionales necesitan visado](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en) (en inglés). Si vives en un país Schengen con permiso de residencia, normalmente no necesitas visado para viajes cortos dentro del espacio Schengen.'
        ] },
        { h: 'Parejas y familia elegida', p: [
            'Si eres cónyuge o pareja de fuera de la UE de un ciudadano de la UE que vive en otro país de la UE o viaja a él, las normas de libre circulación pueden darte derecho a un visado gratuito y a un procedimiento acelerado. Según la sentencia Coman del Tribunal de Justicia de la UE (2018), un cónyuge del mismo sexo cuenta como "cónyuge" para estos derechos de libre circulación, incluso en países que no permiten el matrimonio entre personas del mismo sexo. Las parejas registradas están incluidas cuando el país de destino equipara la pareja registrada al matrimonio; las parejas estables pueden pedir facilidades, pero no son automáticas. Pregunta al consulado qué documentos te pedirá. Consulta también [parejas, familia elegida y documentos](guide:couples).'
        ] },
        { h: 'Más allá del mínimo', p: [
            'Los 30.000 € son un mínimo legal, no una recomendación. Una hospitalización con repatriación puede costar más, así que merece la pena valorar un capital médico más alto. El mínimo tampoco dice nada de cancelación, equipaje o responsabilidad civil: si has pagado vuelos y alojamiento por adelantado, mira si también quieres esas coberturas. Algunas pólizas devuelven la prima si te deniegan el visado: lee las condiciones.'
        ] },
        { h: 'Enfermedades preexistentes, PrEP y VIH', p: [
            'Declara tus enfermedades y la medicación habitual cuando la aseguradora te pregunte, incluido el tratamiento del VIH o la PrEP. Si no, te pueden rechazar un siniestro relacionado. Nuestra guía de [seguro de viaje con VIH](guide:medical) explica qué declarar y enlaza a una base de datos con las normas de entrada relacionadas con el VIH en cada país.'
        ] },
        { h: 'Lista de comprobación antes de solicitar', list: [
            'Cobertura de 30.000 € o más para asistencia urgente, hospitalización y repatriación (también por fallecimiento).',
            'Validez en todos los países Schengen, todos los días de la estancia, incluidos los días de viaje.',
            'Tu nombre exactamente como en el pasaporte.',
            'Un certificado o documento de la póliza que puedas imprimir o subir con la solicitud.',
            'La franquicia y el teléfono de asistencia 24 horas de la aseguradora.'
        ] }
    ],
    faq: {
        title: 'Preguntas frecuentes',
        items: [
            { q: '¿Cuánta cobertura necesito en el seguro de viaje para el visado Schengen?', a: 'Al menos 30.000 € para asistencia médica urgente, tratamiento hospitalario de urgencia y repatriación por motivos médicos o por fallecimiento, válida en todos los países Schengen durante toda la estancia. Lo establece el artículo 15 del Código de visados de la UE.' },
            { q: '¿Puedo contratar el seguro para el visado Schengen por internet?', a: 'Sí, siempre que la póliza cumpla las condiciones y puedas presentar el certificado al consulado. En principio, el seguro se contrata en tu país de residencia, y los consulados comprueban que las reclamaciones se podrían cobrar en un país Schengen.' },
            { q: '¿El seguro tiene que cubrir todos los países Schengen?', a: 'Sí. Debe ser válido en todo el espacio Schengen, no solo en el país donde presentas la solicitud, salvo que tu visado tenga validez territorial limitada; en ese caso debe cubrir al menos los países afectados.' },
            { q: '¿Necesito seguro de viaje para un visado Schengen de entradas múltiples?', a: 'Debes presentar un seguro para tu primera visita prevista y firmar una declaración de que sabes que necesitarás seguro para las estancias siguientes. Contrata una nueva cobertura para cada viaje posterior.' },
            { q: '¿Mi pareja que vive en España puede contratarme el seguro?', a: 'Sí. Las normas de la UE permiten que otra persona contrate el seguro a nombre de quien solicita el visado, con las mismas condiciones. Comprueba que tu nombre y las fechas son correctos en el certificado.' },
            { q: '¿Los mexicanos, argentinos o colombianos necesitan seguro para entrar en el espacio Schengen?', a: 'No como requisito de entrada, porque no necesitan visado Schengen para estancias cortas. Aun así, el seguro de viaje es muy recomendable. Los viajeros exentos de visado necesitarán una autorización ETIAS cuando ese sistema empiece a funcionar; consulta su situación en la web oficial de la UE.' }
        ]
    },
    sources: {
        title: 'Fuentes',
        items: [
            { t: 'Código de visados de la UE, Reglamento (CE) n.º 810/2009, artículo 15 (texto consolidado)', u: 'https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:02009R0810-20200202' },
            { t: 'Comisión Europea: solicitar un visado Schengen', u: 'https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en', n: 'en inglés' },
            { t: 'Tu Europa: documentos de viaje para familiares de fuera de la UE', u: 'https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-family/index_es.htm' },
            { t: 'Tribunal de Justicia de la UE: sentencia Coman, comunicado de prensa 80/18', u: 'https://curia.europa.eu/jcms/upload/docs/application/pdf/2018-06/cp180080es.pdf', n: '5 de junio de 2018' }
        ],
        note: 'Esta página explica las normas generales de la UE. Los consulados y centros de visados pueden pedir documentos adicionales; revisa siempre la lista de tu solicitud.'
    },
    reviewed: 'Revisado el 10 de diciembre de 2026.',
    modified: '2026-12-10',
    related: ['visas', 'couples', 'medical']
};
export default g;
