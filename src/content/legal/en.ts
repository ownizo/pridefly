import type { LegalPages } from '../types';
import { OPERATOR as O, PARTNER as P, HOSTING, MAIL } from './data';

const updated = 'Last updated: 8 December 2026.';
const hs = `**${P.legalName}** ("${P.name}"), ${P.registry}, registered office at ${P.address}, France, an insurance intermediary (broker) registered with ORIAS under no. ${P.orias} (verifiable at [orias.fr](${P.oriasUrl})) and supervised by the French Prudential Supervision and Resolution Authority (ACPR)`;

const pages: LegalPages = {
    legal: {
        title: 'Legal notice', metaTitle: 'Legal notice | PrideFly', updated,
        description: 'Legal notice of pridefly.com: operator, the role of PrideFly as a marketing and advertising platform, and the details of HelloSafe, the insurance intermediary.',
        blocks: [
            { h: 'Operator', p: [`The website pridefly.com ("PrideFly") is run by **${O.legalName}**, registered office at ${O.address}, Portugal, Portuguese company and tax number (NIPC) ${O.nipc}. Contact: ${MAIL}.`] },
            { h: 'What PrideFly is', p: [
                'PrideFly is a brand and a **marketing and advertising platform** about travel insurance for LGBTQ+ travellers. We publish guides and show the travel insurance comparator of our partner HelloSafe on the site.',
                `**${O.legalName} and PrideFly are not an insurer or an insurance intermediary, do not sell insurance, do not conclude insurance contracts and are not responsible for the insurance products shown on the site.**`
            ] },
            { h: 'Insurance intermediary: HelloSafe', p: [
                `The policies shown on the site are sold by ${hs}.`,
                'Comparison, purchase and payment take place on the HelloSafe platform. The insurance contract is concluded between the customer and the insurer named in the offer, with HelloSafe acting as intermediary. Questions about a purchase, a policy or a claim must be addressed to HelloSafe or to the insurer.'
            ] },
            { h: 'Hosting', p: [`The site is hosted by ${HOSTING}, United States ([netlify.com](https://www.netlify.com)).`] },
            { h: 'Information on this site', p: ['Our guides are for general information only and are not legal, medical or insurance advice. Laws, entry rules and policy terms change: always check official sources and the policy documents before you travel or buy. We are not responsible for the content of third-party websites we link to.'] },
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
                `PrideFly is a marketing and advertising platform about travel insurance. **We do not sell insurance or conclude insurance contracts.** Comparison, purchase, payment and policy management are carried out by ${P.legalName} ("${P.name}"), the insurance intermediary, which processes the data you give it as an independent controller, under its own privacy policy.`
            ] },
            { h: '2. The HelloSafe comparator', p: [
                'The [Compare](page:compare) page shows the HelloSafe comparator in a frame (iframe) loaded directly from hellosafe.com. The details you enter in the comparator (country of residence, destination, dates, ages and options and, if you buy, your identity, contact details, payment details and any health data) are sent directly to HelloSafe, not to PrideFly. **PrideFly does not receive or store this data.**',
                'When the frame loads, your browser connects to HelloSafe servers, which receive your IP address and technical browser data and may use the cookies or local storage needed for the comparison and purchase, under the HelloSafe privacy and cookie policies.',
                'The frame address includes our partner reference, so that HelloSafe can attribute sales made from the site to PrideFly. HelloSafe may inform us of these sales and cancellations (sale identifier, insurer, amounts and status) so that our commission can be paid, without the traveller’s personal data.'
            ] },
            { h: '3. Technical data', p: ['Like any website, our hosting provider (Netlify) records technical data needed for operation and security (IP address, browser type, pages requested, date and time), kept for short periods for troubleshooting and abuse prevention.'] },
            { h: '4. Email contact', p: [`If you write to ${MAIL}, we process the data you send (name, email and message) in order to reply.`] },
            { h: '5. Cookies and statistics', p: ['The PrideFly site does not set cookies, does not use third-party audience analytics tools (such as Google Analytics or Google Tag Manager), has no forms or accounts and does not use advertising cookies. Fonts are served by the site itself.', 'We use our own visit counter, without cookies. For each page viewed it records the page, where the visit came from (referring site or campaign), the time spent, the country (derived by the host from the IP address, which is not stored) and the device type. On the Compare page it also records the events that the HelloSafe comparator reports to the page (prices shown, offer chosen and sale confirmed, with trip type, insurer, price and sale reference), without any personal data about travellers. We do not store the IP address or the browser identification string, and these statistics cannot identify who visits the site.', 'The only cookies or local storage that may be used are those of HelloSafe, inside the comparator, described in section 2.'] },
            { h: '6. Purposes and legal bases', list: [
                'Showing the HelloSafe comparator at your request: legitimate interest in providing the requested service (Art. 6(1)(f) GDPR).',
                'Measuring visits to the site and use of the comparator, through statistics without personal data, to improve the content: legitimate interest (Art. 6(1)(f) GDPR).',
                'Receiving from HelloSafe the sales linked to our reference, to invoice our commission: legitimate interest (Art. 6(1)(f)).',
                'Site operation, security and abuse prevention: legitimate interest (Art. 6(1)(f)).',
                'Replying to your messages: legitimate interest and steps taken at your request.',
                'Legal, tax and accounting obligations: legal obligation (Art. 6(1)(c)).'
            ] },
            { h: '7. Who we share data with', list: [
                `**HelloSafe** (${P.legalName}, ${P.registry}, ${P.address}, France): receives directly, through the comparator embedded on the site, the details you enter and, if you buy, the data needed for the purchase. This data is processed exclusively by HelloSafe and the insurers under their own privacy policies.`,
                'Service providers acting on our behalf (processors): website hosting (Netlify), the database for visit statistics (Supabase) and our email service provider.',
                'Authorities, where required by law.',
                'We do not sell personal data.'
            ] },
            { h: '8. Transfers outside the European Economic Area', p: ['Some providers, such as Netlify, may process data outside the EEA, in particular in the United States. In those cases, transfers rely on an adequacy decision of the European Commission (including the EU-US Data Privacy Framework, where the provider is certified) or on standard contractual clauses approved by the Commission.'] },
            { h: '9. How long we keep data', list: [
                'Sales and cancellation records reported by HelloSafe: for the legal retention period for accounting records (10 years).',
                'Emails: for as long as needed to deal with the matter and then up to 3 years.',
                'Hosting technical logs: for the provider’s periods, usually short.'
            ] },
            { h: '10. Your rights', p: [`You may request access, rectification, erasure, restriction or portability of your data and object to processing based on legitimate interest by writing to ${MAIL}. For data processed on the HelloSafe platform, contact HelloSafe. You also have the right to lodge a complaint with the Portuguese data protection authority, the CNPD ([cnpd.pt](https://www.cnpd.pt)), or with the supervisory authority of the country where you live.`] },
            { h: '11. Changes', p: ['We may update this policy, for example if we add measurement tools to the site. The version in force is always the one published on this page, with the date of the last update.'] }
        ]
    },
    terms: {
        title: 'Terms and conditions', metaTitle: 'Terms and conditions | PrideFly', updated,
        description: 'Terms of use of PrideFly, a marketing and advertising platform about travel insurance. The insurance intermediary is HelloSafe.',
        blocks: [
            { h: '1. Who we are', p: [`The website pridefly.com ("PrideFly" or the "site") is run by **${O.legalName}**, registered office at ${O.address}, Portugal, NIPC ${O.nipc} ("we", "us"). Contact: ${MAIL}. By using the site you accept these terms.`] },
            { h: '2. What PrideFly is', p: [
                'PrideFly is a **marketing and advertising platform** about travel insurance. We publish guides for LGBTQ+ travellers and show the travel insurance comparator of our partner HelloSafe on the site.',
                '**PrideFly is not an insurer or an insurance intermediary, does not sell insurance, does not conclude insurance contracts and is not responsible for the insurance products shown on the site.** We do not receive premiums, issue policies or handle claims.',
                'Our guides and other content are general information. They are not advice or a personal recommendation about any insurance product. Before buying, read the insurance product information document (IPID) and the general and specific conditions of the policy you choose.'
            ] },
            { h: '3. Who the insurance intermediary is', p: [
                `The insurance intermediary is ${hs}.`,
                'Comparison and purchase take place in the HelloSafe comparator embedded on the site, which runs on the HelloSafe platform. That is where you receive the pre-contractual information, buy and pay for the policy, and where the contractual relationship is governed by the HelloSafe terms and privacy policy. The insurance contract is concluded between you and the insurer named in the offer, with HelloSafe acting as intermediary. Questions about your purchase, the contract, changes, cancellations or claims must be addressed to HelloSafe or to the insurer.'
            ] },
            { h: '4. Offers, prices and the excess', list: [
                'Offers and prices are obtained in real time by HelloSafe, based on the trip details you enter. The final price and conditions are those confirmed on the HelloSafe platform at the time of purchase.',
                'The comparator only includes offers made available by HelloSafe for the trip you describe. **It does not cover every travel insurance policy on the market.**',
                '**Always check the excess** (the amount you pay yourself on each claim), the cover and the exclusions of each offer. If a summary differs from the policy documents (IPID, general and specific conditions), the policy documents prevail.',
                'The order of the offers is set by HelloSafe. PrideFly does not set or influence it.'
            ] },
            { h: '5. How we are paid', p: ['PrideFly is paid by HelloSafe through a commission for each policy bought from the site. This does not change the price you pay, which is the same as on the HelloSafe platform. We never charge users directly.'] },
            { h: '6. Liability', p: ['We try to keep the information on the site accurate and up to date, but we do not guarantee that it is free of errors or that the site will work without interruption. PrideFly is not a party to the insurance contracts and is not responsible for the insurance products, their performance, the purchase, the payment or the handling of claims, which are the responsibility of HelloSafe and the insurers. We are not responsible for the content of third-party websites we link to. Nothing in these terms excludes or limits any liability that cannot be excluded or limited by law, in particular towards consumers.'] },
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
