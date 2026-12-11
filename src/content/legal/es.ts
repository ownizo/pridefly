import type { LegalPages } from '../types';
import { OPERATOR as O, PARTNER as P, HOSTING, MAIL } from './data';

const updated = 'Última actualización: 11 de diciembre de 2026.';
const hs = `**${P.legalName}** («${P.name}»), ${P.registry}, con domicilio social en ${P.address}, Francia, mediador de seguros (corredor) inscrito en el ORIAS con el n.º ${P.orias} (verificable en [orias.fr](${P.oriasUrl})) y supervisado por la autoridad francesa de control prudencial y de resolución (ACPR)`;

const pages: LegalPages = {
    legal: {
        title: 'Aviso legal', metaTitle: 'Aviso legal | PrideFly', updated,
        description: 'Aviso legal de pridefly.com: titular del sitio, papel de PrideFly como plataforma de marketing y publicidad y datos de HelloSafe, el mediador de seguros.',
        blocks: [
            { h: 'Titular del sitio', p: [`El sitio web pridefly.com («PrideFly») lo gestiona **${O.legalName}**, con domicilio social en ${O.address}, Portugal, número de identificación fiscal portugués (NIPC) ${O.nipc}. Contacto: ${MAIL}.`] },
            { h: 'Qué es PrideFly', p: [
                'PrideFly es una marca y una **plataforma de marketing y publicidad** sobre seguros de viaje para viajeros LGBTQ+. Publicamos guías y mostramos en el sitio el comparador de seguros de viaje de nuestro colaborador HelloSafe.',
                `**${O.legalName}, a través de PrideFly, se dedica al marketing y la publicidad sobre seguros de viaje. Los seguros y la plataforma de comparación son de HelloSafe, el mediador de seguros. HelloSafe y las aseguradoras responden de los productos de seguro que se muestran en el sitio, de la contratación, del pago y de los siniestros.**`
            ] },
            { h: 'Mediador de seguros: HelloSafe', p: [
                `Los seguros que se muestran en el sitio los comercializa ${hs}.`,
                'La comparación, la contratación y el pago se hacen en la plataforma de HelloSafe. El contrato de seguro se celebra entre el cliente y la aseguradora indicada en la oferta, con la intervención de HelloSafe. Las preguntas sobre una compra, una póliza o un siniestro deben dirigirse a HelloSafe o a la aseguradora.'
            ] },
            { h: 'Alojamiento', p: [`El sitio está alojado por ${HOSTING}, Estados Unidos ([netlify.com](https://www.netlify.com)).`] },
            { h: 'Información de este sitio', p: ['Las guías ofrecen información general. Para asesoramiento jurídico, médico o de seguros, consulta a un profesional cualificado. Las leyes, los requisitos de entrada y las condiciones de las pólizas cambian: compruébalos siempre en las fuentes oficiales y en los documentos de la póliza antes de viajar o contratar. Los sitios de terceros a los que enlazamos responden de su propio contenido.'] },
            { h: 'Propiedad intelectual', p: [`Los textos, la marca, el logotipo y el diseño de PrideFly pertenecen a ${O.legalName}. Las marcas de HelloSafe y de las aseguradoras pertenecen a sus respectivos titulares.`] },
            { h: 'Resolución de litigios', p: ['Los consumidores pueden acudir a una entidad de resolución alternativa de litigios, como el Centro de Arbitraje de Consumo de Lisboa ([centroarbitragemlisboa.pt](https://www.centroarbitragemlisboa.pt)) o el CNIACC ([cniacc.pt](https://www.cniacc.pt)). Más información en los [términos y condiciones](page:terms).'] }
        ]
    },
    privacy: {
        title: 'Política de privacidad', metaTitle: 'Política de privacidad | PrideFly', updated,
        description: 'Cómo trata pridefly.com los datos personales, qué hace el comparador de HelloSafe integrado en el sitio y cuáles son tus derechos.',
        blocks: [
            { h: '1. Responsable del tratamiento', p: [
                `El responsable del tratamiento de los datos recogidos en pridefly.com es **${O.legalName}**, ${O.address}, Portugal, NIPC ${O.nipc}. Contacto de privacidad: ${MAIL}.`,
                `PrideFly es una plataforma de marketing y publicidad sobre seguros de viaje. **Los seguros los vende HelloSafe y los contratos de seguro se celebran entre el cliente y la aseguradora.** La comparación, la contratación, el pago y la gestión de los seguros los realiza ${P.legalName} («${P.name}»), el mediador de seguros, que trata los datos que le facilites como responsable independiente, según su propia política de privacidad.`
            ] },
            { h: '2. El comparador de HelloSafe', p: [
                'La página [Comparar](page:compare) muestra el comparador de HelloSafe en un marco (iframe) cargado directamente desde hellosafe.com. Los datos que introduces en el comparador (país de residencia, destino, fechas, edades y opciones y, si contratas, identidad, datos de contacto, datos de pago y posibles datos de salud) se envían directamente a HelloSafe. **HelloSafe es la única que recibe y guarda esos datos.**',
                'Cuando se carga el marco, tu navegador se conecta a los servidores de HelloSafe, que reciben tu dirección IP y datos técnicos del navegador y pueden usar las cookies o el almacenamiento local necesarios para la comparación y la contratación, según la política de privacidad y la política de cookies de HelloSafe.',
                'La dirección del marco incluye nuestra referencia de colaborador, para que HelloSafe pueda atribuir a PrideFly las ventas hechas desde el sitio. HelloSafe puede informarnos de esas ventas y anulaciones (identificador de la venta, aseguradora, importes y estado) para pagarnos nuestra comisión, sin los datos personales de quien viaja.',
                "Este punto se refiere al comparador del sitio. Cuando usas PrideFly a través de un asistente de IA, los datos del viaje pasan por nuestro servidor de camino a HelloSafe, como se describe en el punto 3."
            ] },
            { h: "3. El conector de PrideFly para asistentes de IA (ChatGPT, Claude)", p: [
                "PrideFly ofrece un conector (un servidor MCP en pridefly.com/mcp) que permite a asistentes de IA como ChatGPT y Claude comparar ofertas de seguros de viaje de HelloSafe y leer las guías de PrideFly. Cuando pides ofertas a un asistente, este envía a nuestro servidor solo los datos del viaje necesarios para la cotización: tipo de viaje, fechas de ida y vuelta, país de residencia (y estado de EE. UU., si procede), países de destino, edades de los viajeros y, de forma opcional, el precio, la fecha de compra y la moneda del viaje y las opciones de cancelación y de deportes de riesgo. El conector no pide nombres, datos de contacto, datos de salud ni datos de pago.",
                "Nuestro servidor usa estos datos solo para obtener las ofertas de HelloSafe a través de su API y, si eliges una oferta, para crear el enlace de compra de HelloSafe. Devuelve al asistente las ofertas (precios, coberturas, franquicias y documentos de la póliza), la referencia de la sesión de cotización de HelloSafe y los datos del viaje usados en la cotización, que el asistente necesita para crear el enlace de compra. Las notas internas y los números de referencia internos de las aseguradoras se eliminan de las condiciones antes de devolverlas.",
                "**PrideFly no guarda estos datos: se tratan en memoria solo durante cada solicitud (unos segundos) y no se escriben en ninguna base de datos ni en registros.** HelloSafe los recibe a través de su API como responsable del tratamiento independiente y los conserva según su propia política de privacidad; las sesiones de cotización y los enlaces de compra de HelloSafe caducan automáticamente. La compra en sí (identidad, contacto y pago) se realiza solo en el sitio de HelloSafe.",
                "El asistente de IA que uses (por ejemplo, OpenAI en el caso de ChatGPT o Anthropic en el de Claude) trata tu conversación, incluidos los datos que le facilites, según su propia política de privacidad. Nuestro proveedor de alojamiento solo registra datos técnicos de las solicitudes (punto 4)."
            ] },
            { h: '4. Datos técnicos', p: ['Como cualquier sitio web, nuestro proveedor de alojamiento (Netlify) registra datos técnicos necesarios para el funcionamiento y la seguridad (dirección IP, tipo de navegador, páginas solicitadas, fecha y hora), que se conservan durante periodos cortos para diagnóstico y prevención de abusos.'] },
            { h: '5. Contacto por email', p: [`Si nos escribes a ${MAIL}, tratamos los datos que nos envíes (nombre, email y mensaje) para responderte.`] },
            { h: '6. Cookies y estadísticas', p: ['El sitio de PrideFly funciona libre de cookies: mide las visitas con un contador propio en lugar de herramientas de analítica de audiencia de terceros (como Google Analytics o Google Tag Manager) y se compone de páginas de lectura, sin formularios y sin cuentas. Las fuentes tipográficas se sirven desde el propio sitio.', 'Usamos un contador de visitas propio, libre de cookies. Por cada página vista registra la página, el origen de la visita (sitio de procedencia o campaña), la duración, el país (deducido por el alojamiento a partir de la dirección IP, que se descarta) y el tipo de dispositivo. En la página Comparar registra también los eventos que el comparador de HelloSafe comunica a la página (precios mostrados, oferta elegida y venta confirmada, con tipo de viaje, aseguradora, precio y referencia de la venta), sin datos personales de quien viaja. La dirección IP y la identificación del navegador se descartan, y estas estadísticas son anónimas.', 'Las únicas cookies o datos de almacenamiento local que pueden usarse son los de HelloSafe, dentro del comparador, descritos en el punto 2.'] },
            { h: '7. Finalidades y bases jurídicas', list: [
                'Mostrar el comparador de HelloSafe a petición tuya: interés legítimo en prestar el servicio solicitado (art. 6.1.f del RGPD).',
                "Responder, a través del conector para asistentes de IA, a tu solicitud de ofertas de seguro de viaje o de un enlace de compra: medidas precontractuales a tu petición e interés legítimo (art. 6.1.b) y f) del RGPD).",
                'Medir las visitas al sitio y el uso del comparador, con estadísticas sin datos personales, para mejorar el contenido: interés legítimo (art. 6.1.f del RGPD).',
                'Recibir de HelloSafe la información de las ventas vinculadas a nuestra referencia, para facturar nuestra comisión: interés legítimo (art. 6.1.f).',
                'Funcionamiento, seguridad del sitio y prevención de abusos: interés legítimo (art. 6.1.f).',
                'Responder a tus mensajes: interés legítimo y medidas a petición tuya.',
                'Obligaciones legales, fiscales y contables: obligación legal (art. 6.1.c).'
            ] },
            { h: '8. Con quién compartimos datos', list: [
                `**HelloSafe** (${P.legalName}, ${P.registry}, ${P.address}, Francia): recibe directamente, a través del comparador integrado en el sitio, los datos que introduces y, si contratas, los datos necesarios para la compra. Esos datos los tratan exclusivamente HelloSafe y las aseguradoras, según sus propias políticas de privacidad.`,
                "**HelloSafe, a través del conector para asistentes de IA**: recibe de nuestro servidor, mediante su API, los datos del viaje descritos en el punto 3, para calcular las ofertas y crear el enlace de compra.",
                'Proveedores de servicios que actúan por cuenta nuestra (encargados del tratamiento): alojamiento del sitio (Netlify), la base de datos de las estadísticas de visitas (Supabase) y nuestro proveedor de email.',
                'Autoridades, cuando la ley lo exija.',
                'Los datos personales se usan solo para las finalidades descritas y se comparten exclusivamente con los destinatarios indicados en este punto.'
            ] },
            { h: '9. Transferencias fuera del Espacio Económico Europeo', p: ['Algunos proveedores, como Netlify, pueden tratar datos fuera del EEE, en particular en Estados Unidos. En esos casos, las transferencias se basan en una decisión de adecuación de la Comisión Europea (incluido el Marco de Privacidad de Datos UE-EE. UU., cuando el proveedor está certificado) o en cláusulas contractuales tipo aprobadas por la Comisión.'] },
            { h: '10. Plazos de conservación', list: [
                'Registros de ventas y anulaciones comunicados por HelloSafe: durante el plazo legal de conservación de la documentación contable (10 años).',
                "Datos del viaje recibidos a través del conector para asistentes de IA: PrideFly no los guarda; se tratan solo durante cada solicitud (unos segundos). Las sesiones de cotización y los enlaces de compra caducan automáticamente en HelloSafe.",
                "Estadísticas de visitas y del comparador (punto 6): anónimas, sin datos personales, por lo que no identifican a nadie.",
                'Emails: el tiempo necesario para tratar el asunto y, después, hasta 3 años.',
                'Registros técnicos del alojamiento: según los plazos del proveedor, normalmente cortos.'
            ] },
            { h: '11. Tus derechos', p: [`Puedes solicitar el acceso, la rectificación, la supresión, la limitación o la portabilidad de tus datos y oponerte al tratamiento basado en el interés legítimo escribiendo a ${MAIL}. Para los datos tratados en la plataforma de HelloSafe, contacta con HelloSafe. También tienes derecho a presentar una reclamación ante la autoridad portuguesa de protección de datos, la CNPD ([cnpd.pt](https://www.cnpd.pt)), o ante la autoridad de control del país donde vives (en España, la AEPD).`] },
            { h: '12. Cambios', p: ['Podemos actualizar esta política, por ejemplo si añadimos herramientas de medición al sitio. La versión vigente es siempre la publicada en esta página, con la fecha de la última actualización.'] }
        ]
    },
    terms: {
        title: 'Términos y condiciones', metaTitle: 'Términos y condiciones | PrideFly', updated,
        description: 'Condiciones de uso de PrideFly, plataforma de marketing y publicidad sobre seguros de viaje. El mediador de seguros es HelloSafe.',
        blocks: [
            { h: '1. Quiénes somos', p: [`El sitio web pridefly.com («PrideFly» o el «sitio») lo gestiona **${O.legalName}**, con domicilio social en ${O.address}, Portugal, NIPC ${O.nipc} («nosotros»). Contacto: ${MAIL}. Al usar el sitio aceptas estos términos.`] },
            { h: '2. Qué es PrideFly', p: [
                'PrideFly es una **plataforma de marketing y publicidad** sobre seguros de viaje. Publicamos guías para viajeros LGBTQ+ y mostramos en el sitio el comparador de seguros de viaje de nuestro colaborador HelloSafe.',
                '**PrideFly es una plataforma de marketing y publicidad sobre seguros de viaje. Los seguros y la plataforma de comparación son de HelloSafe, el mediador de seguros, y HelloSafe y las aseguradoras responden de los productos de seguro que se muestran en el sitio.** Las primas, las pólizas y los siniestros los gestionan HelloSafe y las aseguradoras.',
                'Las guías y demás contenidos son información general. Para asesoramiento o una recomendación personalizada sobre un seguro, consulta a HelloSafe o a la aseguradora. Antes de contratar, lee el documento de información sobre el producto de seguro (IPID) y las condiciones generales y particulares de la póliza elegida.'
            ] },
            { h: '3. Quién es el mediador de seguros', p: [
                `El mediador de seguros es ${hs}.`,
                'La comparación y la contratación se hacen en el comparador de HelloSafe integrado en el sitio, que funciona en la plataforma de HelloSafe. Allí recibes la información precontractual, contratas y pagas la póliza, y la relación contractual se rige por los términos y la política de privacidad de HelloSafe. El contrato de seguro se celebra entre tú y la aseguradora indicada en la oferta, con la intervención de HelloSafe. Las preguntas sobre la contratación, el contrato, cambios, anulaciones o siniestros deben dirigirse a HelloSafe o a la aseguradora.'
            ] },
            { h: '4. Ofertas, precios y franquicia', list: [
                'Las ofertas y los precios los obtiene HelloSafe en tiempo real, según los datos del viaje que indiques. El precio y las condiciones finales son los confirmados en la plataforma de HelloSafe en el momento de la compra.',
                'El comparador incluye las ofertas que HelloSafe pone a disposición para el viaje que describas. **Muestra una selección de los seguros de viaje del mercado.**',
                '**Revisa siempre la franquicia** (lo que pagas tú en cada siniestro), las coberturas y las exclusiones de cada oferta. Si un resumen difiere de los documentos de la póliza (IPID, condiciones generales y particulares), prevalecen los documentos de la póliza.',
                'El orden de las ofertas lo define exclusivamente HelloSafe.'
            ] },
            { h: '5. Cómo nos pagan', p: ['PrideFly recibe su remuneración exclusivamente de HelloSafe, mediante una comisión por cada seguro contratado desde el sitio. El precio que pagas es el mismo que en la plataforma de HelloSafe.'] },
            { h: '6. Responsabilidad', p: ['Procuramos que la información del sitio sea correcta y esté actualizada; pueden producirse errores e interrupciones. Los contratos de seguro se celebran entre el cliente y la aseguradora, con HelloSafe como mediador, y los productos de seguro, su ejecución, la contratación, el pago y la gestión de siniestros corresponden a HelloSafe y a las aseguradoras. Los sitios de terceros a los que enlazamos responden de su propio contenido. Se mantiene íntegra toda responsabilidad que la ley declare obligatoria, en particular frente a consumidores.'] },
            { h: '7. Uso del sitio', p: ['Te comprometes a usar el sitio de forma lícita y a indicar datos de viaje veraces. No puedes extraer, copiar de forma masiva, revender ni redistribuir los precios y las ofertas mostrados, ni usar medios automatizados que perjudiquen el funcionamiento del sitio.'] },
            { h: '8. Propiedad intelectual', p: [`Los contenidos del sitio (textos, guías, marca, logotipo y diseño) pertenecen a ${O.legalName} o se usan con autorización. Los nombres y logotipos de HelloSafe y de las aseguradoras pertenecen a sus respectivos titulares.`] },
            { h: '9. Reclamaciones y litigios', list: [
                `Sobre el sitio: escribe a ${MAIL} o usa el [libro de reclamaciones electrónico portugués](https://www.livroreclamacoes.pt).`,
                'Sobre una compra o un contrato de seguro: contacta con HelloSafe o con la aseguradora, según los procedimientos de reclamación indicados en sus documentos.',
                'En litigios de consumo relacionados con el sitio, puedes acudir a una entidad de resolución alternativa de litigios, como el Centro de Arbitraje de Consumo de Lisboa ([centroarbitragemlisboa.pt](https://www.centroarbitragemlisboa.pt)) o el CNIACC ([cniacc.pt](https://www.cniacc.pt)). Si vives en otro país de la UE, la red de Centros Europeos del Consumidor puede ayudarte a encontrar la entidad competente.'
            ] },
            { h: '10. Ley aplicable y cambios', p: ['Estos términos se rigen por la ley portuguesa, sin perjuicio de las normas imperativas de protección de los consumidores del país donde vives. Podemos modificar estos términos; la versión vigente es la publicada en esta página.'] }
        ]
    }
};
export default pages;
