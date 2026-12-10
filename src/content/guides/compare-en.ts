import type { Guide } from '../types';

// Como comparar, com lista LGBTQ+ (parceiros, VIH/PrEP, cuidados de afirmação de género, países de risco, assistência discreta). Revisto a 2026-12-10.
const g: Guide = {
    title: 'How to compare travel insurance: a step-by-step LGBTQ+ checklist',
    metaTitle: 'How to compare travel insurance: LGBTQ+ checklist for couples & solo | PrideFly',
    description: 'Compare travel insurance step by step: medical limits, repatriation, cancellation and the excess, plus an LGBTQ+ checklist on partner definitions, HIV and PrEP, gender-affirming care, high-risk countries and discreet assistance.',
    intro: 'Comparing travel insurance only by price is the most common mistake. Two policies can cost the same and leave you with very different bills when something goes wrong. LGBTQ+ travellers have a few extra questions: who counts as your partner or family, how HIV or PrEP is treated, what happens with gender-affirming care, and whether cover holds in countries where being LGBTQ+ carries legal risk. Use this checklist with any insurer.',
    answer: {
        h: 'The short answer',
        p: '**Compare the cover first, then the price.** Check the medical limit and repatriation, the excess on each cover, the cancellation reasons and who counts as your partner or family. Then run the LGBTQ+ checks: whether you must declare HIV or other conditions, how gender-affirming treatment is treated, whether the policy stays valid where official advice is against travel, and how the assistance line handles a sensitive emergency. If a wording is unclear, ask the insurer in writing before you buy.'
    },
    midCta: {
        after: 3,
        title: 'Put policies side by side',
        text: 'Use the HelloSafe comparator to see medical limits, cancellation and the excess side by side, then check the LGBTQ+ points below in each policy’s documents.'
    },
    blocks: [
        { h: '1. Start with the trip, not the price', p: ['Write down where you are going, for how long, who travels with you and how much you prepay (flights, accommodation, Pride or festival tickets). These four answers decide which cover matters most.'] },
        { h: '2. Medical expenses and repatriation', p: ['This is the most important cover. Check the limit for medical expenses abroad and that medical repatriation or transport is included. For the United States, Canada or long-haul destinations, choose high limits: see [travel insurance for the USA](guide:usa). For Schengen visa applications, the policy must cover at least €30,000: see [Schengen visa insurance](guide:schengen).'] },
        { h: '3. The excess on each cover', p: ['The excess is what you pay yourself in each claim. It can be different for medical expenses, baggage and cancellation, and on joint policies it can apply per person. Compare it as carefully as the price. See [travel insurance excess explained](guide:excess).'] },
        { h: '4. Cancellation: covered reasons and limits', p: ['Cancellation pays only for the reasons listed in the policy (for example a serious illness). Check the list, the maximum amount, whether it covers the illness of a partner or relative and how the policy defines them. More in [trip cancellation and delays](guide:cancellation).'] },
        { h: '5. Partner and family definitions', p: ['If you travel as a couple, with friends or with chosen family, check how the policy defines "partner", "family" and "travel companion". Many couples policies do not require marriage but do require you to live at the same address; same-sex partners should be treated the same as other partners. Chosen family is rarely named, which matters for cancellation if someone close to you falls ill. See [couples travel insurance and chosen family](guide:couples).'] },
        { h: '6. Pre-existing conditions: HIV, PrEP and medication', p: ['Most policies ask you to declare pre-existing medical conditions, and an undeclared condition can lead to a refused claim. Check whether HIV must be declared and how it is assessed, and whether the policy covers replacing lost medication. Taking PrEP is a preventive medication rather than a diagnosis, but read the medical questions carefully and answer them honestly. Our guide to [travel insurance with HIV and PrEP](guide:medical) explains the details.'] },
        { h: '7. Gender-affirming care', p: ['Travel insurance covers unexpected medical emergencies, not planned treatment. Surgery or treatment you travel for is normally excluded, and complications of recent elective treatment may be excluded too. If you are trans or non-binary, check how the policy treats ongoing hormone therapy, complications after recent surgery and the replacement of lost hormones, and ask the insurer in writing when the wording is unclear. Make sure the name on the policy matches your passport.'] },
        { h: '8. Countries with legal risk for LGBTQ+ people', p: ['Many policies exclude travel to countries or regions where your government advises against all or non-essential travel. Check this before you book, and check again before you leave, as advice can change. Also check how the policy treats incidents linked to acts that are illegal locally, which in some countries can include same-sex relationships. Read [travelling safely to high-risk countries](guide:safety).'] },
        { h: '9. Discreet, LGBTQ+-aware assistance', p: ['A 24-hour assistance line matters most when something sensitive happens: a hospital visit where your partner needs access, an assault, or a situation with the police. Check the languages offered, whether you can choose who is contacted, and how claims are made. Keep receipts and reports: almost all claims need them.'] },
        { h: 'Quick checklist', list: ['Medical limit suited to the destination', 'Repatriation included', 'Excess known for each cover, per person or per claim', 'Cancellation reasons and limit', 'Partner, family and travel companion definitions', 'HIV and other conditions declared correctly', 'Gender-affirming care: what is excluded', 'Validity where official advice is against travel', '24-hour assistance number saved'] }
    ],
    faq: {
        title: 'Frequently asked questions',
        items: [
            { q: 'Is it cheaper to buy travel insurance as a couple?', a: 'Often, but not always. A couples policy can cost less than two individual policies, but check that the excess and limits are per person, and that you meet the definition of a couple, which often means living at the same address.' },
            { q: 'Do couples have to travel together to be covered?', a: 'It depends on the policy. Some couples and family policies cover each insured person travelling separately, others only when travelling together. Check the wording before you buy. See our guide on couples and chosen family.' },
            { q: 'Do I have to declare HIV on travel insurance?', a: 'If the policy asks about pre-existing medical conditions, you should declare HIV. An undeclared condition can lead to a refused claim. Many insurers cover well-managed HIV, sometimes with an extra premium.' },
            { q: 'Does travel insurance cover gender-affirming surgery abroad?', a: 'No. Travel insurance covers unexpected emergencies, not treatment you travel to receive. Complications after recent elective surgery may also be excluded, so check the policy and ask the insurer in writing.' },
            { q: 'Is travel insurance valid in countries that criminalise LGBTQ+ people?', a: 'Usually yes, unless your government advises against travel there, which many policies exclude. Check the exclusion for official travel advice and how the policy treats incidents linked to local laws.' }
        ]
    },
    sources: {
        title: 'Sources',
        items: [
            { t: 'NAIC (US insurance regulators): travel insurance, common exclusions', u: 'https://content.naic.org/insurance-topics/travel-insurance' },
            { t: 'Home Affairs (EU): Schengen visa, travel medical insurance', u: 'https://home-affairs.ec.europa.eu/policies/schengen/visa-policy/applying-schengen-visa_en' }
        ],
        note: 'Policies differ. This checklist describes common practice; the policy wording always decides.'
    },
    reviewed: 'Reviewed on 10 December 2026.',
    modified: '2026-12-10',
    related: ['couples', 'medical', 'excess']
};
export default g;
