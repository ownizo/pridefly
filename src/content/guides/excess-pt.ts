import type { Guide } from '../types';

// Franquia com ângulo LGBTQ+ (casais, família escolhida, exemplos em viagens Pride). URL mantido: /pt/guias/franquia-explicada. Revisto a 2026-12-10.
const g: Guide = {
    title: 'Franquia no seguro de viagem explicada: o que paga do seu bolso, em casal, com família escolhida e no Pride',
    metaTitle: 'Franquia no seguro de viagem explicada (casais LGBTQ+ e viagens Pride) | PrideFly',
    description: 'O que é a franquia no seguro de viagem, como funciona nas despesas médicas, na bagagem e no cancelamento, por pessoa ou por sinistro em apólices conjuntas para casais e família escolhida, com exemplos em viagens Pride.',
    intro: 'A franquia é a parte de um sinistro que paga do seu bolso antes de a seguradora pagar o resto. É um dos números mais importantes de uma apólice e um dos mais fáceis de ignorar. Para casais, amigos e família escolhida LGBTQ+ que viajam juntos, conta ainda mais: numa apólice conjunta a franquia pode ser cobrada uma vez, ou uma vez por cada pessoa. Na PrideFly, a franquia é sempre indicada.',
    answer: {
        h: 'A resposta curta',
        p: '**A franquia no seguro de viagem é o valor fixo (ou a percentagem) descontado em cada sinistro.** Pode ser diferente nas despesas médicas, na bagagem e no cancelamento, e pode aplicar-se por sinistro, por pessoa ou por viagem. Numa apólice conjunta para dois parceiros ou para um grupo de amigos, uma franquia por pessoa pode ser paga duas ou mais vezes pelo mesmo incidente. Uma apólice mais barata com uma franquia alta pode acabar por sair mais cara, por isso compare o preço e a franquia em conjunto.'
    },
    midCta: {
        after: 2,
        title: 'Veja a franquia antes do preço',
        text: 'Compare lado a lado a franquia nas despesas médicas, na bagagem e no cancelamento no comparador da HelloSafe e confirme-a depois nos documentos da apólice.'
    },
    blocks: [
        { h: 'O que significa a franquia no seguro de viagem', p: [
            'Se a sua apólice tiver uma franquia de 100 € na bagagem e pedir 400 € por uma mala furtada, a seguradora paga 300 € e os restantes 100 € ficam a seu cargo. Estes números são apenas um exemplo: cada apólice define os seus valores.'
        ] },
        { h: 'Pode mudar de cobertura para cobertura', p: [
            'A mesma apólice pode não ter franquia nas despesas médicas, ter uma franquia fixa na bagagem e uma percentagem no cancelamento. Leia a tabela de coberturas linha a linha e confirme se algumas coberturas (por exemplo, o atraso de bagagem) não têm franquia.'
        ] },
        { h: 'Por sinistro, por pessoa ou por viagem: casais e família escolhida', p: [
            'É aqui que viajar em conjunto muda as contas. Uma franquia **por sinistro** é paga uma vez por incidente. Uma franquia **por pessoa** é paga por cada pessoa segura que apresenta um pedido, por isso um casal a quem furtam as malas ao mesmo tempo pode pagá-la duas vezes. Uma franquia **por viagem** é paga uma só vez, independentemente do número de sinistros.',
            'As apólices para casais exigem muitas vezes que os parceiros vivam na mesma morada, e as apólices familiares podem definir família de forma restrita. Se viaja com um parceiro com quem não vive, ou com família escolhida, pode ficar com apólices separadas, cada uma com a sua franquia. Leia [casais e família escolhida](guide:couples) antes de escolher.'
        ] },
        { h: 'Exemplos numa viagem Pride', p: [
            'Os valores abaixo são hipotéticos e servem para mostrar como as regras funcionam. A sua apólice terá os seus próprios valores.'
        ], list: [
            'Dois parceiros num fim de semana de Pride ficam ambos sem o telemóvel, furtado no meio da multidão: um pedido de 600 €. Apólice conjunta, franquia de 100 € por sinistro: a seguradora paga 500 €. A mesma apólice com franquia de 100 € por pessoa: a seguradora paga 400 €.',
            'Uma das pessoas torce um tornozelo numa festa do Pride e vai a um médico privado, que custa 250 €. Franquia médica de 50 €: a seguradora paga 200 €. Sem franquia médica, paga 250 €.',
            'Um amigo do grupo tem de cancelar uma viagem de 900 € por uma doença coberta. Franquia de cancelamento de 10%: a seguradora paga 810 €. Franquia fixa de 150 €: paga 750 €.'
        ] },
        { h: 'Preço mais baixo, franquia mais alta', p: [
            'As apólices mais baratas têm muitas vezes uma franquia mais alta. Algumas seguradoras permitem pagar mais para a reduzir ou eliminar. Compare o custo total: o preço mais a franquia que poderia realisticamente pagar se algo correr mal num fim de semana de Pride movimentado, quando os furtos e as pequenas lesões são mais prováveis.'
        ] },
        { h: 'A nossa regra', p: [
            'Nos nossos guias, a franquia é sempre mencionada e está sempre visível. Quando comparar ofertas no comparador da HelloSafe, procure a franquia de cada cobertura e confirme-a nos documentos da apólice antes de comprar, mesmo quando a informação está noutra língua.'
        ] },
        { h: 'Lista de verificação', list: ['Franquia nas despesas médicas, na bagagem e no cancelamento', 'Por sinistro, por pessoa ou por viagem', 'Quem está seguro numa apólice conjunta (parceiro, família, amigos)', 'Possibilidade de reduzir ou eliminar a franquia, e quanto custa', 'Custo total: preço mais uma franquia realista'] }
    ],
    faq: {
        title: 'Perguntas frequentes',
        items: [
            { q: 'O que é a franquia no seguro de viagem?', a: 'É a parte de cada sinistro que paga do seu bolso. Se a franquia for de 100 € e pedir 400 €, a seguradora paga 300 €. As apólices podem ter franquias diferentes nas despesas médicas, na bagagem e no cancelamento.' },
            { q: 'Numa apólice para casais, a franquia é por pessoa ou por sinistro?', a: 'Depende da apólice. Uma franquia por sinistro é paga uma vez por incidente; uma franquia por pessoa é paga por cada pessoa segura que apresenta um pedido, por isso um casal pode pagá-la duas vezes pelo mesmo furto. A tabela de coberturas indica qual se aplica.' },
            { q: 'Posso eliminar a franquia do seguro de viagem?', a: 'Algumas seguradoras oferecem a eliminação ou a redução da franquia mediante um prémio adicional. Compare esse custo extra com a franquia que realisticamente pagaria.' },
            { q: 'A família escolhida pode partilhar uma apólice e uma franquia?', a: 'Por vezes, se a seguradora oferecer seguros de grupo. As apólices familiares e para casais têm muitas vezes definições rigorosas, como viver na mesma morada, por isso amigos ou família escolhida podem precisar de apólices individuais ou de grupo, cada uma com a sua franquia.' }
        ]
    },
    sources: {
        title: 'Sobre estes exemplos',
        items: [],
        note: 'Os exemplos usam valores hipotéticos para ilustrar como funcionam as regras da franquia. Os valores e as regras variam entre apólices; confirme sempre a tabela de coberturas.'
    },
    reviewed: 'Revisto a 10 de dezembro de 2026.',
    modified: '2026-12-10',
    related: ['couples', 'compare', 'baggage']
};
export default g;
