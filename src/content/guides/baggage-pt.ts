import type { Guide } from '../types';

// Bagagem com ângulo LGBTQ+ (PrEP, TAR, hormonas, artigos de afirmação de género, roupa de Pride). URL mantido: /pt/guias/bagagem. Revisto a 2026-12-10.
const g: Guide = {
    title: 'Seguro de viagem para bagagem: malas perdidas, atrasadas e furtadas em viagens LGBTQ+',
    metaTitle: 'Seguro de bagagem: malas perdidas, atrasadas e furtadas | Guia LGBTQ+ | PrideFly',
    description: 'Como funciona a cobertura de bagagem em caso de perda, atraso ou furto, o que pagam as companhias aéreas, limites por objeto e franquia, e ainda PrEP, medicação para o VIH e hormonas na bagagem de mão, artigos de afirmação de género e roupa de Pride.',
    intro: 'A cobertura de bagagem paga quando a sua mala é perdida, danificada, atrasada ou furtada. Para viajantes LGBTQ+, uma mala pode levar mais do que roupa: PrEP ou tratamento para o VIH, hormonas, um binder ou um packer, uma peruca, a roupa que preparou para o Pride. Este guia explica o que a companhia aérea lhe deve, o que o seguro de viagem acrescenta e como fazer a mala e participar o sinistro para que uma mala perdida não estrague a viagem.',
    answer: {
        h: 'A resposta curta',
        p: '**Leve a medicação, como a PrEP, o tratamento para o VIH (TAR) e as hormonas, na bagagem de mão, e conte com a mala de porão como algo substituível.** Se a bagagem registada for perdida, danificada ou atrasada, a companhia aérea é responsável em primeiro lugar, até cerca de 1300 € segundo as regras da UE, e deve reclamar por escrito no prazo de 7 dias (21 dias se a mala chegou atrasada). O seguro de viagem pode cobrir o restante, até ao limite de bagagem e aos limites por objeto, descontada a franquia. Guarde os recibos de artigos de afirmação de género e da roupa de Pride: contam como bens pessoais e, sem prova do valor, os sinistros são difíceis.'
    },
    midCta: {
        after: 1,
        title: 'Compare os limites de bagagem antes de voar',
        text: 'Compare lado a lado os limites totais de bagagem, os limites por objeto e de objetos de valor, a cobertura por atraso e a franquia no comparador da HelloSafe.'
    },
    blocks: [
        { h: 'A medicação vai na bagagem de mão', p: [
            'As orientações de saúde para viajantes do Reino Unido (TravelHealthPro) recomendam levar a medicação na embalagem original da farmácia, com uma cópia da receita e uma declaração do médico, na bagagem de mão, e alguma de reserva no porão. Isto aplica-se à PrEP, ao tratamento antirretroviral (TAR) e às hormonas. Uma mala perdida é um incómodo; doses em falta são um problema de saúde.',
            'Alguns países restringem certos medicamentos ou exigem autorização para os trazer, e as regras podem ser diferentes das do seu país. Confirme junto da embaixada do destino antes de viajar, sobretudo no caso de hormonas injetáveis e de viagens longas. O nosso guia sobre [seguro de viagem com VIH](guide:medical) explica como declarar doenças e levar medicação.'
        ] },
        { h: 'Malas perdidas, danificadas ou atrasadas: a companhia aérea paga primeiro', p: [
            'Segundo as regras da UE, se a sua bagagem registada for perdida, danificada ou atrasada, a companhia aérea é responsável e tem direito a uma indemnização até cerca de 1300 €, de acordo com o portal A sua Europa da UE. Comunique o problema no aeroporto antes de sair da zona de recolha de bagagem e peça o relatório de irregularidade de bagagem (PIR). Depois, reclame por escrito à companhia aérea no prazo de 7 dias, ou de 21 dias a contar da receção de uma mala atrasada.',
            'O seguro de viagem acrescenta-se a isto: pode cobrir o valor acima do que a companhia aérea paga, ou pagar mais depressa enquanto a reclamação à companhia está pendente, consoante a apólice. A maioria das seguradoras pede o PIR e a resposta da companhia aérea.'
        ] },
        { h: 'Artigos de afirmação de género: binders, packers, perucas e outros', p: [
            'Binders, packers, próteses mamárias, perucas, gaffs e artigos semelhantes são bens pessoais. A maioria das apólices não os menciona, por isso ficam abrangidos pelo limite geral de bagagem e pelo limite por objeto. Uma boa peruca ou próteses feitas por medida podem custar mais do que um limite por objeto habitual, por isso confirme esse valor.',
            'Para facilitar o sinistro, guarde os recibos ou as confirmações de encomenda, fotografe os artigos antes de viajar e leve na bagagem de mão o que usa todos os dias. Se a redação da apólice não for clara quanto a um artigo, pergunte à seguradora antes de comprar e guarde a resposta por escrito. Não deverá ter de explicar mais do que o valor do artigo e o que aconteceu.'
        ] },
        { h: 'Roupa de Pride, fatos e acessórios de festival', p: [
            'A roupa para o Pride, os fatos de drag, os arneses e os acessórios de festival costumam estar cobertos como vestuário e objetos pessoais. Contam dois limites: o limite por objeto (um fato caro pode contar como um só objeto) e o limite de objetos de valor, que muitas vezes abrange joias, telemóveis e câmaras com um valor mais baixo. Os objetos deixados sem vigilância, por exemplo na praia ou numa festa, são muitas vezes excluídos, e o furto exige normalmente uma participação à polícia dentro de um prazo.'
        ] },
        { h: 'Se a mala desaparecer antes do Pride', list: [
            'No aeroporto: comunique o problema, peça o PIR e a referência do processo e indique uma morada local para a entrega da mala.',
            'Compre o essencial e guarde todos os recibos. Muitas apólices pagam compras essenciais depois de um atraso mínimo (muitas vezes um número de horas definido na apólice), e também pode pedir à companhia aérea o reembolso de despesas razoáveis.',
            'Se a roupa estava na mala desaparecida, pergunte à seguradora antes de comprar outra: algumas apólices pagam apenas o essencial enquanto a mala está atrasada e só pagam o valor total quando é declarada perdida.',
            'Reclame por escrito à companhia aérea no prazo de 21 dias após receber a mala atrasada, ou de 7 dias em caso de danos.',
            'A medicação de que precisa para a viagem nunca deve ir nessa mala. Se foi, contacte uma farmácia ou um médico local e a linha de assistência da seguradora.'
        ] },
        { h: 'Limites por objeto, objetos de valor e franquia', p: [
            'A maioria das apólices tem um limite total de bagagem, um limite mais baixo por objeto e um limite separado para objetos de valor. A franquia é descontada em cada sinistro. Para casais com uma apólice conjunta, confirme se a franquia se aplica por pessoa ou por sinistro. Veja [a franquia explicada](guide:excess).'
        ] },
        { h: 'Lista de verificação', list: ['Limite total de bagagem e limite por objeto', 'Limite de objetos de valor (telemóveis, câmaras, joias)', 'Atraso de bagagem: a partir de quantas horas e quanto', 'Franquia na bagagem, por pessoa ou por sinistro', 'Prazo para participar um furto à polícia', 'Medicação, hormonas e artigos de uso diário na bagagem de mão', 'Recibos ou fotografias de perucas, binders, próteses e roupa'] }
    ],
    faq: {
        title: 'Perguntas frequentes',
        items: [
            { q: 'Posso fazer um seguro de viagem só para a bagagem?', a: 'A cobertura de bagagem costuma ser vendida como parte de um seguro de viagem, juntamente com as despesas médicas e o cancelamento, e não isoladamente. Algumas seguradoras vendem coberturas separadas para equipamentos ou objetos de valor, e alguns seguros multirriscos de habitação cobrem bens fora de casa. Compare o que cada opção paga por objeto e a franquia.' },
            { q: 'O seguro de viagem cobre bagagem perdida ou furtada?', a: 'Sim, até ao limite de bagagem e aos limites por objeto da apólice, descontada a franquia. No caso de malas registadas perdidas, a companhia aérea é responsável em primeiro lugar, até cerca de 1300 € segundo as regras da UE. Em caso de furto, as seguradoras exigem normalmente uma participação à polícia dentro de um prazo e excluem muitas vezes objetos deixados sem vigilância.' },
            { q: 'A PrEP ou a medicação para o VIH deve ir na bagagem de mão?', a: 'Sim. As orientações de saúde para viajantes do Reino Unido recomendam levar a medicação na bagagem de mão, na embalagem original, com uma cópia da receita e uma declaração do médico, e alguma de reserva no porão. Confirme as regras do destino sobre a entrada de medicamentos.' },
            { q: 'Binders, packers e perucas estão cobertos pelo seguro de viagem?', a: 'Contam como bens pessoais, por isso estão normalmente cobertos pela cobertura geral de bagagem, até ao limite por objeto. Guarde recibos ou fotografias como prova do valor e, em caso de dúvida, pergunte à seguradora por escrito.' },
            { q: 'O que posso pedir se a mala chegar atrasada?', a: 'Muitas apólices pagam compras essenciais depois de um atraso mínimo definido na apólice. Guarde os recibos e o relatório de irregularidade de bagagem da companhia aérea e reclame por escrito à companhia no prazo de 21 dias após receber a mala.' }
        ]
    },
    sources: {
        title: 'Fontes',
        items: [
            { t: 'A sua Europa (UE): direitos dos passageiros aéreos, bagagem perdida, danificada ou atrasada', u: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_pt.htm' },
            { t: 'TravelHealthPro (Reino Unido): medicamentos no estrangeiro (em inglês)', u: 'https://travelhealthpro.org.uk/factsheet/43/medicines-abroad' }
        ],
        note: 'Os limites, os prazos e as exclusões variam entre apólices. Os pontos acima descrevem a prática comum; confirme sempre as condições da apólice.'
    },
    reviewed: 'Revisto a 10 de dezembro de 2026.',
    modified: '2026-12-10',
    related: ['medical', 'pride', 'excess']
};
export default g;
