import type { Content } from './types';
import legalPages from './legal/es';

const es: Content = {
    ui: {
        nav: { destinations: 'Destinos', guides: 'Guías', compare: 'Comparar', about: 'Sobre nosotros' },
        skip: 'Saltar al contenido', language: 'Idioma', reviewed: 'Última revisión: diciembre de 2026', readMore: 'Leer más', home: 'Inicio',
        tags: { capital: 'Capital', beach: 'Playa e islas', city: 'Escapada urbana', events: 'Grandes eventos Pride' },
        regions: { europe: 'Europa', americas: 'América', asia: 'Asia' },
        footerNote: 'PrideFly es una plataforma de marketing y publicidad sobre seguros de viaje. Los seguros y la plataforma de comparación son de HelloSafe (HELLO SAFE SAS, ORIAS n.º 21008038), el mediador de seguros. HelloSafe y las aseguradoras responden de los productos, la contratación, el pago y los siniestros. Las coberturas, los precios, las exclusiones y la franquicia los fija siempre la aseguradora en los documentos de la póliza: léelos antes de contratar.',
        footerLegal: 'Aviso legal', footerPrivacy: 'Privacidad', footerTerms: 'Términos y condiciones', rights: 'Todos los derechos reservados.',
        notFoundTitle: 'Página no encontrada', notFoundText: 'Esta página no existe o ha cambiado de dirección. Prueba con los destinos o las guías.'
    },
    home: {
        metaTitle: 'PrideFly — comparador de seguros de viaje para viajeros LGBTQ+',
        description: 'Compara seguros de viaje pensando en viajeros LGBTQ+: guías de destinos, visados, cancelaciones, asistencia médica, parejas y familia elegida, y la franquicia explicada con claridad.',
        kicker: 'Seguro de viaje a la medida de cómo viajamos',
        h1: "Compara seguros de viaje para tu próximo viaje LGBTQ+",
        lead: 'PrideFly ayuda a viajeros LGBTQ+ a entender y comparar seguros de viaje: qué coberturas importan en cada destino, qué revisar sobre tu pareja y tu familia elegida, y cuánto pagarías de tu bolsillo en un siniestro. Información clara, sin sorpresas en la letra pequeña.',
        ctaCompare: 'Comparar seguros', ctaGuides: 'Leer las guías',
        helpTitle: 'En qué te ayuda PrideFly',
        help: [
            { t: 'Elegir las coberturas adecuadas', d: 'Gastos médicos, repatriación, cancelación, retrasos y equipaje: para qué sirve cada una y cuánto puedes necesitar en tu destino.' },
            { t: 'Viajar con seguridad a cualquier parte', d: 'Consejos prácticos y respetuosos para países donde ser LGBTQ+ es legal y se celebra, y para aquellos donde no lo es.' },
            { t: 'Parejas y familia elegida', d: 'Quién cuenta como "familia" o "pareja" en una póliza importa para la cancelación y para viajar juntos. Te mostramos dónde mirar.' },
            { t: 'Franquicia siempre a la vista', d: 'Siempre te recordamos revisar la franquicia (lo que pagas tú en un siniestro) y te explicamos cómo funciona. Siempre la incluimos.' }
        ],
        destTitle: 'Destinos LGBTQ+ más buscados', destLead: 'Ciudades, capitales e islas que nuestra comunidad adora, con los puntos del seguro que importan en cada una.',
        guidesTitle: 'Guías antes de salir', guidesLead: 'Visados, cancelaciones, medicación, documentos y viajes Pride, escritos para viajeros LGBTQ+.',
        compareTitle: 'Compara seguros de viaje con HelloSafe',
        compareText: "La comparación y la contratación se realizan en HelloSafe. PrideFly puede recibir una comisión si contratas a través de este comparador.",
        compareCta: 'Abrir el comparador',
        excessTitle: 'Revisa siempre la franquicia',
        excessText: 'La franquicia es la parte de cada siniestro que pagas tú. Dos pólizas con el mismo precio pueden dejarte facturas muy distintas. Antes de elegir una oferta en el comparador, comprueba siempre la franquicia en los documentos de la póliza.',
        trustTitle: 'Cómo trabajamos',
        trust: [
            'Somos una plataforma de marketing y publicidad. El seguro se contrata exclusivamente a través de HelloSafe, el mediador de seguros, y de la aseguradora.',
            'Los precios, las opiniones y las valoraciones son siempre reales: las ofertas y los precios del comparador vienen de HelloSafe en tiempo real.',
            'Nuestras guías están escritas para viajeros LGBTQ+ y se revisan con regularidad. Confirma siempre los requisitos de entrada en fuentes oficiales.'
        ]
    },
    destIndex: {
        metaTitle: 'Destinos LGBTQ+ friendly y consejos de seguro de viaje | PrideFly',
        description: 'Lisboa, Madrid, Berlín, Ámsterdam, Nueva York, Mykonos, Río, Bangkok y más: contexto LGBTQ+, fechas del Pride, requisitos de entrada y consejos de seguro de viaje para cada destino.',
        h1: 'Destinos LGBTQ+ friendly',
        lead: 'Cada guía de destino trata el contexto LGBTQ+ local, la mejor época para ir, los requisitos de entrada y los puntos del seguro de viaje que conviene revisar antes de reservar.',
        capitalsTitle: 'Capitales',
        cautionTitle: '¿Viajas a un lugar menos acogedor?',
        cautionText: 'Algunos países todavía castigan las relaciones entre personas del mismo sexo o restringen la expresión LGBTQ+. Lee nuestra guía de seguridad antes de salir.'
    },
    destPage: {
        lgbt: 'Contexto LGBTQ+', when: 'Cuándo ir y Pride', entry: 'Entrada y documentos', insurance: 'Seguro de viaje: qué revisar',
        excessTitle: 'Recuerda la franquicia',
        excessText: 'Antes de elegir una póliza para este viaje, revisa la franquicia en gastos médicos, equipaje y cancelación. Es lo que pagas tú en cada siniestro y puede variar mucho entre ofertas.',
        sources: 'Las leyes y los requisitos de entrada cambian. Confírmalos en las recomendaciones de viaje de tu gobierno y en las fuentes oficiales del destino antes de viajar.',
        related: 'Guías útiles para este viaje', ctaTitle: '¿Comparando para este viaje?', ctaText: 'Compara ofertas en el comparador de HelloSafe y usa nuestra lista de comprobación. En cada oferta, revisa siempre la franquicia.'
    },
    guidesIndex: {
        metaTitle: 'Guías de seguro de viaje para viajeros LGBTQ+ | PrideFly',
        description: 'Guías prácticas para viajeros LGBTQ+: cómo comparar seguros de viaje, la franquicia, seguridad, visados, cancelaciones, medicación, equipaje, parejas y viajes Pride.',
        h1: 'Guías para viajeros LGBTQ+',
        lead: 'Todo lo que conviene saber antes de contratar un seguro de viaje y antes de volar, en lenguaje sencillo.'
    },
    compare: {
        metaTitle: 'Comparar seguros de viaje | PrideFly',
        description: 'Compara seguros de viaje con el comparador de HelloSafe, el mediador de seguros: ofertas y precios en tiempo real. Revisa siempre las coberturas, las exclusiones y la franquicia.',
        h1: 'Comparar seguros de viaje', lead: 'Indica los datos de tu viaje y compara ofertas de seguro de viaje una al lado de otra, con precios en tiempo real.',
        badge: 'Comparador HelloSafe',
        partner: 'El comparador y los seguros son de **HelloSafe** (HELLO SAFE SAS, ORIAS n.º 21008038), el mediador de seguros. La comparación, la contratación y el pago se hacen en la plataforma de HelloSafe, y HelloSafe y las aseguradoras responden de los productos. PrideFly es una plataforma de marketing y publicidad sobre seguros de viaje. Más información en los [términos y condiciones](page:terms) y en la [política de privacidad](page:privacy).',
        credit: 'Comparador de seguros de viaje proporcionado por {0}',
        excessTitle: 'Antes de elegir, mira la franquicia',
        excessText: 'En cada oferta, comprueba la franquicia de cada cobertura (gastos médicos, equipaje, cancelación). Es lo que pagas tú en cada siniestro y puede variar mucho entre ofertas de precio parecido. Si tienes dudas, abre los documentos de la póliza antes de contratar.',
        willTitle: 'Qué comparar en cada oferta',
        will: [
            'Límites de gastos médicos y de repatriación',
            'La franquicia de cada tipo de siniestro: compruébala siempre',
            'Cancelación e interrupción del viaje: causas cubiertas y límites',
            'Retrasos, conexiones perdidas y equipaje',
            'Quién está cubierto: pareja, familia elegida y acompañantes de viaje',
            'Principales exclusiones, en lenguaje sencillo'
        ],
        meanwhileTitle: 'Antes de comparar',
        meanwhile: 'Lee nuestra guía paso a paso para comparar seguros de viaje y nuestra explicación de la franquicia. Sirven para cualquier aseguradora.'
    },
    about: {
        title: 'Sobre PrideFly', metaTitle: 'Sobre PrideFly', description: 'Quién está detrás de PrideFly y cómo funciona el sitio.',
        blocks: [
            { h: 'Por qué existe PrideFly', p: ['Los viajeros LGBTQ+ se hacen preguntas que los sitios de seguros genéricos rara vez responden: ¿estará cubierta mi pareja si no estamos casados? ¿Qué pasa si necesito ayuda en un país donde mi relación no se reconoce? ¿Puedo viajar con mi medicación? PrideFly reúne esas respuestas y te ayuda a comparar seguros de viaje teniéndolas en cuenta.'] },
            { h: 'Lo que somos', p: ['PrideFly es una plataforma de marketing y publicidad sobre seguros de viaje. Los seguros y la plataforma de comparación son de HelloSafe (HELLO SAFE SAS, ORIAS n.º 21008038), el mediador de seguros: cualquier póliza se contrata a través de HelloSafe, según sus condiciones y las de la aseguradora, y HelloSafe y las aseguradoras responden de los productos que se muestran.', 'PrideFly recibe de HelloSafe una comisión cuando contratas un seguro desde el sitio. El precio que pagas es el mismo que en la plataforma de HelloSafe.'] },
            { h: 'Quién lo gestiona', p: ['PrideFly lo gestiona Ownizo, Unipessoal Lda., una empresa portuguesa que gestiona también otros sitios de información sobre seguros de viaje. Los datos están en el aviso legal.'] },
            { h: 'Nuestras normas editoriales', list: ['Guías originales escritas para viajeros LGBTQ+, sin estereotipos.', 'Precios, opiniones, valoraciones y estadísticas siempre verdaderos.', 'La franquicia siempre se menciona y siempre está a la vista.', 'Los requisitos de entrada y las leyes se resumen con cuidado, y siempre indicamos las fuentes oficiales.'] }
        ]
    },
    ...legalPages,
    destinations: {
        lisbon: {
            name: 'Lisboa', country: 'Portugal', metaTitle: 'Lisboa LGBTQ+: guía de viaje y consejos de seguro | PrideFly',
            summary: 'Una capital relajada y acogedora, con el Pride en junio y un ambiente animado en Príncipe Real y Bairro Alto.',
            intro: 'Lisboa combina colinas, la luz del río y una vida social tranquila. El ambiente LGBTQ+ se concentra en Príncipe Real y Bairro Alto, con bares llenos hasta tarde, y las playas de la línea de Cascais y de la Costa da Caparica están muy cerca.',
            lgbt: 'Portugal legalizó el matrimonio entre personas del mismo sexo en 2010 y la adopción por parejas del mismo sexo en 2016, y tiene una protección sólida contra la discriminación. Lisboa es, en general, muy acogedora, y las muestras de afecto en público son habituales en el centro.',
            when: 'Junio es el mes con más movimiento: la marcha del Orgullo y la fiesta Arraial Lisboa Pride coinciden con las fiestas de los Santos Populares. La primavera y el principio del otoño son suaves y menos concurridos.',
            entry: 'Portugal forma parte del espacio Schengen. Los ciudadanos de la UE viajan con el DNI; muchas otras nacionalidades entran sin visado en estancias cortas, pero deben registrarse en los nuevos sistemas de entrada de la UE. Quien solicita visado debe presentar un seguro de viaje con asistencia médica.',
            insurance: [
                "Para el Arraial, comprueba el límite por objeto para tu móvil y la franquicia por robo.",
                'Si vienes de la UE, lleva la Tarjeta Sanitaria Europea (TSE): da acceso a la sanidad pública, pero no cubre la repatriación ni las clínicas privadas.',
                'Junio es temporada alta: revisa la cobertura de cancelación si reservas vuelos y alojamiento con antelación para el Pride.',
                'Hay muchos carteristas en los tranvías y miradores: revisa los límites de equipaje y objetos personales y la franquicia por objeto.',
                'Las calles empedradas y empinadas provocan muchas caídas: asegúrate de que los gastos médicos incluyen urgencias y seguimiento.'
            ]
        },
        madrid: {
            name: 'Madrid', country: 'España', metaTitle: 'Madrid LGBTQ+ y Orgullo (MADO): guía y consejos de seguro | PrideFly',
            summary: 'La casa del MADO, una de las mayores celebraciones del Orgullo de Europa, con Chueca como centro.',
            intro: 'Madrid es una capital que vive en la calle y hasta tarde. Chueca es desde hace décadas el corazón del Madrid LGBTQ+, con cafés, tiendas y terrazas, y la ciudad combina museos de primer nivel con una vida nocturna llena de energía.',
            lgbt: 'España legalizó el matrimonio entre personas del mismo sexo en 2005, uno de los primeros países del mundo en hacerlo. Madrid acogió el WorldPride en 2017 y se considera muy acogedora.',
            when: 'El Orgullo de Madrid (MADO) se celebra entre finales de junio y principios de julio, con una gran manifestación el sábado. Los veranos son muy calurosos; la primavera y el otoño son más agradables para pasear.',
            entry: 'España forma parte del espacio Schengen. En la frontera, a los visitantes de fuera de la UE se les puede pedir justificante de alojamiento, billete de vuelta y medios económicos suficientes. Quien solicita visado debe presentar un seguro de viaje con asistencia médica.',
            insurance: [
                "Para el MADO, suma las noches de hotel no reembolsables y compara el total con el límite de cancelación por persona.",
                'Durante el MADO se agotan vuelos y hoteles: revisa cuánto paga la póliza si tienes que cancelar por una causa cubierta, y la franquicia de la cancelación.',
                'Los golpes de calor y la deshidratación son un riesgo real en julio: los gastos médicos deben incluir urgencias.',
                'Los eventos multitudinarios atraen a carteristas: revisa si el móvil y el dinero están cubiertos y el límite por objeto.',
                'Si no resides en la UE, la sanidad privada en España puede ser cara: elige un límite médico acorde.'
            ]
        },
        barcelona: {
            name: 'Barcelona', country: 'España', metaTitle: 'Barcelona LGBTQ+: guía de viaje y consejos de seguro | PrideFly',
            summary: 'Playa, arquitectura y el "Gaixample", con el Pride en verano y grandes festivales LGBTQ+.',
            intro: 'Barcelona mezcla Gaudí, playas mediterráneas y una zona LGBTQ+ animada en el Eixample, a menudo llamada "Gaixample". La ciudad es también una buena base para visitar Sitges, a unos 40 minutos en tren.',
            lgbt: 'España tiene igualdad matrimonial desde 2005 y Cataluña cuenta con su propia ley contra la discriminación que protege a las personas LGBTQ+. Barcelona es, en general, muy acogedora.',
            when: 'El Pride de Barcelona suele celebrarse entre finales de junio y julio, y la ciudad acoge grandes festivales LGBTQ+ en verano. Agosto es muy caluroso y concurrido; mayo, junio y septiembre son más equilibrados.',
            entry: 'Barcelona está en el espacio Schengen: se aplican las mismas normas que en el resto de España. Guarda bien el pasaporte o el DNI, porque reponerlos lleva tiempo.',
            insurance: [
                'Barcelona tiene muchos hurtos de carteristas: revisa la cobertura de equipaje, el límite para objetos de valor y si hay que denunciar el robo a la policía en un plazo.',
                'Perder el pasaporte obliga a cambiar planes: revisa si la póliza cubre los gastos extra de obtener un documento de emergencia.',
                'Las entradas de festivales no suelen estar cubiertas por la cancelación estándar: lee la lista de gastos cubiertos.',
                'Los deportes acuáticos pueden requerir una opción adicional: revisa la lista de actividades excluidas.'
            ]
        },
        sitges: {
            name: 'Sitges', country: 'España', metaTitle: 'Sitges LGBTQ+: Carnaval, Pride y consejos de seguro | PrideFly',
            summary: 'Un pequeño pueblo costero con una larga historia LGBTQ+, famoso por su Carnaval y su Pride.',
            intro: 'Sitges es un pueblo blanco en la costa al sur de Barcelona, con playas, paseo marítimo y un casco antiguo compacto. Recibe a visitantes LGBTQ+ desde hace décadas y se combina fácilmente con una escapada a Barcelona.',
            lgbt: 'Se aplican las leyes españolas de igualdad matrimonial y contra la discriminación. Sitges es uno de los lugares más abiertamente LGBTQ+ friendly del Mediterráneo.',
            when: 'El Carnaval (febrero o marzo, según el año) y el Sitges Pride (normalmente en junio) son los momentos de más ambiente. El verano es temporada de playa; el invierno es tranquilo.',
            entry: 'Se aplican las normas Schengen. La mayoría de los visitantes llega al aeropuerto de Barcelona y sigue en tren o traslado.',
            insurance: [
                "Si combinas el Pride con un día de playa, revisa las exclusiones para objetos sin vigilancia y la franquicia del equipaje.",
                'Los hoteles pequeños suelen tener condiciones de cancelación estrictas: compara el límite de cancelación con lo que perderías.',
                'Los hurtos en la playa son frecuentes: revisa si los objetos dejados sin vigilancia están excluidos.',
                'Si alquilas un patinete, moto o bici, revisa si los accidentes están cubiertos y si se exige permiso de conducir.',
                'En Carnaval, un vuelo retrasado puede hacerte perder las noches principales: revisa la cobertura de retraso y de salida perdida.'
            ]
        },
        berlin: {
            name: 'Berlín', country: 'Alemania', metaTitle: 'Berlín LGBTQ+ y CSD: guía de viaje y consejos de seguro | PrideFly',
            summary: 'Una capital con una profunda historia queer, el barrio de Schöneberg y el famoso Christopher Street Day en julio.',
            intro: 'Berlín tiene una de las historias LGBTQ+ más ricas de Europa, desde los años veinte hasta hoy. Schöneberg, en torno a Nollendorfplatz, es la zona LGBTQ+ tradicional, y Kreuzberg y Neukölln suman un ambiente más joven y alternativo. Museos y memoriales cuentan la historia de la comunidad.',
            lgbt: 'Alemania aprobó el matrimonio entre personas del mismo sexo en 2017 y cuenta con una amplia protección contra la discriminación. Berlín se considera una de las ciudades más abiertas del mundo.',
            when: 'El desfile del Christopher Street Day (CSD) de Berlín suele celebrarse en julio, precedido por la fiesta callejera lésbica y gay de Schöneberg. Los inviernos son fríos y oscuros, pero llenos de cultura.',
            entry: 'Alemania forma parte del espacio Schengen. Quien solicita visado debe presentar un seguro de viaje con asistencia médica válido en todo el espacio Schengen.',
            insurance: [
                'Sin la TSE, una consulta o un ingreso se pagan a precio privado: elige el límite de gastos médicos en consecuencia.',
                'Noches de fiesta y eventos hasta tarde: revisa si la póliza tiene exclusiones relacionadas con el alcohol o las drogas y léelas con atención.',
                'En invierno, la nieve y el hielo pueden afectar a los vuelos: revisa la cobertura de retraso y de conexión perdida.',
                'Alquilar bici es muy habitual: revisa la cobertura de responsabilidad civil por si hieres a alguien o causas daños.'
            ]
        },
        paris: {
            name: 'París', country: 'Francia', metaTitle: 'París LGBTQ+: guía de viaje y consejos de seguro | PrideFly',
            summary: 'Le Marais, los museos y la Marche des Fiertés a finales de junio.',
            intro: 'París tiene un barrio LGBTQ+ histórico, Le Marais, con bares, librerías y cafés, junto a los museos y paseos que la convierten en una de las ciudades más visitadas del mundo.',
            lgbt: 'Francia legalizó el matrimonio y la adopción por parejas del mismo sexo en 2013. París es, en general, acogedora, y Le Marais es una zona LGBTQ+ visible y consolidada.',
            when: 'La marcha del Orgullo de París (Marche des Fiertés) suele celebrarse un sábado de finales de junio. La primavera y septiembre son agradables; el verano está muy concurrido.',
            entry: 'Francia forma parte del espacio Schengen. Quien solicita visado debe presentar un seguro de viaje con asistencia médica de al menos 30 000 €.',
            insurance: [
                'Las huelgas pueden afectar a vuelos y trenes en Francia: revisa si la póliza cubre retrasos o cancelaciones por huelga y cómo las define.',
                'Hay muchos carteristas en el metro y junto a los monumentos: revisa los límites de equipaje y la franquicia.',
                'Si vienes de la UE puedes usar la TSE, pero en Francia a menudo pagas primero y recuperas solo parte del coste: el seguro de viaje puede cubrir el resto.',
                'En una escapada cara, compara el límite de cancelación con el total que pagas por adelantado.'
            ]
        },
        amsterdam: {
            name: 'Ámsterdam', country: 'Países Bajos', metaTitle: 'Ámsterdam LGBTQ+ y Pride: guía y consejos de seguro | PrideFly',
            summary: 'El primer país con matrimonio igualitario, el Homomonument y el Canal Parade en agosto.',
            intro: 'Ámsterdam es compacta, se recorre a pie y está muy ligada a la historia LGBTQ+. El Homomonument, junto a la Westerkerk, recuerda a quienes fueron perseguidos por su sexualidad, y hay locales LGBTQ+ por todo el centro.',
            lgbt: 'Los Países Bajos fueron el primer país del mundo en abrir el matrimonio civil a las parejas del mismo sexo, en 2001. Ámsterdam es conocida por su apertura.',
            when: 'El Pride Amsterdam se celebra entre finales de julio y principios de agosto, con el famoso Canal Parade por los canales. La primavera trae la temporada de tulipanes; los inviernos son suaves pero lluviosos.',
            entry: 'Los Países Bajos están en el espacio Schengen. El aeropuerto de Schiphol es un gran centro de conexiones, así que muchos viajes incluyen escalas.',
            insurance: [
                'La bici está en todas partes: revisa las coberturas de accidentes personales y de responsabilidad civil, y si debes llevar casco para estar cubierto.',
                'El alojamiento durante el Pride es caro y a menudo no reembolsable: compara el límite de cancelación con tus gastos.',
                'Escalas en Schiphol: revisa la cobertura de conexión perdida si viajas con billetes separados.',
                'Los robos de bicis y móviles son frecuentes: revisa la franquicia y si los objetos deben estar bajo candado.'
            ]
        },
        london: {
            name: 'Londres', country: 'Reino Unido', metaTitle: 'Londres LGBTQ+, ETA y consejos de seguro | PrideFly',
            summary: 'Soho, una oferta cultural enorme y el Pride in London en verano. La mayoría de los visitantes necesita ahora una ETA.',
            intro: 'Londres tiene una escena LGBTQ+ enorme, con el Soho como centro histórico y barrios como Vauxhall o Dalston, cada uno con su carácter. Teatro, museos y parques llenan fácilmente un fin de semana largo.',
            lgbt: 'El matrimonio entre personas del mismo sexo es legal en Inglaterra y Gales desde 2014 y el Reino Unido tiene leyes de igualdad sólidas. Londres es, en general, muy acogedora.',
            when: 'El Pride in London suele celebrarse a finales de junio o principios de julio. El UK Black Pride y otros eventos de la comunidad tienen lugar durante el verano.',
            entry: 'El Reino Unido no forma parte de la UE ni del espacio Schengen. La mayoría de los visitantes que no necesitan visado, incluidos los ciudadanos de la UE, necesitan ahora una Autorización Electrónica de Viaje (ETA) antes de viajar. Los ciudadanos de la UE necesitan pasaporte (en general no se acepta el DNI).',
            insurance: [
                'La TSE se acepta para la atención sanitaria pública médicamente necesaria en el Reino Unido, pero no cubre la repatriación ni la sanidad privada.',
                'Sin ETA pueden negarte el embarque, y las pólizas no suelen cubrir la falta de documentos: solicítala con antelación.',
                'Las huelgas de trenes y el mal tiempo pueden alterar los planes: revisa la cobertura de retraso y de salida perdida.',
                'Londres es cara: si pagas por adelantado hoteles y espectáculos, compara el límite de cancelación con el total.'
            ]
        },
        'new-york': {
            name: 'Nueva York', country: 'Estados Unidos', metaTitle: 'Nueva York LGBTQ+: guía y consejos de seguro para EE. UU. | PrideFly',
            summary: 'Stonewall, la NYC Pride March en junio y una de las sanidades más caras del mundo.',
            intro: 'Se suele decir que el movimiento moderno por los derechos LGBTQ+ nació en Nueva York, en el Stonewall Inn, en 1969, hoy parte del Stonewall National Monument. Greenwich Village, Chelsea y Hell’s Kitchen tienen comunidades LGBTQ+ fuertes.',
            lgbt: 'El matrimonio entre personas del mismo sexo es legal en todo Estados Unidos desde 2015, y el estado de Nueva York tiene protecciones sólidas. Las normas sobre algunos temas varían entre estados, así que tenlo en cuenta si viajas a otras zonas del país.',
            when: 'La NYC Pride March se celebra el último domingo de junio y cierra un mes de eventos. El otoño es una época muy popular; los inviernos pueden ser muy fríos.',
            entry: 'Los ciudadanos de países del Visa Waiver Program necesitan un ESTA aprobado antes de viajar; el resto necesita visado. Comprueba que el nombre y los datos coinciden exactamente con el pasaporte.',
            insurance: [
                'La sanidad en EE. UU. es extremadamente cara: elige un límite de gastos médicos alto y comprueba que incluye la repatriación.',
                'Algunas pólizas exigen llamar a la línea de asistencia antes de ir al hospital: guarda el número antes de volar.',
                'Las tormentas de invierno pueden cancelar vuelos: revisa la cobertura de retraso y de conexión perdida.',
                'Si alquilas coche, revisa si la póliza cubre la franquicia del alquiler o si necesitas una cobertura aparte.'
            ]
        },
        miami: {
            name: 'Miami', country: 'Estados Unidos', metaTitle: 'Miami LGBTQ+: guía y seguro en temporada de huracanes | PrideFly',
            summary: 'Miami Beach, Art Déco y el Pride en primavera, con temporada de huracanes de junio a noviembre.',
            intro: 'Miami Beach combina arquitectura Art Déco, playas largas y una presencia LGBTQ+ animada, sobre todo en South Beach. Wilton Manors, cerca de Fort Lauderdale, es otra comunidad LGBTQ+ conocida en la zona.',
            lgbt: 'La igualdad matrimonial se aplica en todo EE. UU. Florida ha aprobado en los últimos años varias leyes que afectan a las personas LGBTQ+, en particular a las personas trans, aunque Miami Beach sigue siendo un destino acogedor. Consulta las recomendaciones actuales antes de ir.',
            when: 'El Miami Beach Pride suele celebrarse en primavera. El invierno y la primavera son las temporadas más populares; la temporada de huracanes del Atlántico va de junio a noviembre.',
            entry: 'Se aplican las mismas normas de entrada de EE. UU.: ESTA para ciudadanos del Visa Waiver Program y visado para el resto.',
            insurance: [
                '¿Reservas en temporada de huracanes? Revisa si la póliza cubre la cancelación o interrupción por una tormenta con nombre, y hasta cuándo debes contratar el seguro para que se aplique.',
                'Los costes médicos en EE. UU. son muy altos: elige un límite médico elevado.',
                'Sol, calor y actividades acuáticas: revisa las exclusiones de algunos deportes náuticos.',
                'Hurtos en la playa: revisa si los objetos dejados sin vigilancia están excluidos.'
            ]
        },
        'gran-canaria': {
            name: 'Gran Canaria', country: 'España (Canarias)', metaTitle: 'Gran Canaria LGBTQ+, Maspalomas Pride y consejos de seguro | PrideFly',
            summary: 'Sol de invierno en Maspalomas y Playa del Inglés, con el Maspalomas Pride en mayo.',
            intro: 'Gran Canaria tiene sol todo el año, dunas y playas. Playa del Inglés y Maspalomas, en el sur de la isla, están entre las zonas de vacaciones LGBTQ+ más conocidas de Europa, con muchos bares y locales en torno al Yumbo Centre.',
            lgbt: 'Se aplican las leyes españolas de igualdad matrimonial y contra la discriminación. El sur de la isla es muy acogedor.',
            when: 'El Maspalomas Pride suele celebrarse en mayo, y el Winter Pride en noviembre. El invierno es temporada alta para quienes huyen del frío del norte de Europa.',
            entry: 'Canarias forma parte de España y del espacio Schengen, aunque tiene normas aduaneras especiales.',
            insurance: [
                'Si vienes de la UE puedes usar la TSE en la sanidad pública, pero muchas clínicas privadas de las zonas turísticas no la aceptan: la cobertura médica evita pagar por adelantado.',
                'Vuelos largos desde el norte de Europa: revisa la cobertura de retraso y de salida perdida.',
                'Sol y calor: los gastos médicos deben incluir urgencias.',
                'Si alquilas coche o moto, revisa las coberturas de accidentes y de responsabilidad civil.'
            ]
        },
        mykonos: {
            name: 'Mykonos', country: 'Grecia', metaTitle: 'Mykonos LGBTQ+: guía y seguro de viaje para las islas | PrideFly',
            summary: 'Una isla griega famosa por sus playas y su vida nocturna. Los casos médicos graves suelen trasladarse al continente.',
            intro: 'Mykonos, en las Cícladas, combina callejuelas blancas, molinos y playas con una vida nocturna internacional. Recibe a viajeros LGBTQ+ desde hace décadas y la temporada se concentra en verano.',
            lgbt: 'Grecia legalizó el matrimonio entre personas del mismo sexo en 2024. Mykonos es uno de los lugares más LGBTQ+ friendly del país.',
            when: 'La temporada va de mayo a octubre, con el pico en julio y agosto. Fuera de temporada muchos locales cierran.',
            entry: 'Grecia está en el espacio Schengen. La mayoría de los visitantes llega vía Atenas, en avión o ferry.',
            insurance: [
                'Los servicios sanitarios de la isla son limitados: los casos graves pueden requerir traslado a Atenas. Asegúrate de que el transporte sanitario y la repatriación están incluidos con un límite alto.',
                'Los ferris pueden cancelarse por el viento (el meltemi): revisa la cobertura de retraso y de conexión perdida.',
                'Los accidentes de quad y moto son frecuentes: revisa si están cubiertos y si se exigen permiso y casco.',
                'Los precios en temporada alta son elevados: compara el límite de cancelación con lo que pagas por adelantado.'
            ]
        },
        rio: {
            name: 'Río de Janeiro', country: 'Brasil', metaTitle: 'Río de Janeiro LGBTQ+: guía de viaje y consejos de seguro | PrideFly',
            summary: 'Ipanema, el Carnaval y una gran comunidad LGBTQ+, con precauciones de seguridad que conviene tomar en serio.',
            intro: 'Río de Janeiro es una de las ciudades más bonitas del mundo, con playas, montañas y un Carnaval famoso. La zona de la Rua Farme de Amoedo, en Ipanema, es un punto de encuentro LGBTQ+ conocido.',
            lgbt: 'El matrimonio entre personas del mismo sexo es posible en Brasil desde 2013 y la discriminación contra las personas LGBTQ+ se trata como delito. Al mismo tiempo, las organizaciones de derechos humanos registran niveles elevados de violencia contra personas LGBTQ+, sobre todo personas trans, así que mantente alerta.',
            when: 'El Carnaval se celebra en febrero o marzo, según el año, y es la época más famosa y concurrida. La marcha del Orgullo de Río, en Copacabana, cambia de fecha cada año: confírmala con la organización.',
            entry: 'Los ciudadanos de la UE pueden visitar Brasil sin visado en estancias cortas. Desde abril de 2025, los ciudadanos de Estados Unidos, Canadá y Australia necesitan un visado electrónico. Comprueba las normas para tu nacionalidad.',
            insurance: [
                'Los buenos hospitales privados son caros para los visitantes: elige un límite de gastos médicos sólido.',
                'Los robos de móviles y bolsos son frecuentes en las multitudes y en las playas: revisa los límites para electrónica y si se exige denuncia policial.',
                'En Carnaval, vuelos y alojamiento se pagan por adelantado y son caros: revisa los límites de cancelación.',
                'Comprueba si la línea de asistencia atiende en portugués y en tu idioma las 24 horas.'
            ]
        },
        'sao-paulo': {
            name: 'São Paulo', country: 'Brasil', metaTitle: 'São Paulo LGBTQ+ y su desfile del Orgullo: guía y seguro | PrideFly',
            summary: 'Sede de uno de los desfiles del Orgullo más grandes del mundo, en la Avenida Paulista.',
            intro: 'São Paulo es la mayor ciudad de Brasil, con restaurantes, museos y una vida nocturna que no para en toda la semana. La zona de la Rua Frei Caneca y la Avenida Paulista es el corazón del São Paulo LGBTQ+.',
            lgbt: 'Se aplican las protecciones brasileñas en materia de matrimonio y contra la discriminación. Como en Río, las organizaciones de derechos humanos registran niveles elevados de violencia contra personas LGBTQ+, así que toma las precauciones habituales, sobre todo de noche.',
            when: 'El desfile del Orgullo LGBT+ de São Paulo suele celebrarse en junio en la Avenida Paulista y es uno de los mayores del mundo. La ciudad se puede visitar todo el año.',
            entry: 'Las mismas normas que en el resto de Brasil: sin visado para ciudadanos de la UE en estancias cortas; visado electrónico para ciudadanos de EE. UU., Canadá y Australia desde abril de 2025.',
            insurance: [
                'En eventos muy grandes es frecuente perder documentos o el móvil: revisa los límites de equipaje y la cobertura de documentos de emergencia.',
                'Los hospitales privados de São Paulo son buenos pero caros: elige un límite médico adecuado.',
                'Las lluvias fuertes de verano pueden causar inundaciones y retrasos: revisa la cobertura de retraso.',
                'En viajes que combinan varias ciudades brasileñas, comprueba que los vuelos nacionales están cubiertos.'
            ]
        },
        bangkok: {
            name: 'Bangkok', country: 'Tailandia', metaTitle: 'Bangkok LGBTQ+: entrada en Tailandia y consejos de seguro | PrideFly',
            summary: 'La ley de igualdad matrimonial de Tailandia entró en vigor en 2025. El Bangkok Pride se celebra en junio.',
            intro: 'Bangkok combina templos, mercados, comida callejera y una gran vida nocturna LGBTQ+, sobre todo en Silom. También es la puerta de entrada a las islas tailandesas y al resto del Sudeste Asiático.',
            lgbt: 'La ley de igualdad matrimonial de Tailandia entró en vigor en enero de 2025, la primera del Sudeste Asiático. El país es conocido por la visibilidad de su comunidad LGBTQ+, aunque fuera de las grandes ciudades las actitudes pueden ser más conservadoras.',
            when: 'El Bangkok Pride se celebra en junio. De noviembre a febrero es la época más fresca y seca; abril es el mes más caluroso y es cuando se celebra el Songkran (Año Nuevo tailandés).',
            entry: 'Muchas nacionalidades, incluidos los ciudadanos de la UE, pueden entrar en Tailandia sin visado durante un tiempo limitado, pero la duración permitida ha cambiado recientemente. Todos los visitantes extranjeros deben rellenar online la Thailand Digital Arrival Card (TDAC) antes de llegar.',
            insurance: [
                'Los hospitales privados de Bangkok son excelentes pero caros: la cobertura médica es imprescindible.',
                'Los accidentes de moto son una de las principales causas de siniestros en Tailandia: revisa si las motos están cubiertas y si necesitas permiso válido y casco.',
                'Vuelos de largo radio con escalas: revisa la cobertura de conexión perdida.',
                'Si vas a las islas, revisa la cobertura de deportes acuáticos y de evacuación médica.'
            ]
        }
    },
    guides: {
        compare: {
            title: 'Cómo comparar seguros de viaje, paso a paso',
            metaTitle: 'Cómo comparar seguros de viaje (lista para viajeros LGBTQ+) | PrideFly',
            description: 'Una lista práctica para comparar seguros de viaje: límites médicos, repatriación, cancelación, franquicia, exclusiones y quién cuenta como pareja o familia.',
            intro: 'Comparar seguros de viaje solo por el precio es el error más común. Dos pólizas pueden costar lo mismo y dejarte facturas muy distintas cuando algo sale mal. Usa esta lista con cualquier aseguradora.',
            blocks: [
                { h: '1. Empieza por el viaje, no por el precio', p: ['Apunta adónde vas, cuánto tiempo, con quién viajas y cuánto pagas por adelantado (vuelos, alojamiento, eventos). Estas cuatro respuestas deciden qué coberturas importan más.'] },
                { h: '2. Gastos médicos y repatriación', p: ['Es la cobertura más importante. Revisa el límite de gastos médicos en el extranjero y que incluya la repatriación o el transporte sanitario. Para Estados Unidos, Canadá o destinos de largo radio, elige límites altos. Para solicitar un visado Schengen, la póliza debe cubrir al menos 30 000 €.'] },
                { h: '3. La franquicia de cada cobertura', p: ['La franquicia es lo que pagas tú en cada siniestro. Puede ser distinta en gastos médicos, equipaje y cancelación. Compárala con el mismo cuidado que el precio: una póliza más barata con una franquicia alta puede salirte más cara. Consulta [nuestra guía de la franquicia](guide:excess).'] },
                { h: '4. Cancelación: causas cubiertas y límites', p: ['La cancelación solo paga por las causas previstas en la póliza (por ejemplo, una enfermedad grave). Revisa la lista, el importe máximo y si cubre la enfermedad de tu pareja o de un familiar, y cómo los define la póliza. Más en [cancelaciones y retrasos](guide:cancellation).'] },
                { h: '5. Quién está cubierto', p: ['Si viajas en pareja o con amistades, mira cómo define la póliza "pareja", "familia" y "acompañante de viaje". Algunas exigen estar casados o vivir en el mismo domicilio. Consulta [parejas y familia elegida](guide:couples).'] },
                { h: '6. Exclusiones', list: ['Enfermedades preexistentes y si hay que declararlas.', 'Deportes y actividades (motos, buceo, esquí).', 'Incidentes relacionados con alcohol o drogas.', 'Viajes a países con recomendación oficial de no viajar.', 'Objetos de valor dejados sin vigilancia.'] },
                { h: '7. Asistencia y siniestros', p: ['Comprueba que hay una línea de asistencia 24 horas, en qué idiomas, y cómo se declara un siniestro. Guarda facturas y denuncias: casi todos los siniestros las piden.'] },
                { h: 'Lista rápida', list: ['Límite médico adecuado al destino', 'Repatriación incluida', 'Franquicia conocida en cada cobertura', 'Causas y límite de cancelación', 'Definición de pareja y familia', 'Principales exclusiones leídas', 'Número de asistencia 24 horas guardado'] }
            ]
        },
        excess: {
            title: 'La franquicia explicada: lo que pagas tú',
            metaTitle: 'La franquicia del seguro de viaje explicada | PrideFly',
            description: 'Qué es la franquicia en el seguro de viaje, cómo funciona en gastos médicos, equipaje y cancelación, y por qué debes revisarla siempre antes de contratar.',
            intro: 'La franquicia es la parte de un siniestro que pagas tú antes de que la aseguradora pague el resto. Es una de las cifras más importantes de una póliza y una de las más fáciles de pasar por alto. En PrideFly siempre la incluimos.',
            blocks: [
                { h: 'Cómo funciona', p: ['Si tu póliza tiene una franquicia de 100 € en equipaje y reclamas 400 € por una maleta robada, la aseguradora paga 300 € y tú pagas 100 €. Estas cifras son solo un ejemplo: cada póliza fija las suyas.'] },
                { h: 'Puede cambiar según la cobertura', p: ['La misma póliza puede no tener franquicia en gastos médicos, tener una franquicia fija en equipaje y un porcentaje en cancelación. Lee el cuadro de garantías línea por línea.'] },
                { h: 'Por siniestro, por persona o por viaje', p: ['Comprueba si la franquicia se aplica por siniestro, por persona o por viaje. Para una pareja que reclama dos maletas, una franquicia por persona puede pagarse dos veces.'] },
                { h: 'Precio más bajo, franquicia más alta', p: ['Las pólizas más baratas suelen tener una franquicia más alta. Algunas aseguradoras permiten pagar más para reducirla o eliminarla. Compara el coste total: el precio más la franquicia que podrías pagar de forma realista.'] },
                { h: 'Nuestra norma', p: ['En nuestras guías, la franquicia se menciona siempre y siempre está a la vista. Al comparar ofertas en el comparador de HelloSafe, busca la franquicia de cada cobertura y confírmala en los documentos de la póliza antes de contratar, aunque la información esté en otro idioma.'] }
            ]
        },
        safety: {
            title: 'Viajar con seguridad a países donde ser LGBTQ+ es delito',
            metaTitle: 'Seguridad LGBTQ+ en viajes a países de riesgo | PrideFly',
            description: 'Orientación práctica y basada en hechos para viajeros LGBTQ+ que visitan países que castigan las relaciones entre personas del mismo sexo o restringen la expresión LGBTQ+, y qué revisar en el seguro de viaje.',
            intro: 'Muchos viajeros LGBTQ+ visitan, trabajan o hacen escala en países donde las relaciones entre personas del mismo sexo son ilegales o donde se restringe la expresión LGBTQ+. Esta guía no pretende decirte adónde no ir. Pretende ayudarte a decidir con buena información y a viajar con más seguridad.',
            blocks: [
                { h: 'Conoce la ley del destino', p: ['Según la base de datos de ILGA World, decenas de países siguen castigando las relaciones consentidas entre personas del mismo sexo. Entre ellos hay destinos de vacaciones o de escala populares, como Emiratos Árabes Unidos, Catar, Marruecos, Malasia, Maldivas y Jamaica. En algunos países, como Irán, Arabia Saudí y Uganda, la ley prevé la pena de muerte en ciertos casos.', 'En otros lugares la ley se dirige contra la expresión y no contra las relaciones: Rusia, por ejemplo, ha declarado extremista al "movimiento LGBT internacional", y Hungría ha restringido las marchas del Orgullo. Las personas trans y no binarias pueden afrontar riesgos específicos con los documentos y los controles.'] },
                { h: 'Lee las recomendaciones oficiales de viaje', p: ['Las recomendaciones de viaje de los gobiernos suelen tener un apartado para viajeros LGBTQ+. Lee las de tu país y, si te sirve, las de otros: por ejemplo, las del Ministerio de Asuntos Exteriores de España, el Foreign Office británico, el Ministerio de Europa y Asuntos Exteriores francés o el Auswärtiges Amt alemán. Inscribe tu viaje en el servicio de registro de viajeros de tu país, si existe (en España, el Registro de Viajeros).'] },
                { h: 'Precauciones prácticas', list: ['Cuidado con las apps de citas: en algunos países la policía y delincuentes las han usado para tender trampas.', 'Piensa en lo que hay en tu móvil y en tus redes sociales si pueden revisarse los dispositivos en la frontera.', 'Reserva alojamiento que acepte parejas; con dos camas evitas preguntas en el check-in.', 'Lleva contigo el contacto de tu embajada o consulado y de la línea de asistencia de tu aseguradora.', 'Comparte tu itinerario con alguien de confianza.'] },
                { h: 'Seguro de viaje en estos destinos', p: ['Comprueba si la póliza sigue siendo válida si tu gobierno desaconseja todos los viajes, o los no esenciales, al destino: muchas pólizas excluyen esas zonas. Mira también cómo gestiona el servicio de asistencia las emergencias con discreción y en qué idiomas.', 'Lee cómo trata la póliza los incidentes derivados de actos ilegales. Pregunta directamente a la aseguradora si la redacción no es clara: tienes derecho a una respuesta clara antes de contratar.'] },
                { h: 'Si algo sale mal', p: ['Contacta con tu embajada o consulado lo antes posible y, después, con la línea de asistencia de tu aseguradora. Guarda copias de todos los documentos y denuncias.'] }
            ]
        },
        visas: {
            title: 'Visados y requisitos de entrada: qué tiene que ver el seguro de viaje',
            metaTitle: 'Visados, ETIAS, ESTA, ETA del Reino Unido y seguro de viaje | PrideFly',
            description: 'El seguro exigido para el visado Schengen, los sistemas de entrada de la UE (EES y ETIAS), el ESTA de EE. UU., la ETA del Reino Unido y otras autorizaciones de viaje explicados para viajeros LGBTQ+.',
            intro: 'Cada vez más países piden una autorización online antes del viaje, y algunos exigen un justificante de seguro de viaje. Resuélvelo mucho antes de salir: la falta de un documento rara vez la cubre el seguro.',
            blocks: [
                { h: 'Visado Schengen: el seguro es obligatorio', p: ['Si necesitas visado Schengen, debes presentar un seguro de viaje con asistencia médica válido en todos los países Schengen, con al menos 30 000 € de cobertura para urgencias médicas y repatriación, durante toda la estancia. Pide a la aseguradora un certificado que indique estos puntos.'] },
                { h: 'EES y ETIAS', p: ['El Sistema de Entradas y Salidas de la UE (EES) registra en la frontera a los visitantes de fuera de la UE, con huellas dactilares y fotografía. ETIAS, una autorización de viaje para visitantes exentos de visado, está prevista para el último trimestre de 2026, con un periodo de transición. Comprueba la situación actual en el sitio oficial de la UE, travel-europe.europa.eu, y evita los sitios no oficiales que cobran tasas extra.'] },
                { h: 'Estados Unidos: ESTA o visado', p: ['Los ciudadanos de países del Visa Waiver Program necesitan un ESTA aprobado; el resto necesita visado. Solicítalo en el sitio oficial del gobierno y comprueba que todos los datos coinciden con el pasaporte.'] },
                { h: 'Reino Unido: ETA', p: ['La mayoría de los visitantes que no necesitan visado, incluidos los ciudadanos de la UE, necesitan una Autorización Electrónica de Viaje antes de ir al Reino Unido. Los ciudadanos de la UE deben viajar con pasaporte.'] },
                { h: 'Otros destinos', p: ['Canadá (eTA), Australia (ETA o eVisitor), Brasil (visado electrónico para algunas nacionalidades desde 2025) y Tailandia (tarjeta digital de llegada) tienen sus propias normas. Algunos países exigen en la frontera un justificante de seguro o de medios económicos.'] },
                { h: 'Nombres, marcadores de género y documentos', p: ['El nombre del billete, de la autorización y del seguro debe coincidir exactamente con el pasaporte. Si has cambiado de nombre o de marcador de género, viaja con el pasaporte actualizado y asegúrate de que todas las reservas lo usan. Algunos países pueden no reconocer el marcador de género "X": compruébalo antes de salir.'] },
                { h: 'VIH y requisitos de entrada', p: ['Un pequeño número de países mantiene restricciones de entrada o residencia relacionadas con el VIH, normalmente para estancias largas. Si te afecta, consulta fuentes oficiales u organizaciones que siguen estas normas antes de pedir el visado.'] }
            ]
        },
        cancellation: {
            title: 'Cancelación del viaje, retrasos y conexiones perdidas',
            metaTitle: 'Cobertura de cancelación y retraso de vuelos explicada | PrideFly',
            description: 'Qué cubre el seguro de cancelación, la diferencia entre el seguro y los derechos de los pasajeros en la UE, y qué revisar en viajes y eventos Pride.',
            intro: 'La cobertura de cancelación reembolsa los gastos pagados por adelantado que pierdes si no puedes viajar por una causa prevista en la póliza. La cobertura de retraso ayuda con gastos extra cuando tu viaje se complica. Ninguna lo cubre todo, así que conviene saber dónde están los límites.',
            blocks: [
                { h: 'Qué suele cubrir la cancelación', p: ['Las pólizas enumeran las causas cubiertas, como enfermedad grave, accidente o fallecimiento de la persona asegurada o de un familiar cercano, o ciertos sucesos graves en casa. Cambiar de opinión no es una de ellas. Lee la lista y cómo se define "familiar cercano".'] },
                { h: 'Contrata pronto', p: ['La cobertura de cancelación suele empezar cuando contratas la póliza. Si reservas un viaje Pride con meses de antelación, contratar el seguro al mismo tiempo te protege durante más tiempo. Algunas aseguradoras fijan un plazo tras la reserva.'] },
                { h: 'Si se cancela un evento', p: ['Si un festival o un evento Pride se cancela o cambia de fecha, a menudo eso no es, por sí solo, una causa cubierta para cancelar el viaje. Revisa las condiciones de la entrada y la lista de causas cubiertas.'] },
                { h: 'Retrasos de vuelos: el seguro y tus derechos', p: ['Según las normas de la UE (Reglamento 261/2004), los pasajeros de vuelos que salen de la UE, o que llegan a ella con una aerolínea europea, pueden tener derecho a asistencia y a una compensación de 250 € a 600 € por retrasos largos o cancelaciones, salvo circunstancias extraordinarias. Eso se reclama a la aerolínea. El seguro de viaje puede añadir cobertura para gastos extra, como una noche de hotel o una conexión perdida, según la póliza. La UE está debatiendo cambios en estas normas, así que comprueba la versión vigente.'] },
                { h: 'Conexiones perdidas', p: ['Si viajas con billetes separados, las aerolíneas no responden de una conexión perdida. Algunas pólizas la cubren, con condiciones sobre el tiempo mínimo de conexión.'] },
                { h: 'Lista de comprobación', list: ['Causas cubiertas y definición de familiares', 'Importe máximo por persona', 'Franquicia en la cancelación', 'Retraso: a partir de cuántas horas y cuánto paga', 'Conexión perdida con billetes separados'] }
            ]
        },
        medical: {
            title: 'Asistencia médica y viajar con medicación',
            metaTitle: 'Asistencia médica en viaje y medicación, incluida la del VIH | PrideFly',
            description: 'Cómo funciona la cobertura médica en viaje, las enfermedades preexistentes y la planificación práctica para viajar con medicación, incluido el tratamiento del VIH y la PrEP. Información para planificar el viaje; el consejo médico lo da tu médico.',
            intro: 'Los gastos médicos y la repatriación son el núcleo del seguro de viaje. Si tomas medicación habitual, incluido el tratamiento del VIH o la PrEP, un poco de planificación evita problemas en la frontera y en el extranjero. Esta guía trata de planificación de viajes; para consejo médico, habla con tu médico sobre tu salud.',
            blocks: [
                { h: 'Gastos médicos y repatriación', p: ['Revisa el límite de gastos médicos, si se incluyen el transporte sanitario y la repatriación, y si debes llamar a la línea de asistencia antes del tratamiento. En EE. UU. y otros destinos caros, los límites altos marcan la diferencia.'] },
                { h: 'TSE y seguro de viaje', p: ['Si vives en la UE, lleva la Tarjeta Sanitaria Europea en tus viajes por Europa. Da acceso a la sanidad pública en las mismas condiciones que los residentes, pero no cubre la repatriación, las clínicas privadas ni los gastos del viaje. El seguro de viaje la complementa.'] },
                { h: 'Enfermedades preexistentes', p: ['Muchas pólizas piden declarar las enfermedades preexistentes, y algunas las excluyen o las limitan. Responde con sinceridad: una enfermedad no declarada puede llevar al rechazo de un siniestro. La información médica que declaras es un dato sensible protegido por la ley.'] },
                { h: 'Viajar con medicación', list: ['Lleva medicación suficiente para todo el viaje y unos días más.', 'Guárdala en el equipaje de mano, en su envase original.', 'Lleva la receta o un informe médico, preferiblemente en inglés, con el nombre genérico de cada medicamento.', 'Comprueba las normas del destino: algunos países limitan las cantidades o prohíben ciertas sustancias.', 'Si la medicación necesita frío, planifica el trayecto.'] },
                { h: 'Tratamiento del VIH y PrEP', p: ['Las personas con VIH pueden viajar a la mayoría de los países sin restricciones, pero algunos todavía tienen normas de entrada o residencia relacionadas con el VIH, normalmente para estancias largas. En viajes cortos, lo esencial es llevar medicación suficiente, llevar los documentos y saber cómo conseguir ayuda si la pierdes. Revisa cómo trata tu póliza las enfermedades existentes y pregunta a la aseguradora si algo no está claro.'] },
                { h: 'Salud sexual de viaje', p: ['Infórmate de dónde hay una clínica o farmacia en el destino y guarda el número de la línea de asistencia de tu aseguradora, que normalmente puede orientarte hacia servicios médicos.'] }
            ]
        },
        baggage: {
            title: 'Cobertura de equipaje: maletas perdidas, retrasadas o robadas',
            metaTitle: 'La cobertura de equipaje del seguro de viaje explicada | PrideFly',
            description: 'Qué paga la cobertura de equipaje por pérdida, retraso o robo, los límites por objeto, la franquicia y qué hacer en el aeropuerto.',
            intro: 'La cobertura de equipaje te ayuda cuando tu maleta se pierde, se daña, llega tarde o te la roban. Los límites suelen ser más bajos de lo que se cree, así que revísalos antes de confiar en una póliza para ropa cara o aparatos electrónicos.',
            blocks: [
                { h: 'Equipaje retrasado', p: ['Si tu maleta llega tarde, algunas pólizas pagan compras de primera necesidad a partir de un retraso mínimo. Guarda los tiques y el parte de la aerolínea (PIR) emitido en el aeropuerto.'] },
                { h: 'Equipaje perdido o dañado', p: ['La aerolínea es la primera responsable, según las normas internacionales. El seguro de viaje puede cubrir el resto, hasta su límite y tras la franquicia. Declara el problema en el aeropuerto antes de salir de la sala de recogida de equipajes.'] },
                { h: 'Robo', p: ['En caso de robo, las aseguradoras suelen exigir una denuncia policial en un plazo determinado. Los objetos dejados sin vigilancia, por ejemplo en la playa o en el coche, a menudo están excluidos.'] },
                { h: 'Límites por objeto y objetos de valor', p: ['La mayoría de las pólizas tiene un límite por objeto y un límite más bajo para objetos de valor como móviles, cámaras y joyas. Para la ropa de festival o equipos caros, mira si te compensa una cobertura aparte.'] },
                { h: 'Lista de comprobación', list: ['Límite total de equipaje', 'Límites por objeto y para objetos de valor', 'Franquicia en equipaje', 'Retraso: a partir de cuántas horas', 'Plazo para denunciar un robo'] }
            ]
        },
        couples: {
            title: 'Parejas, familia elegida y documentos',
            metaTitle: 'Seguro de viaje para parejas LGBTQ+ y familia elegida | PrideFly',
            description: 'Cómo definen los seguros de viaje la pareja, la familia y los acompañantes, las pólizas para parejas y familias, y viajar con documentos que coinciden con tu nombre y tu género.',
            intro: 'Muchas personas LGBTQ+ viajan con una pareja con la que no están casadas, o con su familia elegida: las amistades que son familia. Las pólizas tienen sus propias definiciones, y cuentan cuando hay que cancelar o reclamar.',
            blocks: [
                { h: "Antes de reservar", p: ["Si un amigo con quien compartes hotel enferma antes de salir, busca la definición de acompañante y comprueba si debéis figurar en la misma reserva. Si viajáis en pareja, revisad qué justificante de domicilio exige la póliza."] },
                { h: '¿Quién es "pareja" para la aseguradora?', p: ['Algunas pólizas solo cubren al cónyuge; otras incluyen a la pareja de hecho o a una pareja que vive en el mismo domicilio, a veces durante un tiempo mínimo. Si no estáis casados, revisa la definición antes de contratar una póliza para parejas.'] },
                { h: 'Cancelar por alguien a quien quieres', p: ['La cancelación suele cubrir la enfermedad grave o el fallecimiento de un "familiar cercano". A menudo eso significa cónyuges, padres, hijos y hermanos. La familia elegida puede no contar. Si alguien importante para ti no entra en la definición, plantéate asegurarlo como acompañante de viaje o pregunta a la aseguradora.'] },
                { h: 'Pólizas para parejas, grupos y familias', p: ['Las pólizas para parejas y familias pueden salir más baratas que pólizas separadas. Comprueba si una póliza "familiar" exige vínculos legales o un domicilio común, y si cada persona tiene los límites completos o un límite compartido.'] },
                { h: 'Nombres y marcadores de género', p: ['Tu nombre y tus datos deben coincidir con el pasaporte en los billetes, las autorizaciones y la póliza. Si tu pasaporte aún no se ha actualizado tras un cambio de nombre o de género, reserva con el nombre del pasaporte con el que vas a viajar. Lleva documentos de apoyo si te resulta útil.'] },
                { h: 'Decisiones médicas en el extranjero', p: ['En algunos países, una pareja no casada puede no ser reconocida como familiar en el hospital. Plantéate llevar un documento que indique a quién hay que contactar y, cuando sea posible, documentos legales que reconozcan vuestra relación.'] }
            ]
        },
        pride: {
            title: 'Viajes y eventos Pride: guía para planificar',
            metaTitle: 'Calendario de viajes y eventos Pride con consejos de seguro | PrideFly',
            description: 'Cuándo suelen celebrarse los grandes eventos Pride, cómo planificar un viaje Pride y qué revisar en el seguro de viaje para eventos multitudinarios.',
            intro: 'Los viajes Pride están entre los más especiales del año, y también entre los más concurridos: vuelos y hoteles se agotan y los precios suben. Planifica con tiempo y elige un seguro acorde con lo que pagas por adelantado.',
            blocks: [
                { h: "Antes de reservar", p: ["Imagina que se cancela el desfile pero tu vuelo sigue en pie. Busca ese motivo en la cláusula de cancelación. Suma los gastos no reembolsables admisibles y comprueba si la franquicia se aplica por persona o por siniestro."] },
                { h: 'Cuándo suelen ser los grandes eventos', list: ['Febrero/marzo: Carnaval de Sitges y Carnaval de Río de Janeiro.', 'Mayo: Maspalomas Pride, en Gran Canaria.', 'Junio: Lisboa, París, Nueva York, São Paulo, Bangkok y muchas otras ciudades.', 'Finales de junio/julio: Madrid (MADO), Londres, Barcelona.', 'Julio: Christopher Street Day de Berlín.', 'Finales de julio/agosto: Pride Amsterdam y el Canal Parade.'] },
                { h: 'Confirma las fechas', p: ['Las fechas cambian cada año: confírmalas siempre con la organización oficial antes de reservar.'] },
                { h: 'Consejos para planificar', list: ['Reserva vuelos y alojamiento con tiempo y revisa las condiciones de cancelación.', 'Elige alojamiento cerca de los eventos o con buen transporte nocturno.', 'Bebe agua, usa protector solar y haz pausas: los eventos de verano son largos y calurosos.', 'Acordad un punto de encuentro en el grupo por si los móviles dejan de funcionar.'] },
                { h: 'Seguro para viajes Pride', p: ['Compara el límite de cancelación con lo que pagas por adelantado, la franquicia del equipaje y del móvil, y los gastos médicos para urgencias. Si el evento se cancela, a menudo eso no es, por sí solo, una causa cubierta: lee la póliza. Consulta también [cancelaciones y retrasos](guide:cancellation).'] },
                { h: 'WorldPride y EuroPride', p: ['El WorldPride y el EuroPride cambian de ciudad anfitriona y atraen a visitantes de todo el mundo. Si piensas ir, reserva con tiempo y comprueba los requisitos de visado y entrada del país anfitrión.'] }
            ]
        },
        capitals: {
            title: 'Capitales LGBTQ+ friendly para tu próxima escapada',
            metaTitle: 'Capitales LGBTQ+ friendly en Europa y el mundo | PrideFly',
            description: 'Capitales europeas y del mundo conocidas por acoger bien a viajeros LGBTQ+, con el contexto legal y los puntos del seguro de viaje de cada una.',
            intro: 'Las capitales suelen ser donde los derechos, las comunidades y la cultura LGBTQ+ son más visibles. Estas ciudades combinan un ambiente acogedor con buenas conexiones. Cada una tiene sus propios puntos prácticos en el seguro.',
            blocks: [
                { h: 'Lisboa, Madrid, París y Berlín', p: ['[Lisboa](dest:lisbon), [Madrid](dest:madrid), [París](dest:paris) y [Berlín](dest:berlin) están en el espacio Schengen y tienen igualdad matrimonial. Si vienes de la UE puedes usar la TSE en la sanidad pública, pero no cubre la repatriación: el seguro de viaje cubre lo que falta.'] },
                { h: 'Ámsterdam y Londres', p: ['[Ámsterdam](dest:amsterdam) es la capital del primer país que abrió el matrimonio a las parejas del mismo sexo, en 2001. [Londres](dest:london) tiene una de las mayores escenas del mundo, pero la mayoría de los visitantes necesita ahora una ETA antes de viajar.'] },
                { h: 'Más capitales europeas', p: ['Copenhague (Dinamarca fue el primer país en crear las uniones registradas, en 1989), Reikiavik (Islandia tiene igualdad matrimonial desde 2010), Bruselas (Bélgica, desde 2003), Dublín (Irlanda aprobó la igualdad matrimonial en referéndum en 2015) y Viena (Austria, desde 2019) también son buenas opciones.'] },
                { h: 'Fuera de Europa', p: ['[Bangkok](dest:bangkok) es la capital del primer país del Sudeste Asiático con igualdad matrimonial (2025). Buenos Aires (Argentina, 2010) y Ciudad de México (que aprobó el matrimonio igualitario en 2009) están entre las capitales más acogedoras de América Latina. Para capitales de largo radio, elige límites médicos altos.'] },
                { h: 'Seguro para escapadas urbanas', list: ['Robos y carteristas: revisa los límites de equipaje y objetos de valor y la franquicia.', 'Huelgas y retrasos: revisa la cobertura de retraso.', 'Hoteles y espectáculos pagados por adelantado: compara el límite de cancelación con el total.'] }
            ]
        }
    }
};
export default es;
