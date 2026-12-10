import type { Guide } from '../types';

// Guia "Seguro de viagem com VIH" (chave `medical`, URL mantido: /pt/guias/assistencia-medica-e-medicacao). Revisto em 2026-12-10.
const medical: Guide = {
    title: 'Seguro de viagem com VIH: o que declarar, coberturas e medicação',
    metaTitle: 'Seguro de viagem com VIH: declarar, coberturas e medicação | PrideFly',
    description: 'Posso fazer um seguro de viagem com VIH? Normalmente sim. O que declarar, o que cobre, como levar medicação e PrEP e países com regras de entrada para o VIH.',
    intro: 'Viver com VIH não o impede de viajar nem de fazer um seguro de viagem. A maioria das pessoas com VIH consegue obter cobertura, e muitas apólices pagam sinistros relacionados com o VIH, sobretudo quando o tratamento está estável. O que importa é declarar o VIH quando a seguradora perguntar, ler as exclusões e a franquia e planear a medicação. Este guia é informação para planear a viagem, não é aconselhamento médico nem jurídico: para a sua saúde, fale com a sua consulta de VIH ou com o seu médico.',
    answer: {
        h: 'A resposta curta',
        p: '**Sim, normalmente é possível fazer um seguro de viagem com VIH.** O VIH é em regra tratado como uma doença preexistente, por isso deve declará-lo sempre que a seguradora perguntar pela sua saúde. A cobertura e o preço dependem da seguradora e da sua situação: quem tem o tratamento estável costuma pagar apenas um pequeno acréscimo, enquanto uma situação instável pode custar mais ou ser mais difícil de segurar. Compare ofertas, leia as perguntas médicas e as exclusões e confirme a franquia antes de comprar.'
    },
    midCta: {
        after: 2,
        title: 'Pronto para comparar seguros de viagem?',
        text: 'Responda com verdade às perguntas médicas e compare ofertas lado a lado no comparador da HelloSafe. Em cada oferta, confirme as exclusões e a franquia.'
    },
    blocks: [
        { h: 'É preciso declarar o VIH à seguradora?', p: [
            'Na maioria dos casos, sim. O VIH é normalmente tratado como doença preexistente, por isso, quando a seguradora perguntar pelo seu historial médico, deve incluí-lo. Se lhe perguntarem e o omitir, a seguradora pode recusar um sinistro relacionado com o VIH e pode anular a apólice. Se escolher uma apólice que exclui doenças preexistentes, pode também ter dificuldades em ser reembolsado por uma doença que nada tem a ver com o VIH.',
            'O que declara são dados de saúde, que a lei de proteção de dados trata como dados pessoais sensíveis. A seguradora usa-os para decidir se oferece cobertura e a que preço. Algumas seguradoras não pedem que declare o VIH quando cumpre certas condições, como ter o tratamento estável e a carga viral indetetável. Essas regras são próprias de cada seguradora, por isso leia as condições em vez de presumir.'
        ] },
        { h: 'O que a seguradora pode perguntar', p: [
            'Tenha as respostas à mão antes de pedir uma cotação. Segundo a organização aidsmap, quem tem o tratamento estável, a carga viral indetetável e mais de 350 CD4 consegue muitas vezes cobertura com apenas um pequeno custo adicional. Se a sua situação for menos estável, por exemplo se aguarda resultados de análises ou esteve internado há pouco tempo, a cobertura pode custar mais ou ser mais difícil de encontrar.'
        ], list: [
            'Se começou ou mudou o tratamento do VIH recentemente (por exemplo, nos últimos três meses) ou se pensa mudá-lo.',
            'Os valores mais recentes de CD4 e de carga viral, se os souber.',
            'Se lhe aconselharam começar o tratamento e decidiu não o fazer.',
            'Outras doenças e toda a medicação que toma, incluindo os medicamentos usados para prevenir a infeção, como a PrEP.'
        ] },
        { h: 'O que um seguro de viagem costuma cobrir, e o que pode não cobrir', p: [
            'Uma boa apólice costuma cobrir as despesas médicas urgentes no estrangeiro, o transporte médico e o repatriamento, o cancelamento ou a interrupção da viagem por motivos cobertos e a bagagem perdida ou roubada, que pode incluir a sua medicação. O que pode ficar de fora:'
        ], list: [
            'Doenças preexistentes não declaradas, ou que a apólice exclui por completo. Os seguros de viagem incluídos numa conta bancária ou num cartão de crédito excluem-nas muitas vezes.',
            'Cuidados de rotina ou programados. O seguro de viagem serve para emergências inesperadas, por isso normalmente não paga as consultas regulares, as análises nem o custo da sua medicação habitual.',
            'Custos acima dos limites e a franquia que ficou de pagar do seu bolso.',
            'Tudo o que consta das exclusões gerais, como viajar contra as recomendações oficiais. Leia a lista.'
        ] },
        { h: 'Limites e franquia a comparar', p: [
            'Compare o limite de despesas médicas (escolha um limite elevado para os Estados Unidos e outros destinos caros), se o repatriamento está incluído e a franquia de cada cobertura. As apólices que aceitam doenças existentes podem custar mais ou ter uma franquia mais alta, por isso a oferta mais barata nem sempre é a melhor. Veja [a franquia explicada](guide:excess) e [como comparar seguros de viagem](guide:compare).'
        ] },
        { h: 'Levar medicação para o VIH e PrEP', list: [
            'Leve medicação suficiente para toda a viagem e uns dias extra, para o caso de atrasos. Em alguns sítios é difícil obter os seus medicamentos depois de lá chegar.',
            'Leve-a na bagagem de mão, na embalagem original com rótulo. Há quem divida a medicação por duas malas, para o caso de uma se perder.',
            'Leve uma declaração do seu médico ou da consulta, em papel timbrado, com o nome de cada medicamento, a dose e a frequência, e o seu nome e data de nascimento. A declaração não precisa de mencionar o VIH.',
            'Confirme as regras de cada país que vai visitar ou onde faz escala. Muitos limitam a quantidade de medicamentos com receita que pode levar, muitas vezes a cerca de três meses de tratamento.',
            'Pergunte cedo à sua consulta sobre a mudança de fuso horário e se existe alguma alternativa para a viagem.'
        ], p: [
            'PrEP: a aidsmap não conhece nenhum país que proíba viajar com PrEP. Mas, em países com restrições relacionadas com o VIH, os funcionários podem confundir a PrEP com tratamento do VIH, e uma declaração do médico a explicar que se destina a prevenção pode ajudar.'
        ] },
        { h: 'Países com regras de entrada, estadia ou residência relacionadas com o VIH', p: [
            'A maioria dos países não tem regras sobre o VIH para turistas, e muitos eliminaram-nas: os Estados Unidos levantaram a proibição de entrada em 2010 e a China também a retirou. Mas nem todos o fizeram. Em julho de 2026, a HIV Justice Network indicou que 49 países e territórios ainda aplicam alguma restrição relacionada com o VIH à entrada, estadia ou residência: 33 com restrições parciais (por exemplo, teste ou declaração do VIH ao pedir um visto de trabalho, de estudo ou de residência) e 16 com restrições graves (por exemplo, proibição de entrada, testes obrigatórios ou deportação). O Yellow Book 2026 dos CDC dos EUA também refere cerca de 50 países que ainda exigem testes ou restringem a entrada, a estadia ou a residência com base no estado serológico.',
            'As estadias curtas de turismo costumam ser menos afetadas do que o trabalho, o estudo ou as estadias longas, mas as regras podem ser pouco claras, mudar e ser aplicadas de forma desigual. Num comunicado de 2025, a HIV Justice Network incluiu o Butão, Brunei, o Egito, o Irão, o Kuwait, a Malásia, a Rússia e os Emirados Árabes Unidos entre os países com medidas graves, e a Austrália, o Canadá, o Cazaquistão, as Filipinas, a Arábia Saudita e Singapura entre os que têm restrições parciais. Uma carga viral indetetável não é tida em conta por estas regras.',
            'Antes de reservar, consulte o seu destino, e os países onde faz escala, na base de dados [Positive Destinations](https://www.positivedestinations.info/countries-database/) (antigo hivtravel.org). Em caso de dúvida, pergunte à embaixada ou ao consulado: pode fazê-lo sem dizer o seu nome nem o seu estado serológico. Nos países onde o VIH pode levar à deportação, o acesso a cuidados médicos pode também ser mais difícil ou causar problemas legais, e alguns países têm leis que criminalizam a não divulgação, a exposição ou a transmissão do VIH. Veja também [vistos e regras de entrada](guide:visas) e [segurança em viagem para pessoas LGBTQ+](guide:safety).'
        ] },
        { h: 'Cartão Europeu de Seguro de Doença e seguro de viagem', p: [
            'O Cartão Europeu de Seguro de Doença dá acesso aos cuidados de saúde públicos medicamente necessários, incluindo para doenças preexistentes, nas mesmas condições que os residentes do país. Não cobre repatriamento, clínicas privadas nem custos da viagem, por isso complementa o seguro de viagem e não o substitui.'
        ] },
        { h: 'Lista de verificação antes de partir', list: [
            'Declare o VIH e toda a medicação quando a seguradora perguntar e guarde uma cópia das respostas e dos documentos da apólice.',
            'Confirme o limite médico, o repatriamento, a franquia e as exclusões.',
            'Leve a medicação na bagagem de mão, com uma declaração do médico.',
            'Verifique as regras sobre o VIH de cada país, incluindo os de escala.',
            'Guarde o número da assistência 24 horas da seguradora e a morada de uma clínica ou farmácia no destino.',
            'Em viagens de longo curso, fale com a sua consulta de VIH com bastante antecedência, seis semanas ou mais, sobre vacinas e medicação.'
        ] }
    ],
    faq: {
        title: 'Perguntas frequentes',
        items: [
            { q: 'Posso fazer um seguro de viagem se tiver VIH?', a: 'Sim, na maioria dos casos. Muitas seguradoras cobrem pessoas com VIH, sobretudo quando o tratamento está estável. Algumas cobram um acréscimo e algumas apólices gerais excluem por completo as doenças preexistentes, por isso compare ofertas e leia como cada uma trata as doenças existentes.' },
            { q: 'Tenho de dizer à seguradora que tenho VIH?', a: 'Normalmente sim, quando lhe perguntam pelas doenças que tem. Omiti-lo pode levar à recusa de um sinistro ou ao cancelamento da apólice. Algumas seguradoras não exigem a declaração do VIH em certas circunstâncias; leia as condições de cada apólice.' },
            { q: 'O VIH torna o seguro de viagem mais caro?', a: 'Pode tornar, mas nem sempre. Quem tem o tratamento estável costuma pagar apenas um pequeno acréscimo, enquanto uma situação instável ou outras doenças podem aumentar mais o preço. Compare várias ofertas e veja a franquia além do preço.' },
            { q: 'Tenho de declarar a PrEP?', a: 'Indique toda a medicação que toma quando a seguradora perguntar, incluindo os medicamentos usados para reduzir o risco de infeção, como a PrEP. A PrEP é um medicamento de prevenção, não um diagnóstico; a forma como a seguradora a trata depende das suas perguntas, por isso leia-as e pergunte se algo não estiver claro.' },
            { q: 'Posso levar medicação para o VIH e PrEP na bagagem de mão?', a: 'Sim, e é a forma recomendada: na embalagem original, com uma declaração do médico que não precisa de mencionar o VIH. Confirme os limites de quantidade e as regras de cada país onde entra ou faz escala.' },
            { q: 'Que países restringem a entrada de pessoas com VIH?', a: 'Segundo a HIV Justice Network (julho de 2026), 49 países e territórios ainda aplicam restrições relacionadas com o VIH à entrada, estadia ou residência, mais vezes no trabalho, no estudo e nas estadias longas. Consulte o seu destino na base de dados [Positive Destinations](https://www.positivedestinations.info/countries-database/) antes de reservar.' },
            { q: 'O seguro de viagem cobre o tratamento do VIH no estrangeiro?', a: 'Costuma cobrir emergências inesperadas, incluindo as relacionadas com o VIH, se o declarou e a apólice não o exclui. Normalmente não paga consultas de rotina nem a sua medicação habitual. Confirme os limites médicos e as exclusões.' }
        ]
    },
    sources: {
        title: 'Fontes',
        items: [
            { t: 'aidsmap: Travel insurance for people with HIV', u: 'https://www.aidsmap.com/about-hiv/travel-insurance-people-hiv', n: 'revisto a 5 de fevereiro de 2026, em inglês' },
            { t: 'aidsmap: Travelling with HIV medication', u: 'https://aidsmap.com/about-hiv/social-legal-issues/travelling-with-hiv-medication/', n: 'em inglês' },
            { t: 'aidsmap: Travel restrictions for people with HIV', u: 'https://aidsmap.com/about-hiv/social-legal-issues/travel-restrictions-for-people-with-hiv/', n: 'outubro de 2023, em inglês' },
            { t: 'HIV Justice Network: Positive Destinations, base de dados por país', u: 'https://www.positivedestinations.info/countries-database/', n: 'em inglês' },
            { t: 'HIV Justice Network: nova análise das restrições de viagem relacionadas com o VIH', u: 'https://www.hivjustice.net/news/new-analysis-finds-hiv-travel-restrictions-are-shifting-from-border-bans-to-hidden-migration-barriers-as-global-progress-stalls/', n: '30 de julho de 2026, em inglês' },
            { t: 'HIV Justice Network: estudo global sobre restrições de viagem', u: 'https://www.hivjustice.net/news/global-study-reveals-50-countries-still-enforce-hiv-related-travel-restrictions/', n: 'comunicado de 2025, em inglês' },
            { t: 'CDC Yellow Book 2026: Travelers with HIV', u: 'https://www.ncbi.nlm.nih.gov/books/NBK620942/', n: 'em inglês' },
            { t: 'UNAIDS e UNDP: Still not welcome, HIV-related travel restrictions', u: 'https://www.unaids.org/sites/default/files/infographic_hiv-related-travel-restrictions_en.pdf', n: 'dados de 2019, ultrapassados pelos números acima; em inglês' }
        ],
        note: 'As fontes estão em inglês. Os exemplos de práticas das seguradoras vêm sobretudo do mercado britânico: as apólices, os preços e as regras variam consoante o país e a seguradora, e as regras de viagem mudam. Confirme a versão atual antes de viajar.'
    },
    reviewed: 'Revisto a 10 de dezembro de 2026. Os números e as regras têm data e podem mudar.',
    modified: '2026-12-10'
};
export default medical;
