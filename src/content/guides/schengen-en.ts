import type { Guide } from '../types';

// Purchase-intent page: Schengen visa travel insurance. Reviewed 2026-12-10.
const g: Guide = {
    title: 'Schengen visa travel insurance: requirements and how to choose',
    metaTitle: 'Schengen visa travel insurance: €30,000 rules explained | PrideFly',
    description: 'What travel insurance a Schengen visa needs: at least €30,000 of medical cover, valid in every Schengen country, for the whole stay, including repatriation. What consulates check and how to compare.',
    intro: 'If you need a visa to visit the Schengen area, travel medical insurance is not optional: it is one of the documents the consulate checks before it issues the visa. The rules are set in EU law and are the same for all 29 Schengen countries. This guide explains what the policy must include, what consulates look at and how to avoid a refusal over a technicality.',
    answer: {
        h: 'The short answer',
        p: '**For a Schengen visa you need travel medical insurance that covers at least €30,000, is valid in every Schengen country and covers your whole stay.** It must pay for emergency medical care, emergency hospital treatment and repatriation for medical reasons or death. In principle you buy it in your country of residence. Ask the insurer for a certificate that states these points, because that is what the consulate reads.'
    },
    midCta: {
        after: 1,
        title: 'Compare policies that meet the Schengen rules',
        text: 'Compare offers side by side in the HelloSafe comparator. Before you buy, check that the certificate states €30,000 or more, all Schengen countries, your exact dates and repatriation.'
    },
    blocks: [
        { h: 'What the EU Visa Code requires', p: [
            'Article 15 of the EU Visa Code (Regulation 810/2009) sets the rules. Applicants for a short-stay visa must prove that they hold adequate and valid travel medical insurance that covers:'
        ], list: [
            'repatriation for medical reasons, urgent medical attention, emergency hospital treatment and death;',
            'a minimum of **€30,000**;',
            'the **whole territory** of the Schengen countries (or at least the countries a limited visa covers);',
            'the **entire period** of the intended stay or transit.'
        ] },
        { h: 'Single-entry and multiple-entry visas', p: [
            'For a visa with one or two entries, the insurance must cover the stay or stays you apply for. For a multiple-entry visa, the insurance must cover the first intended visit, and you sign a statement on the application form confirming that you know you need insurance for later trips. Plan to buy new cover for each later stay.'
        ] },
        { h: 'What consulates check', list: [
            'That the amount is at least €30,000 and that emergency treatment, hospital care and repatriation are included.',
            'That the cover is valid in every Schengen country, not only the one you apply to.',
            'That the dates match your itinerary, including travel days.',
            'That your name matches your passport exactly.',
            'That claims could be recovered in a Schengen country. Consulates assess this, so a policy from an insurer that operates in the EU is the simplest choice.'
        ], p: [
            'In principle you should buy the insurance in your country of residence; if that is not possible, you can buy it elsewhere. Another person, for example a partner or friend you are visiting, can buy it in your name, and the same conditions apply. Some consulates and visa centres also have their own document checklists: check the one for your application.'
        ] },
        { h: 'Who needs this insurance', p: [
            'The requirement applies to people who need a Schengen visa for a short stay (up to 90 days in any 180-day period). Nationals of visa-exempt countries, such as the UK, the United States or Brazil, do not need to show travel insurance to enter, although it is still strongly advisable. The EU publishes the [list of countries whose nationals need a visa](https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en). If you live in a Schengen country with a residence permit, you normally do not need a visa for short trips within the area.'
        ] },
        { h: 'Couples, partners and chosen family', p: [
            'If you are the non-EU spouse or partner of an EU citizen who lives in, or travels to, another EU country, EU free movement rules may give you a free and accelerated visa procedure. Under the EU Court of Justice ruling in the Coman case (2018), a same-sex spouse counts as a "spouse" for these free movement rights, even in countries that do not allow same-sex marriage. Registered partners are covered where the destination treats registered partnerships as equivalent to marriage; durable partners can ask for facilitation, but it is not automatic. Ask the consulate which documents it needs from you. See also [couples, chosen family and documents](guide:couples).'
        ] },
        { h: 'Beyond the minimum', p: [
            '€30,000 is a legal minimum, not a recommendation. A hospital stay with repatriation can cost more, so a higher medical limit is worth considering. The minimum also says nothing about cancellation, baggage or liability: if you have prepaid flights and accommodation, check whether you want those covers too. Some policies also refund the premium if the visa is refused: check the conditions.'
        ] },
        { h: 'Pre-existing conditions, PrEP and HIV', p: [
            'Declare medical conditions and regular medication when the insurer asks, including HIV treatment or PrEP. Otherwise a related claim may be refused. Our guide to [travel insurance with HIV](guide:medical) explains what to declare and links to a database of HIV-related entry rules by country.'
        ] },
        { h: 'Checklist before you apply', list: [
            'Cover of €30,000 or more for emergency treatment, hospital care and repatriation (including death).',
            'Valid in all Schengen countries, for every day of your stay, including travel days.',
            'Your name exactly as in your passport.',
            'A certificate or policy document you can print or upload with the application.',
            'Your excess, and how to reach the insurer’s 24-hour assistance line.'
        ] }
    ],
    faq: {
        title: 'Frequently asked questions',
        items: [
            { q: 'How much travel insurance do I need for a Schengen visa?', a: 'At least €30,000 of cover for emergency medical care, emergency hospital treatment and repatriation for medical reasons or death, valid in all Schengen countries for the whole stay. This is set by Article 15 of the EU Visa Code.' },
            { q: 'Can I buy Schengen visa insurance online?', a: 'Yes, as long as the policy meets the conditions and you can show the certificate to the consulate. In principle the insurance should be bought in your country of residence, and consulates check that claims could be recovered in a Schengen country.' },
            { q: 'Does the insurance have to cover all Schengen countries?', a: 'Yes. It must be valid throughout the Schengen area, not only in the country you apply to, unless your visa has limited territorial validity; then it must cover at least the countries concerned.' },
            { q: 'Do I need travel insurance for a multiple-entry Schengen visa?', a: 'You must show insurance for your first intended visit and sign a statement that you know you need insurance for later stays. Buy new cover for each later trip.' },
            { q: 'Can my partner in Europe buy the insurance for me?', a: 'Yes. EU rules allow another person to take out the insurance in the applicant’s name, and the same conditions apply. Make sure your name and dates are correct on the certificate.' },
            { q: 'Do UK, US or Brazilian citizens need Schengen travel insurance?', a: 'No, not as an entry requirement, because they do not need a Schengen visa for short stays. Travel insurance is still strongly recommended. Visa-exempt travellers will need an ETIAS authorisation once that system starts; check the official EU site for its status.' }
        ]
    },
    sources: {
        title: 'Sources',
        items: [
            { t: 'EU Visa Code, Regulation (EC) No 810/2009, Article 15 (consolidated text)', u: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02009R0810-20200202' },
            { t: 'European Commission: Applying for a Schengen visa', u: 'https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en' },
            { t: 'Your Europe: travel documents for non-EU family members', u: 'https://europa.eu/youreurope/citizens/travel/entry-exit/non-eu-family/index_en.htm' },
            { t: 'Court of Justice of the EU: Coman judgment, press release 80/18', u: 'https://curia.europa.eu/jcms/upload/docs/application/pdf/2018-06/cp180080en.pdf', n: '5 June 2018' }
        ],
        note: 'This page explains the general EU rules. Consulates and visa centres can ask for additional documents; always check the checklist for your own application.'
    },
    reviewed: 'Reviewed on 10 December 2026.',
    modified: '2026-12-10',
    related: ['visas', 'couples', 'medical']
};
export default g;
