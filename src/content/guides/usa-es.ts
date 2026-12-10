import type { Guide } from '../types';

// Página de intención de compra: seguro de viaje a Estados Unidos. Revisado el 2026-12-10.
const g: Guide = {
    title: 'Seguro de viaje a Estados Unidos: gastos médicos, coberturas y ESTA',
    metaTitle: 'Seguro de viaje a Estados Unidos: qué cobertura necesitas | PrideFly',
    description: 'Por qué la cobertura médica es lo más importante en un viaje a EE. UU., cómo elegir los capitales, las reglas del ESTA y de la mención del sexo, y cómo declarar PrEP, VIH y otras enfermedades.',
    intro: 'Estados Unidos es uno de los lugares más caros del mundo para necesitar un médico. La Tarjeta Sanitaria Europea no sirve allí, los hospitales pueden pedirte el pago o un depósito y no hay ningún sistema público para visitantes. En un viaje a EE. UU., la parte médica del seguro de viaje es la que más importa.',
    answer: {
        h: 'La respuesta corta',
        p: '**Para Estados Unidos, elige un seguro con un capital de gastos médicos alto, repatriación y una línea de asistencia 24 horas capaz de tratar con hospitales estadounidenses.** No hay un mínimo legal para visitantes, pero el Gobierno británico advierte de que el tratamiento es caro y de que algunos hospitales piden un depósito a quienes no residen en EE. UU. Declara las enfermedades preexistentes y la medicación habitual, incluidas la PrEP y el tratamiento del VIH. El ESTA o el visado te permiten viajar, pero no incluyen ningún seguro.'
    },
    midCta: {
        after: 1,
        title: 'Compara seguros de viaje a Estados Unidos',
        text: 'Compara capitales médicos, repatriación, franquicia y cobertura de cancelación uno al lado de otro en el comparador de HelloSafe antes de reservar.'
    },
    blocks: [
        { h: 'Por qué la cobertura médica importa tanto en EE. UU.', p: [
            'Según el Ministerio de Asuntos Exteriores británico, el tratamiento médico en EE. UU. es caro, no hay acuerdos especiales para visitantes y algunos hospitales piden a quienes no residen en el país un depósito al ingresar. Recomienda enviar cualquier petición de pago primero a tu aseguradora de viaje. El Ministerio de Asuntos Exteriores alemán dice que los tratamientos son caros y se pagan por adelantado o en el momento, y recomienda un seguro que incluya evacuación médica.',
            'Las distancias también pueden ser grandes: en zonas rurales o parques nacionales el hospital más cercano puede estar lejos, por eso el transporte sanitario y la repatriación importan.'
        ] },
        { h: 'Qué coberturas buscar', list: [
            '**Gastos médicos:** no hay un mínimo oficial. Elige el capital más alto que puedas y compara las pólizas primero por este punto.',
            '**Repatriación y transporte sanitario:** comprueba que están incluidos y sin un límite bajo.',
            '**Pago directo:** algunas aseguradoras pagan directamente al hospital, para que no adelantes el dinero. Pregunta cómo funciona en EE. UU.',
            '**Franquicia:** mira cuánto pagas por siniestro. Consulta [la franquicia explicada](guide:excess).',
            '**Cancelación:** si has pagado vuelos, hoteles o entradas por adelantado, ajusta el capital de cancelación a lo que perderías.',
            '**Responsabilidad civil:** útil en un país donde las reclamaciones judiciales pueden salir caras.'
        ] },
        { h: 'ESTA o visado: lo que debes saber', p: [
            'Los ciudadanos de los países del Programa de Exención de Visados, como España, necesitan un ESTA aprobado antes de viajar; los demás necesitan visado. Solicítalo en la [web oficial del ESTA](https://esta.cbp.dhs.gov/) y no en webs intermediarias que cobran comisiones. La tasa del ESTA es de 40 dólares desde el 30 de septiembre de 2025, según la Embajada de EE. UU. en Londres. Un ESTA o un visado válido no garantiza la entrada: decide el agente de frontera.',
            'Ni el ESTA ni el visado de turista exigen seguro de viaje. Precisamente por eso es fácil olvidarlo, y el coste de una hospitalización correría de tu cuenta.'
        ] },
        { h: 'Mención del sexo y documentos', p: [
            'El Ministerio de Asuntos Exteriores alemán indica que las solicitudes de ESTA y de visado para EE. UU. deben indicar el sexo asignado al nacer, "masculino" o "femenino", también para personas cuyo pasaporte lleva una "X" o cuya mención actual es distinta de la de nacimiento; en esos casos aconseja llevar el certificado de nacimiento. El Gobierno británico recomienda a quien tenga en el pasaporte un sexo distinto del registrado al nacer que contacte con la Embajada de EE. UU. Comprueba las normas vigentes para tu nacionalidad antes de solicitarlo. La póliza debe llevar tu nombre exactamente como en el pasaporte. Consulta [visados y requisitos de entrada](guide:visas).'
        ] },
        { h: 'PrEP, VIH y otra medicación', p: [
            'EE. UU. levantó en 2010 la prohibición de entrada a personas con VIH, y el VIH ya no es motivo para negar la entrada a visitantes. Declara el VIH, la PrEP y otras enfermedades o medicamentos cuando la aseguradora te pregunte, para que las urgencias relacionadas queden cubiertas. Lleva los medicamentos en su envase original con un informe médico. Algunos medicamentos con receta no se pueden introducir en EE. UU., y una receta de tu país puede no ser aceptada en las farmacias estadounidenses, así que lleva suficiente para todo el viaje. Consulta [seguro de viaje con VIH](guide:medical).'
        ] },
        { h: 'Viajar por EE. UU. como persona LGBTQ+', p: [
            'El Gobierno británico señala que la actitud hacia las personas LGBT+ varía mucho de una zona a otra de EE. UU. y aconseja consultar las leyes estatales y locales de los lugares que vas a visitar. Ciudades como Nueva York y Miami tienen comunidades LGBTQ+ grandes y visibles. Consulta [seguridad en el viaje para personas LGBTQ+](guide:safety) y nuestras páginas de [Nueva York](dest:new-york) y [Miami](dest:miami).'
        ] },
        { h: 'Lista de comprobación antes de volar', list: [
            'Capital médico alto, repatriación y transporte sanitario.',
            'Enfermedades preexistentes y medicación declaradas, incluida la PrEP o el tratamiento del VIH.',
            'Cobertura de cancelación ajustada a lo que has pagado por adelantado.',
            'ESTA o visado aprobado en la web oficial, con tu nombre exactamente como en el pasaporte.',
            'El teléfono de asistencia 24 horas de la aseguradora guardado en el móvil y en papel.'
        ] }
    ],
    faq: {
        title: 'Preguntas frecuentes',
        items: [
            { q: '¿Es obligatorio el seguro de viaje para entrar en Estados Unidos?', a: 'No es un requisito del ESTA ni del visado de turista, pero el tratamiento médico en EE. UU. es caro y los visitantes no tienen cobertura pública, así que un seguro de viaje con buena cobertura médica es muy recomendable.' },
            { q: '¿Qué capital de gastos médicos necesito para EE. UU.?', a: 'No hay un mínimo oficial. Como el tratamiento es caro y los hospitales pueden pedir un depósito, elige el capital médico más alto que puedas, con repatriación y transporte sanitario incluidos, y revisa la franquicia.' },
            { q: '¿Sirve la Tarjeta Sanitaria Europea en Estados Unidos?', a: 'No. La Tarjeta Sanitaria Europea solo sirve en los países de la UE, Islandia, Liechtenstein, Noruega y Suiza. En EE. UU. necesitas un seguro de viaje privado.' },
            { q: '¿El ESTA incluye seguro de viaje?', a: 'No. El ESTA es solo una autorización de viaje del Programa de Exención de Visados y no incluye ningún tipo de seguro.' },
            { q: '¿Puedo llevar PrEP o medicación para el VIH a Estados Unidos?', a: 'Sí. Llévala en su envase original, con un informe médico y cantidad suficiente para todo el viaje, porque una receta de tu país puede no ser aceptada en las farmacias estadounidenses. EE. UU. no tiene prohibición de entrada por VIH desde 2010.' },
            { q: '¿El seguro cubre una enfermedad preexistente en Estados Unidos?', a: 'Solo si la declaras y la aseguradora la acepta. Las enfermedades no declaradas son un motivo frecuente de rechazo de siniestros, y las facturas en EE. UU. pueden ser muy altas.' }
        ]
    },
    sources: {
        title: 'Fuentes',
        items: [
            { t: 'Gobierno del Reino Unido (FCDO): consejos de viaje a EE. UU., salud', u: 'https://www.gov.uk/foreign-travel-advice/usa/health', n: 'en inglés' },
            { t: 'Gobierno del Reino Unido (FCDO): EE. UU., requisitos de entrada', u: 'https://www.gov.uk/foreign-travel-advice/usa/entry-requirements', n: 'en inglés' },
            { t: 'Gobierno del Reino Unido (FCDO): EE. UU., seguridad (LGBT+)', u: 'https://www.gov.uk/foreign-travel-advice/usa/safety-and-security', n: 'en inglés' },
            { t: 'Ministerio de Asuntos Exteriores alemán: consejos de viaje a EE. UU.', u: 'https://www.auswaertiges-amt.de/de/service/laender/usa-node/usavereinigtestaatensicherheit-201382', n: 'en alemán, versión del 10 de diciembre de 2026' },
            { t: 'Embajada de EE. UU. en Londres: ESTA y cambio de tasa', u: 'https://uk.usembassy.gov/cbps-electronic-system-for-travel-authorization-esta/', n: 'en inglés' },
            { t: 'Oficina de Aduanas y Protección Fronteriza de EE. UU.: web oficial del ESTA', u: 'https://esta.cbp.dhs.gov/' },
            { t: 'CDC Yellow Book 2026: viajeros con VIH', u: 'https://www.ncbi.nlm.nih.gov/books/NBK620942/', n: 'en inglés' }
        ],
        note: 'Las normas de entrada pueden cambiar sin previo aviso. Consulta las webs oficiales para tu nacionalidad poco antes de viajar.'
    },
    reviewed: 'Revisado el 10 de diciembre de 2026.',
    modified: '2026-12-10',
    related: ['medical', 'visas', 'safety']
};
export default g;
