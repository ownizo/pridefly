// Dados legais partilhados pelas páginas de aviso legal, privacidade e termos (5 línguas).
// HelloSafe: copiado de PARTNER em src/site.ts da Voyelis (ownizo/voyelis, main 0a655b2) e da Viagem Garantida (ownizo/viagem-garantida, main ace4ce9),
// iguais nos dois sites; supervisão ACPR como no aviso legal da Voyelis (src/content/legal/*/notice.md).
export const OPERATOR = {
    legalName: 'Ownizo, Unipessoal Lda.',
    address: 'Avenida do Atlântico 16, escritório 5.07, 1990-019 Lisboa',
    nipc: '517169029',
    email: 'info@pridefly.com'
} as const;

export const PARTNER = {
    name: 'HelloSafe',
    legalName: 'HELLO SAFE SAS',
    registry: 'RCS Rennes 883 069 593',
    address: '5 allée de la Grande Treille, 35200 Rennes',
    orias: '21008038',
    oriasUrl: 'https://www.orias.fr',
    website: 'https://hellosafe.com'
} as const;

export const HOSTING = 'Netlify, Inc., 101 2nd Street, Suite 575, San Francisco, CA 94105';
export const MAIL = `[${OPERATOR.email}](mailto:${OPERATOR.email})`;
