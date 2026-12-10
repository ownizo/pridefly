import type { PrideLocale } from '../pride-events';

const pt: PrideLocale = {
    t: {
        title: (f) => `${f.name} 2027: datas e seguro de viagem`,
        metaTitle: (f) => `${f.name} 2027: datas e seguro de viagem | PrideFly`,
        description: (f) => `${f.name} 2027 em ${f.place}: ${f.confirmed ? 'datas confirmadas' : 'o que se sabe sobre as datas'} e o que o seguro de viagem deve cobrir em cancelamento, multidões e furtos, despesas médicas e bagagem.`,
        answerH: 'A resposta curta',
        answer: (f) => `${f.datesShort} **Contrate o seguro de viagem logo que reservar**, com cobertura de cancelamento ajustada ao que paga antecipadamente, cobertura médica para urgências e cobertura suficiente para o telemóvel e objetos de valor no meio da multidão. O cancelamento ou a mudança de data do evento pelo organizador muitas vezes não está coberto por si só: leia as condições.`,
        whenH: (f) => `Quando é o ${f.name} 2027?`,
        coverH: (f) => `Seguro de viagem para o ${f.name}: o que cobrir`,
        cover: [
            '**Cancelamento:** reembolsa custos pagos antecipadamente e não reembolsáveis se não puder viajar por um motivo previsto na apólice, como doença ou acidente. Contrate-o quando reservar, e não só antes de voar.',
            '**Despesas médicas:** assistência urgente e repatriamento. Na UE, o Cartão Europeu de Seguro de Doença dá acesso aos cuidados públicos, mas não cobre clínicas privadas nem repatriamento.',
            '**Furtos na multidão:** confirme o limite por objeto e a franquia para telemóveis e objetos de valor, e participe os furtos à polícia, normalmente no prazo de 24 horas.',
            '**Bagagem e atrasos:** malas perdidas ou atrasadas em dias de muito movimento, e ligações perdidas.',
            '**Exclusões:** muitas apólices recusam ou reduzem sinistros ligados ao consumo excessivo de álcool ou de drogas, e objetos deixados sem vigilância.'
        ],
        changeH: 'Se o evento for cancelado ou mudar de data',
        change: 'O seguro de viagem cobre-o a si, não o evento: se não puder ir porque está doente, a cobertura de cancelamento pode pagar; se o organizador cancelar ou mudar o evento e o seu voo se mantiver, muitas apólices não pagam. Prefira tarifas flexíveis e alojamento com cancelamento gratuito, e guarde as condições dos bilhetes de eventos pagos.',
        tipsH: (f) => `Dicas práticas para o ${f.name}`,
        moreH: 'Mais datas e guias Pride',
        more: (dest) => `Veja o calendário completo de 2027 em [seguro de viagem para eventos Pride](guide:pride)${dest ? ` e o nosso [guia LGBTQ+ da cidade](dest:${dest})` : ''}. Sobre saúde sexual e medicação, veja [seguro de viagem com VIH](guide:medical).`,
        midTitle: (f) => `Compare seguros de viagem para o ${f.name}`,
        midText: 'Compare capitais de cancelamento, cobertura de telemóvel e bagagem, capitais médicos e franquia lado a lado no comparador da HelloSafe.',
        faqTitle: 'Perguntas frequentes',
        faqWhen: (f) => `Quando é o ${f.name} 2027?`,
        faqNeed: (f) => ({ q: `Preciso de seguro de viagem para o ${f.name}?`, a: 'Não é obrigatório, mas é muito aconselhável: os voos e o alojamento ficam caros na semana do Pride, as multidões aumentam o risco de furto e uma urgência médica no estrangeiro pode sair cara. O Cartão Europeu de Seguro de Doença ajuda nos cuidados públicos na UE, mas não substitui o seguro de viagem.' }),
        faqCancel: (f) => ({ q: `Estou coberto se o ${f.name} for cancelado?`, a: 'Muitas vezes não. A cobertura de cancelamento paga quando não pode viajar por um motivo previsto na apólice, como doença. Um evento cancelado ou adiado pelo organizador muitas vezes não é um desses motivos. Leia a lista de motivos de cancelamento antes de contratar.' }),
        faqPhone: () => ({ q: 'O meu telemóvel está coberto se for furtado no Pride?', a: 'Só até ao limite por objeto da apólice, descontada a franquia, e normalmente só com participação à polícia. Os objetos deixados sem vigilância ficam muitas vezes excluídos. Veja se precisa de cobertura extra para equipamentos eletrónicos.' }),
        sourcesTitle: 'Fontes',
        sourcesNote: 'Datas publicadas até 10 de dezembro de 2026; os organizadores podem alterá-las. Os pontos sobre seguros descrevem a prática habitual, não uma apólice concreta.',
        reviewed: 'Revisto a 10 de dezembro de 2026.'
    },
    events: {
        'pride-maspalomas': {
            name: 'Maspalomas Pride', place: 'Maspalomas, Gran Canária (Espanha)', confirmed: true,
            datesShort: 'O Maspalomas Pride by Freedom 2027 decorre de 3 a 9 de maio de 2027, segundo o organizador.',
            intro: 'O Maspalomas Pride by Freedom enche Playa del Inglés e o Yumbo Centrum, no sul da Gran Canária, com uma semana de festas na piscina, galas, um desfile e noites longas. Atrai um público internacional, e os hotéis perto do Yumbo esgotam cedo.',
            dates: [
                '**3 a 9 de maio de 2027:** Maspalomas Pride by Freedom (site oficial do organizador).',
                '**Sábado, 8 de maio de 2027:** desfile de carros alegóricos e manifestação, segundo o programa do organizador.',
                '**8 a 14 de novembro de 2027:** Winter Pride Maspalomas, um evento diferente, segundo o Gaycation.eu, que cita o site oficial do Winter Pride.'
            ],
            tips: [
                'Maio é quente e soalheiro no sul da Gran Canária: leve proteção solar e água para o desfile e as festas na piscina.',
                'Muitas festas têm bilhete pago: veja as condições de reembolso se um evento for cancelado.',
                'A Gran Canária fica em Espanha e na UE: o Cartão Europeu de Seguro de Doença funciona nos cuidados públicos, não nas clínicas privadas.',
                'Reserve o alojamento cedo e prefira cancelamento gratuito.'
            ],
            changeNote: 'O tempo pode mudar os planos mesmo nas Canárias: em novembro de 2026, os eventos de encerramento do Winter Pride foram cancelados depois de a Gran Canária suspender os eventos públicos por causa de uma tempestade, noticiou o Gaycation.eu.',
            sources: [
                { t: 'Maspalomas Pride by Freedom 2027: site oficial', u: 'https://maspalomaspridebyfreedom.com/en', n: 'em inglês' },
                { t: 'Maspalomas Pride by Freedom: programa 2027', u: 'https://maspalomaspridebyfreedom.com/en/programa', n: 'em inglês' },
                { t: 'Gaycation.eu: Maspalomas fixa os seus dois Pride de 2027', u: 'https://gaycation.eu/gay-news/maspalomas-sets-its-two-prides-for-2027-3-to-9-may-and-8-to-14-november', n: '28 de novembro de 2026, em inglês' }
            ]
        },
        'pride-lisbon': {
            name: 'Lisboa Pride', place: 'Lisboa', confirmed: false,
            datesShort: 'As datas de 2027 da Marcha do Orgulho LGBTI+ de Lisboa e do Arraial Lisboa Pride ainda não tinham sido publicadas a 10 de dezembro de 2026. A marcha costuma realizar-se em junho; em 2026 foi no sábado, 6 de junho.',
            intro: 'O Pride de Lisboa tem dois grandes momentos: a Marcha do Orgulho LGBTI+ de Lisboa, uma marcha política organizada por um conjunto de coletivos e associações, e o Arraial Lisboa Pride, uma grande festa de rua gratuita organizada pela ILGA Portugal.',
            dates: [
                '**2027:** datas ainda não publicadas (a 10 de dezembro de 2026).',
                '**Marcha do Orgulho:** costuma ser em junho. Em 2026 realizou-se no sábado, 6 de junho, com partida no Marquês de Pombal e descida pela Avenida da Liberdade.',
                '**Arraial Lisboa Pride:** tradicionalmente em junho, no Terreiro do Paço, mas em 2026 a ILGA Portugal anunciou que não se realizaria em junho por não estarem reunidas as condições necessárias.'
            ],
            tips: [
                'Espere pelas datas oficiais de 2027 antes de reservar voos não reembolsáveis, ou escolha tarifas flexíveis.',
                'Lisboa tem muitas subidas e junho pode ser quente: calçado confortável e água ajudam no dia da marcha.',
                'Se vem de outro país da UE, o Cartão Europeu de Seguro de Doença funciona nos cuidados públicos, mas não substitui o seguro de viagem.'
            ],
            changeNote: 'Já aconteceu em Lisboa: em maio de 2026 a ILGA Portugal anunciou que o Arraial Lisboa Pride não se realizaria em junho, como nas edições anteriores.',
            sources: [
                { t: 'ILGA Portugal: Arraial Lisboa Pride 2026, atualização', u: 'https://ilga-portugal.pt/arraial-lisboa-pride-2026-atualizacao/', n: '20 de maio de 2026' },
                { t: 'APAV: Marcha do Orgulho LGBTI+ de Lisboa 2026', u: 'https://apav.pt/marcha-do-orgulho-lgbti-de-lisboa' },
                { t: 'Público: milhares de pessoas marcharam em Lisboa pelos direitos LGBTI+', u: 'https://www.publico.pt/2026/06/06/sociedade/noticia/milhares-pessoas-marcham-lisboa-direitos-lgbti-retrocessos-2177357', n: '6 de junho de 2026' }
            ]
        },
        'europride-turin': {
            name: 'EuroPride', place: 'Turim (Itália)', confirmed: true,
            datesShort: 'O EuroPride 2027 realiza-se em Turim de 18 a 26 de junho de 2027, com o desfile e a cerimónia de encerramento no sábado, 26 de junho, segundo o organizador.',
            intro: 'O EuroPride muda de cidade europeia todos os anos. Em 2027 é em Turim, com uma semana de eventos culturais, políticos e comunitários que termina com o desfile do EuroPride pela cidade.',
            dates: [
                '**Sexta-feira, 18, a sábado, 26 de junho de 2027:** semana do EuroPride em Turim (organizador).',
                '**Sábado, 26 de junho de 2027:** desfile do EuroPride e cerimónia de encerramento.'
            ],
            tips: [
                'O aeroporto de Turim (TRN) tem ligações às principais cidades europeias; os aeroportos de Milão Malpensa e Milão Bérgamo têm autocarros para Turim, segundo o organizador.',
                'O fim de junho no norte de Itália pode ser quente: leve água e procure sombra no dia do desfile.',
                'A Itália está na UE e no espaço Schengen: o Cartão Europeu de Seguro de Doença funciona nos cuidados públicos. Se precisa de visto Schengen, veja [seguro de viagem para visto Schengen](guide:schengen).'
            ],
            sources: [
                { t: 'EuroPride 2027 Turim: site oficial', u: 'https://www.europride2027.eu/en/', n: 'em inglês' },
                { t: 'EuroPride 2027 Turim: programa', u: 'https://www.europride2027.eu/en/program/', n: 'em inglês' }
            ]
        },
        'pride-madrid': {
            name: 'Orgulho de Madrid (MADO)', place: 'Madrid (Espanha)', confirmed: false,
            datesShort: 'O Orgulho de Madrid (MADO) decorre entre o final de junho e o início de julho. O site oficial de turismo de Madrid indica o pregão na quarta-feira, 30 de junho de 2027, ainda por confirmar.',
            intro: 'O MADO, as festas do Orgulho de Madrid, enche Chueca e o centro da cidade de concertos gratuitos e festas de rua, e a grande manifestação do Orgulho atrai pessoas de toda a Espanha e do estrangeiro.',
            dates: [
                '**Provisório, por confirmar:** pregão na quarta-feira, 30 de junho de 2027, na Plaza de Pedro Zerolo, segundo o esMadrid, o site de turismo da cidade.',
                '**Provisório:** palcos de concertos de 30 de junho a 4 de julho de 2027 (Pedro Zerolo, Plaza del Rey, Puerta del Sol e Plaza de España), também por confirmar segundo o esMadrid.',
                '**Manifestação do Orgulho:** tradicionalmente num sábado durante as festas; a data de 2027 ainda não tinha sido publicada a 10 de dezembro de 2026.'
            ],
            tips: [
                'Madrid costuma estar muito quente no início de julho: leve água, procure sombra e faça pausas.',
                'Chueca fica cheíssima à noite: guarde o telemóvel numa bolsa fechada ou num bolso da frente.',
                'Espere pelas datas confirmadas antes de reservar viagens não reembolsáveis, ou escolha tarifas flexíveis.',
                'A Espanha está na UE: o Cartão Europeu de Seguro de Doença funciona nos cuidados públicos.'
            ],
            sources: [
                { t: 'esMadrid: pregão do MADO 2027 (data provisória)', u: 'https://www.esmadrid.com/agenda/fiestas-del-orgullo-lgtbiqa-madrid/pregon-oficial-mado-fiestas-orgullo', n: 'em espanhol' }
            ]
        },
        'pride-berlin': {
            name: 'CSD de Berlim', place: 'Berlim (Alemanha)', confirmed: true,
            datesShort: 'O Christopher Street Day (CSD) de Berlim 2027 é no sábado, 24 de julho de 2027, segundo o organizador, o Berliner CSD e.V.',
            intro: 'O Christopher Street Day (CSD) de Berlim é ao mesmo tempo uma manifestação política e uma enorme festa de rua, com camiões, grupos a pé e palcos. Segundo o Berlin.de, costumam participar cerca de um milhão de pessoas.',
            dates: [
                '**Sábado, 24 de julho de 2027:** manifestação do CSD em Berlim (Berliner CSD e.V.).',
                '**Primeiro trimestre de 2027:** abrem as inscrições para camiões, grupos a pé e artistas, diz o organizador.',
                '**Percurso:** em 2026 foi da Leipziger Straße, por Potsdamer Platz e Nollendorfplatz, até à Coluna da Vitória, com o comício final na Porta de Brandemburgo. Confirme o percurso de 2027 quando for publicado.'
            ],
            tips: [
                'Use os transportes públicos: as ruas do percurso fecham e a multidão é muito grande.',
                'O fim de julho pode ser quente: leve água e procure sombra.',
                'A Alemanha está na UE: o Cartão Europeu de Seguro de Doença funciona nos cuidados públicos.',
                'Os hotéis esgotam cedo para o fim de semana do CSD: reserve com cancelamento gratuito, se puder.'
            ],
            sources: [
                { t: 'Berliner CSD e.V.: datas e inscrições', u: 'https://csd-berlin.de/service', n: 'em alemão' },
                { t: 'Berlin.de: Christopher Street Day 2027', u: 'https://www.berlin.de/en/events/2096878-2842498-csd-christopher-street-day.en.html', n: 'em inglês' },
                { t: 'Berliner CSD e.V.: programa e percurso de 2026', u: 'https://csd-berlin.de/en/news/berlin-csd-unveils-program-for-the-biggest-csd-weekend-in-its-history', n: '17 de julho de 2026, em inglês' }
            ]
        },
        'pride-amsterdam': {
            name: 'Pride Amesterdão', place: 'Amesterdão (Países Baixos)', confirmed: true,
            datesShort: 'O Pride Amesterdão 2027 decorre de 31 de julho a 8 de agosto de 2027, com a Canal Parade no sábado, 7 de agosto, segundo o organizador.',
            intro: 'O Pride Amesterdão dura mais de uma semana todos os verões, com a Pride Walk, o Pride Park, festas de rua e a famosa Canal Parade, em que barcos decorados navegam pelos canais da cidade.',
            dates: [
                '**31 de julho a 8 de agosto de 2027:** Pride Amesterdão (organizador).',
                '**Sábado, 7 de agosto de 2027, das 12h00 às 18h00:** Canal Parade, no percurso Oosterdok – Nieuwe Herengracht – Amstel – Prinsengracht – Westerdok.',
                '**Sexta-feira, 6, e sábado, 7 de agosto de 2027:** festas de rua do Pride.'
            ],
            tips: [
                'No dia do desfile há muita gente ao longo dos canais: chegue cedo e combine um ponto de encontro.',
                'Cuidado com as bicicletas e guarde os objetos de valor bem fechados.',
                'O alojamento é caro e esgota cedo durante o Pride: prefira cancelamento gratuito.',
                'Os Países Baixos estão na UE: o Cartão Europeu de Seguro de Doença funciona nos cuidados públicos.'
            ],
            sources: [
                { t: 'Pride Amsterdam: site oficial', u: 'https://pride.amsterdam/en/', n: 'em inglês' },
                { t: 'Pride Amsterdam: Canal Parade 2027', u: 'https://pride.amsterdam/en/event/canal-parade/', n: 'em inglês' }
            ]
        }
    }
};
export default pt;
