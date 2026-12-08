import type { LegalPages } from '../types';
import { OPERATOR as O, PARTNER as P, HOSTING, MAIL } from './data';

const updated = 'Última atualização: 8 de dezembro de 2026.';
const hs = `**${P.legalName}** («${P.name}»), ${P.registry}, com sede em ${P.address}, França, mediador de seguros (corretor) registado no ORIAS com o n.º ${P.orias} (verificável em [orias.fr](${P.oriasUrl})) e sujeito à supervisão da Autorité de contrôle prudentiel et de résolution (ACPR), a autoridade francesa de supervisão`;

const pages: LegalPages = {
    legal: {
        title: 'Aviso legal', metaTitle: 'Aviso legal | PrideFly', updated,
        description: 'Aviso legal do site pridefly.com: entidade responsável, papel da PrideFly como plataforma de marketing e publicidade e dados da HelloSafe, o mediador de seguros.',
        blocks: [
            { h: 'Entidade responsável', p: [`O site pridefly.com («PrideFly») é gerido pela **${O.legalName}**, com sede na ${O.address}, Portugal, NIPC ${O.nipc}. Contacto: ${MAIL}.`] },
            { h: 'O que é a PrideFly', p: [
                'A PrideFly é uma marca e uma **plataforma de marketing e publicidade** sobre seguros de viagem para viajantes LGBTQ+. Publicamos guias e mostramos no site o comparador de seguros de viagem do nosso parceiro HelloSafe.',
                `**A ${O.legalName} e a PrideFly não são seguradora nem mediador de seguros, não vendem seguros, não celebram contratos de seguro e não são responsáveis pelos produtos de seguro apresentados no site.**`
            ] },
            { h: 'Mediador de seguros: HelloSafe', p: [
                `Os seguros apresentados no site são comercializados pela ${hs}.`,
                'A comparação, a contratação e o pagamento são feitos na plataforma da HelloSafe. O contrato de seguro é celebrado entre o cliente e a seguradora indicada na oferta, com a intervenção da HelloSafe. Questões sobre uma compra, uma apólice ou um sinistro devem ser dirigidas à HelloSafe ou à seguradora.'
            ] },
            { h: 'Alojamento', p: [`O site está alojado na ${HOSTING}, Estados Unidos ([netlify.com](https://www.netlify.com)).`] },
            { h: 'Informação neste site', p: ['Os guias têm caráter meramente informativo e não constituem aconselhamento jurídico, médico ou de seguros. As leis, as regras de entrada e as condições das apólices mudam: confirme sempre nas fontes oficiais e nos documentos da apólice antes de viajar ou comprar. Não somos responsáveis pelo conteúdo de sites de terceiros para os quais remetemos.'] },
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
                `A PrideFly é uma plataforma de marketing e publicidade sobre seguros de viagem. **Não vendemos seguros nem celebramos contratos de seguro.** A comparação, a contratação, o pagamento e a gestão dos seguros são feitos pela ${P.legalName} («${P.name}»), o mediador de seguros, que trata os dados que lhe fornecer como responsável pelo tratamento independente, nos termos da sua própria política de privacidade.`
            ] },
            { h: '2. O comparador da HelloSafe', p: [
                'A página [Comparar](page:compare) mostra o comparador da HelloSafe numa moldura (iframe) carregada diretamente a partir de hellosafe.com. Os dados que indicar no comparador (país de residência, destino, datas, idades e opções e, se contratar, identificação, contactos, dados de pagamento e eventuais dados de saúde) são enviados diretamente à HelloSafe e não à PrideFly. **A PrideFly não recebe nem guarda esses dados.**',
                'Quando a moldura é carregada, o seu navegador liga-se aos servidores da HelloSafe, que recebem o seu endereço IP e dados técnicos do navegador e podem usar cookies ou armazenamento local necessários à comparação e à contratação, nos termos da política de privacidade e da política de cookies da HelloSafe.',
                'O endereço da moldura inclui a nossa referência de parceiro, para que a HelloSafe possa associar à PrideFly as vendas feitas a partir do site. A HelloSafe pode informar-nos dessas vendas e anulações (identificador da venda, seguradora, montantes e estado) para efeitos de pagamento da nossa comissão, sem os dados pessoais de quem viaja.'
            ] },
            { h: '3. Dados técnicos', p: ['Como em qualquer site, o nosso fornecedor de alojamento (Netlify) regista dados técnicos necessários ao funcionamento e à segurança (endereço IP, tipo de navegador, páginas pedidas, data e hora), conservados por períodos curtos para diagnóstico e prevenção de abusos.'] },
            { h: '4. Contacto por email', p: [`Se nos escrever para ${MAIL}, tratamos os dados que nos enviar (nome, email e mensagem) para lhe responder.`] },
            { h: '5. Cookies e estatísticas', p: ['O site da PrideFly não define cookies, não usa ferramentas de análise de audiência de terceiros (como Google Analytics ou Google Tag Manager), não tem formulários nem contas e não usa cookies de publicidade. Os tipos de letra são servidos pelo próprio site.', 'Usamos um contador de visitas próprio, sem cookies. Por cada página vista regista a página, a origem da visita (site de onde vem ou campanha), a duração, o país (deduzido pelo alojamento a partir do endereço IP, que não é guardado) e o tipo de dispositivo. Na página Comparar regista também os eventos que o comparador da HelloSafe comunica à página (preços mostrados, oferta escolhida e venda confirmada, com tipo de viagem, seguradora, preço e referência da venda), sem dados pessoais de quem viaja. Não guardamos o endereço IP nem a identificação do navegador, e estas estatísticas não permitem identificar quem visita o site.', 'Os únicos cookies ou dados de armazenamento local que podem ser usados são os da HelloSafe, dentro do comparador, descritos no ponto 2.'] },
            { h: '6. Finalidades e fundamentos jurídicos', list: [
                'Mostrar o comparador da HelloSafe a seu pedido: interesse legítimo em prestar o serviço pedido (artigo 6.º, n.º 1, alínea f), do RGPD).',
                'Medir as visitas ao site e o uso do comparador, com estatísticas sem dados pessoais, para melhorar o conteúdo: interesse legítimo (artigo 6.º, n.º 1, alínea f)).',
                'Receber da HelloSafe a informação das vendas associadas à nossa referência, para faturar a nossa comissão: interesse legítimo (artigo 6.º, n.º 1, alínea f)).',
                'Funcionamento, segurança do site e prevenção de abusos: interesse legítimo (artigo 6.º, n.º 1, alínea f)).',
                'Responder às mensagens que nos envia: interesse legítimo e diligências a seu pedido.',
                'Cumprir obrigações legais, fiscais e contabilísticas: obrigação legal (artigo 6.º, n.º 1, alínea c)).'
            ] },
            { h: '7. Com quem partilhamos dados', list: [
                `**HelloSafe** (${P.legalName}, ${P.registry}, ${P.address}, França): recebe diretamente, através do comparador incorporado no site, os dados que indicar e, se contratar, os dados necessários à compra. Estes dados são tratados exclusivamente pela HelloSafe e pelas seguradoras, nos termos das suas próprias políticas de privacidade.`,
                'Prestadores de serviços que atuam por nossa conta (subcontratantes): alojamento do site (Netlify), a base de dados das estatísticas de visitas (Supabase) e o fornecedor do nosso serviço de email.',
                'Autoridades, quando a lei o exigir.',
                'Não vendemos dados pessoais.'
            ] },
            { h: '8. Transferências para fora do Espaço Económico Europeu', p: ['Alguns prestadores, como a Netlify, podem tratar dados fora do EEE, em especial nos Estados Unidos. Nesses casos, as transferências baseiam-se numa decisão de adequação da Comissão Europeia (incluindo o Quadro de Privacidade de Dados UE-EUA, quando o prestador é certificado) ou em cláusulas contratuais-tipo aprovadas pela Comissão.'] },
            { h: '9. Prazos de conservação', list: [
                'Registos de vendas e anulações comunicados pela HelloSafe: pelo prazo legal de conservação dos documentos contabilísticos (10 anos).',
                'Emails: pelo tempo necessário para tratar o assunto e, depois, até 3 anos.',
                'Registos técnicos do alojamento: pelos prazos do prestador, em regra curtos.'
            ] },
            { h: '10. Os seus direitos', p: [`Pode pedir o acesso, a retificação, o apagamento, a limitação ou a portabilidade dos seus dados e opor-se ao tratamento baseado em interesse legítimo, escrevendo para ${MAIL}. Para os dados tratados na plataforma da HelloSafe, contacte a HelloSafe. Tem também o direito de apresentar reclamação à Comissão Nacional de Proteção de Dados ([cnpd.pt](https://www.cnpd.pt)) ou à autoridade de controlo do país onde vive.`] },
            { h: '11. Alterações', p: ['Podemos atualizar esta política, por exemplo se acrescentarmos ferramentas de medição ao site. A versão em vigor é sempre a publicada nesta página, com a data da última atualização.'] }
        ]
    },
    terms: {
        title: 'Termos e condições', metaTitle: 'Termos e condições | PrideFly', updated,
        description: 'Termos de utilização da PrideFly, plataforma de marketing e publicidade sobre seguros de viagem. O mediador de seguros é a HelloSafe.',
        blocks: [
            { h: '1. Quem somos', p: [`O site pridefly.com («PrideFly» ou «site») é gerido pela **${O.legalName}**, com sede na ${O.address}, Portugal, NIPC ${O.nipc} («nós»). Contacto: ${MAIL}. Ao utilizar o site, aceita estes termos.`] },
            { h: '2. O que é a PrideFly', p: [
                'A PrideFly é uma **plataforma de marketing e publicidade** sobre seguros de viagem. Publicamos guias para viajantes LGBTQ+ e mostramos no site o comparador de seguros de viagem do nosso parceiro HelloSafe.',
                '**A PrideFly não é seguradora nem mediador de seguros, não vende seguros, não celebra contratos de seguro e não é responsável pelos produtos de seguro apresentados no site.** Não recebemos prémios de seguro, não emitimos apólices e não gerimos sinistros.',
                'Os guias e os restantes conteúdos têm natureza geral e informativa. Não constituem aconselhamento nem recomendação personalizada sobre qualquer seguro. Antes de contratar, leia o documento de informação sobre o produto de seguros (IPID) e as condições gerais e particulares do seguro escolhido.'
            ] },
            { h: '3. Quem é o mediador de seguros', p: [
                `O mediador de seguros é a ${hs}.`,
                'A comparação e a contratação são feitas no comparador da HelloSafe incorporado no site, que funciona na plataforma da HelloSafe. É aí que recebe a informação pré-contratual, que contrata e paga o seguro e que a relação contratual se rege pelos termos e pela política de privacidade da HelloSafe. O contrato de seguro é celebrado entre si e a seguradora indicada na oferta, com a intervenção da HelloSafe. Questões sobre a contratação, o contrato, alterações, anulações ou sinistros devem ser dirigidas à HelloSafe ou à seguradora.'
            ] },
            { h: '4. Ofertas, preços e franquia', list: [
                'As ofertas e os preços são obtidos em tempo real pela HelloSafe, com base nos dados da viagem que indicar. O preço e as condições finais são os confirmados na plataforma da HelloSafe no momento da compra.',
                'O comparador inclui apenas as ofertas disponibilizadas pela HelloSafe para a viagem que descrever. **Não abrange todos os seguros de viagem do mercado.**',
                '**Verifique sempre a franquia** (o valor que fica a seu cargo em cada sinistro), as coberturas e as exclusões de cada oferta. Em caso de diferença entre um resumo e os documentos da apólice (IPID, condições gerais e particulares), prevalecem os documentos da apólice.',
                'A ordem das ofertas é definida pela HelloSafe. A PrideFly não a define nem a influencia.'
            ] },
            { h: '5. Como somos remunerados', p: ['A PrideFly é remunerada pela HelloSafe através de uma comissão por cada seguro contratado a partir do site. Essa remuneração não altera o preço que paga, que é o mesmo da plataforma da HelloSafe. Nunca cobramos nada diretamente aos utilizadores.'] },
            { h: '6. Responsabilidade', p: ['Procuramos manter a informação do site correta e atualizada, mas não garantimos que esteja isenta de erros nem que o site funcione sem interrupções. A PrideFly não é parte nos contratos de seguro e não é responsável pelos produtos de seguro, pela sua execução, pela contratação, pelo pagamento ou pela gestão de sinistros, que são da responsabilidade da HelloSafe e das seguradoras. Não somos responsáveis pelo conteúdo de sites de terceiros para os quais remetemos. Nada nestes termos exclui ou limita responsabilidades que a lei não permita excluir ou limitar, em especial perante consumidores.'] },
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
