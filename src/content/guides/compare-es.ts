import type { Guide } from '../types';

// Cómo comparar, con lista LGBTQ+. URL mantenida: /es/guias/como-comparar-seguros-de-viaje. Revisado el 2026-12-10.
const g: Guide = {
    title: 'Cómo comparar seguros de viaje: lista paso a paso para viajeros LGBTQ+',
    metaTitle: 'Cómo comparar seguros de viaje: lista LGBTQ+ para parejas y viajes en solitario | PrideFly',
    description: 'Compara seguros de viaje paso a paso: límites médicos, repatriación, cancelación y franquicia, más una lista LGBTQ+ sobre la definición de pareja, VIH y PrEP, cuidados de afirmación de género, países de riesgo y asistencia discreta.',
    intro: 'Comparar seguros de viaje solo por el precio es el error más común. Dos pólizas pueden costar lo mismo y dejarte facturas muy distintas cuando algo sale mal. Los viajeros LGBTQ+ tienen algunas preguntas más: quién cuenta como pareja o familia, cómo se trata el VIH o la PrEP, qué pasa con los cuidados de afirmación de género y si la cobertura se mantiene en países donde ser LGBTQ+ conlleva riesgos legales. Usa esta lista con cualquier aseguradora.',
    answer: {
        h: 'La respuesta corta',
        p: '**Compara primero las coberturas y después el precio.** Revisa el límite de gastos médicos y la repatriación, la franquicia de cada cobertura, los motivos de cancelación y quién cuenta como pareja o familia. Después haz las comprobaciones LGBTQ+: si debes declarar el VIH u otras enfermedades, cómo se tratan los tratamientos de afirmación de género, si la póliza sigue siendo válida donde las autoridades desaconsejan viajar y cómo gestiona la línea de asistencia una emergencia delicada. Si una cláusula no está clara, pregunta a la aseguradora por escrito antes de contratar.'
    },
    midCta: {
        after: 3,
        title: 'Pon las pólizas una al lado de otra',
        text: 'Usa el comparador de HelloSafe para ver los límites médicos, la cancelación y la franquicia, y después revisa los puntos LGBTQ+ de abajo en la documentación de cada póliza.'
    },
    blocks: [
        { h: '1. Empieza por el viaje, no por el precio', p: ['Apunta adónde vas, cuánto tiempo, con quién viajas y cuánto pagas por adelantado (vuelos, alojamiento, entradas de Pride o festivales). Estas cuatro respuestas deciden qué coberturas importan más.'] },
        { h: '2. Gastos médicos y repatriación', p: ['Es la cobertura más importante. Revisa el límite de gastos médicos en el extranjero y que la repatriación o el transporte sanitario estén incluidos. Para Estados Unidos, Canadá o destinos de largo radio, elige límites altos: consulta [seguro de viaje para EE. UU.](guide:usa). Para solicitar un visado Schengen, la póliza debe cubrir al menos 30 000 €: consulta [seguro para el visado Schengen](guide:schengen).'] },
        { h: '3. La franquicia de cada cobertura', p: ['La franquicia es lo que pagas tú en cada reclamación. Puede ser distinta en gastos médicos, equipaje y cancelación y, en las pólizas conjuntas, puede aplicarse por persona. Compárala con el mismo cuidado que el precio. Consulta [la franquicia del seguro de viaje explicada](guide:excess).'] },
        { h: '4. Cancelación: motivos cubiertos y límites', p: ['La cancelación solo paga por los motivos que figuran en la póliza (por ejemplo, una enfermedad grave). Revisa la lista, el importe máximo, si cubre la enfermedad de tu pareja o de un familiar y cómo los define la póliza. Más en [cancelaciones y retrasos](guide:cancellation).'] },
        { h: '5. Definición de pareja y de familia', p: ['Si viajas en pareja, con amigos o con familia elegida, revisa cómo define la póliza "pareja", "familia" y "compañero de viaje". Muchas pólizas para parejas no exigen matrimonio, pero sí vivir en el mismo domicilio; las parejas del mismo sexo deben recibir el mismo trato que las demás. La familia elegida casi nunca aparece, y eso importa en la cancelación si alguien cercano enferma. Consulta [seguro de viaje para parejas y familia elegida](guide:couples).'] },
        { h: '6. Enfermedades preexistentes: VIH, PrEP y medicación', p: ['La mayoría de pólizas te piden declarar las enfermedades preexistentes, y una enfermedad no declarada puede llevar a que rechacen una reclamación. Comprueba si hay que declarar el VIH y cómo se valora, y si la póliza cubre la reposición de medicación perdida. La PrEP es una medicación preventiva y no un diagnóstico, pero lee con atención las preguntas médicas y responde con sinceridad. Nuestra guía sobre [seguro de viaje con VIH y PrEP](guide:medical) explica los detalles.'] },
        { h: '7. Cuidados de afirmación de género', p: ['El seguro de viaje cubre urgencias médicas imprevistas, no tratamientos programados. Una cirugía o un tratamiento para el que viajas suele estar excluido, y las complicaciones de un tratamiento electivo reciente también pueden estarlo. Si eres una persona trans o no binaria, revisa cómo trata la póliza la terapia hormonal en curso, las complicaciones tras una cirugía reciente y la reposición de hormonas perdidas, y pregunta a la aseguradora por escrito cuando la redacción no esté clara. Asegúrate de que el nombre de la póliza coincide con el del pasaporte.'] },
        { h: '8. Países con riesgo legal para las personas LGBTQ+', p: ['Muchas pólizas excluyen los viajes a países o regiones a los que tu gobierno desaconseja viajar o desaconseja los viajes no esenciales. Compruébalo antes de reservar y otra vez antes de salir, porque las recomendaciones pueden cambiar. Revisa también cómo trata la póliza los incidentes relacionados con actos ilegales en el lugar, lo que en algunos países puede incluir las relaciones entre personas del mismo sexo. Lee [viajar con seguridad a países de riesgo](guide:safety).'] },
        { h: '9. Asistencia discreta y que entienda la realidad LGBTQ+', p: ['Una línea de asistencia 24 horas importa sobre todo cuando pasa algo delicado: una visita al hospital en la que tu pareja necesita acceso, una agresión o una situación con la policía. Revisa los idiomas disponibles, si puedes elegir a quién se contacta y cómo se tramitan las reclamaciones. Guarda recibos e informes: casi todas las reclamaciones los exigen.'] },
        { h: 'Lista rápida', list: ['Límite médico adecuado al destino', 'Repatriación incluida', 'Franquicia conocida en cada cobertura, por persona o por siniestro', 'Motivos y límite de cancelación', 'Definición de pareja, familia y compañero de viaje', 'VIH y otras enfermedades declarados correctamente', 'Cuidados de afirmación de género: qué está excluido', 'Validez donde las autoridades desaconsejan viajar', 'Número de asistencia 24 horas guardado'] }
    ],
    faq: {
        title: 'Preguntas frecuentes',
        items: [
            { q: '¿Es más barato contratar un seguro de viaje en pareja?', a: 'A menudo, pero no siempre. Una póliza para parejas puede costar menos que dos pólizas individuales, pero comprueba si la franquicia y los límites son por persona y si cumplís la definición de pareja, que a menudo exige vivir en el mismo domicilio.' },
            { q: '¿Las parejas tienen que viajar juntas para estar cubiertas?', a: 'Depende de la póliza. Algunas pólizas para parejas y familias cubren a cada asegurado cuando viaja por separado; otras, solo cuando viajan juntos. Revisa la redacción antes de contratar. Consulta nuestra guía sobre parejas y familia elegida.' },
            { q: '¿Tengo que declarar el VIH en el seguro de viaje?', a: 'Si la póliza pregunta por enfermedades preexistentes, debes declarar el VIH. Una enfermedad no declarada puede llevar a que rechacen una reclamación. Muchas aseguradoras cubren el VIH controlado, a veces con una prima adicional.' },
            { q: '¿El seguro de viaje cubre una cirugía de afirmación de género en el extranjero?', a: 'No. El seguro de viaje cubre urgencias imprevistas, no tratamientos para los que viajas. Las complicaciones tras una cirugía electiva reciente también pueden estar excluidas, así que revisa la póliza y pregunta a la aseguradora por escrito.' },
            { q: '¿El seguro de viaje es válido en países que criminalizan a las personas LGBTQ+?', a: 'Normalmente sí, salvo que tu gobierno desaconseje viajar allí, algo que muchas pólizas excluyen. Revisa la exclusión relativa a las recomendaciones oficiales de viaje y cómo trata la póliza los incidentes relacionados con las leyes locales.' }
        ]
    },
    sources: {
        title: 'Fuentes',
        items: [
            { t: 'NAIC (reguladores de seguros de EE. UU.): seguro de viaje, exclusiones habituales (en inglés)', u: 'https://content.naic.org/insurance-topics/travel-insurance' },
            { t: 'Comisión Europea: solicitar un visado Schengen', u: 'https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en' }
        ],
        note: 'Las pólizas son distintas. Esta lista describe la práctica habitual; lo que decide siempre es la redacción de la póliza.'
    },
    reviewed: 'Revisado el 10 de diciembre de 2026.',
    modified: '2026-12-10',
    related: ['couples', 'medical', 'excess']
};
export default g;
