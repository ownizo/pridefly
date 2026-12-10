import type { Guide } from '../types';

// Franquicia con enfoque LGBTQ+ (parejas, familia elegida, ejemplos en viajes Pride). URL mantenida: /es/guias/franquicia-explicada. Revisado el 2026-12-10.
const g: Guide = {
    title: 'La franquicia del seguro de viaje explicada: lo que pagas tú, en pareja, con familia elegida y en el Pride',
    metaTitle: 'Franquicia del seguro de viaje explicada (parejas LGBTQ+ y viajes Pride) | PrideFly',
    description: 'Qué es la franquicia en el seguro de viaje, cómo funciona en gastos médicos, equipaje y cancelación, por persona o por siniestro en pólizas conjuntas para parejas y familia elegida, con ejemplos en viajes Pride.',
    intro: 'La franquicia es la parte de una reclamación que pagas tú antes de que la aseguradora pague el resto. Es una de las cifras más importantes de una póliza y una de las más fáciles de pasar por alto. Para parejas, amigos y familia elegida LGBTQ+ que viajan juntos, importa todavía más: en una póliza conjunta la franquicia puede cobrarse una vez, o una vez por cada persona. En PrideFly siempre la mostramos.',
    answer: {
        h: 'La respuesta corta',
        p: '**La franquicia del seguro de viaje es el importe fijo (o el porcentaje) que se descuenta de cada reclamación.** Puede ser distinta en gastos médicos, equipaje y cancelación, y puede aplicarse por siniestro, por persona o por viaje. En una póliza conjunta para una pareja o un grupo de amigos, una franquicia por persona puede pagarse dos o más veces por el mismo incidente. Una póliza más barata con una franquicia alta puede acabar saliendo más cara, así que compara precio y franquicia a la vez.'
    },
    midCta: {
        after: 2,
        title: 'Mira la franquicia antes que el precio',
        text: 'Compara la franquicia en gastos médicos, equipaje y cancelación en el comparador de HelloSafe y revísala después en la documentación de la póliza.'
    },
    blocks: [
        { h: 'Qué significa la franquicia en el seguro de viaje', p: [
            'Si tu póliza tiene una franquicia de 100 € en equipaje y reclamas 400 € por una maleta robada, la aseguradora paga 300 € y tú pagas 100 €. Estas cifras son solo un ejemplo: cada póliza fija sus propios importes.'
        ] },
        { h: 'Puede cambiar de una cobertura a otra', p: [
            'La misma póliza puede no tener franquicia en gastos médicos, tener una franquicia fija en equipaje y un porcentaje en cancelación. Lee el cuadro de garantías línea por línea y comprueba si algunas coberturas (por ejemplo, el retraso de equipaje) no tienen franquicia.'
        ] },
        { h: 'Por siniestro, por persona o por viaje: parejas y familia elegida', p: [
            'Aquí es donde viajar juntos cambia las cuentas. Una franquicia **por siniestro** se paga una vez por incidente. Una franquicia **por persona** la paga cada asegurado que reclama, así que a una pareja a la que roban las maletas a la vez puede tocarle pagarla dos veces. Una franquicia **por viaje** se paga una sola vez, sea cual sea el número de reclamaciones.',
            'Las pólizas para parejas suelen exigir que ambos vivan en el mismo domicilio, y las pólizas familiares pueden definir la familia de forma restrictiva. Si viajas con una pareja con la que no convives, o con familia elegida, puede que tengáis pólizas separadas, cada una con su franquicia. Lee [parejas y familia elegida](guide:couples) antes de elegir.'
        ] },
        { h: 'Ejemplos en un viaje al Pride', p: [
            'Las cifras siguientes son hipotéticas y sirven para mostrar cómo funcionan las reglas. Tu póliza tendrá sus propios importes.'
        ], list: [
            'Dos novios en un fin de semana de Pride se quedan sin móvil, robados entre la multitud: una reclamación de 600 €. Póliza conjunta con franquicia de 100 € por siniestro: la aseguradora paga 500 €. La misma póliza con franquicia de 100 € por persona: la aseguradora paga 400 €.',
            'Una de las dos personas se tuerce un tobillo en una fiesta del Pride y va a un médico privado que cuesta 250 €. Franquicia médica de 50 €: la aseguradora paga 200 €. Sin franquicia médica, paga 250 €.',
            'Una amiga del grupo tiene que cancelar un viaje de 900 € por una enfermedad cubierta. Franquicia de cancelación del 10%: la aseguradora paga 810 €. Franquicia fija de 150 €: paga 750 €.'
        ] },
        { h: 'Precio más bajo, franquicia más alta', p: [
            'Las pólizas más baratas suelen tener una franquicia más alta. Algunas aseguradoras permiten pagar más para reducirla o eliminarla. Compara el coste total: el precio más la franquicia que podrías pagar de forma realista si algo sale mal en un fin de semana de Pride concurrido, cuando los robos y las lesiones leves son más probables.'
        ] },
        { h: 'Nuestra regla', p: [
            'En nuestras guías la franquicia siempre se menciona y siempre está visible. Cuando compares ofertas en el comparador de HelloSafe, busca la franquicia de cada cobertura y compruébala en la documentación de la póliza antes de contratar, aunque la información esté en otro idioma.'
        ] },
        { h: 'Lista de comprobación', list: ['Franquicia en gastos médicos, equipaje y cancelación', 'Por siniestro, por persona o por viaje', 'Quién está asegurado en una póliza conjunta (pareja, familia, amigos)', 'Opción de reducir o eliminar la franquicia, y su coste', 'Coste total: precio más una franquicia realista'] }
    ],
    faq: {
        title: 'Preguntas frecuentes',
        items: [
            { q: '¿Qué es la franquicia en el seguro de viaje?', a: 'Es la parte de cada reclamación que pagas tú. Si la franquicia es de 100 € y reclamas 400 €, la aseguradora paga 300 €. Las pólizas pueden fijar franquicias distintas para gastos médicos, equipaje y cancelación.' },
            { q: 'En una póliza para parejas, ¿la franquicia es por persona o por siniestro?', a: 'Depende de la póliza. Una franquicia por siniestro se paga una vez por incidente; una franquicia por persona la paga cada asegurado que reclama, así que una pareja puede pagarla dos veces por el mismo robo. El cuadro de garantías indica cuál se aplica.' },
            { q: '¿Puedo eliminar la franquicia del seguro de viaje?', a: 'Algunas aseguradoras ofrecen eliminar o reducir la franquicia a cambio de una prima adicional. Compara ese coste extra con la franquicia que pagarías de forma realista.' },
            { q: '¿La familia elegida puede compartir una póliza y una franquicia?', a: 'A veces, si la aseguradora ofrece seguros de grupo. Las pólizas familiares y para parejas suelen tener definiciones estrictas, como vivir en el mismo domicilio, así que amigos o familia elegida pueden necesitar pólizas individuales o de grupo, cada una con su franquicia.' }
        ]
    },
    sources: {
        title: 'Sobre estos ejemplos',
        items: [],
        note: 'Los ejemplos usan cifras hipotéticas para ilustrar cómo funcionan las reglas de la franquicia. Los importes y las reglas varían entre pólizas; revisa siempre el cuadro de garantías.'
    },
    reviewed: 'Revisado el 10 de diciembre de 2026.',
    modified: '2026-12-10',
    related: ['couples', 'compare', 'baggage']
};
export default g;
