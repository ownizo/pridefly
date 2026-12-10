import type { Guide } from '../types';

// Página de intenção de compra: seguro de viagem para os Estados Unidos. Revisto em 2026-12-10.
const g: Guide = {
    title: 'Seguro de viagem para os Estados Unidos: despesas médicas, coberturas e ESTA',
    metaTitle: 'Seguro de viagem para os EUA: que cobertura escolher | PrideFly',
    description: 'Porque é que a cobertura médica é o mais importante numa viagem aos EUA, como escolher capitais, regras do ESTA e da menção do sexo, e como declarar PrEP, VIH e outras doenças.',
    intro: 'Os Estados Unidos são um dos sítios mais caros do mundo para precisar de um médico. O Cartão Europeu de Seguro de Doença não funciona lá, os hospitais podem pedir pagamento ou um depósito, e não há nenhum sistema público para visitantes. Numa viagem aos EUA, a parte médica do seguro de viagem é a que mais conta.',
    answer: {
        h: 'A resposta curta',
        p: '**Para os EUA, escolha um seguro com um capital de despesas médicas elevado, repatriamento e uma linha de assistência 24 horas capaz de tratar com hospitais americanos.** Não há um mínimo legal para visitantes, mas o governo britânico avisa que o tratamento é caro e que alguns hospitais pedem um depósito a quem não reside nos EUA. Declare doenças preexistentes e medicação habitual, incluindo a PrEP e o tratamento do VIH. O ESTA ou o visto permitem viajar, mas não incluem nenhum seguro.'
    },
    midCta: {
        after: 1,
        title: 'Compare seguros de viagem para os EUA',
        text: 'Compare capitais médicos, repatriamento, franquia e cobertura de cancelamento lado a lado no comparador da HelloSafe antes de reservar.'
    },
    blocks: [
        { h: 'Porque é que a cobertura médica conta tanto nos EUA', p: [
            'Segundo o Ministério dos Negócios Estrangeiros britânico, o tratamento médico nos EUA é caro, não há acordos especiais para visitantes e alguns hospitais pedem a quem não reside nos EUA um depósito no momento do internamento. Recomenda enviar qualquer pedido de pagamento primeiro à seguradora de viagem. O Ministério dos Negócios Estrangeiros alemão diz que os tratamentos são caros e pagos antecipadamente ou no momento, e recomenda um seguro que inclua evacuação médica.',
            'As distâncias também podem ser grandes: em zonas rurais ou parques nacionais o hospital mais próximo pode ficar longe, e por isso o transporte médico e o repatriamento são importantes.'
        ] },
        { h: 'Que coberturas procurar', list: [
            '**Despesas médicas:** não há um mínimo oficial. Escolha o capital mais alto que conseguir e compare as apólices primeiro por este ponto.',
            '**Repatriamento e transporte médico:** confirme que estão incluídos e sem um limite baixo.',
            '**Pagamento direto:** algumas seguradoras pagam diretamente ao hospital, para não ter de adiantar o dinheiro. Pergunte como funciona nos EUA.',
            '**Franquia:** veja quanto paga por sinistro. Consulte [a franquia explicada](guide:excess).',
            '**Cancelamento:** se pagou voos, hotéis ou bilhetes antecipadamente, ajuste o capital de cancelamento ao que perderia.',
            '**Responsabilidade civil:** útil num país onde os processos judiciais podem sair caros.'
        ] },
        { h: 'ESTA ou visto: o que saber', p: [
            'Os cidadãos dos países do Programa de Isenção de Vistos, como Portugal, precisam de um ESTA aprovado antes de viajar; os outros precisam de visto. Faça o pedido no [site oficial do ESTA](https://esta.cbp.dhs.gov/) e não em sites intermediários que cobram taxas extra. A taxa do ESTA é de 40 dólares desde 30 de setembro de 2025, segundo a Embaixada dos EUA em Londres. Um ESTA ou visto válido não garante a entrada: quem decide é o agente de fronteira.',
            'Nem o ESTA nem o visto de turismo exigem seguro de viagem. É precisamente por isso que é fácil esquecê-lo, e que o custo de um internamento ficaria por sua conta.'
        ] },
        { h: 'Menção do sexo e documentos', p: [
            'O Ministério dos Negócios Estrangeiros alemão indica que os pedidos de ESTA e de visto para os EUA têm de indicar o sexo atribuído à nascença, "masculino" ou "feminino", incluindo para pessoas cujo passaporte tem "X" ou cuja menção atual é diferente da de nascença; nesses casos aconselha levar a certidão de nascimento. O governo britânico recomenda a quem tem no passaporte um sexo diferente do registado à nascença que contacte a Embaixada dos EUA. Confirme as regras atuais para a sua nacionalidade antes do pedido. A apólice deve ter o seu nome exatamente como no passaporte. Veja [vistos e regras de entrada](guide:visas).'
        ] },
        { h: 'PrEP, VIH e outra medicação', p: [
            'Os EUA levantaram a proibição de entrada de pessoas com VIH em 2010, e o VIH deixou de ser motivo para recusar a entrada a visitantes. Declare o VIH, a PrEP e outras doenças ou medicamentos quando a seguradora perguntar, para que as urgências relacionadas fiquem cobertas. Leve os medicamentos na embalagem original, com uma declaração do médico. Alguns medicamentos sujeitos a receita não podem entrar nos EUA, e uma receita do seu país pode não ser aceite nas farmácias americanas, por isso leve o suficiente para toda a viagem. Veja [seguro de viagem com VIH](guide:medical).'
        ] },
        { h: 'Viajar nos EUA como pessoa LGBTQ+', p: [
            'O governo britânico nota que as atitudes em relação às pessoas LGBT+ variam muito de região para região nos EUA e aconselha confirmar as leis estaduais e locais dos sítios que vai visitar. Cidades como Nova Iorque e Miami têm comunidades LGBTQ+ grandes e visíveis. Veja [segurança em viagem para pessoas LGBTQ+](guide:safety) e as nossas páginas de [Nova Iorque](dest:new-york) e [Miami](dest:miami).'
        ] },
        { h: 'Lista de verificação antes de voar', list: [
            'Capital médico elevado, repatriamento e transporte médico.',
            'Doenças preexistentes e medicação declaradas, incluindo PrEP ou tratamento do VIH.',
            'Cobertura de cancelamento ajustada ao que pagou antecipadamente.',
            'ESTA ou visto aprovado no site oficial, com o nome exatamente como no passaporte.',
            'O número de assistência 24 horas da seguradora guardado no telemóvel e em papel.'
        ] }
    ],
    faq: {
        title: 'Perguntas frequentes',
        items: [
            { q: 'É obrigatório ter seguro de viagem para entrar nos EUA?', a: 'Não é requisito para o ESTA nem para o visto de turismo, mas o tratamento médico nos EUA é caro e os visitantes não têm cobertura pública, por isso um seguro de viagem com boa cobertura médica é muito aconselhável.' },
            { q: 'Que capital de despesas médicas preciso para os EUA?', a: 'Não há um mínimo oficial. Como o tratamento é caro e os hospitais podem pedir um depósito, escolha o capital médico mais alto que conseguir, com repatriamento e transporte médico incluídos, e confirme a franquia.' },
            { q: 'O Cartão Europeu de Seguro de Doença funciona nos EUA?', a: 'Não. O Cartão Europeu de Seguro de Doença só funciona nos países da UE, na Islândia, no Liechtenstein, na Noruega e na Suíça. Nos EUA precisa de um seguro de viagem privado.' },
            { q: 'O ESTA inclui seguro de viagem?', a: 'Não. O ESTA é apenas uma autorização de viagem do Programa de Isenção de Vistos e não inclui nenhum tipo de seguro.' },
            { q: 'Posso levar PrEP ou medicação para o VIH para os EUA?', a: 'Sim. Leve-a na embalagem original, com uma declaração do médico e quantidade suficiente para toda a viagem, porque uma receita do seu país pode não ser aceite nas farmácias americanas. Os EUA não têm proibição de entrada por VIH desde 2010.' },
            { q: 'O seguro cobre uma doença preexistente nos EUA?', a: 'Só se a declarar e a seguradora a aceitar. As doenças não declaradas são um motivo frequente de recusa de sinistros, e as faturas nos EUA podem ser muito altas.' }
        ]
    },
    sources: {
        title: 'Fontes',
        items: [
            { t: 'Governo do Reino Unido (FCDO): conselhos de viagem para os EUA, saúde', u: 'https://www.gov.uk/foreign-travel-advice/usa/health', n: 'em inglês' },
            { t: 'Governo do Reino Unido (FCDO): EUA, requisitos de entrada', u: 'https://www.gov.uk/foreign-travel-advice/usa/entry-requirements', n: 'em inglês' },
            { t: 'Governo do Reino Unido (FCDO): EUA, segurança (LGBT+)', u: 'https://www.gov.uk/foreign-travel-advice/usa/safety-and-security', n: 'em inglês' },
            { t: 'Ministério dos Negócios Estrangeiros alemão: conselhos de viagem para os EUA', u: 'https://www.auswaertiges-amt.de/de/service/laender/usa-node/usavereinigtestaatensicherheit-201382', n: 'em alemão, versão de 10 de dezembro de 2026' },
            { t: 'Embaixada dos EUA em Londres: ESTA e alteração da taxa', u: 'https://uk.usembassy.gov/cbps-electronic-system-for-travel-authorization-esta/', n: 'em inglês' },
            { t: 'Serviço de Alfândegas e Proteção de Fronteiras dos EUA: site oficial do ESTA', u: 'https://esta.cbp.dhs.gov/' },
            { t: 'CDC Yellow Book 2026: viajantes com VIH', u: 'https://www.ncbi.nlm.nih.gov/books/NBK620942/', n: 'em inglês' }
        ],
        note: 'As regras de entrada podem mudar sem aviso. Confirme nos sites oficiais para a sua nacionalidade pouco antes de viajar.'
    },
    reviewed: 'Revisto a 10 de dezembro de 2026.',
    modified: '2026-12-10',
    related: ['medical', 'visas', 'safety']
};
export default g;
