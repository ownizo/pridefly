import type { LegalPages } from '../types';
import { OPERATOR as O, PARTNER as P, HOSTING, MAIL } from './data';

const updated = 'Última atualização: 11 de dezembro de 2026.';
const hs = `**${P.legalName}** («${P.name}»), ${P.registry}, com sede em ${P.address}, França, mediador de seguros (corretor) registado no ORIAS com o n.º ${P.orias} (verificável em [orias.fr](${P.oriasUrl})) e sujeito à supervisão da Autorité de contrôle prudentiel et de résolution (ACPR), a autoridade francesa de supervisão`;

const pages: LegalPages = {
    legal: {
        title: 'Aviso legal', metaTitle: 'Aviso legal | PrideFly', updated,
        description: 'Aviso legal do site pridefly.com: entidade responsável, papel da PrideFly como plataforma de marketing e publicidade e dados da HelloSafe, o mediador de seguros.',
        blocks: [
            { h: 'Entidade responsável', p: [`O site pridefly.com («PrideFly») é gerido pela **${O.legalName}**, com sede na ${O.address}, Portugal, NIPC ${O.nipc}. Contacto: ${MAIL}.`] },
            { h: 'O que é a PrideFly', p: [
                'A PrideFly é uma marca e uma **plataforma de marketing e publicidade** sobre seguros de viagem para viajantes LGBTQ+. Publicamos guias e mostramos no site o comparador de seguros de viagem do nosso parceiro HelloSafe.',
                `**A ${O.legalName}, através da PrideFly, dedica-se ao marketing e à publicidade sobre seguros de viagem. Os seguros e a plataforma de comparação são da HelloSafe, o mediador de seguros. A HelloSafe e as seguradoras respondem pelos produtos de seguro apresentados no site, pela contratação, pelo pagamento e pela gestão de sinistros.**`
            ] },
            { h: 'Mediador de seguros: HelloSafe', p: [
                `Os seguros apresentados no site são comercializados pela ${hs}.`,
                'A comparação, a contratação e o pagamento são feitos na plataforma da HelloSafe. O contrato de seguro é celebrado entre o cliente e a seguradora indicada na oferta, com a intervenção da HelloSafe. Questões sobre uma compra, uma apólice ou um sinistro devem ser dirigidas à HelloSafe ou à seguradora.'
            ] },
            { h: 'Alojamento', p: [`O site está alojado na ${HOSTING}, Estados Unidos ([netlify.com](https://www.netlify.com)).`] },
            { h: 'Informação neste site', p: ['Os guias oferecem informação geral. Para aconselhamento jurídico, médico ou de seguros, consulte um profissional qualificado. As leis, as regras de entrada e as condições das apólices mudam: confirme sempre nas fontes oficiais e nos documentos da apólice antes de viajar ou comprar. Os sites de terceiros para os quais remetemos respondem pelo seu próprio conteúdo.'] },
            { h: 'Propriedade intelectual', p: [`Os textos, a marca, o logótipo e o design da PrideFly pertencem à ${O.legalName}. As marcas HelloSafe e das seguradoras pertencem aos respetivos titulares.`] },
            { h: 'Resolução de litígios', p: ['Os consumidores podem recorrer a uma entidade de resolução alternativa de litígios, como o Centro de Arbitragem de Conflitos de Consumo de Lisboa ([centroarbitragemlisboa.pt](https://www.centroarbitragemlisboa.pt)) ou o CNIACC ([cniacc.pt](https://www.cniacc.pt)). Mais informação nos [termos e condições](page:terms).'] }
        ]
    },
    privacy: {
        title: 'Política de privacidade', metaTitle: 'Política de privacidade | PrideFly', updated,
        description: 'Como o site pridefly.com trata dados pessoais, o que faz o comparador da HelloSafe incorporado no site e quais são os seus direitos.',
        blocks: [
            { h: '1. Responsável pelo tratamento', p: [
                `O responsável pelo tratamento dos dados recolhidos no site pridefly.com é a **${O.legalName}**, ${O.address}, Portugal, NIPC ${O.nipc}. Contacto para questões de privacidade: ${MAIL}.`,
                `A PrideFly é uma plataforma de marketing e publicidade sobre seguros de viagem. **Os seguros são vendidos pela HelloSafe e os contratos de seguro são celebrados entre o cliente e a seguradora.** A comparação, a contratação, o pagamento e a gestão dos seguros são feitos pela ${P.legalName} («${P.name}»), o mediador de seguros, que trata os dados que lhe fornecer como responsável pelo tratamento independente, nos termos da sua própria política de privacidade.`
            ] },
            { h: '2. O comparador da HelloSafe', p: [
                'A página [Comparar](page:compare) mostra o comparador da HelloSafe numa moldura (iframe) carregada diretamente a partir de hellosafe.com. Os dados que indicar no comparador (país de residência, destino, datas, idades e opções e, se contratar, identificação, contactos, dados de pagamento e eventuais dados de saúde) são enviados diretamente à HelloSafe. **A HelloSafe é a única a receber e a guardar esses dados.**',
                'Quando a moldura é carregada, o seu navegador liga-se aos servidores da HelloSafe, que recebem o seu endereço IP e dados técnicos do navegador e podem usar cookies ou armazenamento local necessários à comparação e à contratação, nos termos da política de privacidade e da política de cookies da HelloSafe.',
                'O endereço da moldura inclui a nossa referência de parceiro, para que a HelloSafe possa associar à PrideFly as vendas feitas a partir do site. A HelloSafe pode informar-nos dessas vendas e anulações (identificador da venda, seguradora, montantes e estado) para efeitos de pagamento da nossa comissão, sem os dados pessoais de quem viaja.',
                "Este ponto diz respeito ao comparador do site. Quando usa a PrideFly através de um assistente de IA, os dados da viagem passam pelo nosso servidor a caminho da HelloSafe, como se descreve no ponto 3."
            ] },
            { h: "3. O conector da PrideFly para assistentes de IA (ChatGPT, Claude)", p: [
                "A PrideFly disponibiliza um conector (um servidor MCP em pridefly.com/mcp) que permite a assistentes de IA como o ChatGPT e o Claude comparar ofertas de seguros de viagem da HelloSafe e ler os guias da PrideFly. Quando pede ofertas a um assistente, este envia ao nosso servidor apenas os dados da viagem necessários à cotação: tipo de viagem, datas de partida e de regresso, país de residência (e estado dos EUA, quando aplicável), países de destino, idades dos viajantes e, opcionalmente, o preço, a data de compra e a moeda da viagem e as opções de cancelamento e de desportos de risco. O conector não pede nomes, contactos, dados de saúde nem dados de pagamento.",
                "O nosso servidor usa estes dados apenas para obter as ofertas da HelloSafe através da sua API e, se escolher uma oferta, para criar o link de compra da HelloSafe. Devolve ao assistente as ofertas (preços, coberturas, franquias e documentos da apólice), a referência da sessão de cotação da HelloSafe e os dados da viagem usados na cotação, de que o assistente precisa para criar o link de compra. As notas internas e os números de referência internos das seguradoras são retirados das condições antes de serem devolvidos.",
                "**A PrideFly não guarda estes dados: são tratados em memória apenas durante cada pedido (alguns segundos) e não são escritos em nenhuma base de dados nem em registos.** A HelloSafe recebe-os através da sua API como responsável pelo tratamento independente e conserva-os nos termos da sua própria política de privacidade; as sessões de cotação e os links de compra da HelloSafe expiram automaticamente. A compra propriamente dita (identificação, contactos e pagamento) é feita apenas no site da HelloSafe.",
                "O assistente de IA que usa (por exemplo, a OpenAI no caso do ChatGPT ou a Anthropic no caso do Claude) trata a sua conversa, incluindo os dados que lhe indicar, nos termos da sua própria política de privacidade. O nosso fornecedor de alojamento regista apenas dados técnicos dos pedidos (ponto 4)."
            ] },
            { h: '4. Dados técnicos', p: ['Como em qualquer site, o nosso fornecedor de alojamento (Netlify) regista dados técnicos necessários ao funcionamento e à segurança (endereço IP, tipo de navegador, páginas pedidas, data e hora), conservados por períodos curtos para diagnóstico e prevenção de abusos.'] },
            { h: '5. Contacto por email', p: [`Se nos escrever para ${MAIL}, tratamos os dados que nos enviar (nome, email e mensagem) para lhe responder.`] },
            { h: '6. Cookies e estatísticas', p: ['O site da PrideFly é livre de cookies: mede as visitas com um contador próprio, em vez de ferramentas de análise de audiência de terceiros (como Google Analytics ou Google Tag Manager), e é composto por páginas de leitura, sem formulários e sem contas. Os tipos de letra são servidos pelo próprio site.', 'Usamos um contador de visitas próprio, livre de cookies. Por cada página vista regista a página, a origem da visita (site de onde vem ou campanha), a duração, o país (deduzido pelo alojamento a partir do endereço IP, que é descartado) e o tipo de dispositivo. Na página Comparar regista também os eventos que o comparador da HelloSafe comunica à página (preços mostrados, oferta escolhida e venda confirmada, com tipo de viagem, seguradora, preço e referência da venda), sem dados pessoais de quem viaja. O endereço IP e a identificação do navegador são descartados, e estas estatísticas são anónimas.', 'Os únicos cookies ou dados de armazenamento local que podem ser usados são os da HelloSafe, dentro do comparador, descritos no ponto 2.'] },
            { h: '7. Finalidades e fundamentos jurídicos', list: [
                'Mostrar o comparador da HelloSafe a seu pedido: interesse legítimo em prestar o serviço pedido (artigo 6.º, n.º 1, alínea f), do RGPD).',
                "Responder, através do conector para assistentes de IA, ao seu pedido de ofertas de seguro de viagem ou de um link de compra: diligências pré-contratuais a seu pedido e interesse legítimo (artigo 6.º, n.º 1, alíneas b) e f), do RGPD).",
                'Medir as visitas ao site e o uso do comparador, com estatísticas sem dados pessoais, para melhorar o conteúdo: interesse legítimo (artigo 6.º, n.º 1, alínea f)).',
                'Receber da HelloSafe a informação das vendas associadas à nossa referência, para faturar a nossa comissão: interesse legítimo (artigo 6.º, n.º 1, alínea f)).',
                'Funcionamento, segurança do site e prevenção de abusos: interesse legítimo (artigo 6.º, n.º 1, alínea f)).',
                'Responder às mensagens que nos envia: interesse legítimo e diligências a seu pedido.',
                'Cumprir obrigações legais, fiscais e contabilísticas: obrigação legal (artigo 6.º, n.º 1, alínea c)).'
            ] },
            { h: '8. Com quem partilhamos dados', list: [
                `**HelloSafe** (${P.legalName}, ${P.registry}, ${P.address}, França): recebe diretamente, através do comparador incorporado no site, os dados que indicar e, se contratar, os dados necessários à compra. Estes dados são tratados exclusivamente pela HelloSafe e pelas seguradoras, nos termos das suas próprias políticas de privacidade.`,
                "**HelloSafe, através do conector para assistentes de IA**: recebe do nosso servidor, através da sua API, os dados da viagem descritos no ponto 3, para calcular as ofertas e criar o link de compra.",
                'Prestadores de serviços que atuam por nossa conta (subcontratantes): alojamento do site (Netlify), a base de dados das estatísticas de visitas (Supabase) e o fornecedor do nosso serviço de email.',
                'Autoridades, quando a lei o exigir.',
                'Os dados pessoais são usados apenas para as finalidades descritas e partilhados exclusivamente com os destinatários indicados neste ponto.'
            ] },
            { h: '9. Transferências para fora do Espaço Económico Europeu', p: ['Alguns prestadores, como a Netlify, podem tratar dados fora do EEE, em especial nos Estados Unidos. Nesses casos, as transferências baseiam-se numa decisão de adequação da Comissão Europeia (incluindo o Quadro de Privacidade de Dados UE-EUA, quando o prestador é certificado) ou em cláusulas contratuais-tipo aprovadas pela Comissão.'] },
            { h: '10. Prazos de conservação', list: [
                'Registos de vendas e anulações comunicados pela HelloSafe: pelo prazo legal de conservação dos documentos contabilísticos (10 anos).',
                "Dados da viagem recebidos através do conector para assistentes de IA: não são guardados pela PrideFly; são tratados apenas durante cada pedido (alguns segundos). As sessões de cotação e os links de compra expiram automaticamente do lado da HelloSafe.",
                "Estatísticas de visitas e do comparador (ponto 6): anónimas, sem dados pessoais, pelo que não identificam ninguém.",
                'Emails: pelo tempo necessário para tratar o assunto e, depois, até 3 anos.',
                'Registos técnicos do alojamento: pelos prazos do prestador, em regra curtos.'
            ] },
            { h: '11. Os seus direitos', p: [`Pode pedir o acesso, a retificação, o apagamento, a limitação ou a portabilidade dos seus dados e opor-se ao tratamento baseado em interesse legítimo, escrevendo para ${MAIL}. Para os dados tratados na plataforma da HelloSafe, contacte a HelloSafe. Tem também o direito de apresentar reclamação à Comissão Nacional de Proteção de Dados ([cnpd.pt](https://www.cnpd.pt)) ou à autoridade de controlo do país onde vive.`] },
            { h: '12. Alterações', p: ['Podemos atualizar esta política, por exemplo se acrescentarmos ferramentas de medição ao site. A versão em vigor é sempre a publicada nesta página, com a data da última atualização.'] }
        ]
    },
    terms: {
        title: 'Termos e condições', metaTitle: 'Termos e condições | PrideFly', updated,
        description: 'Termos de utilização da PrideFly, plataforma de marketing e publicidade sobre seguros de viagem. O mediador de seguros é a HelloSafe.',
        blocks: [
            { h: '1. Quem somos', p: [`O site pridefly.com («PrideFly» ou «site») é gerido pela **${O.legalName}**, com sede na ${O.address}, Portugal, NIPC ${O.nipc} («nós»). Contacto: ${MAIL}. Ao utilizar o site, aceita estes termos.`] },
            { h: '2. O que é a PrideFly', p: [
                'A PrideFly é uma **plataforma de marketing e publicidade** sobre seguros de viagem. Publicamos guias para viajantes LGBTQ+ e mostramos no site o comparador de seguros de viagem do nosso parceiro HelloSafe.',
                '**A PrideFly é uma plataforma de marketing e publicidade sobre seguros de viagem. Os seguros e a plataforma de comparação são da HelloSafe, o mediador de seguros, e a HelloSafe e as seguradoras respondem pelos produtos de seguro apresentados no site.** Os prémios de seguro, as apólices e os sinistros são tratados pela HelloSafe e pelas seguradoras.',
                'Os guias e os restantes conteúdos têm natureza geral e informativa. Para aconselhamento ou recomendação personalizada sobre um seguro, contacte a HelloSafe ou a seguradora. Antes de contratar, leia o documento de informação sobre o produto de seguros (IPID) e as condições gerais e particulares do seguro escolhido.'
            ] },
            { h: '3. Quem é o mediador de seguros', p: [
                `O mediador de seguros é a ${hs}.`,
                'A comparação e a contratação são feitas no comparador da HelloSafe incorporado no site, que funciona na plataforma da HelloSafe. É aí que recebe a informação pré-contratual, que contrata e paga o seguro e que a relação contratual se rege pelos termos e pela política de privacidade da HelloSafe. O contrato de seguro é celebrado entre si e a seguradora indicada na oferta, com a intervenção da HelloSafe. Questões sobre a contratação, o contrato, alterações, anulações ou sinistros devem ser dirigidas à HelloSafe ou à seguradora.'
            ] },
            { h: '4. Ofertas, preços e franquia', list: [
                'As ofertas e os preços são obtidos em tempo real pela HelloSafe, com base nos dados da viagem que indicar. O preço e as condições finais são os confirmados na plataforma da HelloSafe no momento da compra.',
                'O comparador inclui as ofertas disponibilizadas pela HelloSafe para a viagem que descrever. **Mostra uma seleção dos seguros de viagem do mercado.**',
                '**Verifique sempre a franquia** (o valor que fica a seu cargo em cada sinistro), as coberturas e as exclusões de cada oferta. Em caso de diferença entre um resumo e os documentos da apólice (IPID, condições gerais e particulares), prevalecem os documentos da apólice.',
                'A ordem das ofertas é definida exclusivamente pela HelloSafe.'
            ] },
            { h: '5. Como somos remunerados', p: ['A PrideFly é remunerada exclusivamente pela HelloSafe, através de uma comissão por cada seguro contratado a partir do site. O preço que paga é o mesmo da plataforma da HelloSafe.'] },
            { h: '6. Responsabilidade', p: ['Procuramos manter a informação do site correta e atualizada; podem ocorrer erros e interrupções de funcionamento. Os contratos de seguro são celebrados entre o cliente e a seguradora, com a HelloSafe como mediador, e os produtos de seguro, a sua execução, a contratação, o pagamento e a gestão de sinistros são da responsabilidade da HelloSafe e das seguradoras. Os sites de terceiros para os quais remetemos respondem pelo seu próprio conteúdo. Mantêm-se integralmente todas as responsabilidades que a lei impõe, em especial perante consumidores.'] },
            { h: '7. Utilização do site', p: ['Compromete-se a usar o site de forma lícita e a indicar dados de viagem verdadeiros. Não pode extrair, copiar em massa, revender ou redistribuir os preços e as ofertas apresentados, nem usar meios automáticos que prejudiquem o funcionamento do site.'] },
            { h: '8. Propriedade intelectual', p: [`Os conteúdos do site (textos, guias, marca, logótipo e design) pertencem à ${O.legalName} ou são usados com autorização. Os nomes e logótipos da HelloSafe e das seguradoras pertencem aos respetivos titulares.`] },
            { h: '9. Reclamações e litígios', list: [
                `Sobre o site: escreva para ${MAIL} ou use o [Livro de Reclamações Eletrónico](https://www.livroreclamacoes.pt).`,
                'Sobre uma compra ou um contrato de seguro: contacte a HelloSafe ou a seguradora, segundo os procedimentos de reclamação indicados nos documentos destas.',
                'Em litígios de consumo relacionados com o site, pode recorrer a uma entidade de resolução alternativa de litígios, como o Centro de Arbitragem de Conflitos de Consumo de Lisboa ([centroarbitragemlisboa.pt](https://www.centroarbitragemlisboa.pt)) ou o CNIACC ([cniacc.pt](https://www.cniacc.pt)). Se vive noutro país da UE, a rede de Centros Europeus do Consumidor pode ajudá-lo a encontrar a entidade competente.'
            ] },
            { h: '10. Lei aplicável e alterações', p: ['Estes termos regem-se pela lei portuguesa, sem prejuízo das normas imperativas de proteção do consumidor do país onde vive. Podemos alterar estes termos; a versão em vigor é a publicada nesta página.'] }
        ]
    }
};
export default pages;
