import type { Guide } from '../types';

// Equipaje con enfoque LGBTQ+ (PrEP, TAR, hormonas, artículos de afirmación de género, ropa de Pride). URL mantenida: /es/guias/equipaje. Revisado el 2026-12-10.
const g: Guide = {
    title: 'Seguro de viaje para el equipaje: maletas perdidas, retrasadas, dañadas o robadas en viajes LGBTQ+',
    metaTitle: 'Seguro de equipaje: pérdida, retraso, daños y robo | Guía LGBTQ+ | PrideFly',
    description: 'Cómo funciona la cobertura de equipaje por pérdida, retraso, daños o robo, qué pagan las aerolíneas, límites por objeto y franquicia, además de PrEP, medicación para el VIH y hormonas en el equipaje de mano, artículos de afirmación de género y ropa de Pride.',
    intro: 'La cobertura de equipaje paga cuando tu maleta se pierde, se daña, llega con retraso o te la roban. Para viajeros LGBTQ+, una maleta puede llevar más que ropa: PrEP o tratamiento para el VIH, hormonas, un binder o un packer, una peluca, el look que preparaste para el Pride. Esta guía explica qué te debe la aerolínea, qué añade el seguro de viaje y cómo hacer la maleta y reclamar para que una maleta perdida no arruine el viaje.',
    answer: {
        h: 'La respuesta corta',
        p: '**Lleva la medicación, como la PrEP, el tratamiento para el VIH (TAR) y las hormonas, en el equipaje de mano, y considera la maleta facturada como algo reemplazable.** Si tu equipaje facturado se pierde, se daña o se retrasa, la aerolínea es responsable en primer lugar, hasta unos 1300 € según las normas de la UE, y debes reclamar por escrito en un plazo de 7 días (21 días si la maleta llegó con retraso). El seguro de viaje puede cubrir el resto, hasta el límite de equipaje y los límites por objeto, descontada la franquicia. Guarda los recibos de los artículos de afirmación de género y de la ropa de Pride: cuentan como objetos personales y, sin prueba del valor, las reclamaciones son difíciles.'
    },
    midCta: {
        after: 1,
        title: 'Compara los límites de equipaje antes de volar',
        text: 'Compara los límites totales de equipaje, los límites por objeto y de objetos de valor, la cobertura por retraso y la franquicia en el comparador de HelloSafe.'
    },
    blocks: [
        { h: 'La medicación va en el equipaje de mano', p: [
            'Las recomendaciones de salud para viajeros del Reino Unido (TravelHealthPro) aconsejan llevar la medicación en su envase original de farmacia, con una copia de la receta y una carta del médico, en el equipaje de mano, y algo de reserva en la maleta facturada. Esto se aplica a la PrEP, al tratamiento antirretroviral (TAR) y a las hormonas. Una maleta perdida es una molestia; saltarse dosis es un problema de salud.',
            'Algunos países restringen ciertos medicamentos o exigen un permiso para entrar con ellos, y las normas pueden ser distintas de las de tu país. Consulta con la embajada del destino antes de viajar, sobre todo si llevas hormonas inyectables o haces un viaje largo. Nuestra guía sobre [seguro de viaje con VIH](guide:medical) explica cómo declarar enfermedades y viajar con medicación.'
        ] },
        { h: 'Equipaje perdido, dañado o con retraso: primero paga la aerolínea', p: [
            'Según las normas de la UE, si tu equipaje facturado se pierde, se daña o se retrasa, la aerolínea es responsable y tienes derecho a una indemnización de hasta unos 1300 €, según el portal Tu Europa de la UE. Comunícalo en el aeropuerto antes de salir de la sala de recogida de equipajes y pide el parte de irregularidad de equipaje (PIR). Después reclama por escrito a la aerolínea en un plazo de 7 días, o de 21 días desde que recibas una maleta retrasada.',
            'El seguro de retraso de equipaje y la cobertura por equipaje dañado se suman a esto: según la póliza, pueden cubrir el valor por encima de lo que paga la aerolínea, o pagar antes mientras la reclamación a la aerolínea está pendiente. La mayoría de aseguradoras piden el PIR y la respuesta de la aerolínea.'
        ] },
        { h: 'Artículos de afirmación de género: binders, packers, pelucas y más', p: [
            'Los binders, packers, prótesis mamarias, pelucas, gaffs y artículos similares son objetos personales. La mayoría de pólizas no los mencionan, así que entran en el límite general de equipaje y en el límite por objeto. Una buena peluca o unas prótesis a medida pueden costar más que un límite por objeto habitual, así que revisa esa cifra.',
            'Para que la reclamación sea sencilla, guarda los recibos o las confirmaciones de pedido, fotografía los artículos antes de viajar y lleva en el equipaje de mano lo que uses a diario. Si la redacción de la póliza no es clara sobre algún artículo, pregunta a la aseguradora antes de contratar y guarda la respuesta por escrito. No deberías tener que explicar más que el valor del artículo y lo que pasó.'
        ] },
        { h: 'Ropa de Pride, disfraces y accesorios de festival', p: [
            'Los looks para el Pride, los trajes de drag, los arneses y los accesorios de festival suelen estar cubiertos como ropa y efectos personales. Importan dos límites: el límite por objeto (un traje caro puede contar como un solo objeto) y el límite de objetos de valor, que a menudo cubre joyas, móviles y cámaras con un importe menor. Los objetos dejados sin vigilancia, por ejemplo en la playa o en una fiesta, suelen estar excluidos, y el robo normalmente exige una denuncia a la policía dentro de un plazo.'
        ] },
        { h: 'Si tu maleta se pierde antes del Pride', list: [
            'En el aeropuerto: comunícalo, consigue el PIR y la referencia del expediente y da una dirección local donde puedan entregar la maleta.',
            'Compra lo imprescindible y guarda todos los recibos. Muchas pólizas pagan las compras de primera necesidad tras un retraso mínimo (a menudo un número de horas fijado en la póliza), y también puedes pedir a la aerolínea el reembolso de gastos razonables.',
            'Si tu look estaba en la maleta perdida, pregunta a la aseguradora antes de comprar otro: algunas pólizas solo pagan lo imprescindible mientras la maleta está retrasada y pagan el valor total solo cuando se declara perdida.',
            'Reclama por escrito a la aerolínea en un plazo de 21 días desde que recuperes una maleta retrasada, o de 7 días en caso de daños.',
            'La medicación que necesitas para el viaje nunca debería ir en esa maleta. Si iba, contacta con una farmacia o un médico local y con la línea de asistencia de tu aseguradora.'
        ] },
        { h: 'Límites por objeto, objetos de valor y franquicia', p: [
            'La mayoría de pólizas tienen un límite total de equipaje, un límite menor por objeto y un límite aparte para objetos de valor. La franquicia se descuenta en cada reclamación. Si viajáis en pareja con una póliza conjunta, revisa si la franquicia se aplica por persona o por siniestro. Consulta [la franquicia explicada](guide:excess).'
        ] },
        { h: 'Lista de comprobación', list: ['Límite total de equipaje y límite por objeto', 'Límite de objetos de valor (móviles, cámaras, joyas)', 'Retraso de equipaje: a partir de cuántas horas y cuánto', 'Franquicia en equipaje, por persona o por siniestro', 'Plazo para denunciar un robo', 'Medicación, hormonas y artículos de uso diario en el equipaje de mano', 'Recibos o fotos de pelucas, binders, prótesis y ropa'] }
    ],
    faq: {
        title: 'Preguntas frecuentes',
        items: [
            { q: '¿Puedo contratar un seguro de viaje solo para el equipaje?', a: 'La cobertura de equipaje suele venderse dentro de un seguro de viaje, junto con los gastos médicos y la cancelación, y no por separado. Algunas aseguradoras venden coberturas aparte para dispositivos u objetos de valor, y algunos seguros de hogar cubren objetos fuera de casa. Compara lo que paga cada opción por objeto y la franquicia.' },
            { q: '¿El seguro de viaje cubre el equipaje perdido o robado?', a: 'Sí, hasta el límite de equipaje y los límites por objeto de la póliza, descontada la franquicia. En el caso de maletas facturadas perdidas, la aerolínea es responsable en primer lugar, hasta unos 1300 € según las normas de la UE. En caso de robo, las aseguradoras suelen exigir una denuncia dentro de un plazo y a menudo excluyen objetos dejados sin vigilancia.' },
            { q: '¿Qué cubre el seguro de retraso de equipaje?', a: 'Muchas pólizas pagan las compras de primera necesidad tras un retraso mínimo fijado en la póliza. Guarda los recibos y el parte de irregularidad de equipaje de la aerolínea y reclama por escrito a la aerolínea en un plazo de 21 días desde que recibas la maleta.' },
            { q: '¿La PrEP o la medicación para el VIH deben ir en el equipaje de mano?', a: 'Sí. Las recomendaciones de salud para viajeros del Reino Unido aconsejan llevar la medicación en el equipaje de mano, en su envase original, con una copia de la receta y una carta del médico, y algo de reserva en la maleta facturada. Consulta las normas del destino sobre la entrada de medicamentos.' },
            { q: '¿Los binders, packers y pelucas están cubiertos por el seguro de viaje?', a: 'Cuentan como objetos personales, así que normalmente están cubiertos por la cobertura general de equipaje, hasta el límite por objeto. Guarda recibos o fotos como prueba del valor y, si tienes dudas, pregunta a la aseguradora por escrito.' }
        ]
    },
    sources: {
        title: 'Fuentes',
        items: [
            { t: 'Tu Europa (UE): derechos de los pasajeros aéreos, equipaje perdido, dañado o retrasado', u: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_es.htm' },
            { t: 'TravelHealthPro (Reino Unido): medicamentos en el extranjero (en inglés)', u: 'https://travelhealthpro.org.uk/factsheet/43/medicines-abroad' }
        ],
        note: 'Los límites, los plazos y las exclusiones varían entre pólizas. Los puntos anteriores describen la práctica habitual; revisa siempre las condiciones de la póliza.'
    },
    reviewed: 'Revisado el 10 de diciembre de 2026.',
    modified: '2026-12-10',
    related: ['medical', 'pride', 'excess']
};
export default g;
