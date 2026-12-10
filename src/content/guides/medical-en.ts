import type { Guide } from '../types';

// Guia "Travel insurance with HIV" (chave `medical`, URL mantido: /en/guides/medical-cover-and-medication).
// Fontes e datas no fim do guia. Revisto em 2026-12-10.
const medical: Guide = {
    title: 'Travel insurance with HIV: declaring, cover and medication',
    metaTitle: 'Travel insurance with HIV: declaring, cover and medication | PrideFly',
    description: 'Can you get travel insurance with HIV? Usually yes. What to declare, what is covered, carrying HIV medication and PrEP, and countries with HIV travel rules.',
    intro: 'Living with HIV does not stop you travelling or buying travel insurance. Most people with HIV can get cover, and many policies pay HIV-related claims, particularly when you are stable on treatment. What matters is to declare HIV when the insurer asks, to read the exclusions and the excess, and to plan your medication. This guide is travel planning information, not medical or legal advice: for your health, talk to your HIV clinic or doctor.',
    answer: {
        h: 'The short answer',
        p: '**Yes, you can usually get travel insurance with HIV.** HIV is normally treated as a pre-existing medical condition, so you should declare it whenever the insurer asks about your health. Cover and price depend on the insurer and on your situation: people who are stable on treatment often pay only a small extra, while an unstable situation can cost more or be harder to insure. Compare offers, read the medical questions and the exclusions, and check the excess before you buy.'
    },
    midCta: {
        after: 2,
        title: 'Ready to compare travel insurance?',
        text: 'Answer the medical questions honestly and compare offers side by side in the HelloSafe comparator. For each offer, check the exclusions and the excess.'
    },
    blocks: [
        { h: 'Do you have to declare HIV to a travel insurer?', p: [
            'In most cases, yes. HIV is normally treated as a pre-existing medical condition, so when the insurer asks about your medical history you should include it. If you are asked and leave it out, the insurer may refuse a claim related to HIV, and it can cancel the policy. If you choose a policy that excludes pre-existing conditions, you may also have trouble claiming for an illness that has nothing to do with HIV.',
            'What you declare is health data, which data-protection law treats as sensitive personal data. The insurer uses it to decide whether to offer cover and at what price. A few insurers do not ask you to declare HIV when you meet certain conditions, such as a stable treatment and an undetectable viral load. Those rules are specific to each insurer, so read the wording rather than assuming.'
        ] },
        { h: 'What insurers may ask you', p: [
            'Have the answers ready before you start a quote. People who are stable on treatment, with an undetectable viral load and a CD4 count above 350, are often able to get cover for only a small extra cost, according to the HIV information charity aidsmap. If your situation is less stable, for example you are waiting for test results or were recently in hospital, cover can cost more or be harder to find.'
        ], list: [
            'Whether you started or changed HIV treatment recently (for example in the last three months), or plan to change it.',
            'Your latest CD4 count and viral load, if you know them.',
            'Whether you were advised to start treatment and chose not to.',
            'Any other medical conditions, and all the medicines you take, including medicines taken to prevent infection, such as PrEP.'
        ] },
        { h: 'What travel insurance usually covers, and what it may not', p: [
            'A good policy usually covers emergency medical expenses abroad, medical transport and repatriation, cancelling or cutting short a trip for covered reasons, and lost or stolen baggage, which can include your medication. What it may not cover:'
        ], list: [
            'Pre-existing conditions that were not declared, or that the policy excludes altogether. Travel cover that comes free with a bank account or credit card often excludes them.',
            'Routine or planned care. Travel insurance is for unexpected emergencies, so it usually does not pay for your regular appointments, tests or the cost of your regular medication.',
            'Costs above the limits, and the excess you agreed to pay yourself.',
            'Anything listed in the general exclusions, such as travel against official advice. Read the list.'
        ] },
        { h: 'Limits and excess to compare', p: [
            'Compare the medical expenses limit (choose a high limit for the United States and other expensive destinations), whether repatriation is included, and the excess for each cover. Policies that accept existing conditions can cost more or have a higher excess, so the cheapest offer is not always the best. See [the excess explained](guide:excess) and [how to compare travel insurance](guide:compare).',
            'If you are in the UK and were refused cover, or offered a very high price, the MoneyHelper travel insurance directory lists specialist firms regulated by the Financial Conduct Authority.'
        ] },
        { h: 'Carrying HIV medication and PrEP', list: [
            'Pack enough for the whole trip plus extra days in case of delays. In some places it is hard to get your medicines once you are there.',
            'Keep it in your hand luggage, in the original labelled packaging. Some people split the supply between two bags, in case one is lost.',
            'Carry a letter from your doctor or clinic, on headed paper, listing each medicine by name, the dose and how often you take it, with your name and date of birth. The letter does not need to mention HIV.',
            'Check the rules of every country you will visit or transit through. Many limit how much prescription medicine you can bring, often to about three months’ supply.',
            'Ask your clinic early about time-zone changes and whether any alternative is possible for the trip.'
        ], p: [
            'PrEP: aidsmap is not aware of any country that bans travellers from carrying PrEP. But in countries with HIV-related restrictions, officials may mistake PrEP for HIV treatment, and a letter from your doctor explaining that it is for prevention can help.'
        ] },
        { h: 'Countries with HIV-related entry, stay or residence rules', p: [
            'Most countries have no HIV-related rules for tourists, and many have removed them: the United States lifted its HIV entry ban in 2010, and China has also removed its ban. But not all countries have. In July 2026, the HIV Justice Network reported that 49 countries and territories still apply some HIV-related restriction on entry, stay or residence: 33 with partial restrictions (for example an HIV test or disclosure when applying for a work, study or residence visa) and 16 with severe ones (for example entry bans, mandatory testing or deportation). The CDC Yellow Book 2026 also says about 50 countries still test or restrict entry, stay or residence based on HIV status.',
            'Short tourist stays are usually less affected than work, study or long stays, but the rules can be unclear, change, and be applied unevenly. In its 2025 release, the HIV Justice Network named Bhutan, Brunei, Egypt, Iran, Kuwait, Malaysia, Russia and the United Arab Emirates among the countries with severe measures, and Australia, Canada, Kazakhstan, the Philippines, Saudi Arabia and Singapore among those with partial restrictions. An undetectable viral load is not taken into account by these rules.',
            'Before you book, check your destination, and any country you transit through, in the [Positive Destinations](https://www.positivedestinations.info/countries-database/) database (formerly hivtravel.org). If in doubt, ask the embassy or consulate: you can do it without giving your name or HIV status. In countries where HIV can lead to deportation, getting medical care may also be harder or cause legal problems, and some countries have laws that criminalise HIV non-disclosure, exposure or transmission. See also [visas and entry rules](guide:visas) and [LGBTQ+ travel safety](guide:safety).'
        ] },
        { h: 'EHIC, GHIC and travel insurance', p: [
            'The European Health Insurance Card (EHIC) and the UK’s Global Health Insurance Card (GHIC) give access to medically necessary state healthcare, including for pre-existing conditions, on the same terms as residents of the country. They do not cover repatriation, private clinics or trip costs, so they complement travel insurance and do not replace it.'
        ] },
        { h: 'Checklist before you go', list: [
            'Declare HIV and all your medicines when the insurer asks, and keep a copy of your answers and the policy documents.',
            'Check the medical limit, repatriation, the excess and the exclusions.',
            'Pack medication in your hand luggage, with a doctor’s letter.',
            'Check HIV-related rules for each country, including transit countries.',
            'Save the insurer’s 24-hour assistance number and the address of a clinic or pharmacy at your destination.',
            'For long-haul trips, talk to your HIV clinic well ahead of time, six weeks or more, about vaccines and medication.'
        ] }
    ],
    faq: {
        title: 'Frequently asked questions',
        items: [
            { q: 'Can I get travel insurance if I have HIV?', a: 'Yes, in most cases. Many insurers cover people with HIV, especially when they are stable on treatment. Some charge extra, and some general policies exclude pre-existing conditions altogether, so compare offers and read how each one treats existing conditions.' },
            { q: 'Do I have to tell my travel insurer I have HIV?', a: 'Usually yes, when you are asked about medical conditions. Leaving it out can lead to a refused claim or a cancelled policy. Some insurers do not require you to declare HIV in specific circumstances; check each policy wording.' },
            { q: 'Will HIV make my travel insurance more expensive?', a: 'It can, but not always. People who are stable on treatment often pay only a small extra cost, while an unstable situation or other health conditions can add more. Compare several offers and look at the excess as well as the price.' },
            { q: 'Do I need to declare PrEP?', a: 'List all the medicines you take when the insurer asks, including medicines taken to reduce the risk of infection, such as PrEP. PrEP is a preventive medicine, not a diagnosis; how an insurer treats it depends on its questions, so read them and ask if anything is unclear.' },
            { q: 'Can I carry HIV medication and PrEP in my hand luggage?', a: 'Yes, and it is the recommended way: in the original packaging, with a doctor’s letter that does not need to mention HIV. Check the quantity limits and rules in each country you visit or transit through.' },
            { q: 'Which countries restrict entry for people with HIV?', a: 'According to the HIV Justice Network (July 2026), 49 countries and territories still apply HIV-related restrictions on entry, stay or residence, most often for work, study and long stays. Check your destination in the [Positive Destinations](https://www.positivedestinations.info/countries-database/) database before you book.' },
            { q: 'Does travel insurance cover HIV treatment abroad?', a: 'It usually covers unexpected emergencies, including HIV-related ones if you declared HIV and the policy does not exclude it. It does not usually pay for routine appointments or your regular medication. Check the medical limits and the exclusions.' }
        ]
    },
    sources: {
        title: 'Sources',
        items: [
            { t: 'aidsmap: Travel insurance for people with HIV', u: 'https://www.aidsmap.com/about-hiv/travel-insurance-people-hiv', n: 'reviewed 5 February 2026' },
            { t: 'aidsmap: Travelling with HIV medication', u: 'https://aidsmap.com/about-hiv/social-legal-issues/travelling-with-hiv-medication/' },
            { t: 'aidsmap: Travel restrictions for people with HIV', u: 'https://aidsmap.com/about-hiv/social-legal-issues/travel-restrictions-for-people-with-hiv/', n: 'October 2023' },
            { t: 'HIV Justice Network: Positive Destinations, country database', u: 'https://www.positivedestinations.info/countries-database/' },
            { t: 'HIV Justice Network: new analysis of HIV travel restrictions', u: 'https://www.hivjustice.net/news/new-analysis-finds-hiv-travel-restrictions-are-shifting-from-border-bans-to-hidden-migration-barriers-as-global-progress-stalls/', n: '30 July 2026' },
            { t: 'HIV Justice Network: global study on HIV-related travel restrictions', u: 'https://www.hivjustice.net/news/global-study-reveals-50-countries-still-enforce-hiv-related-travel-restrictions/', n: '2025 release' },
            { t: 'CDC Yellow Book 2026: Travelers with HIV', u: 'https://www.ncbi.nlm.nih.gov/books/NBK620942/' },
            { t: 'UNAIDS and UNDP: Still not welcome, HIV-related travel restrictions', u: 'https://www.unaids.org/sites/default/files/infographic_hiv-related-travel-restrictions_en.pdf', n: '2019 baseline, superseded by the figures above' },
            { t: 'MoneyHelper: Travel insurance directory (UK)', u: 'https://www.moneyhelper.org.uk/en/everyday-money/insurance/travel-insurance-directory' }
        ],
        note: 'Examples of insurer practice come mainly from the UK market. Policies, prices and rules differ by country and insurer, and travel rules change: check the current version before you travel.'
    },
    reviewed: 'Reviewed on 10 December 2026. Figures and rules are dated and can change.',
    modified: '2026-12-10'
};
export default medical;
