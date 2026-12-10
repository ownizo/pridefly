import type { Guide } from '../types';

// Guia "couples" (EN). URL mantido: /en/guides/couples-chosen-family-and-documents. Revisto em 2026-12-10.
const couples: Guide = {
    title: 'Travel insurance for couples, unmarried partners and chosen family',
    metaTitle: 'Couples travel insurance: unmarried, same-sex and chosen family | PrideFly',
    description: 'Couples travel insurance explained: do you need to be married or live together, same-sex partners, who counts as family for cancellation, and chosen family.',
    intro: 'You do not need to be married to buy a couples travel insurance policy, but most insurers ask that you live at the same address. If you are not married, do not live together or travel with chosen family, the definitions in the policy decide who is covered. This guide explains the usual rules and what to check before you buy.',
    answer: {
        h: 'The short answer',
        p: '**Usually you do not have to be married, but you do have to live together.** Most couples policies cover two adults in a relationship who live at the same address, often for at least six months. If you live apart, you can usually buy two individual policies, or look at group cover. For cancellation, cover for a seriously ill relative normally follows a list of named relatives, which often includes a partner but rarely a friend, so chosen family may need another solution.'
    },
    midCta: {
        after: 2,
        title: 'Comparing for two?',
        text: 'Compare couples and individual policies side by side in the HelloSafe comparator, and check the excess and the limit per person on each offer.'
    },
    blocks: [
        { h: 'What counts as a couple?', p: [
            'Policy wordings usually define a couple as you and your spouse, civil partner or partner living with you at the same address. Many set a minimum period, commonly six months at the same address, and some add “regardless of gender”, which makes clear that same-sex couples are included. Definitions are about the relationship and the shared home, not about gender, but wordings differ, so read the one for the policy you are considering.'
        ] },
        { h: 'If you are not married', p: [
            'Marriage or a civil partnership is not normally required for a couples policy. A shared home is. Insurers may ask for proof if you make a claim, for example a bill or a tenancy with both names at the same address, so keep one to hand.'
        ] },
        { h: 'If you do not live together', p: [
            'If you are in a relationship but live apart, a couples policy is unlikely to be available, and insurers usually quote each person individually. Your options are:'
        ], list: [
            'Two individual policies. It can even be cheaper, so compare.',
            'A group policy, which does not require you to live together.',
            'Honeymoon cover, if you are travelling for your honeymoon.',
            'A different insurer: some are more flexible than others about how they define a couple.'
        ] },
        { h: 'Do you have to travel together?', p: [
            'Often not. Many couples policies still cover each of you when you travel separately, but some require you to travel together, so check the wording. If one of you travels alone often, an annual individual policy can be better value.'
        ] },
        { h: 'Is a couples policy cheaper?', p: [
            'Sometimes, but not always. Compare it with two individual policies, including the excess, the limits per person and any medical screening: if one of you has a pre-existing condition, individual policies can work out better. See [travel insurance with HIV](guide:medical) if that applies to you, and [the excess explained](guide:excess).'
        ] },
        { h: 'Cancellation: who counts as a close relative?', p: [
            'Cancellation cover usually pays if a “close relative” falls seriously ill or dies. Wordings normally list who counts: typically a partner, spouse or civil partner, a fiancé or fiancée, parents, children and siblings, and often in-laws, grandparents and other relatives. Many include a “domestic partner” or “partner”, but a list of relatives rarely includes friends.',
            'Some wordings also cover your travelling companion or someone you are staying with, so a close friend may be covered in that role. Read the exact definitions in each policy. See also [cancellations and delays](guide:cancellation).'
        ] },
        { h: 'Chosen family: what to do', list: [
            'Check the definitions of “close relative”, “travelling companion” and “partner” before you buy.',
            'If you travel as a group of friends or chosen family, a group policy, or everyone insured under the same booking, can make the “travelling companion” definition work in your favour. Check how the wording defines it.',
            'If someone you rely on is not on the list, ask the insurer in writing whether they are covered.',
            'Cover for a relative’s illness is often limited if it is linked to an existing condition: read that part too.'
        ] },
        { h: 'Names and gender markers', p: ['Your name and details must match your passport on tickets, authorisations and the policy. If your passport has not yet been updated after a name or gender change, book with the name in the passport you will travel with. Keep supporting documents if useful.'] },
        { h: 'Medical decisions abroad', p: ['In some countries, an unmarried partner may not be recognised as next of kin in hospital. Consider carrying a document naming who should be contacted and, where possible, legal documents that recognise your relationship.'] }
    ],
    faq: {
        title: 'Frequently asked questions',
        items: [
            { q: 'Do we need to be married to buy couples travel insurance?', a: 'No. Most insurers ask for two adults in a relationship who live at the same address, not for a marriage or civil partnership. Check the definition in the policy wording.' },
            { q: 'Can we get couples travel insurance if we do not live together?', a: 'Usually not. Insurers normally quote each person individually. You can buy two individual policies, look at a group policy, or, for a honeymoon, honeymoon cover.' },
            { q: 'Does couples travel insurance cover same-sex couples?', a: 'Policy definitions are normally based on marriage, civil partnership or living together as partners, not on gender, and some wordings say so expressly (“regardless of gender”). Check the definition in the policy you are considering.' },
            { q: 'Do we have to travel together on a couples policy?', a: 'Not always. Many couples policies cover each of you when you travel separately, but some require you to travel together. Check the wording.' },
            { q: 'Is couples travel insurance cheaper than two policies?', a: 'Sometimes. Compare both, including the excess, the limit per person and any medical screening, because individual policies can work out better, especially if one of you has a pre-existing condition.' },
            { q: 'Is a close friend or chosen family covered if they fall ill and I have to cancel?', a: 'Not automatically. Cancellation cover follows the policy’s list of close relatives, which rarely includes friends. A friend may be covered if the policy treats them as your travelling companion or as someone you are staying with. Check the wording.' },
            { q: 'Do we need proof that we live together?', a: 'Not always when you buy, but insurers may ask for proof if you claim. Keep a document showing both names at the same address, such as a bill or tenancy agreement.' }
        ]
    },
    sources: {
        title: 'Sources',
        items: [
            { t: 'Prompted: How do travel insurers define a family?', u: 'https://prompted.insure/en/insurance/travel/guides/how-do-travel-insurers-define-a-family', n: 'review of UK policy wordings, 14 November 2026' },
            { t: 'MoneySuperMarket: Compare couples’ travel insurance', u: 'https://www.moneysupermarket.com/travel-insurance/couples/' },
            { t: 'Allianz UK: Travel insurance for couples', u: 'https://www.allianz.co.uk/insurance/travel-insurance/travel-magazine/travel-insurance-for-couples.html' },
            { t: 'Monzo: What is the trip cancellation cover?', u: 'https://monzo-travel.zendesk.com/hc/en-gb/articles/16329693317649-What-is-the-trip-cancellation-cover', n: '27 November 2026' }
        ],
        note: 'Examples come mainly from the UK market. Definitions and rules differ by insurer and country: the policy wording is what counts.'
    },
    reviewed: 'Reviewed on 10 December 2026. Policy definitions differ by insurer.',
    modified: '2026-12-10'
};
export default couples;
