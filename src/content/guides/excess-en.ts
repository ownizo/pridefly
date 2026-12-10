import type { Guide } from '../types';

// Franquia com ângulo LGBTQ+ (casais, família escolhida, exemplos em viagens Pride). Revisto a 2026-12-10.
const g: Guide = {
    title: 'Travel insurance excess explained: what you pay yourself, for couples, chosen family and Pride trips',
    metaTitle: 'Travel insurance excess explained (LGBTQ+ couples & Pride trips) | PrideFly',
    description: 'What excess on travel insurance is, how it works on medical, baggage and cancellation claims, per person or per claim on joint policies for couples and chosen family, with worked Pride-trip examples.',
    intro: 'The excess, also called the deductible, is the part of a claim you pay yourself before the insurer pays the rest. It is one of the most important numbers in a policy and one of the easiest to miss. For LGBTQ+ couples, friends and chosen family travelling together, it matters even more: on a joint policy the excess can be charged once, or once for each person. At PrideFly it is always shown.',
    answer: {
        h: 'The short answer',
        p: '**The excess on travel insurance is the fixed amount (or percentage) taken off each claim.** It can be different for medical, baggage and cancellation cover, and it can apply per claim, per person or per trip. On a joint policy for two partners or a group of friends, a per-person excess can be paid two or more times for the same incident. A cheaper policy with a high excess can end up costing more, so compare price and excess together.'
    },
    midCta: {
        after: 2,
        title: 'See the excess before the price',
        text: 'Compare the excess on medical, baggage and cancellation cover side by side in the HelloSafe comparator, then check it in the policy documents.'
    },
    blocks: [
        { h: 'What excess means on travel insurance', p: [
            'If your policy has a €100 excess on baggage and you claim €400 for a stolen bag, the insurer pays €300 and you pay €100. These numbers are an example only: each policy sets its own amounts.'
        ] },
        { h: 'It can change from cover to cover', p: [
            'The same policy can have no excess on medical expenses, a fixed excess on baggage and a percentage on cancellation. Read the table of benefits line by line, and check whether some covers (for example delayed baggage) have no excess at all.'
        ] },
        { h: 'Per claim, per person or per trip: couples and chosen family', p: [
            'This is where joint travel changes the maths. A **per-claim** excess is paid once per incident. A **per-person** excess is paid by each insured person who claims, so a couple whose bags are stolen together may pay it twice. A **per-trip** excess is paid once, however many claims you make.',
            'Couples policies often require partners to live at the same address, and family policies may define family narrowly. If you travel with a partner you do not live with, or with chosen family, you may be on separate policies, each with its own excess. Read [couples and chosen family](guide:couples) before choosing.'
        ] },
        { h: 'Worked examples on a Pride trip', p: [
            'The figures below are hypothetical, to show how the rules work. Your policy will have its own amounts.'
        ], list: [
            'Two partners at a Pride weekend have both phones stolen in the crowd, a €600 claim. Joint policy, €100 excess per claim: the insurer pays €500. Same policy, €100 excess per person: the insurer pays €400.',
            'One of you sprains an ankle at a Pride party and sees a private doctor for €250. Medical excess of €50: the insurer pays €200. With no medical excess, it pays €250.',
            'A friend in your group has to cancel a €900 trip because of a covered illness. Cancellation excess of 10%: the insurer pays €810. Fixed €150 excess: it pays €750.'
        ] },
        { h: 'Lower price, higher excess', p: [
            'Cheaper policies often have a higher excess. Some insurers let you pay more to reduce or remove it. Compare the total cost: price plus the excess you could realistically pay if something goes wrong on a busy Pride weekend, when theft and minor injuries are more likely.'
        ] },
        { h: 'Our rule', p: [
            'In our guides the excess is always mentioned and always visible. When you compare offers in the HelloSafe comparator, look for the excess on each cover and check it in the policy documents before you buy, even when the information is in another language.'
        ] },
        { h: 'Checklist', list: ['Excess on medical, baggage and cancellation', 'Per claim, per person or per trip', 'Who is insured on a joint policy (partner, family, friends)', 'Option to reduce or remove the excess, and its cost', 'Total cost: price plus a realistic excess'] }
    ],
    faq: {
        title: 'Frequently asked questions',
        items: [
            { q: 'What is excess on travel insurance?', a: 'It is the part of each claim you pay yourself. If the excess is €100 and you claim €400, the insurer pays €300. Policies can set different excesses for medical, baggage and cancellation cover.' },
            { q: 'Is the excess per person or per claim on a couples policy?', a: 'It depends on the policy. A per-claim excess is paid once per incident; a per-person excess is paid by each insured person who claims, so a couple can pay it twice for the same theft. The table of benefits says which applies.' },
            { q: 'Can I remove the excess on travel insurance?', a: 'Some insurers offer an excess waiver or a reduced excess for an extra premium. Compare the extra cost with the excess you would realistically pay.' },
            { q: 'Can chosen family share one policy and one excess?', a: 'Sometimes, if the insurer offers group cover. Family and couples policies often have strict definitions, such as living at the same address, so friends or chosen family may need individual or group policies, each with its own excess.' }
        ]
    },
    sources: {
        title: 'About these examples',
        items: [],
        note: 'The examples use hypothetical figures to illustrate how excess rules work. Amounts and rules vary between policies; always check the table of benefits.'
    },
    reviewed: 'Reviewed on 10 December 2026.',
    modified: '2026-12-10',
    related: ['couples', 'compare', 'baggage']
};
export default g;
