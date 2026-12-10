import type { Guide } from '../types';

// Guía "Seguro de viaje con VIH" (clave `medical`, URL conservada: /es/guias/asistencia-medica-y-medicacion). Revisada el 2026-12-10.
const medical: Guide = {
    title: 'Seguro de viaje con VIH: qué declarar, coberturas y medicación',
    metaTitle: 'Seguro de viaje con VIH: declarar, coberturas y medicación | PrideFly',
    description: '¿Puedes contratar un seguro de viaje con VIH? Normalmente sí. Qué declarar, qué cubre, cómo llevar la medicación y la PrEP y países con normas de entrada por VIH.',
    intro: 'Vivir con VIH no te impide viajar ni contratar un seguro de viaje. La mayoría de las personas con VIH puede obtener cobertura, y muchas pólizas pagan los siniestros relacionados con el VIH, sobre todo si tu tratamiento está estable. Lo importante es declarar el VIH cuando la aseguradora lo pregunte, leer las exclusiones y la franquicia, y planificar la medicación. Esta guía es información para planificar el viaje, no es consejo médico ni jurídico: para tu salud, habla con tu consulta de VIH o con tu médico.',
    answer: {
        h: 'La respuesta corta',
        p: '**Sí, normalmente puedes contratar un seguro de viaje con VIH.** El VIH suele tratarse como una enfermedad preexistente, así que debes declararlo siempre que la aseguradora pregunte por tu salud. La cobertura y el precio dependen de la aseguradora y de tu situación: quien tiene el tratamiento estable suele pagar solo un pequeño recargo, mientras que una situación inestable puede costar más o ser más difícil de asegurar. Compara ofertas, lee las preguntas médicas y las exclusiones, y revisa la franquicia antes de comprar.'
    },
    midCta: {
        after: 2,
        title: '¿Listo para comparar seguros de viaje?',
        text: 'Responde con sinceridad a las preguntas médicas y compara ofertas lado a lado en el comparador de HelloSafe. En cada oferta, revisa las exclusiones y la franquicia.'
    },
    blocks: [
        { h: '¿Hay que declarar el VIH a la aseguradora?', p: [
            'En la mayoría de los casos, sí. El VIH suele tratarse como una enfermedad preexistente, así que cuando la aseguradora pregunte por tu historial médico debes incluirlo. Si te lo preguntan y lo omites, la aseguradora puede rechazar un siniestro relacionado con el VIH y puede anular la póliza. Si eliges una póliza que excluye las enfermedades preexistentes, también puedes tener problemas para que te reembolsen una enfermedad que no tiene nada que ver con el VIH.',
            'Lo que declaras son datos de salud, que la normativa de protección de datos trata como datos personales sensibles. La aseguradora los usa para decidir si ofrece cobertura y a qué precio. Algunas aseguradoras no piden declarar el VIH si cumples ciertas condiciones, como un tratamiento estable y una carga viral indetectable. Esas reglas son propias de cada aseguradora, así que lee las condiciones en lugar de darlo por hecho.'
        ] },
        { h: 'Qué puede preguntarte la aseguradora', p: [
            'Ten las respuestas a mano antes de pedir un presupuesto. Según la organización aidsmap, quien tiene el tratamiento estable, la carga viral indetectable y más de 350 CD4 suele conseguir cobertura con solo un pequeño coste adicional. Si tu situación es menos estable, por ejemplo si esperas resultados de pruebas o estuviste ingresado hace poco, la cobertura puede costar más o ser más difícil de encontrar.'
        ], list: [
            'Si has empezado o cambiado el tratamiento del VIH hace poco (por ejemplo, en los últimos tres meses) o si piensas cambiarlo.',
            'Tus últimos valores de CD4 y de carga viral, si los conoces.',
            'Si te recomendaron empezar el tratamiento y decidiste no hacerlo.',
            'Otras enfermedades y toda la medicación que tomas, incluidos los medicamentos para prevenir la infección, como la PrEP.'
        ] },
        { h: 'Qué suele cubrir un seguro de viaje y qué puede no cubrir', p: [
            'Una buena póliza suele cubrir los gastos médicos urgentes en el extranjero, el transporte sanitario y la repatriación, la cancelación o interrupción del viaje por motivos cubiertos y el equipaje perdido o robado, que puede incluir tu medicación. Lo que puede quedar fuera:'
        ], list: [
            'Enfermedades preexistentes no declaradas, o que la póliza excluye por completo. Los seguros de viaje incluidos con una cuenta bancaria o una tarjeta de crédito suelen excluirlas.',
            'Atención rutinaria o programada. El seguro de viaje es para emergencias imprevistas, así que normalmente no paga tus consultas habituales, las pruebas ni el coste de tu medicación de siempre.',
            'Costes por encima de los límites y la franquicia que acordaste pagar tú.',
            'Lo que figure en las exclusiones generales, como viajar contra las recomendaciones oficiales. Lee la lista.'
        ] },
        { h: 'Límites y franquicia que comparar', p: [
            'Compara el límite de gastos médicos (elige un límite alto para Estados Unidos y otros destinos caros), si la repatriación está incluida y la franquicia de cada cobertura. Las pólizas que aceptan enfermedades existentes pueden costar más o tener una franquicia más alta, así que la oferta más barata no siempre es la mejor. Mira [la franquicia explicada](guide:excess) y [cómo comparar seguros de viaje](guide:compare).'
        ] },
        { h: 'Llevar la medicación del VIH y la PrEP', list: [
            'Lleva medicación suficiente para todo el viaje y unos días extra por si hay retrasos. En algunos lugares es difícil conseguir tus medicamentos una vez allí.',
            'Llévala en el equipaje de mano, en su envase original con etiqueta. Hay quien reparte la medicación entre dos maletas, por si una se pierde.',
            'Lleva un informe de tu médico o de tu consulta, en papel con membrete, con el nombre de cada medicamento, la dosis y la frecuencia, y tu nombre y fecha de nacimiento. El informe no tiene por qué mencionar el VIH.',
            'Comprueba las normas de cada país que visitarás o donde harás escala. Muchos limitan la cantidad de medicamentos con receta que puedes llevar, a menudo a unos tres meses de tratamiento.',
            'Pregunta pronto a tu consulta por el cambio de huso horario y si hay alguna alternativa para el viaje.'
        ], p: [
            'PrEP: aidsmap no conoce ningún país que prohíba viajar con PrEP. Pero en países con restricciones relacionadas con el VIH, los agentes pueden confundir la PrEP con un tratamiento del VIH, y un informe del médico que explique que es para prevención puede ayudar.'
        ] },
        { h: 'Países con normas de entrada, estancia o residencia relacionadas con el VIH', p: [
            'La mayoría de los países no tiene normas sobre el VIH para turistas, y muchos las han eliminado: Estados Unidos levantó su prohibición de entrada en 2010 y China también la retiró. Pero no todos lo han hecho. En julio de 2026, la HIV Justice Network informó de que 49 países y territorios siguen aplicando alguna restricción relacionada con el VIH a la entrada, la estancia o la residencia: 33 con restricciones parciales (por ejemplo, una prueba o declaración de VIH al solicitar un visado de trabajo, de estudios o de residencia) y 16 con restricciones graves (por ejemplo, prohibición de entrada, pruebas obligatorias o deportación). El Yellow Book 2026 de los CDC de EE. UU. también indica que unos 50 países siguen exigiendo pruebas o restringiendo la entrada, la estancia o la residencia según el estado serológico.',
            'Las estancias turísticas cortas suelen verse menos afectadas que el trabajo, los estudios o las estancias largas, pero las normas pueden ser poco claras, cambiar y aplicarse de forma desigual. En un comunicado de 2025, la HIV Justice Network incluyó a Bután, Brunéi, Egipto, Irán, Kuwait, Malasia, Rusia y los Emiratos Árabes Unidos entre los países con medidas graves, y a Australia, Canadá, Kazajistán, Filipinas, Arabia Saudí y Singapur entre los que tienen restricciones parciales. Estas normas no tienen en cuenta una carga viral indetectable.',
            'Antes de reservar, consulta tu destino, y los países donde hagas escala, en la base de datos [Positive Destinations](https://www.positivedestinations.info/countries-database/) (antes hivtravel.org). Si tienes dudas, pregunta a la embajada o al consulado: puedes hacerlo sin dar tu nombre ni tu estado serológico. En los países donde el VIH puede llevar a la deportación, el acceso a la atención médica también puede ser más difícil o causar problemas legales, y algunos países tienen leyes que penalizan la no revelación, la exposición o la transmisión del VIH. Consulta también [visados y requisitos de entrada](guide:visas) y [seguridad en viaje para personas LGBTQ+](guide:safety).'
        ] },
        { h: 'Tarjeta Sanitaria Europea y seguro de viaje', p: [
            'La Tarjeta Sanitaria Europea da acceso a la asistencia sanitaria pública médicamente necesaria, también para enfermedades preexistentes, en las mismas condiciones que los residentes del país. No cubre la repatriación, las clínicas privadas ni los gastos del viaje, así que complementa el seguro de viaje y no lo sustituye.'
        ] },
        { h: 'Lista de comprobación antes de salir', list: [
            'Declara el VIH y toda tu medicación cuando la aseguradora lo pregunte, y guarda una copia de tus respuestas y de los documentos de la póliza.',
            'Revisa el límite médico, la repatriación, la franquicia y las exclusiones.',
            'Lleva la medicación en el equipaje de mano, con un informe del médico.',
            'Comprueba las normas sobre el VIH de cada país, incluidos los de escala.',
            'Guarda el teléfono de asistencia 24 horas de la aseguradora y la dirección de una clínica o farmacia en el destino.',
            'En viajes de larga distancia, habla con tu consulta de VIH con tiempo, seis semanas o más, sobre vacunas y medicación.'
        ] }
    ],
    faq: {
        title: 'Preguntas frecuentes',
        items: [
            { q: '¿Puedo contratar un seguro de viaje si tengo VIH?', a: 'Sí, en la mayoría de los casos. Muchas aseguradoras cubren a personas con VIH, sobre todo si el tratamiento está estable. Algunas cobran un recargo y algunas pólizas generales excluyen por completo las enfermedades preexistentes, así que compara ofertas y lee cómo trata cada una las enfermedades existentes.' },
            { q: '¿Tengo que decirle a la aseguradora que tengo VIH?', a: 'Normalmente sí, cuando te preguntan por tus enfermedades. Omitirlo puede llevar al rechazo de un siniestro o a la anulación de la póliza. Algunas aseguradoras no exigen declarar el VIH en determinadas circunstancias; lee las condiciones de cada póliza.' },
            { q: '¿El VIH encarece el seguro de viaje?', a: 'Puede, pero no siempre. Quien tiene el tratamiento estable suele pagar solo un pequeño recargo, mientras que una situación inestable u otras enfermedades pueden añadir más. Compara varias ofertas y mira la franquicia además del precio.' },
            { q: '¿Tengo que declarar la PrEP?', a: 'Indica toda la medicación que tomas cuando la aseguradora lo pregunte, incluidos los medicamentos para reducir el riesgo de infección, como la PrEP. La PrEP es un medicamento de prevención, no un diagnóstico; cómo la trata la aseguradora depende de sus preguntas, así que léelas y consulta si algo no está claro.' },
            { q: '¿Puedo llevar la medicación del VIH y la PrEP en el equipaje de mano?', a: 'Sí, y es la forma recomendada: en su envase original, con un informe del médico que no tiene por qué mencionar el VIH. Comprueba los límites de cantidad y las normas de cada país donde entres o hagas escala.' },
            { q: '¿Qué países restringen la entrada de personas con VIH?', a: 'Según la HIV Justice Network (julio de 2026), 49 países y territorios siguen aplicando restricciones relacionadas con el VIH a la entrada, la estancia o la residencia, sobre todo para trabajar, estudiar o quedarse mucho tiempo. Consulta tu destino en la base de datos [Positive Destinations](https://www.positivedestinations.info/countries-database/) antes de reservar.' },
            { q: '¿El seguro de viaje cubre el tratamiento del VIH en el extranjero?', a: 'Suele cubrir emergencias imprevistas, incluidas las relacionadas con el VIH, si lo declaraste y la póliza no lo excluye. Normalmente no paga consultas rutinarias ni tu medicación habitual. Revisa los límites médicos y las exclusiones.' }
        ]
    },
    sources: {
        title: 'Fuentes',
        items: [
            { t: 'aidsmap: Travel insurance for people with HIV', u: 'https://www.aidsmap.com/about-hiv/travel-insurance-people-hiv', n: 'revisado el 5 de febrero de 2026, en inglés' },
            { t: 'aidsmap: Travelling with HIV medication', u: 'https://aidsmap.com/about-hiv/social-legal-issues/travelling-with-hiv-medication/', n: 'en inglés' },
            { t: 'aidsmap: Travel restrictions for people with HIV', u: 'https://aidsmap.com/about-hiv/social-legal-issues/travel-restrictions-for-people-with-hiv/', n: 'octubre de 2023, en inglés' },
            { t: 'HIV Justice Network: Positive Destinations, base de datos por país', u: 'https://www.positivedestinations.info/countries-database/', n: 'en inglés' },
            { t: 'HIV Justice Network: nuevo análisis de las restricciones de viaje por VIH', u: 'https://www.hivjustice.net/news/new-analysis-finds-hiv-travel-restrictions-are-shifting-from-border-bans-to-hidden-migration-barriers-as-global-progress-stalls/', n: '30 de julio de 2026, en inglés' },
            { t: 'HIV Justice Network: estudio global sobre restricciones de viaje', u: 'https://www.hivjustice.net/news/global-study-reveals-50-countries-still-enforce-hiv-related-travel-restrictions/', n: 'comunicado de 2025, en inglés' },
            { t: 'CDC Yellow Book 2026: Travelers with HIV', u: 'https://www.ncbi.nlm.nih.gov/books/NBK620942/', n: 'en inglés' },
            { t: 'ONUSIDA y PNUD: Still not welcome, HIV-related travel restrictions', u: 'https://www.unaids.org/sites/default/files/infographic_hiv-related-travel-restrictions_en.pdf', n: 'datos de 2019, superados por las cifras anteriores; en inglés' }
        ],
        note: 'Las fuentes están en inglés. Los ejemplos de prácticas de las aseguradoras proceden sobre todo del mercado británico: las pólizas, los precios y las normas varían según el país y la aseguradora, y las normas de viaje cambian. Consulta la versión actual antes de viajar.'
    },
    reviewed: 'Revisado el 10 de diciembre de 2026. Las cifras y las normas tienen fecha y pueden cambiar.',
    modified: '2026-12-10'
};
export default medical;
