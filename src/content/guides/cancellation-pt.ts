import type { Guide } from '../types';

// Cancelamento com ângulo LGBTQ+. URL mantido: /pt/guias/cancelamentos-e-atrasos. Revisto a 2026-12-10.
const g: Guide = {
    title: 'Cancelamento da viagem, atrasos de voo e ligações perdidas: seguro para o Pride e viagens LGBTQ+',
    metaTitle: 'Seguro de cancelamento e atraso de voo para o Pride e viagens LGBTQ+ | PrideFly',
    description: 'O seguro de viagem cobre voos cancelados, atrasos e ligações perdidas? Direitos dos passageiros na UE, o que acontece se um Pride for cancelado ou proibido, avisos de viagem por leis anti-LGBTQ+ e a cobertura de cancelamento por qualquer motivo.',
    intro: 'A cobertura de cancelamento reembolsa as despesas pagas antecipadamente que perde se não puder viajar por um motivo previsto na apólice. A cobertura de atraso ajuda com custos extra quando a viagem é perturbada. Para viajantes LGBTQ+, as viagens giram muitas vezes à volta de uma data: um Pride, um festival, um casamento. Isso levanta mais perguntas: e se o evento for cancelado, adiado ou proibido, ou se o destino aprovar leis anti-LGBTQ+ depois de reservar? Nenhuma cobertura normal paga tudo, por isso vale a pena saber onde estão os limites.',
    answer: {
        h: 'A resposta curta',
        p: '**O seguro de cancelamento normal só paga pelos motivos indicados na apólice, como uma doença grave, e um Pride cancelado ou uma nova lei anti-LGBTQ+ normalmente não é, por si só, um desses motivos.** Em caso de atrasos longos e cancelamentos de voos, as regras da UE (Regulamento 261/2004) podem dar-lhe direito a 250 € a 600 € pagos pela companhia aérea. O seguro de viagem pode acrescentar custos extra e ligações perdidas. Se quiser poder cancelar seja qual for o motivo, procure a cobertura de cancelamento por qualquer motivo (CFAR, na sigla inglesa), que normalmente reembolsa apenas 50% a 75% e tem condições rigorosas.'
    },
    midCta: {
        after: 2,
        title: 'Compare os limites de cancelamento',
        text: 'Compare lado a lado os limites de cancelamento, os motivos cobertos, a cobertura de atraso e a franquia no comparador da HelloSafe.'
    },
    blocks: [
        { h: 'O que cobre normalmente o seguro de cancelamento', p: [
            'As apólices enumeram os motivos cobertos, como doença grave, acidente ou morte da pessoa segura ou de um familiar próximo, ou certos acontecimentos graves em casa. Mudar de ideias não é um deles. Leia a lista e a definição de "familiar próximo": o parceiro está muitas vezes incluído, a família escolhida raramente. Veja [casais e família escolhida](guide:couples).'
        ] },
        { h: 'Compre cedo, sobretudo para o Pride', p: [
            'A cobertura de cancelamento começa normalmente quando compra a apólice. Se reservar uma viagem de Pride com meses de antecedência, comprar o seguro ao mesmo tempo protege-o durante mais tempo. Algumas seguradoras fixam um prazo após a reserva, e as opções de cancelamento por qualquer motivo têm normalmente um prazo de compra curto.'
        ] },
        { h: 'Se um Pride for cancelado, adiado ou proibido', p: [
            'Se um Pride ou um festival for cancelado ou adiado, isso muitas vezes não é, por si só, um motivo coberto para cancelar a viagem. Confirme primeiro as condições dos bilhetes: organizadores, companhias aéreas e hotéis podem oferecer reembolsos ou alterações. Os eventos também podem enfrentar restrições legais: em março de 2025 a Hungria aprovou uma lei que proíbe as marchas do Pride, segundo a BBC, e os organizadores afirmaram que iriam marchar mesmo assim. Consulte o site oficial do evento perto da data de partida.',
            'O nosso [guia de viagem para o Pride](guide:pride) tem ligações para os sites oficiais dos principais eventos Pride e explica o seguro para cada um.'
        ] },
        { h: 'Avisos de viagem e leis anti-LGBTQ+', p: [
            'Se o seu governo desaconselhar todas as viagens ou as viagens não essenciais para um destino, muitas apólices deixam de cobrir viagens para lá. Algumas apólices podem cobrir o cancelamento se esse aviso for emitido depois da compra; outras não. Uma nova lei que visa pessoas LGBTQ+, sem um aviso oficial contra viagens, normalmente não é um motivo coberto. Consulte os avisos oficiais do seu país antes de reservar e antes de partir, e leia [viajar em segurança para países de risco](guide:safety).'
        ] },
        { h: 'Cancelamento por qualquer motivo (CFAR)', p: [
            'O CFAR é uma cobertura opcional que permite cancelar por um motivo que a apólice não prevê. Segundo a associação de reguladores de seguros dos EUA (NAIC), reembolsa normalmente parte do custo da viagem (50% a 75%), tem de ser comprado dentro de um prazo após a reserva, exige segurar o custo total da viagem e exige normalmente cancelar pelo menos 48 horas antes da partida. A disponibilidade varia consoante o país e a seguradora, por isso confirme o que existe onde vive.'
        ] },
        { h: 'Atrasos e voos cancelados: o seguro e os seus direitos', p: [
            'Segundo as regras da UE (Regulamento 261/2004), os passageiros de voos com partida da UE, ou com chegada à UE numa companhia aérea da UE, podem ter direito a assistência e a uma indemnização de 250 € a 600 € em caso de atrasos longos ou cancelamentos, salvo circunstâncias extraordinárias, de acordo com o portal A sua Europa da UE. Esse valor é pedido à companhia aérea. O seguro de viagem pode acrescentar cobertura para custos extra, como uma noite de hotel ou uma ligação perdida, consoante a apólice. A UE está a discutir alterações a estas regras, por isso confirme a versão em vigor.'
        ] },
        { h: 'Ligações perdidas', p: [
            'Se viajar com bilhetes separados, as companhias aéreas não são responsáveis por uma ligação perdida. Algumas apólices cobrem ligações perdidas, com condições sobre o tempo mínimo de ligação. Se voar para um Pride com um horário apertado, deixe, sempre que possível, um dia de margem.'
        ] },
        { h: 'Lista de verificação', list: ['Motivos cobertos e definição de familiares e de parceiro', 'Valor máximo por pessoa', 'Franquia no cancelamento', 'O que acontece se os avisos oficiais mudarem depois da compra', 'CFAR disponível? Prazo de compra e percentagem reembolsada', 'Atraso: a partir de quantas horas e quanto', 'Ligação perdida com bilhetes separados'] }
    ],
    faq: {
        title: 'Perguntas frequentes',
        items: [
            { q: 'O seguro de viagem cobre voos cancelados?', a: 'Segundo as regras da UE, se a companhia aérea cancelar o voo tem de oferecer o reembolso ou um voo alternativo e pode dever uma indemnização. O seguro de viagem pode cobrir custos extra, como hotéis ou reservas perdidas, consoante a apólice. Reclame primeiro à companhia aérea.' },
            { q: 'Estou coberto se um Pride for cancelado?', a: 'Normalmente não apenas com a cobertura de cancelamento normal, porque o cancelamento de um evento raramente é um motivo previsto. Confirme as condições dos bilhetes e das reservas e pondere a cobertura de cancelamento por qualquer motivo se o evento for a principal razão da viagem.' },
            { q: 'O que é o seguro de cancelamento por qualquer motivo?', a: 'Uma cobertura opcional que permite cancelar por motivos que a apólice não prevê. Segundo a NAIC, reembolsa normalmente 50% a 75% do custo da viagem, tem de ser comprada pouco depois da reserva e exige normalmente cancelar pelo menos 48 horas antes da partida.' },
            { q: 'O seguro para ligações perdidas cobre bilhetes separados?', a: 'Algumas apólices sim, com condições como um tempo mínimo de ligação. As companhias aéreas não são responsáveis por ligações perdidas com bilhetes separados.' },
            { q: 'Posso cancelar se um país aprovar uma lei anti-LGBTQ+?', a: 'Normalmente não com a cobertura normal, a não ser que o seu governo passe a desaconselhar viagens e a apólice cubra esse caso. A cobertura de cancelamento por qualquer motivo é a principal opção se quiser flexibilidade.' }
        ]
    },
    sources: {
        title: 'Fontes',
        items: [
            { t: 'A sua Europa (UE): direitos dos passageiros aéreos', u: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_pt.htm' },
            { t: 'NAIC: seguro de viagem, cancelamento por qualquer motivo (em inglês)', u: 'https://content.naic.org/insurance-topics/travel-insurance' },
            { t: 'BBC News (19 de março de 2025): a Hungria proíbe as marchas do Pride (em inglês)', u: 'https://www.bbc.co.uk/news/articles/c5y0zrg9kpno' }
        ],
        note: 'As coberturas variam entre apólices e mercados. Confirme sempre a redação da apólice.'
    },
    reviewed: 'Revisto a 10 de dezembro de 2026.',
    modified: '2026-12-10',
    related: ['pride', 'safety', 'couples']
};
export default g;
