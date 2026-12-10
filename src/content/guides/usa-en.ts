import type { Guide } from '../types';

// Purchase-intent page: travel insurance for the USA. Reviewed 2026-12-10.
const g: Guide = {
    title: 'Travel insurance for the USA: medical costs, cover levels and ESTA',
    metaTitle: 'Travel insurance for the USA: how much cover you need | PrideFly',
    description: 'Why medical cover matters most for a US trip, how to choose cover levels, ESTA and gender-marker rules, and how to declare PrEP, HIV and other conditions.',
    intro: 'The United States is one of the most expensive places in the world to need a doctor. Your EHIC or GHIC does not work there, hospitals may ask for payment or a deposit, and there is no public scheme for visitors. For a US trip, the medical part of your travel insurance matters more than anything else.',
    answer: {
        h: 'The short answer',
        p: '**For the USA, choose a policy with a high medical limit, emergency repatriation and a 24-hour assistance line that can deal with US hospitals.** There is no legal minimum for visitors, but the UK government warns that treatment is expensive and that some hospitals ask non-US residents for a deposit on admission. Declare pre-existing conditions and regular medication, including PrEP and HIV treatment. An ESTA or visa lets you travel; it does not include any insurance.'
    },
    midCta: {
        after: 1,
        title: 'Compare travel insurance for the USA',
        text: 'Compare medical limits, repatriation, excess and cancellation cover side by side in the HelloSafe comparator before you book.'
    },
    blocks: [
        { h: 'Why medical cover matters so much in the USA', p: [
            'According to the UK Foreign Office, medical treatment in the US is expensive, there are no special arrangements for visitors, and some hospitals ask non-US residents to pay a deposit when they are admitted. It advises sending any request for funds to your travel insurer first. Germany’s Federal Foreign Office says treatment is expensive and is paid in advance or directly, and recommends cover that includes medical evacuation.',
            'Distances can also be long: in rural areas or national parks the nearest hospital may be far away, which is why medical transport and repatriation matter.'
        ] },
        { h: 'How much cover to look for', list: [
            '**Medical expenses:** there is no official minimum. Choose the highest limit you can reasonably get, and compare policies on this line first.',
            '**Repatriation and medical transport:** check that they are included and not capped at a low amount.',
            '**Direct payment:** some insurers can pay the hospital directly, so you do not advance the money. Ask how this works in the US.',
            '**Excess:** check how much you pay per claim. See [the excess explained](guide:excess).',
            '**Cancellation:** if you prepay flights, hotels or event tickets, match the cancellation limit to what you would lose.',
            '**Personal liability:** useful in a country where legal claims can be costly.'
        ] },
        { h: 'ESTA or visa: what to know', p: [
            'Citizens of Visa Waiver Program countries need an approved ESTA before travelling; others need a visa. Apply on the [official ESTA website](https://esta.cbp.dhs.gov/), not through third-party sites that add fees. The ESTA fee has been $40 since 30 September 2025, according to the US Embassy in London. A valid ESTA or visa does not guarantee entry; the border officer decides.',
            'Neither ESTA nor a tourist visa requires travel insurance. That is exactly why it is easy to forget, and why the cost of a hospital stay would fall on you.'
        ] },
        { h: 'Gender markers and documents', p: [
            'Germany’s Federal Foreign Office says that ESTA and visa applications for the US must state the sex assigned at birth as "male" or "female", including for people whose passport shows "X" or whose current marker differs from the one at birth; in these cases it advises carrying a birth certificate or certified register extract. The UK Foreign Office tells travellers whose passport sex differs from their sex recorded at birth to contact the US Embassy for advice. Check the current rules for your nationality before you apply. Your insurance policy should show your name exactly as in your passport. See [visas and entry rules](guide:visas).'
        ] },
        { h: 'PrEP, HIV and other medication', p: [
            'The US lifted its HIV entry ban in 2010, and HIV status is not a reason to refuse a visitor. Declare HIV, PrEP and other conditions or medicines when your insurer asks, so related emergencies are covered. Carry medicines in their original packaging with a doctor’s letter. Some prescription drugs cannot be taken into the US, and the UK Foreign Office notes that UK prescriptions are not valid in US pharmacies, so take enough for the whole trip. See [travel insurance with HIV](guide:medical).'
        ] },
        { h: 'LGBTQ+ travel in the USA', p: [
            'The UK Foreign Office notes that attitudes to LGBT+ people differ hugely across the US and advises checking state and local laws for the places you plan to visit. Big cities such as New York and Miami have large, visible LGBTQ+ communities. See [LGBTQ+ travel safety](guide:safety) and our [New York](dest:new-york) and [Miami](dest:miami) pages.'
        ] },
        { h: 'Checklist before you fly', list: [
            'A high medical limit, repatriation and medical transport.',
            'Pre-existing conditions and medication declared, including PrEP or HIV treatment.',
            'Cancellation cover that matches what you prepaid.',
            'ESTA or visa approved on the official site, with your name exactly as in your passport.',
            'The insurer’s 24-hour assistance number saved on your phone and on paper.'
        ] }
    ],
    faq: {
        title: 'Frequently asked questions',
        items: [
            { q: 'Do I need travel insurance to enter the USA?', a: 'It is not an entry requirement for ESTA or tourist visas, but medical treatment in the US is expensive and visitors have no public cover, so travel insurance with strong medical cover is strongly recommended.' },
            { q: 'How much medical cover do I need for the USA?', a: 'There is no official minimum. Because treatment is expensive and hospitals may ask for a deposit, choose the highest medical limit you can reasonably get, with repatriation and medical transport included, and check the excess.' },
            { q: 'Does my EHIC or GHIC work in the USA?', a: 'No. The EHIC and GHIC only work in specific European countries. In the US you need private travel insurance.' },
            { q: 'Does ESTA include travel insurance?', a: 'No. ESTA is only a travel authorisation for the Visa Waiver Program. It includes no insurance of any kind.' },
            { q: 'Can I take PrEP or HIV medication to the USA?', a: 'Yes. Carry it in its original packaging with a doctor’s letter and enough for the whole trip, because a prescription from home may not be accepted by US pharmacies. The US has had no HIV entry ban since 2010.' },
            { q: 'Will my insurance cover a pre-existing condition in the USA?', a: 'Only if you declare it and the insurer accepts it. Undeclared conditions are a common reason for refused claims, and US bills can be very high.' }
        ]
    },
    sources: {
        title: 'Sources',
        items: [
            { t: 'UK Foreign Office: USA travel advice, health', u: 'https://www.gov.uk/foreign-travel-advice/usa/health' },
            { t: 'UK Foreign Office: USA travel advice, entry requirements', u: 'https://www.gov.uk/foreign-travel-advice/usa/entry-requirements' },
            { t: 'UK Foreign Office: USA travel advice, safety and security (LGBT+)', u: 'https://www.gov.uk/foreign-travel-advice/usa/safety-and-security' },
            { t: 'German Federal Foreign Office: USA travel and safety advice', u: 'https://www.auswaertiges-amt.de/de/service/laender/usa-node/usavereinigtestaatensicherheit-201382', n: 'in German, as of 10 December 2026' },
            { t: 'US Embassy London: ESTA and fee change', u: 'https://uk.usembassy.gov/cbps-electronic-system-for-travel-authorization-esta/' },
            { t: 'US Customs and Border Protection: official ESTA website', u: 'https://esta.cbp.dhs.gov/' },
            { t: 'CDC Yellow Book 2026: Travelers with HIV', u: 'https://www.ncbi.nlm.nih.gov/books/NBK620942/' }
        ],
        note: 'Entry rules can change at short notice. Check the official sites for your nationality shortly before you travel.'
    },
    reviewed: 'Reviewed on 10 December 2026.',
    modified: '2026-12-10',
    related: ['medical', 'visas', 'safety']
};
export default g;
