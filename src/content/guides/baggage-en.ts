import type { Guide } from '../types';

// Bagagem com ângulo LGBTQ+ (PrEP, TAR, hormonas, artigos de afirmação de género, roupa de Pride). Revisto a 2026-12-10.
const g: Guide = {
    title: 'Travel insurance for luggage: lost, delayed and stolen bags on LGBTQ+ trips',
    metaTitle: 'Travel insurance for luggage: lost, delayed & stolen bags | LGBTQ+ guide | PrideFly',
    description: 'How baggage cover works for lost, delayed or stolen luggage, what airlines pay, per-item limits and the excess, plus PrEP, HIV meds and hormones in hand luggage, gender-affirming items and Pride outfits.',
    intro: 'Baggage cover pays when your luggage is lost, damaged, delayed or stolen. For LGBTQ+ travellers a bag can hold more than clothes: PrEP or HIV treatment, hormones, a binder or packer, a wig, the outfit you planned for Pride. This guide explains what the airline owes you, what travel insurance adds, and how to pack and claim so a missing bag does not ruin the trip.',
    answer: {
        h: 'The short answer',
        p: '**Keep medication such as PrEP, HIV treatment (ART) and hormones in your hand luggage, and treat your checked bag as replaceable.** If a checked bag is lost, damaged or delayed, the airline is liable first, up to about €1,300 under EU rules, and you must complain in writing within 7 days (21 days for a delayed bag). Travel insurance can cover what is left, up to its baggage limit and per-item limits, minus the excess. Keep receipts for gender-affirming items and Pride outfits: they count as personal belongings, and without proof of value claims are hard.'
    },
    midCta: {
        after: 1,
        title: 'Compare baggage limits before you fly',
        text: 'Compare total baggage limits, per-item and valuables limits, delayed-baggage cover and the excess side by side in the HelloSafe comparator.'
    },
    blocks: [
        { h: 'Medication goes in your hand luggage', p: [
            'UK health guidance for travellers (TravelHealthPro) advises carrying medication in its original pharmacy packaging, with a copy of the prescription and a letter from the prescriber, in your hand luggage, with some extra in the hold. That applies to PrEP, antiretroviral treatment (ART) and hormones. A lost suitcase is an inconvenience; missed doses are a health problem.',
            'Some countries restrict certain medicines or require permission to bring them in, and the rules can differ from your home country. Check with the embassy of your destination before you travel, especially for injectable hormones and for long trips. Our guide to [travel insurance with HIV](guide:medical) covers declaring conditions and carrying medication.'
        ] },
        { h: 'Lost, damaged or delayed bags: the airline pays first', p: [
            'Under EU rules, if your checked luggage is lost, damaged or delayed, the airline is liable and you are entitled to compensation up to approximately €1,300, according to the EU’s Your Europe portal. Report it at the airport before you leave the baggage hall and ask for the Property Irregularity Report (PIR). Then claim in writing to the airline within 7 days, or within 21 days of receiving a delayed bag.',
            'Travel insurance comes on top: it can cover the value above what the airline pays, or pay faster while the airline claim is pending, depending on the policy. Most insurers ask for the PIR and the airline’s answer.'
        ] },
        { h: 'Gender-affirming items: binders, packers, wigs and more', p: [
            'Binders, packers, breast forms, wigs, gaffs and similar items are personal belongings. Most policies do not name them, so they fall under the general baggage limit and the per-item limit. A good wig or custom breast forms can cost more than a typical per-item limit, so check that number.',
            'To make a claim straightforward, keep receipts or order confirmations, photograph the items before you travel and keep anything you need every day in your hand luggage. If an insurer’s wording is unclear about an item, ask before you buy and keep the answer in writing. You should not have to explain more than the item’s value and what happened.'
        ] },
        { h: 'Pride outfits, costumes and festival gear', p: [
            'Outfits for Pride, drag costumes, harnesses and festival accessories are usually covered as clothing and personal effects. Two limits matter: the per-item limit (an expensive costume may count as one item) and the valuables limit, which often covers jewellery, phones and cameras at a lower amount. Items left unattended, for example on the beach or at a party, are often excluded, and theft usually needs a police report within a set time.'
        ] },
        { h: 'If your bag goes missing before Pride', list: [
            'At the airport: report it, get the PIR and the file reference, and give a local address where the bag can be delivered.',
            'Buy essentials and keep every receipt. Many policies pay for essential purchases after a minimum delay (often a number of hours set in the policy), and the airline can also be asked to reimburse reasonable costs.',
            'If your outfit is in the missing bag, ask your insurer before buying a replacement: some policies only pay essentials while a bag is delayed and pay the full value only once it is declared lost.',
            'Claim in writing to the airline within 21 days of getting a delayed bag back, or within 7 days for damage.',
            'Medication you need for the trip should never be in that bag. If it is, contact a local pharmacy or doctor and your insurer’s assistance line.'
        ] },
        { h: 'Per-item limits, valuables and the excess', p: [
            'Most policies have a total baggage limit, a lower limit per item and a separate limit for valuables. The excess is deducted from each claim. For couples on a joint policy, check whether the excess applies per person or per claim. See [the excess explained](guide:excess).'
        ] },
        { h: 'Checklist', list: ['Total baggage limit and per-item limit', 'Valuables limit (phones, cameras, jewellery)', 'Delayed baggage: after how many hours, and how much', 'Excess on baggage, per person or per claim', 'Police report deadline for theft', 'Medication, hormones and daily-use items in hand luggage', 'Receipts or photos for wigs, binders, breast forms and outfits'] }
    ],
    faq: {
        title: 'Frequently asked questions',
        items: [
            { q: 'Can I get travel insurance for luggage only?', a: 'Baggage cover is usually sold as part of a travel insurance policy, together with medical and cancellation cover, rather than on its own. Some insurers sell separate gadget or valuables cover, and some home contents policies cover belongings away from home. Compare what each option pays per item and the excess.' },
            { q: 'Does travel insurance cover lost or stolen luggage?', a: 'Yes, up to the policy’s baggage limit and per-item limits, minus the excess. For lost checked bags the airline is liable first, up to about €1,300 under EU rules. For theft, insurers usually require a police report within a set time and often exclude items left unattended.' },
            { q: 'Should PrEP or HIV medication go in hand luggage?', a: 'Yes. UK travel health guidance advises carrying medication in hand luggage in its original packaging, with a copy of the prescription and a letter from the prescriber, plus some extra in the hold. Check the destination’s rules on bringing medicines in.' },
            { q: 'Are binders, packers and wigs covered by travel insurance?', a: 'They count as personal belongings, so they are normally covered under the general baggage cover, up to the per-item limit. Keep receipts or photos as proof of value, and ask the insurer in writing if you are unsure.' },
            { q: 'What can I claim if my bag is delayed?', a: 'Many policies pay for essential purchases after a minimum delay set in the policy. Keep the receipts and the airline’s Property Irregularity Report, and claim in writing to the airline within 21 days of receiving the bag.' }
        ]
    },
    sources: {
        title: 'Sources',
        items: [
            { t: 'Your Europe (EU): air passenger rights, lost, damaged or delayed luggage', u: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm' },
            { t: 'TravelHealthPro (UK): medicines abroad', u: 'https://travelhealthpro.org.uk/factsheet/43/medicines-abroad' }
        ],
        note: 'Limits, delays and exclusions vary between policies. The points above describe common practice; always check the policy wording.'
    },
    reviewed: 'Reviewed on 10 December 2026.',
    modified: '2026-12-10',
    related: ['medical', 'pride', 'excess']
};
export default g;
