import type { LegalPages } from '../types';
import { OPERATOR as O, PARTNER as P, HOSTING, MAIL } from './data';

const updated = 'Last updated: 11 December 2026.';
const hs = `**${P.legalName}** ("${P.name}"), ${P.registry}, registered office at ${P.address}, France, an insurance intermediary (broker) registered with ORIAS under number ${P.orias} (verifiable at [orias.fr](${P.oriasUrl})) and supervised by the French Prudential Supervision and Resolution Authority (ACPR)`;

const pages: LegalPages = {
    legal: {
        title: 'Legal notice', metaTitle: 'Legal notice | PrideFly', updated,
        description: 'Legal notice of pridefly.com: operator, the role of PrideFly as a marketing and advertising platform, and the details of HelloSafe, the insurance intermediary.',
        blocks: [
            { h: 'Operator', p: [`The website pridefly.com ("PrideFly") is run by **${O.legalName}**, registered office at ${O.address}, Portugal, Portuguese company and tax number (NIPC) ${O.nipc}. Contact: ${MAIL}.`] },
            { h: 'What PrideFly is', p: [
                'PrideFly is a brand and a **marketing and advertising platform** about travel insurance for LGBTQ+ travellers. We publish guides and show the travel insurance comparator of our partner HelloSafe on the site.',
                `**${O.legalName}, through PrideFly, works in marketing and advertising about travel insurance. The insurance and the comparison platform come from HelloSafe, the insurance intermediary. HelloSafe and the insurers are responsible for the insurance products shown on the site, the purchase, the payment and claims.**`
            ] },
            { h: 'Insurance intermediary: HelloSafe', p: [
                `The policies shown on the site are sold by ${hs}.`,
                'Comparison, purchase and payment take place on the HelloSafe platform. The insurance contract is concluded between the customer and the insurer named in the offer, with HelloSafe acting as intermediary. Questions about a purchase, a policy or a claim must be addressed to HelloSafe or to the insurer.'
            ] },
            { h: 'Hosting', p: [`The site is hosted by ${HOSTING}, United States ([netlify.com](https://www.netlify.com)).`] },
            { h: 'Information on this site', p: ['Our guides offer general information. For legal, medical or insurance advice, consult a qualified professional. Laws, entry rules and policy terms change: always check official sources and the policy documents before you travel or buy. The third-party websites we link to are responsible for their own content.'] },
            { h: 'Intellectual property', p: [`The texts, brand, logo and design of PrideFly belong to ${O.legalName}. The HelloSafe and insurer brands belong to their respective owners.`] },
            { h: 'Dispute resolution', p: ['Consumers may use an alternative dispute resolution body, such as the Lisbon Consumer Arbitration Centre ([centroarbitragemlisboa.pt](https://www.centroarbitragemlisboa.pt)) or CNIACC ([cniacc.pt](https://www.cniacc.pt)). More information in our [terms and conditions](page:terms).'] }
        ]
    },
    privacy: {
        title: 'Privacy policy', metaTitle: 'Privacy policy | PrideFly', updated,
        description: 'How pridefly.com processes personal data, what the HelloSafe comparator embedded on the site does, and your rights.',
        blocks: [
            { h: '1. Controller', p: [
                `The controller of the data collected on pridefly.com is **${O.legalName}**, ${O.address}, Portugal, NIPC ${O.nipc}. Privacy contact: ${MAIL}.`,
                `PrideFly is a marketing and advertising platform about travel insurance. **Insurance is sold by HelloSafe and insurance contracts are concluded between the customer and the insurer.** Comparison, purchase, payment and policy management are carried out by ${P.legalName} ("${P.name}"), the insurance intermediary, which processes the data you give it as an independent controller, under its own privacy policy.`
            ] },
            { h: '2. The HelloSafe comparator', p: [
                'The [Compare](page:compare) page shows the HelloSafe comparator in a frame (iframe) loaded directly from hellosafe.com. The details you enter in the comparator (country of residence, destination, dates, ages and options and, if you buy, your identity, contact details, payment details and any health data) are sent directly to HelloSafe. **HelloSafe alone receives and stores this data.**',
                'When the frame loads, your browser connects to HelloSafe servers, which receive your IP address and technical browser data and may use the cookies or local storage needed for the comparison and purchase, under the HelloSafe privacy and cookie policies.',
                'The frame address includes our partner reference, so that HelloSafe can attribute sales made from the site to PrideFly. HelloSafe may inform us of these sales and cancellations (sale identifier, insurer, amounts and status) so that our commission can be paid, without the traveller’s personal data.',
                "This section concerns the comparator on the website. When you use PrideFly through an AI assistant, the trip details pass through our server on their way to HelloSafe, as described in section 3."
            ] },
            { h: "3. The PrideFly connector for AI assistants (ChatGPT, Claude)", p: [
                "PrideFly offers a connector (an MCP server at pridefly.com/mcp) that lets AI assistants such as ChatGPT and Claude compare HelloSafe travel insurance offers and read the PrideFly guides. When you ask an assistant for offers, it sends our server only the trip details needed for the quote: trip type, departure and return dates, country of residence (and US state, where relevant), destination countries, travellers’ ages and, optionally, the trip price, booking date and currency and the cancellation and extreme-sports options. The connector does not ask for names, contact details, health data or payment details.",
                "Our server uses these details only to obtain the offers from HelloSafe through its API and, if you choose an offer, to create the HelloSafe purchase link. It returns to the assistant the offers (prices, cover, excesses and policy documents), the reference of the HelloSafe quote session and the trip details used for the quote, which the assistant needs to create the purchase link. Insurers’ internal notes and internal reference numbers are removed from the conditions before they are returned.",
                "**PrideFly does not store these details: they are processed in memory only for the duration of each request (a few seconds) and are not written to any database or log.** HelloSafe receives them through its API as an independent controller and keeps them under its own privacy policy; HelloSafe quote sessions and purchase links expire automatically. The purchase itself (identity, contact and payment details) takes place only on the HelloSafe site.",
                "The AI assistant you use (for example, OpenAI for ChatGPT or Anthropic for Claude) processes your conversation, including the details you give it, under its own privacy policy. Our hosting provider records only technical request data (section 4)."
            ] },
            { h: '4. Technical data', p: ['Like any website, our hosting provider (Netlify) records technical data needed for operation and security (IP address, browser type, pages requested, date and time), kept for short periods for troubleshooting and abuse prevention.'] },
            { h: '5. Email contact', p: [`If you write to ${MAIL}, we process the data you send (name, email and message) in order to reply.`] },
            { h: '6. Cookies and statistics', p: ['The PrideFly site is cookie-free: it measures visits with its own counter in place of third-party audience analytics tools (such as Google Analytics or Google Tag Manager), and consists of reading pages, without forms or accounts. Fonts are served by the site itself.', 'We use our own cookie-free visit counter. For each page viewed it records the page, where the visit came from (referring site or campaign), the time spent, the country (derived by the host from the IP address, which is discarded) and the device type. On the Compare page it also records the events that the HelloSafe comparator reports to the page (prices shown, offer chosen and sale confirmed, with trip type, insurer, price and sale reference), without any personal data about travellers. The IP address and the browser identification string are discarded, and these statistics are anonymous.', 'The only cookies or local storage that may be used are those of HelloSafe, inside the comparator, described in section 2.'] },
            { h: '7. Purposes and legal bases', list: [
                'Showing the HelloSafe comparator at your request: legitimate interest in providing the requested service (Art. 6(1)(f) GDPR).',
                "Answering, through the AI assistant connector, your request for travel insurance offers or a purchase link: steps taken at your request before entering into a contract and legitimate interest (Art. 6(1)(b) and (f) GDPR).",
                'Measuring visits to the site and use of the comparator, through statistics without personal data, to improve the content: legitimate interest (Art. 6(1)(f) GDPR).',
                'Receiving from HelloSafe the sales linked to our reference, to invoice our commission: legitimate interest (Art. 6(1)(f)).',
                'Site operation, security and abuse prevention: legitimate interest (Art. 6(1)(f)).',
                'Replying to your messages: legitimate interest and steps taken at your request.',
                'Legal, tax and accounting obligations: legal obligation (Art. 6(1)(c)).'
            ] },
            { h: '8. Who we share data with', list: [
                `**HelloSafe** (${P.legalName}, ${P.registry}, ${P.address}, France): receives directly, through the comparator embedded on the site, the details you enter and, if you buy, the data needed for the purchase. This data is processed exclusively by HelloSafe and the insurers under their own privacy policies.`,
                "**HelloSafe, through the AI assistant connector**: receives from our server, through its API, the trip details described in section 3, to calculate the offers and create the purchase link.",
                'Service providers acting on our behalf (processors): website hosting (Netlify), the database for visit statistics (Supabase) and our email service provider.',
                'Authorities, where required by law.',
                'Personal data is used only for the purposes described here and shared solely with the recipients listed in this section.'
            ] },
            { h: '9. Transfers outside the European Economic Area', p: ['Some providers, such as Netlify, may process data outside the EEA, in particular in the United States. In those cases, transfers rely on an adequacy decision of the European Commission (including the EU-US Data Privacy Framework, where the provider is certified) or on standard contractual clauses approved by the Commission.'] },
            { h: '10. How long we keep data', list: [
                'Sales and cancellation records reported by HelloSafe: for the legal retention period for accounting records (10 years).',
                "Trip details received through the AI assistant connector: not stored by PrideFly; processed only for the duration of each request (a few seconds). HelloSafe quote sessions and purchase links expire automatically on HelloSafe’s side.",
                "Visit and comparator statistics (section 6): anonymous, with no personal data, so they do not identify anyone.",
                'Emails: for as long as needed to deal with the matter and then up to 3 years.',
                'Hosting technical logs: for the provider’s periods, usually short.'
            ] },
            { h: '11. Your rights', p: [`You may request access, rectification, erasure, restriction or portability of your data and object to processing based on legitimate interest by writing to ${MAIL}. For data processed on the HelloSafe platform, contact HelloSafe. You also have the right to lodge a complaint with the Portuguese data protection authority, the CNPD ([cnpd.pt](https://www.cnpd.pt)), or with the supervisory authority of the country where you live.`] },
            { h: '12. Changes', p: ['We may update this policy, for example if we add measurement tools to the site. The version in force is always the one published on this page, with the date of the last update.'] }
        ]
    },
    terms: {
        title: 'Terms and conditions', metaTitle: 'Terms and conditions | PrideFly', updated,
        description: 'Terms of use of PrideFly, a marketing and advertising platform about travel insurance. The insurance intermediary is HelloSafe.',
        blocks: [
            { h: '1. Who we are', p: [`The website pridefly.com ("PrideFly" or the "site") is run by **${O.legalName}**, registered office at ${O.address}, Portugal, NIPC ${O.nipc} ("we", "us"). Contact: ${MAIL}. By using the site you accept these terms.`] },
            { h: '2. What PrideFly is', p: [
                'PrideFly is a **marketing and advertising platform** about travel insurance. We publish guides for LGBTQ+ travellers and show the travel insurance comparator of our partner HelloSafe on the site.',
                '**PrideFly is a marketing and advertising platform about travel insurance. The insurance and the comparison platform come from HelloSafe, the insurance intermediary, and HelloSafe and the insurers are responsible for the insurance products shown on the site.** Premiums, policies and claims are handled by HelloSafe and the insurers.',
                'Our guides and other content are general information. For advice or a personal recommendation on an insurance product, contact HelloSafe or the insurer. Before buying, read the insurance product information document (IPID) and the general and specific conditions of the policy you choose.'
            ] },
            { h: '3. Who the insurance intermediary is', p: [
                `The insurance intermediary is ${hs}.`,
                'Comparison and purchase take place in the HelloSafe comparator embedded on the site, which runs on the HelloSafe platform. That is where you receive the pre-contractual information, buy and pay for the policy, and where the contractual relationship is governed by the HelloSafe terms and privacy policy. The insurance contract is concluded between you and the insurer named in the offer, with HelloSafe acting as intermediary. Questions about your purchase, the contract, changes, cancellations or claims must be addressed to HelloSafe or to the insurer.'
            ] },
            { h: '4. Offers, prices and the excess', list: [
                'Offers and prices are obtained in real time by HelloSafe, based on the trip details you enter. The final price and conditions are those confirmed on the HelloSafe platform at the time of purchase.',
                'The comparator includes the offers made available by HelloSafe for the trip you describe. **It shows a selection of the travel insurance policies on the market.**',
                '**Always check the excess** (the amount you pay yourself on each claim), the cover and the exclusions of each offer. If a summary differs from the policy documents (IPID, general and specific conditions), the policy documents prevail.',
                'The order of the offers is set exclusively by HelloSafe.'
            ] },
            { h: '5. How we are paid', p: ['PrideFly is paid exclusively by HelloSafe, through a commission for each policy bought from the site. The price you pay is the same as on the HelloSafe platform.'] },
            { h: '6. Liability', p: ['We work to keep the information on the site accurate and up to date; errors and interruptions may occur. Insurance contracts are concluded between the customer and the insurer, with HelloSafe acting as intermediary, and the insurance products, their performance, the purchase, the payment and the handling of claims are the responsibility of HelloSafe and the insurers. The third-party websites we link to are responsible for their own content. All liability that the law makes mandatory, in particular towards consumers, remains in force.'] },
            { h: '7. Using the site', p: ['You agree to use the site lawfully and to enter truthful trip details. You may not extract, mass-copy, resell or redistribute the prices and offers shown, or use automated means that harm the operation of the site.'] },
            { h: '8. Intellectual property', p: [`The content of the site (texts, guides, brand, logo and design) belongs to ${O.legalName} or is used with permission. HelloSafe and insurer names and logos belong to their respective owners.`] },
            { h: '9. Complaints and disputes', list: [
                `About the site: write to ${MAIL} or use the Portuguese [electronic complaints book](https://www.livroreclamacoes.pt).`,
                'About a purchase or an insurance contract: contact HelloSafe or the insurer, using the complaint procedures set out in their documents.',
                'For consumer disputes about the site, you may use an alternative dispute resolution body, such as the Lisbon Consumer Arbitration Centre ([centroarbitragemlisboa.pt](https://www.centroarbitragemlisboa.pt)) or CNIACC ([cniacc.pt](https://www.cniacc.pt)). If you live in another EU country, the European Consumer Centres network can help you find the competent body.'
            ] },
            { h: '10. Governing law and changes', p: ['These terms are governed by Portuguese law, without prejudice to the mandatory consumer protection rules of the country where you live. We may change these terms; the version in force is the one published on this page.'] }
        ]
    }
};
export default pages;
