import type { Content } from './types';

// Português europeu (PT-PT)
const pt: Content = {
    ui: {
        nav: { destinations: 'Destinos', guides: 'Guias', compare: 'Comparar', about: 'Sobre nós' },
        skip: 'Saltar para o conteúdo', language: 'Língua', reviewed: 'Última revisão: dezembro de 2026', readMore: 'Ler mais', home: 'Início',
        tags: { capital: 'Capital', beach: 'Praia e ilhas', city: 'Escapadinha urbana', events: 'Grandes eventos Pride' },
        regions: { europe: 'Europa', americas: 'Américas', asia: 'Ásia' },
        footerNote: 'A PrideFly é um site de informação e comparação. Não vendemos seguros e não somos seguradora nem mediador de seguros. As coberturas, os preços, as exclusões e a franquia são sempre definidos pela seguradora nos documentos da apólice: leia-os antes de comprar.',
        footerLegal: 'Aviso legal', footerPrivacy: 'Privacidade', rights: 'Todos os direitos reservados.',
        notFoundTitle: 'Página não encontrada', notFoundText: 'Esta página não existe ou mudou de endereço. Experimente os destinos ou os guias.'
    },
    home: {
        metaTitle: 'PrideFly — comparador de seguros de viagem para viajantes LGBTQ+',
        description: 'Compare seguros de viagem a pensar em viajantes LGBTQ+: guias de destinos, vistos, cancelamentos, assistência médica, casais e família escolhida, e a franquia explicada com clareza.',
        kicker: 'Seguro de viagem à medida de como viajamos',
        h1: 'Viaje com orgulho. Viaje protegido.',
        lead: 'A PrideFly ajuda viajantes LGBTQ+ a perceber e comparar seguros de viagem: que coberturas importam em cada destino, o que verificar sobre parceiros e família escolhida, e quanto pagaria do seu bolso num sinistro. Informação clara, sem surpresas nas letras pequenas.',
        ctaCompare: 'Comparador (brevemente)', ctaGuides: 'Ler os guias',
        helpTitle: 'Em que a PrideFly o ajuda',
        help: [
            { t: 'Escolher as coberturas certas', d: 'Despesas médicas, repatriamento, cancelamento, atrasos e bagagem: para que serve cada uma e de quanto pode precisar no seu destino.' },
            { t: 'Viajar em segurança em todo o lado', d: 'Orientações práticas e respeitosas para países onde ser LGBTQ+ é legal e celebrado, e para aqueles onde não é.' },
            { t: 'Casais e família escolhida', d: 'Quem conta como "família" ou "parceiro" numa apólice faz diferença no cancelamento e quando viajam juntos. Mostramos onde procurar.' },
            { t: 'Sem franquias escondidas', d: 'Lembramos sempre de verificar a franquia (o valor que paga do seu bolso num sinistro) e explicamos como funciona. Nunca fica de fora.' }
        ],
        destTitle: 'Destinos LGBTQ+ mais procurados', destLead: 'Cidades, capitais e ilhas que a nossa comunidade adora, com os pontos de seguro que importam em cada uma.',
        guidesTitle: 'Guias antes de partir', guidesLead: 'Vistos, cancelamentos, medicação, documentos e viagens Pride, escritos para viajantes LGBTQ+.',
        compareTitle: 'O comparador está a caminho',
        compareText: 'Estamos a ligar parceiros seguradores. Até lá, a PrideFly não mostra preços e não recebe pagamentos nem dados pessoais. Quando arrancar, vai ver ofertas reais lado a lado, com as coberturas, as exclusões e a franquia.',
        compareCta: 'Ver o que vai poder comparar',
        excessTitle: 'Verifique sempre a franquia',
        excessText: 'A franquia é a parte de cada sinistro que fica a seu cargo. Duas apólices com o mesmo preço podem deixá-lo com contas muito diferentes. Todas as ofertas que mostrarmos vão indicá-la.',
        trustTitle: 'Como trabalhamos',
        trust: [
            'Somos um site de comparação e informação. O seguro é vendido pela seguradora ou pelo seu distribuidor autorizado, nunca pela PrideFly.',
            'Não inventamos preços, avaliações nem classificações. As ofertas virão das seguradoras em tempo real.',
            'Os nossos guias são escritos para viajantes LGBTQ+ e revistos regularmente. Confirme sempre as regras de entrada nas fontes oficiais.'
        ]
    },
    destIndex: {
        metaTitle: 'Destinos LGBTQ+ friendly e dicas de seguro de viagem | PrideFly',
        description: 'Lisboa, Madrid, Berlim, Amesterdão, Nova Iorque, Mykonos, Rio, Banguecoque e mais: contexto LGBTQ+, datas Pride, regras de entrada e dicas de seguro de viagem para cada destino.',
        h1: 'Destinos LGBTQ+ friendly',
        lead: 'Cada guia de destino aborda o contexto LGBTQ+ local, a melhor altura para ir, as regras de entrada e os pontos do seguro de viagem que vale a pena verificar antes de reservar.',
        capitalsTitle: 'Capitais',
        cautionTitle: 'Vai para um destino menos acolhedor?',
        cautionText: 'Alguns países ainda criminalizam as relações entre pessoas do mesmo sexo ou restringem a expressão LGBTQ+. Leia o nosso guia de segurança antes de partir.'
    },
    destPage: {
        lgbt: 'Contexto LGBTQ+', when: 'Quando ir e Pride', entry: 'Entrada e documentos', insurance: 'Seguro de viagem: o que verificar',
        excessTitle: 'Não se esqueça da franquia',
        excessText: 'Antes de escolher uma apólice para esta viagem, verifique a franquia nas despesas médicas, na bagagem e no cancelamento. É o valor que paga do seu bolso em cada sinistro e pode variar muito entre ofertas.',
        sources: 'As leis e as regras de entrada mudam. Confirme-as nos conselhos aos viajantes do seu país e nas fontes oficiais do destino antes de viajar.',
        related: 'Guias úteis para esta viagem', ctaTitle: 'Está a comparar para esta viagem?', ctaText: 'O comparador da PrideFly chega brevemente. Entretanto, use a nossa lista de verificação para comparar apólices por si.'
    },
    guidesIndex: {
        metaTitle: 'Guias de seguro de viagem para viajantes LGBTQ+ | PrideFly',
        description: 'Guias práticos para viajantes LGBTQ+: como comparar seguros de viagem, a franquia, segurança, vistos, cancelamentos, medicação, bagagem, casais e viagens Pride.',
        h1: 'Guias para viajantes LGBTQ+',
        lead: 'Tudo o que vale a pena saber antes de comprar um seguro de viagem e antes de voar, em linguagem simples.'
    },
    compare: {
        metaTitle: 'Comparar seguros de viagem (brevemente) | PrideFly',
        description: 'O comparador de seguros de viagem da PrideFly chega brevemente. Veja o que vai poder comparar e como comparar apólices por si entretanto.',
        h1: 'Comparar seguros de viagem', lead: 'Em breve vai poder comparar, lado a lado, ofertas de seguro de viagem para a sua viagem.',
        badge: 'Brevemente',
        notice: 'Isto é uma pré-visualização. O comparador ainda não está ligado a nenhuma seguradora: não mostra preços, não recolhe os seus dados e não recebe pagamentos.',
        fields: { destination: 'Destino', departure: 'Partida', ret: 'Regresso', travellers: 'Viajantes', ages: 'Idades', submit: 'Ver ofertas' },
        willTitle: 'O que vai poder comparar',
        will: [
            'Limites de despesas médicas e de repatriamento',
            'A franquia de cada tipo de sinistro, sempre visível',
            'Cancelamento e interrupção da viagem: motivos cobertos e limites',
            'Atrasos, ligações perdidas e bagagem',
            'Quem está coberto: parceiros, família escolhida e acompanhantes de viagem',
            'Principais exclusões, em linguagem simples'
        ],
        meanwhileTitle: 'Entretanto',
        meanwhile: 'Leia o nosso guia passo a passo para comparar seguros de viagem e a nossa explicação da franquia. Servem para qualquer seguradora.'
    },
    about: {
        title: 'Sobre a PrideFly', metaTitle: 'Sobre a PrideFly', description: 'Quem está por trás da PrideFly e como funciona o site.',
        blocks: [
            { h: 'Porque existe a PrideFly', p: ['Os viajantes LGBTQ+ fazem perguntas a que os sites de seguros genéricos raramente respondem: o meu parceiro fica coberto se não formos casados? O que acontece se precisar de ajuda num país onde a minha relação não é reconhecida? Posso viajar com a minha medicação? A PrideFly reúne essas respostas e ajuda a comparar seguros de viagem a pensar nelas.'] },
            { h: 'O que somos, e o que não somos', p: ['A PrideFly é um site de informação e comparação. Não vendemos seguros, não somos seguradora e não somos mediador de seguros. Quando o comparador arrancar, qualquer apólice será comprada à seguradora ou ao seu distribuidor autorizado, nas condições destes.', 'Podemos receber uma comissão dos parceiros quando compra através da PrideFly. Isso nunca altera o preço que paga e será indicado com clareza junto das ofertas.'] },
            { h: 'Quem gere o site', p: ['A PrideFly é gerida pela Ownizo, Unipessoal Lda., uma empresa portuguesa que gere também outros sites de informação sobre seguros de viagem. Os dados estão no aviso legal.'] },
            { h: 'As nossas regras editoriais', list: ['Guias originais escritos para viajantes LGBTQ+, sem estereótipos.', 'Sem preços, avaliações, classificações ou estatísticas inventados.', 'A franquia é sempre mencionada, nunca escondida.', 'As regras de entrada e as leis são resumidas com cuidado, e indicamos sempre as fontes oficiais.'] }
        ]
    },
    legal: {
        title: 'Aviso legal', metaTitle: 'Aviso legal | PrideFly', description: 'Aviso legal do site pridefly.com.',
        blocks: [
            { h: 'Entidade responsável', p: ['O site pridefly.com é gerido pela Ownizo, Unipessoal Lda., Av. do Atlântico 16, Esc. 5.07, 1990-019 Lisboa, Portugal. NIPC: 517169029.'] },
            { h: 'Atividade', p: ['A PrideFly é um site de informação e comparação sobre seguros de viagem. A Ownizo, Unipessoal Lda. não vende seguros, não é seguradora e não está registada como mediador de seguros. Os produtos de seguro apresentados no site serão vendidos pelas respetivas seguradoras ou pelos seus distribuidores autorizados, nas suas próprias condições.'] },
            { h: 'Informação neste site', p: ['Os guias têm caráter meramente informativo e não constituem aconselhamento jurídico, médico ou de seguros. As leis, as regras de entrada e as condições das apólices mudam: confirme sempre nas fontes oficiais e nos documentos da apólice antes de viajar ou comprar.'] },
            { h: 'Propriedade intelectual', p: ['Os textos, a marca, o logótipo e o design da PrideFly pertencem à Ownizo, Unipessoal Lda. As outras marcas mencionadas pertencem aos respetivos titulares.'] }
        ]
    },
    privacy: {
        title: 'Privacidade', metaTitle: 'Privacidade | PrideFly', description: 'Como o site pridefly.com trata dados pessoais.',
        blocks: [
            { h: 'Responsável pelo tratamento', p: ['Ownizo, Unipessoal Lda., Av. do Atlântico 16, Esc. 5.07, 1990-019 Lisboa, Portugal.'] },
            { h: 'O que recolhemos hoje', p: ['Esta versão da PrideFly não tem formulários, contas nem ferramentas de análise, e não usa cookies de publicidade. O comparador não está ativo e não recolhe dados.'] },
            { h: 'Quando o comparador arrancar', p: ['Esta política será atualizada antes de recolhermos quaisquer dados, explicando o que é recolhido, para quê, com quem é partilhado (por exemplo, a seguradora que apresenta uma proposta) e os seus direitos ao abrigo do RGPD.'] }
        ]
    },
    destinations: {
        lisbon: {
            name: 'Lisboa', country: 'Portugal', metaTitle: 'Lisboa LGBTQ+: guia de viagem e dicas de seguro | PrideFly',
            summary: 'Uma capital descontraída e acolhedora, com o Pride em junho e uma vida noturna animada no Príncipe Real e no Bairro Alto.',
            intro: 'Lisboa junta colinas, a luz do rio e uma vida social descontraída. A comunidade LGBTQ+ concentra-se sobretudo no Príncipe Real e no Bairro Alto, com bares que ficam cheios até tarde, e as praias da linha de Cascais e da Costa da Caparica ficam a pouca distância.',
            lgbt: 'Portugal legalizou o casamento entre pessoas do mesmo sexo em 2010 e a adoção por casais do mesmo sexo em 2016, e tem uma proteção forte contra a discriminação. Lisboa é, em geral, muito acolhedora, e as demonstrações públicas de afeto são comuns nas zonas centrais.',
            when: 'Junho é o mês mais movimentado: a Marcha do Orgulho e o Arraial Lisboa Pride coincidem com os Santos Populares. A primavera e o início do outono são amenos e menos concorridos.',
            entry: 'Portugal faz parte do espaço Schengen. Os cidadãos da UE viajam com o cartão de cidadão; muitas outras nacionalidades entram sem visto em estadias curtas, mas têm de passar pelos novos sistemas de registo de entrada da UE. Quem pede visto tem de apresentar um seguro de viagem com assistência médica.',
            insurance: [
                'Quem vem da UE deve trazer o Cartão Europeu de Seguro de Doença (CESD): dá acesso aos cuidados públicos, mas não cobre repatriamento nem clínicas privadas.',
                'Junho é época alta: verifique a cobertura de cancelamento se reservar voos e alojamento com antecedência para o Pride.',
                'Os carteiristas são frequentes nos elétricos e nos miradouros: verifique os limites de bagagem e objetos pessoais e a franquia por objeto.',
                'As calçadas íngremes causam muitas quedas: confirme que as despesas médicas incluem tratamento urgente e acompanhamento.'
            ]
        },
        madrid: {
            name: 'Madrid', country: 'Espanha', metaTitle: 'Madrid LGBTQ+ e Pride (MADO): guia e dicas de seguro | PrideFly',
            summary: 'A casa do MADO, uma das maiores celebrações Pride da Europa, centrada no bairro de Chueca.',
            intro: 'Madrid é uma capital que vive na rua e até tarde. Chueca é há décadas o coração da Madrid LGBTQ+, com cafés, lojas e esplanadas, e a cidade junta museus de nível mundial a uma vida noturna cheia de energia.',
            lgbt: 'Espanha legalizou o casamento entre pessoas do mesmo sexo em 2005, um dos primeiros países do mundo a fazê-lo. Madrid acolheu o WorldPride em 2017 e é considerada muito acolhedora.',
            when: 'O Orgulho de Madrid (MADO) decorre entre o fim de junho e o início de julho, com um grande desfile no sábado. Os verões são muito quentes; a primavera e o outono são mais agradáveis para passear.',
            entry: 'Espanha faz parte do espaço Schengen. Na fronteira, os visitantes de fora da UE podem ter de mostrar comprovativo de alojamento, viagem de regresso e meios de subsistência. Quem pede visto tem de apresentar um seguro de viagem com assistência médica.',
            insurance: [
                'Durante o MADO, voos e hotéis esgotam: verifique quanto paga a apólice se tiver de cancelar por um motivo coberto, e a franquia do cancelamento.',
                'Golpes de calor e desidratação são riscos reais em julho: as despesas médicas devem incluir cuidados urgentes.',
                'Os eventos com muita gente atraem carteiristas: verifique se telemóveis e dinheiro estão cobertos e qual o limite por objeto.',
                'Se não residir na UE, a saúde privada em Espanha pode ser cara: escolha um limite médico à altura.'
            ]
        },
        barcelona: {
            name: 'Barcelona', country: 'Espanha', metaTitle: 'Barcelona LGBTQ+: guia de viagem e dicas de seguro | PrideFly',
            summary: 'Praia, arquitetura e o bairro "Gaixample", com o Pride no verão e grandes festivais LGBTQ+.',
            intro: 'Barcelona mistura Gaudí, praias mediterrânicas e uma zona LGBTQ+ animada no Eixample, muitas vezes chamada "Gaixample". A cidade é também uma boa base para visitar Sitges, a cerca de 40 minutos de comboio.',
            lgbt: 'Espanha tem igualdade no casamento desde 2005 e a Catalunha tem uma lei própria contra a discriminação que protege as pessoas LGBTQ+. Barcelona é, em geral, muito acolhedora.',
            when: 'O Pride de Barcelona decorre normalmente entre o fim de junho e julho, e a cidade recebe grandes festivais LGBTQ+ no verão. Agosto é muito quente e concorrido; maio, junho e setembro são mais equilibrados.',
            entry: 'Barcelona faz parte do espaço Schengen: aplicam-se as mesmas regras que no resto de Espanha. Guarde bem o passaporte ou o cartão de cidadão, porque a substituição demora.',
            insurance: [
                'Barcelona tem muitos furtos por carteiristas: verifique a cobertura de bagagem, o limite para objetos de valor e se o furto tem de ser participado à polícia num prazo.',
                'Perder o passaporte obriga a remarcar: verifique se a apólice cobre os custos extra de obter um documento de emergência.',
                'Os bilhetes de festivais não costumam estar cobertos pelo cancelamento normal: leia a lista de custos cobertos.',
                'Os desportos náuticos podem exigir uma opção extra: verifique a lista de atividades excluídas.'
            ]
        },
        sitges: {
            name: 'Sitges', country: 'Espanha', metaTitle: 'Sitges LGBTQ+: Carnaval, Pride e dicas de seguro | PrideFly',
            summary: 'Uma pequena vila à beira-mar com uma longa história LGBTQ+, famosa pelo Carnaval e pelo Pride.',
            intro: 'Sitges é uma vila caiada na costa a sul de Barcelona, com praias, um passeio marítimo e um centro histórico compacto. Recebe visitantes LGBTQ+ há décadas e combina facilmente com uns dias em Barcelona.',
            lgbt: 'Aplicam-se as leis espanholas de igualdade no casamento e contra a discriminação. Sitges é um dos lugares mais abertamente LGBTQ+ friendly do Mediterrâneo.',
            when: 'O Carnaval (fevereiro ou março, conforme o ano) e o Sitges Pride (normalmente em junho) são os momentos mais movimentados. O verão é época de praia; o inverno é calmo.',
            entry: 'Aplicam-se as regras Schengen. A maioria dos visitantes chega pelo aeroporto de Barcelona e segue de comboio ou transfer.',
            insurance: [
                'Os hotéis pequenos têm muitas vezes condições de cancelamento rígidas: compare o limite de cancelamento com o que perderia.',
                'Os furtos na praia são comuns: verifique se os objetos deixados sem vigilância estão excluídos.',
                'Se alugar uma scooter ou bicicleta, verifique se os acidentes estão cobertos e se é exigida carta de condução.',
                'No Carnaval, um voo atrasado pode fazê-lo perder as noites principais: verifique a cobertura de atraso e de partida perdida.'
            ]
        },
        berlin: {
            name: 'Berlim', country: 'Alemanha', metaTitle: 'Berlim LGBTQ+ e CSD: guia de viagem e dicas de seguro | PrideFly',
            summary: 'Uma capital com uma profunda história queer, o bairro de Schöneberg e o famoso Christopher Street Day em julho.',
            intro: 'Berlim tem uma das histórias LGBTQ+ mais ricas da Europa, dos anos 1920 até hoje. Schöneberg, à volta de Nollendorfplatz, é a zona LGBTQ+ tradicional, e Kreuzberg e Neukölln juntam uma cena mais jovem e alternativa. Museus e memoriais contam a história da comunidade.',
            lgbt: 'A Alemanha introduziu o casamento entre pessoas do mesmo sexo em 2017 e tem uma ampla proteção contra a discriminação. Berlim é considerada uma das cidades mais abertas do mundo.',
            when: 'O desfile do Christopher Street Day (CSD) de Berlim realiza-se normalmente em julho, precedido pelo festival de rua lésbico e gay de Schöneberg. Os invernos são frios e escuros, mas cheios de cultura.',
            entry: 'A Alemanha faz parte do espaço Schengen. Quem pede visto tem de apresentar um seguro de viagem com assistência médica válido em todo o espaço Schengen.',
            insurance: [
                'Sem o CESD, uma consulta ou internamento é pago a preço privado: escolha o limite de despesas médicas em conformidade.',
                'Saídas à noite e eventos até tarde: verifique se a apólice tem exclusões relacionadas com álcool ou drogas e leia-as com atenção.',
                'No inverno, a neve e o gelo podem afetar os voos: verifique a cobertura de atraso e de ligação perdida.',
                'Alugar bicicleta é muito comum: verifique a cobertura de responsabilidade civil caso fira alguém ou cause danos.'
            ]
        },
        paris: {
            name: 'Paris', country: 'França', metaTitle: 'Paris LGBTQ+: guia de viagem e dicas de seguro | PrideFly',
            summary: 'O Marais, os museus e a Marche des Fiertés no fim de junho.',
            intro: 'Paris tem um bairro LGBTQ+ histórico, o Marais, com bares, livrarias e cafés, a par dos museus e passeios que fazem dela uma das cidades mais visitadas do mundo.',
            lgbt: 'França legalizou o casamento e a adoção por casais do mesmo sexo em 2013. Paris é, em geral, acolhedora, e o Marais é uma zona LGBTQ+ visível e consolidada.',
            when: 'A marcha do Orgulho de Paris (Marche des Fiertés) realiza-se normalmente num sábado do fim de junho. A primavera e setembro são agradáveis; o verão é muito movimentado.',
            entry: 'França faz parte do espaço Schengen. Quem pede visto tem de apresentar um seguro de viagem com assistência médica de pelo menos 30 000 €.',
            insurance: [
                'As greves podem afetar voos e comboios em França: verifique se a apólice cobre atrasos ou cancelamentos causados por greves e como as define.',
                'Os carteiristas são frequentes no metro e junto aos monumentos: verifique os limites de bagagem e a franquia.',
                'Quem vem da UE pode usar o CESD, mas em França muitas vezes paga primeiro e só recupera parte do custo: o seguro de viagem pode cobrir o resto.',
                'Numa escapadinha cara, compare o limite de cancelamento com o total que paga antecipadamente.'
            ]
        },
        amsterdam: {
            name: 'Amesterdão', country: 'Países Baixos', metaTitle: 'Amesterdão LGBTQ+ e Pride: guia e dicas de seguro | PrideFly',
            summary: 'O primeiro país com casamento entre pessoas do mesmo sexo, o Homomonument e o Canal Parade em agosto.',
            intro: 'Amesterdão é compacta, faz-se bem a pé e está profundamente ligada à história LGBTQ+. O Homomonument, junto à Westerkerk, recorda quem foi perseguido pela sua sexualidade, e há espaços LGBTQ+ por todo o centro.',
            lgbt: 'Os Países Baixos foram o primeiro país do mundo a abrir o casamento civil a casais do mesmo sexo, em 2001. Amesterdão é conhecida pela sua abertura.',
            when: 'O Pride Amsterdam decorre entre o fim de julho e o início de agosto, com o famoso Canal Parade nos canais. A primavera traz a época das túlipas; os invernos são amenos, mas chuvosos.',
            entry: 'Os Países Baixos fazem parte do espaço Schengen. O aeroporto de Schiphol é um grande hub, por isso muitas viagens incluem escalas.',
            insurance: [
                'Anda-se de bicicleta em todo o lado: verifique as coberturas de acidentes pessoais e de responsabilidade civil, e se tem de usar capacete para estar coberto.',
                'O alojamento durante o Pride é caro e muitas vezes não reembolsável: compare o limite de cancelamento com os seus custos.',
                'Escalas em Schiphol: verifique a cobertura de ligação perdida se viajar com bilhetes separados.',
                'Furtos de bicicletas e telemóveis são comuns: verifique a franquia e se os objetos têm de estar trancados.'
            ]
        },
        london: {
            name: 'Londres', country: 'Reino Unido', metaTitle: 'Londres LGBTQ+, ETA e dicas de seguro | PrideFly',
            summary: 'O Soho, uma enorme oferta cultural e o Pride in London no verão. A maioria dos visitantes precisa agora de ETA.',
            intro: 'Londres tem uma cena LGBTQ+ enorme, com o Soho como centro histórico e zonas como Vauxhall ou Dalston, cada uma com o seu carácter. Teatro, museus e parques enchem facilmente um fim de semana prolongado.',
            lgbt: 'O casamento entre pessoas do mesmo sexo é legal em Inglaterra e no País de Gales desde 2014 e o Reino Unido tem leis de igualdade fortes. Londres é, em geral, muito acolhedora.',
            when: 'O Pride in London realiza-se normalmente no fim de junho ou no início de julho. O UK Black Pride e outros eventos da comunidade decorrem ao longo do verão.',
            entry: 'O Reino Unido não faz parte da UE nem do espaço Schengen. A maioria dos visitantes que não precisa de visto, incluindo os cidadãos da UE, precisa agora de uma Autorização Eletrónica de Viagem (ETA) antes de viajar. Os cidadãos da UE precisam de passaporte (o cartão de cidadão, em regra, não é aceite).',
            insurance: [
                'O CESD é aceite para cuidados públicos clinicamente necessários no Reino Unido, mas não cobre repatriamento nem tratamento privado.',
                'Sem ETA pode ser impedido de embarcar, e as apólices não costumam cobrir a falta de documentos: peça-a com antecedência.',
                'Greves nos comboios e o mau tempo podem alterar planos: verifique a cobertura de atraso e de partida perdida.',
                'Londres é cara: se pagar antecipadamente hotéis e espetáculos, compare o limite de cancelamento com o total.'
            ]
        },
        'new-york': {
            name: 'Nova Iorque', country: 'Estados Unidos', metaTitle: 'Nova Iorque LGBTQ+: guia e dicas de seguro para os EUA | PrideFly',
            summary: 'Stonewall, a NYC Pride March em junho e alguns dos cuidados de saúde mais caros do mundo.',
            intro: 'É frequente dizer-se que o movimento moderno pelos direitos LGBTQ+ começou em Nova Iorque, no Stonewall Inn, em 1969, hoje parte do Stonewall National Monument. Greenwich Village, Chelsea e Hell’s Kitchen têm comunidades LGBTQ+ fortes.',
            lgbt: 'O casamento entre pessoas do mesmo sexo é legal em todos os Estados Unidos desde 2015, e o estado de Nova Iorque tem proteções fortes. As regras sobre alguns temas variam entre estados, por isso tenha isso em conta se viajar para outros pontos do país.',
            when: 'A NYC Pride March realiza-se no último domingo de junho e encerra um mês de eventos. O outono é uma altura muito procurada; os invernos podem ser muito frios.',
            entry: 'Os cidadãos de países do Visa Waiver Program precisam de um ESTA aprovado antes de viajar; os restantes precisam de visto. Confirme que o nome e os dados coincidem exatamente com o passaporte.',
            insurance: [
                'A saúde nos EUA é extremamente cara: escolha um limite de despesas médicas elevado e confirme que o repatriamento está incluído.',
                'Algumas apólices exigem que ligue para a linha de assistência antes de ir ao hospital: guarde o número antes de voar.',
                'As tempestades de inverno podem cancelar voos: verifique a cobertura de atraso e de ligação perdida.',
                'Se alugar carro, verifique se a apólice cobre a franquia do aluguer ou se precisa de uma cobertura à parte.'
            ]
        },
        miami: {
            name: 'Miami', country: 'Estados Unidos', metaTitle: 'Miami LGBTQ+: guia e seguro na época de furacões | PrideFly',
            summary: 'Miami Beach, Art Déco e o Pride na primavera, com época de furacões de junho a novembro.',
            intro: 'Miami Beach junta arquitetura Art Déco, praias longas e uma presença LGBTQ+ animada, sobretudo em South Beach. Wilton Manors, perto de Fort Lauderdale, é outra comunidade LGBTQ+ conhecida na região.',
            lgbt: 'A igualdade no casamento aplica-se em todos os EUA. A Florida aprovou nos últimos anos várias leis que afetam as pessoas LGBTQ+, em particular as pessoas trans, embora Miami Beach continue a ser um destino acolhedor. Consulte as orientações atuais antes de ir.',
            when: 'O Miami Beach Pride realiza-se normalmente na primavera. O inverno e a primavera são as épocas mais procuradas; a época de furacões do Atlântico vai de junho a novembro.',
            entry: 'Aplicam-se as mesmas regras de entrada dos EUA: ESTA para cidadãos do Visa Waiver Program, visto para os restantes.',
            insurance: [
                'Vai reservar na época de furacões? Verifique se a apólice cobre cancelamento ou interrupção por uma tempestade com nome, e até quando tem de comprar o seguro para isso se aplicar.',
                'Os custos médicos nos EUA são muito elevados: escolha um limite médico alto.',
                'Sol, calor e atividades na água: verifique as exclusões de alguns desportos náuticos.',
                'Furtos na praia: verifique se os objetos deixados sem vigilância estão excluídos.'
            ]
        },
        'gran-canaria': {
            name: 'Gran Canaria', country: 'Espanha (Canárias)', metaTitle: 'Gran Canaria LGBTQ+, Maspalomas Pride e dicas de seguro | PrideFly',
            summary: 'Sol de inverno em Maspalomas e Playa del Inglés, com o Maspalomas Pride em maio.',
            intro: 'Gran Canaria tem sol todo o ano, dunas e praias. Playa del Inglés e Maspalomas, no sul da ilha, estão entre as zonas de férias LGBTQ+ mais conhecidas da Europa, com muitos bares e espaços à volta do Yumbo Centre.',
            lgbt: 'Aplicam-se as leis espanholas de igualdade no casamento e contra a discriminação. O sul da ilha é muito acolhedor.',
            when: 'O Maspalomas Pride realiza-se normalmente em maio, e o Winter Pride em novembro. O inverno é época alta para quem foge do frio do norte da Europa.',
            entry: 'As Canárias fazem parte de Espanha e do espaço Schengen, embora tenham regras aduaneiras especiais.',
            insurance: [
                'Quem vem da UE pode usar o CESD no sistema público, mas muitas clínicas privadas nas zonas turísticas não o aceitam: a cobertura médica evita ter de pagar adiantado.',
                'Voos longos a partir do norte da Europa: verifique a cobertura de atraso e de partida perdida.',
                'Sol e calor: as despesas médicas devem incluir cuidados urgentes.',
                'Se alugar carro ou scooter, verifique as coberturas de acidentes e de responsabilidade civil.'
            ]
        },
        mykonos: {
            name: 'Mykonos', country: 'Grécia', metaTitle: 'Mykonos LGBTQ+: guia e seguro de viagem para as ilhas | PrideFly',
            summary: 'Uma ilha grega famosa pelas praias e pela vida noturna. Os casos médicos graves são muitas vezes transferidos para o continente.',
            intro: 'Mykonos, nas Cíclades, junta ruelas caiadas, moinhos e praias a uma vida noturna internacional. Recebe viajantes LGBTQ+ há décadas e a época concentra-se no verão.',
            lgbt: 'A Grécia legalizou o casamento entre pessoas do mesmo sexo em 2024. Mykonos é um dos lugares mais LGBTQ+ friendly do país.',
            when: 'A época vai de maio a outubro, com o pico em julho e agosto. Fora da época, muitos espaços fecham.',
            entry: 'A Grécia faz parte do espaço Schengen. A maioria dos visitantes chega via Atenas, de avião ou ferry.',
            insurance: [
                'Os serviços de saúde na ilha são limitados: os casos graves podem exigir transferência para Atenas. Confirme que o transporte médico e o repatriamento estão incluídos com um limite elevado.',
                'Os ferries podem ser cancelados por causa do vento (o meltemi): verifique a cobertura de atraso e de ligação perdida.',
                'Os acidentes de moto-quatro e scooter são comuns: verifique se estão cobertos e se são exigidos carta e capacete.',
                'Os preços em época alta são elevados: compare o limite de cancelamento com o que paga antecipadamente.'
            ]
        },
        rio: {
            name: 'Rio de Janeiro', country: 'Brasil', metaTitle: 'Rio de Janeiro LGBTQ+: guia de viagem e dicas de seguro | PrideFly',
            summary: 'Ipanema, o Carnaval e uma grande comunidade LGBTQ+, com cuidados de segurança a levar a sério.',
            intro: 'O Rio de Janeiro é uma das cidades mais bonitas do mundo, com praias, montanhas e um Carnaval famoso. A zona da Rua Farme de Amoedo, em Ipanema, é um ponto de encontro LGBTQ+ conhecido.',
            lgbt: 'O casamento entre pessoas do mesmo sexo é possível no Brasil desde 2013 e a discriminação contra pessoas LGBTQ+ é tratada como crime. Ao mesmo tempo, as organizações de direitos humanos registam níveis elevados de violência contra pessoas LGBTQ+, sobretudo pessoas trans, por isso mantenha-se atento.',
            when: 'O Carnaval decorre em fevereiro ou março, conforme o ano, e é a altura mais famosa e movimentada. A Parada do Orgulho do Rio, em Copacabana, muda de data de ano para ano: confirme junto da organização.',
            entry: 'Os cidadãos da UE podem visitar o Brasil sem visto em estadias curtas. Desde abril de 2025, os cidadãos dos Estados Unidos, do Canadá e da Austrália precisam de visto eletrónico. Confirme as regras para a sua nacionalidade.',
            insurance: [
                'Os bons hospitais privados são caros para visitantes: escolha um limite de despesas médicas sólido.',
                'O furto de telemóveis e malas é comum em multidões e nas praias: verifique os limites para eletrónica e se é exigida participação à polícia.',
                'No Carnaval, voos e alojamento são pagos antecipadamente e caros: verifique os limites de cancelamento.',
                'Confirme se a linha de assistência tem atendimento em português e inglês 24 horas por dia.'
            ]
        },
        'sao-paulo': {
            name: 'São Paulo', country: 'Brasil', metaTitle: 'São Paulo LGBTQ+ e Parada do Orgulho: guia e dicas de seguro | PrideFly',
            summary: 'Casa de uma das maiores paradas do Orgulho do mundo, na Avenida Paulista.',
            intro: 'São Paulo é a maior cidade do Brasil, com restaurantes, museus e uma vida noturna que não para durante a semana. A zona da Rua Frei Caneca e da Avenida Paulista é o coração da São Paulo LGBTQ+.',
            lgbt: 'Aplicam-se as proteções brasileiras no casamento e contra a discriminação. Tal como no Rio, as organizações de direitos humanos registam níveis elevados de violência contra pessoas LGBTQ+, por isso tome as precauções habituais, sobretudo à noite.',
            when: 'A Parada do Orgulho LGBT+ de São Paulo realiza-se normalmente em junho, na Avenida Paulista, e é uma das maiores do mundo. A cidade visita-se bem todo o ano.',
            entry: 'As mesmas regras do resto do Brasil: sem visto para cidadãos da UE em estadias curtas; visto eletrónico para cidadãos dos EUA, do Canadá e da Austrália desde abril de 2025.',
            insurance: [
                'Em eventos muito grandes, perder documentos ou o telemóvel é comum: verifique os limites de bagagem e a cobertura de documentos de emergência.',
                'Os hospitais privados de São Paulo são bons, mas caros: escolha um limite médico adequado.',
                'As chuvas fortes de verão podem causar inundações e atrasos: verifique a cobertura de atraso.',
                'Em viagens que juntam várias cidades brasileiras, confirme que os voos domésticos estão cobertos.'
            ]
        },
        bangkok: {
            name: 'Banguecoque', country: 'Tailândia', metaTitle: 'Banguecoque LGBTQ+: entrada na Tailândia e dicas de seguro | PrideFly',
            summary: 'A lei tailandesa de igualdade no casamento entrou em vigor em 2025. O Bangkok Pride realiza-se em junho.',
            intro: 'Banguecoque junta templos, mercados, comida de rua e uma grande vida noturna LGBTQ+, sobretudo em Silom. É também a porta de entrada para as ilhas tailandesas e para o resto do Sudeste Asiático.',
            lgbt: 'A lei de igualdade no casamento da Tailândia entrou em vigor em janeiro de 2025, a primeira do Sudeste Asiático. O país é conhecido pela visibilidade da comunidade LGBTQ+, embora as atitudes fora das grandes cidades possam ser mais conservadoras.',
            when: 'O Bangkok Pride realiza-se em junho. De novembro a fevereiro é a época mais fresca e seca; abril é o mês mais quente e é quando se celebra o Songkran (Ano Novo tailandês).',
            entry: 'Muitas nacionalidades, incluindo os cidadãos da UE, podem entrar na Tailândia sem visto por um período limitado, mas a duração permitida mudou recentemente. Todos os visitantes estrangeiros têm de preencher online o Thailand Digital Arrival Card (TDAC) antes de chegar.',
            insurance: [
                'Os hospitais privados de Banguecoque são excelentes, mas caros: a cobertura médica é essencial.',
                'Os acidentes de scooter são uma das principais causas de sinistros na Tailândia: verifique se as motas estão cobertas e se precisa de carta válida e capacete.',
                'Voos de longo curso com escalas: verifique a cobertura de ligação perdida.',
                'Se for para as ilhas, verifique a cobertura de desportos náuticos e de evacuação médica.'
            ]
        }
    },
    guides: {
        compare: {
            title: 'Como comparar seguros de viagem, passo a passo',
            metaTitle: 'Como comparar seguros de viagem (lista para viajantes LGBTQ+) | PrideFly',
            description: 'Uma lista prática para comparar seguros de viagem: limites médicos, repatriamento, cancelamento, franquia, exclusões e quem conta como parceiro ou família.',
            intro: 'Comparar seguros de viagem só pelo preço é o erro mais comum. Duas apólices podem custar o mesmo e deixá-lo com contas muito diferentes quando algo corre mal. Use esta lista com qualquer seguradora.',
            blocks: [
                { h: '1. Comece pela viagem, não pelo preço', p: ['Anote para onde vai, por quanto tempo, quem viaja consigo e quanto paga antecipadamente (voos, alojamento, eventos). Estas quatro respostas decidem que coberturas importam mais.'] },
                { h: '2. Despesas médicas e repatriamento', p: ['É a cobertura mais importante. Verifique o limite de despesas médicas no estrangeiro e se o repatriamento ou transporte médico está incluído. Para os Estados Unidos, o Canadá ou destinos de longo curso, escolha limites elevados. Para pedidos de visto Schengen, a apólice tem de cobrir pelo menos 30 000 €.'] },
                { h: '3. A franquia de cada cobertura', p: ['A franquia é o que paga do seu bolso em cada sinistro. Pode ser diferente nas despesas médicas, na bagagem e no cancelamento. Compare-a com o mesmo cuidado que o preço: uma apólice mais barata com uma franquia alta pode sair-lhe mais cara. Veja [o nosso guia da franquia](guide:excess).'] },
                { h: '4. Cancelamento: motivos cobertos e limites', p: ['O cancelamento só paga pelos motivos previstos na apólice (por exemplo, uma doença grave). Verifique a lista, o valor máximo e se cobre a doença de um parceiro ou familiar, e como a apólice os define. Mais em [cancelamentos e atrasos](guide:cancellation).'] },
                { h: '5. Quem está coberto', p: ['Se viajar em casal ou com amigos, veja como a apólice define "parceiro", "família" e "acompanhante de viagem". Algumas exigem casamento ou morada comum. Veja [casais e família escolhida](guide:couples).'] },
                { h: '6. Exclusões', list: ['Doenças preexistentes e se têm de ser declaradas.', 'Desportos e atividades (scooters, mergulho, esqui).', 'Incidentes relacionados com álcool ou drogas.', 'Viagens para países com recomendação oficial para não viajar.', 'Objetos de valor deixados sem vigilância.'] },
                { h: '7. Assistência e sinistros', p: ['Confirme que existe uma linha de assistência 24 horas, em que línguas, e como se participa um sinistro. Guarde recibos e participações: quase todos os sinistros os exigem.'] },
                { h: 'Lista rápida', list: ['Limite médico adequado ao destino', 'Repatriamento incluído', 'Franquia conhecida em cada cobertura', 'Motivos e limite de cancelamento', 'Definição de parceiro e família', 'Principais exclusões lidas', 'Número de assistência 24 horas guardado'] }
            ]
        },
        excess: {
            title: 'A franquia explicada: o que paga do seu bolso',
            metaTitle: 'Franquia no seguro de viagem explicada | PrideFly',
            description: 'O que é a franquia no seguro de viagem, como funciona nas despesas médicas, na bagagem e no cancelamento, e porque deve verificá-la sempre antes de comprar.',
            intro: 'A franquia é a parte de um sinistro que paga do seu bolso antes de a seguradora pagar o resto. É um dos números mais importantes de uma apólice e um dos mais fáceis de passar despercebido. Na PrideFly vamos mostrá-la sempre.',
            blocks: [
                { h: 'Como funciona', p: ['Se a sua apólice tiver uma franquia de 100 € na bagagem e participar 400 € por uma mala furtada, a seguradora paga 300 € e os restantes 100 € ficam a seu cargo. Estes números são apenas um exemplo: cada apólice define os seus.'] },
                { h: 'Pode mudar de cobertura para cobertura', p: ['A mesma apólice pode não ter franquia nas despesas médicas, ter uma franquia fixa na bagagem e uma percentagem no cancelamento. Leia a tabela de garantias linha a linha.'] },
                { h: 'Por sinistro, por pessoa ou por viagem', p: ['Verifique se a franquia se aplica por sinistro, por pessoa ou por viagem. Para um casal que participa duas malas, uma franquia por pessoa pode ser paga duas vezes.'] },
                { h: 'Preço mais baixo, franquia mais alta', p: ['As apólices mais baratas têm muitas vezes uma franquia mais alta. Algumas seguradoras deixam pagar mais para a reduzir ou eliminar. Compare o custo total: o preço mais a franquia que poderia realisticamente pagar.'] },
                { h: 'A nossa regra', p: ['Quando o comparador da PrideFly arrancar, todas as ofertas vão mostrar a franquia com clareza. Nunca a vamos omitir, mesmo quando a informação nos chega da seguradora noutra língua.'] }
            ]
        },
        safety: {
            title: 'Viajar em segurança para países onde ser LGBTQ+ é crime',
            metaTitle: 'Segurança LGBTQ+ em viagem para países de risco | PrideFly',
            description: 'Orientações factuais e práticas para viajantes LGBTQ+ que visitam países que criminalizam as relações entre pessoas do mesmo sexo ou restringem a expressão LGBTQ+, e o que verificar no seguro de viagem.',
            intro: 'Muitos viajantes LGBTQ+ visitam, trabalham ou fazem escala em países onde as relações entre pessoas do mesmo sexo são ilegais ou onde a expressão LGBTQ+ é restringida. Este guia não serve para lhe dizer para onde não ir. Serve para o ajudar a decidir com boa informação e a viajar com mais segurança.',
            blocks: [
                { h: 'Conheça a lei do destino', p: ['Segundo a base de dados da ILGA World, dezenas de países ainda criminalizam relações consentidas entre pessoas do mesmo sexo. Entre eles estão destinos de férias ou de escala populares, como os Emirados Árabes Unidos, o Catar, Marrocos, a Malásia, as Maldivas e a Jamaica. Em alguns países, como o Irão, a Arábia Saudita e o Uganda, a lei prevê a pena de morte em certos casos.', 'Noutros lugares, a lei visa a expressão e não as relações: a Rússia, por exemplo, classificou o "movimento LGBT internacional" como extremista, e a Hungria restringiu as marchas do Orgulho. As pessoas trans e não binárias podem enfrentar riscos específicos com documentos e controlos.'] },
                { h: 'Leia os conselhos oficiais aos viajantes', p: ['Os conselhos aos viajantes dos governos têm normalmente uma secção para viajantes LGBTQ+. Leia os do seu país e, se for útil, os de outros: por exemplo, o Portal das Comunidades Portuguesas, o Foreign Office britânico, o Ministério dos Negócios Estrangeiros francês ou o Auswärtiges Amt alemão. Registe a viagem no serviço de registo de viajantes do seu país, quando existir (em Portugal, o Registo Viajante).'] },
                { h: 'Precauções práticas', list: ['Cuidado com as aplicações de encontros: em alguns países, a polícia e criminosos já as usaram para armadilhas.', 'Pense no que tem no telemóvel e nas redes sociais se os aparelhos puderem ser verificados na fronteira.', 'Reserve alojamento que aceite casais; com camas separadas evita perguntas no check-in.', 'Tenha sempre consigo o contacto da sua embaixada ou consulado e da linha de assistência da seguradora.', 'Partilhe o itinerário com alguém de confiança.'] },
                { h: 'Seguro de viagem nestes destinos', p: ['Verifique se a apólice continua válida se o seu governo desaconselhar todas as viagens, ou as não essenciais, para o destino: muitas apólices excluem essas regiões. Veja também como o serviço de assistência trata emergências com discrição e em que línguas.', 'Leia como a apólice trata incidentes resultantes de atos ilegais. Pergunte diretamente à seguradora se a redação não for clara: tem direito a uma resposta clara antes de comprar.'] },
                { h: 'Se algo correr mal', p: ['Contacte a sua embaixada ou consulado o mais depressa possível e, depois, a linha de assistência da seguradora. Guarde cópias de todos os documentos e participações.'] }
            ]
        },
        visas: {
            title: 'Vistos e regras de entrada: o que o seguro de viagem tem a ver com isso',
            metaTitle: 'Vistos, ETIAS, ESTA, ETA do Reino Unido e seguro de viagem | PrideFly',
            description: 'O seguro exigido para o visto Schengen, os sistemas de entrada da UE (EES e ETIAS), o ESTA dos EUA, a ETA do Reino Unido e outras autorizações de viagem explicados para viajantes LGBTQ+.',
            intro: 'Cada vez mais países pedem uma autorização online antes da viagem, e alguns exigem comprovativo de seguro de viagem. Trate disto bem antes da partida: a falta de um documento raramente está coberta pelo seguro.',
            blocks: [
                { h: 'Visto Schengen: o seguro é obrigatório', p: ['Se precisar de visto Schengen, tem de apresentar um seguro de viagem com assistência médica válido em todos os países Schengen, com pelo menos 30 000 € de cobertura para emergências médicas e repatriamento, durante toda a estadia. Peça à seguradora um certificado que indique estes pontos.'] },
                { h: 'EES e ETIAS', p: ['O Sistema de Entrada/Saída da UE (EES) regista na fronteira os visitantes de fora da UE, com impressões digitais e fotografia. O ETIAS, uma autorização de viagem para visitantes isentos de visto, tem arranque previsto para o último trimestre de 2026, com um período de transição. Confirme a situação atual no site oficial da UE, travel-europe.europa.eu, e evite sites não oficiais que cobram taxas extra.'] },
                { h: 'Estados Unidos: ESTA ou visto', p: ['Os cidadãos de países do Visa Waiver Program precisam de um ESTA aprovado; os restantes precisam de visto. Faça o pedido no site oficial do governo e confirme que todos os dados coincidem com o passaporte.'] },
                { h: 'Reino Unido: ETA', p: ['A maioria dos visitantes que não precisa de visto, incluindo os cidadãos da UE, precisa de uma Autorização Eletrónica de Viagem antes de ir ao Reino Unido. Os cidadãos da UE têm de viajar com passaporte.'] },
                { h: 'Outros destinos', p: ['O Canadá (eTA), a Austrália (ETA ou eVisitor), o Brasil (visto eletrónico para algumas nacionalidades desde 2025) e a Tailândia (cartão digital de chegada) têm regras próprias. Alguns países exigem comprovativo de seguro ou de meios de subsistência na fronteira.'] },
                { h: 'Nomes, marcadores de género e documentos', p: ['O nome no bilhete, na autorização e no seguro tem de coincidir exatamente com o passaporte. Se mudou de nome ou de marcador de género, viaje com o passaporte atualizado e confirme que todas as reservas o usam. Alguns países podem não reconhecer o marcador de género "X": confirme antes de partir.'] },
                { h: 'VIH e regras de entrada', p: ['Um pequeno número de países ainda tem restrições de entrada ou de residência relacionadas com o VIH, normalmente para estadias longas. Se isto o preocupa, consulte fontes oficiais ou organizações que acompanham estas regras antes de pedir o visto.'] }
            ]
        },
        cancellation: {
            title: 'Cancelamento da viagem, atrasos e ligações perdidas',
            metaTitle: 'Cobertura de cancelamento e atraso de voo explicada | PrideFly',
            description: 'O que cobre o seguro de cancelamento, a diferença entre o seguro e os direitos dos passageiros na UE, e o que verificar em viagens e eventos Pride.',
            intro: 'A cobertura de cancelamento reembolsa custos pagos antecipadamente que perde se não puder viajar por um motivo previsto na apólice. A cobertura de atraso ajuda com custos extra quando a viagem é perturbada. Nenhuma cobre tudo, por isso vale a pena saber onde estão os limites.',
            blocks: [
                { h: 'O que o cancelamento costuma cobrir', p: ['As apólices enumeram os motivos cobertos, como doença grave, acidente ou morte da pessoa segura ou de um familiar próximo, ou certos acontecimentos graves em casa. Mudar de ideias não é um deles. Leia a lista e como é definido "familiar próximo".'] },
                { h: 'Compre cedo', p: ['A cobertura de cancelamento começa normalmente quando compra a apólice. Se reservar uma viagem Pride com meses de antecedência, comprar o seguro na mesma altura protege-o durante mais tempo. Algumas seguradoras fixam um prazo após a reserva.'] },
                { h: 'Se um evento for cancelado', p: ['Se um festival ou evento Pride for cancelado ou mudar de data, isso muitas vezes não é, por si só, um motivo coberto para cancelar a viagem. Verifique as condições do bilhete e a lista de motivos cobertos.'] },
                { h: 'Atrasos de voos: o seguro e os seus direitos', p: ['Segundo as regras da UE (Regulamento 261/2004), os passageiros de voos que partem da UE, ou que chegam à UE numa companhia europeia, podem ter direito a assistência e a uma indemnização de 250 € a 600 € em atrasos longos ou cancelamentos, salvo circunstâncias extraordinárias. Isso é pedido à companhia aérea. O seguro de viagem pode acrescentar cobertura para custos extra, como uma noite de hotel ou uma ligação perdida, conforme a apólice. A UE está a discutir alterações a estas regras, por isso confirme a versão em vigor.'] },
                { h: 'Ligações perdidas', p: ['Se viajar com bilhetes separados, as companhias aéreas não são responsáveis por uma ligação perdida. Algumas apólices cobrem-na, com condições sobre o tempo mínimo de escala.'] },
                { h: 'Lista de verificação', list: ['Motivos cobertos e definição de familiares', 'Valor máximo por pessoa', 'Franquia no cancelamento', 'Atraso: a partir de quantas horas e quanto paga', 'Ligação perdida com bilhetes separados'] }
            ]
        },
        medical: {
            title: 'Assistência médica e viajar com medicação',
            metaTitle: 'Assistência médica em viagem e medicação, incluindo para o VIH | PrideFly',
            description: 'Como funciona a cobertura médica em viagem, as doenças preexistentes, e o planeamento prático para viajar com medicação, incluindo tratamento para o VIH e PrEP. Sem aconselhamento médico.',
            intro: 'As despesas médicas e o repatriamento são o centro do seguro de viagem. Se toma medicação regular, incluindo tratamento para o VIH ou PrEP, um pouco de planeamento evita problemas na fronteira e no estrangeiro. Este guia é sobre planeamento de viagem, não é aconselhamento médico: fale com o seu médico sobre a sua saúde.',
            blocks: [
                { h: 'Despesas médicas e repatriamento', p: ['Verifique o limite de despesas médicas, se o transporte médico e o repatriamento estão incluídos e se tem de ligar para a linha de assistência antes do tratamento. Nos EUA e noutros destinos caros, os limites elevados fazem diferença.'] },
                { h: 'CESD e seguro de viagem', p: ['Quem vive na UE deve levar o Cartão Europeu de Seguro de Doença nas viagens pela Europa. Dá acesso aos cuidados públicos nas mesmas condições que os residentes, mas não cobre repatriamento, clínicas privadas nem custos da viagem. O seguro de viagem complementa-o.'] },
                { h: 'Doenças preexistentes', p: ['Muitas apólices pedem que declare doenças preexistentes, e algumas excluem-nas ou limitam-nas. Responda às perguntas com verdade: uma doença não declarada pode levar à recusa de um sinistro. A informação médica que declara é um dado sensível, protegido por lei.'] },
                { h: 'Viajar com medicação', list: ['Leve medicação suficiente para toda a viagem e mais alguns dias.', 'Guarde-a na bagagem de mão, na embalagem original.', 'Leve a receita ou uma declaração médica, de preferência em inglês, com o nome genérico de cada medicamento.', 'Confirme as regras do destino: alguns países limitam as quantidades ou proíbem certas substâncias.', 'Se a medicação tiver de estar refrigerada, planeie a viagem.'] },
                { h: 'Tratamento para o VIH e PrEP', p: ['As pessoas que vivem com VIH podem viajar para a maioria dos países sem restrições, mas alguns ainda têm regras de entrada ou de residência relacionadas com o VIH, normalmente para estadias longas. Em viagens curtas, o essencial é levar medicação suficiente, ter os documentos consigo e saber como obter ajuda se a perder. Veja como a sua apólice trata doenças existentes e pergunte à seguradora se algo não for claro.'] },
                { h: 'Saúde sexual em viagem', p: ['Saiba onde fica uma clínica ou farmácia no destino e guarde o número da linha de assistência da seguradora, que normalmente o pode encaminhar para serviços médicos.'] }
            ]
        },
        baggage: {
            title: 'Cobertura de bagagem: malas perdidas, atrasadas ou furtadas',
            metaTitle: 'Cobertura de bagagem no seguro de viagem explicada | PrideFly',
            description: 'O que paga a cobertura de bagagem em caso de perda, atraso ou furto, os limites por objeto, a franquia e o que fazer no aeroporto.',
            intro: 'A cobertura de bagagem ajuda quando a mala se perde, se danifica, chega atrasada ou é furtada. Os limites são muitas vezes mais baixos do que se pensa, por isso verifique-os antes de confiar numa apólice para roupa cara ou eletrónica.',
            blocks: [
                { h: 'Bagagem atrasada', p: ['Se a mala chegar atrasada, algumas apólices pagam compras essenciais a partir de um atraso mínimo. Guarde os recibos e o relatório da companhia aérea (PIR) emitido no aeroporto.'] },
                { h: 'Bagagem perdida ou danificada', p: ['A companhia aérea é a primeira responsável, segundo as regras internacionais. O seguro de viagem pode cobrir o resto, até ao seu limite e depois da franquia. Participe o problema no aeroporto antes de sair da zona de recolha de bagagem.'] },
                { h: 'Furto', p: ['Em caso de furto, as seguradoras exigem normalmente uma participação à polícia num prazo definido. Os objetos deixados sem vigilância, por exemplo na praia ou no carro, são muitas vezes excluídos.'] },
                { h: 'Limites por objeto e objetos de valor', p: ['A maioria das apólices tem um limite por objeto e um limite mais baixo para objetos de valor, como telemóveis, máquinas fotográficas e joias. Para roupa de festival ou equipamento caro, veja se compensa uma cobertura à parte.'] },
                { h: 'Lista de verificação', list: ['Limite total de bagagem', 'Limites por objeto e para objetos de valor', 'Franquia na bagagem', 'Atraso: a partir de quantas horas', 'Prazo para participar um furto à polícia'] }
            ]
        },
        couples: {
            title: 'Casais, família escolhida e documentos',
            metaTitle: 'Seguro de viagem para casais LGBTQ+ e família escolhida | PrideFly',
            description: 'Como o seguro de viagem define parceiros, família e acompanhantes, as apólices para casais e famílias, e viajar com documentos que correspondem ao seu nome e género.',
            intro: 'Muitas pessoas LGBTQ+ viajam com um parceiro com quem não são casadas, ou com a família escolhida: os amigos que são família. As apólices têm as suas próprias definições, e estas contam quando é preciso cancelar ou participar um sinistro.',
            blocks: [
                { h: 'Quem é "parceiro" para a seguradora?', p: ['Algumas apólices só cobrem o cônjuge; outras incluem o unido de facto ou um parceiro que viva na mesma morada, por vezes durante um tempo mínimo. Se não forem casados, verifique a definição antes de comprar uma apólice para casais.'] },
                { h: 'Cancelar por causa de alguém de quem gosta', p: ['O cancelamento cobre normalmente doença grave ou morte de um "familiar próximo". Muitas vezes isto significa cônjuges, pais, filhos e irmãos. A família escolhida pode não contar. Se alguém importante para si não estiver incluído na definição, pondere segurá-lo como acompanhante de viagem ou pergunte à seguradora.'] },
                { h: 'Apólices para casais, grupos e famílias', p: ['As apólices para casais e famílias podem sair mais baratas do que apólices separadas. Verifique se uma apólice "família" exige laços legais ou morada comum, e se cada pessoa tem os limites completos ou um limite partilhado.'] },
                { h: 'Nomes e marcadores de género', p: ['O seu nome e os seus dados têm de coincidir com o passaporte nos bilhetes, nas autorizações e na apólice. Se o passaporte ainda não foi atualizado depois de uma mudança de nome ou de género, reserve com o nome do passaporte com que vai viajar. Leve documentos de apoio, se for útil.'] },
                { h: 'Decisões médicas no estrangeiro', p: ['Em alguns países, um parceiro não casado pode não ser reconhecido como familiar no hospital. Pondere levar um documento que indique quem deve ser contactado e, quando possível, documentos legais que reconheçam a vossa relação.'] }
            ]
        },
        pride: {
            title: 'Viagens e eventos Pride: guia de planeamento',
            metaTitle: 'Calendário de viagens e eventos Pride com dicas de seguro | PrideFly',
            description: 'Quando costumam decorrer os grandes eventos Pride, como planear uma viagem Pride e o que verificar no seguro de viagem para eventos com muita gente.',
            intro: 'As viagens Pride estão entre as mais especiais do ano, e também entre as mais concorridas: voos e hotéis esgotam e os preços sobem. Planeie cedo e escolha um seguro à medida do que paga antecipadamente.',
            blocks: [
                { h: 'Quando costumam ser os grandes eventos', list: ['Fevereiro/março: Carnaval de Sitges e Carnaval do Rio de Janeiro.', 'Maio: Maspalomas Pride, em Gran Canaria.', 'Junho: Lisboa, Paris, Nova Iorque, São Paulo, Banguecoque e muitas outras cidades.', 'Fim de junho/julho: Madrid (MADO), Londres, Barcelona.', 'Julho: Christopher Street Day de Berlim.', 'Fim de julho/agosto: Pride Amsterdam e o Canal Parade.'] },
                { h: 'Confirme as datas', p: ['As datas mudam todos os anos: confirme sempre junto da organização oficial antes de reservar.'] },
                { h: 'Dicas de planeamento', list: ['Reserve voos e alojamento cedo e veja as condições de cancelamento.', 'Escolha alojamento perto dos eventos ou com bons transportes noturnos.', 'Beba água, use protetor solar e faça pausas: os eventos de verão são longos e quentes.', 'Combine um ponto de encontro com o grupo caso os telemóveis deixem de funcionar.'] },
                { h: 'Seguro para viagens Pride', p: ['Compare o limite de cancelamento com o que paga antecipadamente, a franquia da bagagem e dos telemóveis, e as despesas médicas para urgências. Se o evento for cancelado, isso muitas vezes não é, por si só, um motivo coberto: leia a apólice. Veja também [cancelamentos e atrasos](guide:cancellation).'] },
                { h: 'WorldPride e EuroPride', p: ['O WorldPride e o EuroPride mudam de cidade anfitriã e atraem visitantes de todo o mundo. Se pensa ir, reserve cedo e confirme as regras de visto e de entrada do país anfitrião.'] }
            ]
        },
        capitals: {
            title: 'Capitais LGBTQ+ friendly para a próxima escapadinha',
            metaTitle: 'Capitais LGBTQ+ friendly na Europa e no mundo | PrideFly',
            description: 'Capitais europeias e mundiais conhecidas por acolher bem viajantes LGBTQ+, com o contexto legal e os pontos de seguro de viagem de cada uma.',
            intro: 'É muitas vezes nas capitais que os direitos, as comunidades e a cultura LGBTQ+ são mais visíveis. Estas cidades juntam um ambiente acolhedor a boas ligações. Cada uma tem os seus pontos práticos no seguro.',
            blocks: [
                { h: 'Lisboa, Madrid, Paris e Berlim', p: ['[Lisboa](dest:lisbon), [Madrid](dest:madrid), [Paris](dest:paris) e [Berlim](dest:berlin) fazem parte do espaço Schengen e têm igualdade no casamento. Quem vem da UE pode usar o CESD nos cuidados públicos, mas este não cobre repatriamento: o seguro de viagem preenche as lacunas.'] },
                { h: 'Amesterdão e Londres', p: ['[Amesterdão](dest:amsterdam) é a capital do primeiro país a abrir o casamento a casais do mesmo sexo, em 2001. [Londres](dest:london) tem uma das maiores cenas do mundo, mas a maioria dos visitantes precisa agora de ETA antes de viajar.'] },
                { h: 'Mais capitais europeias', p: ['Copenhaga (a Dinamarca foi o primeiro país a criar uniões registadas, em 1989), Reiquiavique (a Islândia tem igualdade no casamento desde 2010), Bruxelas (Bélgica, desde 2003), Dublin (a Irlanda aprovou a igualdade no casamento em referendo em 2015) e Viena (Áustria, desde 2019) são também boas escolhas.'] },
                { h: 'Fora da Europa', p: ['[Banguecoque](dest:bangkok) é a capital do primeiro país do Sudeste Asiático com igualdade no casamento (2025). Buenos Aires (Argentina, 2010) e a Cidade do México (que aprovou o casamento entre pessoas do mesmo sexo em 2009) estão entre as capitais mais acolhedoras da América Latina. Para capitais de longo curso, escolha limites médicos elevados.'] },
                { h: 'Seguro para escapadinhas urbanas', list: ['Furtos e carteiristas: verifique os limites de bagagem e de objetos de valor e a franquia.', 'Greves e atrasos: verifique a cobertura de atraso.', 'Hotéis e espetáculos pagos antecipadamente: compare o limite de cancelamento com o total.'] }
            ]
        }
    }
};
export default pt;
