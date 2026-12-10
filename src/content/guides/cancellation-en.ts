import type { Guide } from '../types';

// Cancelamento com ângulo LGBTQ+ (Pride cancelado/adiado, avisos de viagem por leis anti-LGBTQ+, CFAR). Revisto a 2026-12-10.
const g: Guide = {
    title: 'Trip cancellation, flight delays and missed connections: insurance for Pride and LGBTQ+ trips',
    metaTitle: 'Trip cancellation & flight delay insurance for Pride and LGBTQ+ trips | PrideFly',
    description: 'Does travel insurance cover cancelled flights, delays and missed connections? EU passenger rights, what happens if a Pride event is cancelled or banned, travel warnings over anti-LGBTQ+ laws and cancel for any reason cover.',
    intro: 'Cancellation cover reimburses prepaid costs you lose if you cannot travel for a reason listed in the policy. Delay cover helps with extra costs when your journey is disrupted. For LGBTQ+ travellers, trips are often built around a date: a Pride, a festival, a wedding. That raises extra questions: what if the event is cancelled, moved or banned, or the destination passes anti-LGBTQ+ laws after you book? Neither standard cover pays for everything, so it is worth knowing where the limits are.',
    answer: {
        h: 'The short answer',
        p: '**Standard trip cancellation pays only for reasons listed in the policy, such as serious illness, and a cancelled Pride event or a new anti-LGBTQ+ law is usually not one of them on its own.** For long flight delays and cancellations, EU rules (Regulation 261/2004) may entitle you to €250 to €600 from the airline. Travel insurance can add extra costs and missed connections. If you want to be able to cancel whatever the reason, look for cancel for any reason (CFAR) cover, which usually refunds only 50% to 75% and has strict conditions.'
    },
    midCta: {
        after: 2,
        title: 'Compare cancellation limits',
        text: 'Compare cancellation limits, covered reasons, delay cover and the excess side by side in the HelloSafe comparator.'
    },
    blocks: [
        { h: 'What trip cancellation usually covers', p: [
            'Policies list the reasons that are covered, such as serious illness, accident or death of the insured person or a close relative, or certain serious events at home. Changing your mind is not one of them. Read the list and how "close relative" is defined: a partner is often included, chosen family rarely is. See [couples and chosen family](guide:couples).'
        ] },
        { h: 'Buy early, especially for Pride', p: [
            'Cancellation cover usually starts when you buy the policy. If you book a Pride trip months ahead, buying insurance at the same time protects you for longer. Some insurers set a deadline after booking, and CFAR options usually have a short purchase window.'
        ] },
        { h: 'If a Pride event is cancelled, moved or banned', p: [
            'If a Pride or festival is cancelled or moved, that is often not, by itself, a covered reason to cancel your trip. Check the ticket conditions first: organisers, airlines and hotels may offer refunds or changes. Events can also face legal restrictions: in March 2025 Hungary passed a law banning Pride marches, according to the BBC, and organisers said they would march anyway. Check the official event website close to departure.',
            'Our [Pride travel guide](guide:pride) links to the official websites of the main Pride events and explains insurance for each.'
        ] },
        { h: 'Travel warnings and anti-LGBTQ+ laws', p: [
            'If your government advises against all or non-essential travel to a destination, many policies stop covering travel there. Some policies may cover cancellation if that advice is issued after you buy; others do not. A new law that targets LGBTQ+ people, without official advice against travel, is usually not a covered reason. Check the official travel advice of your country before booking and before leaving, and read [travelling safely to high-risk countries](guide:safety).'
        ] },
        { h: 'Cancel for any reason (CFAR) cover', p: [
            'CFAR is an optional add-on that lets you cancel for a reason the policy does not list. According to the US National Association of Insurance Commissioners (NAIC), it usually refunds part of the trip cost (50% to 75%), must be bought within a set time after booking, requires insuring the full trip cost and typically requires cancelling at least 48 hours before departure. Availability varies by country and insurer, so check what is offered where you live.'
        ] },
        { h: 'Flight delays and cancelled flights: insurance and your rights', p: [
            'Under EU rules (Regulation 261/2004), passengers on flights departing from the EU, or arriving in it on an EU airline, may be entitled to assistance and compensation of €250 to €600 for long delays or cancellations, unless there are extraordinary circumstances, according to the EU’s Your Europe portal. That is claimed from the airline. Travel insurance can add cover for extra costs, such as a hotel night or a missed connection, according to the policy. The EU is discussing changes to these rules, so check the current version.'
        ] },
        { h: 'Missed connections', p: [
            'If you travel on separate tickets, airlines are not responsible for a missed connection. Some policies cover missed connections, with conditions on minimum connection time. When flying to a Pride on a tight schedule, leave a buffer of a day where possible.'
        ] },
        { h: 'Checklist', list: ['Covered reasons and definition of relatives and partner', 'Maximum amount per person', 'Excess on cancellation', 'What happens if official advice changes after you buy', 'CFAR available? Purchase window and refund percentage', 'Delay: from how many hours, and how much', 'Missed connection on separate tickets'] }
    ],
    faq: {
        title: 'Frequently asked questions',
        items: [
            { q: 'Does travel insurance cover cancelled flights?', a: 'Under EU rules, if the airline cancels it must offer a refund or rerouting and may owe compensation. Travel insurance can cover extra costs such as hotels or lost bookings, depending on the policy. Claim from the airline first.' },
            { q: 'Am I covered if a Pride event is cancelled?', a: 'Usually not by standard cancellation cover alone, because event cancellation is rarely a listed reason. Check the ticket and booking conditions, and consider cancel for any reason cover if the event is the main reason for the trip.' },
            { q: 'What is cancel for any reason travel insurance?', a: 'An optional add-on that lets you cancel for reasons the policy does not list. According to the NAIC it usually refunds 50% to 75% of the trip cost, must be bought soon after booking and typically requires cancelling at least 48 hours before departure.' },
            { q: 'Does missed connection travel insurance cover separate tickets?', a: 'Some policies do, with conditions such as a minimum connection time. Airlines are not responsible for missed connections on separate tickets.' },
            { q: 'Can I cancel if a country passes an anti-LGBTQ+ law?', a: 'Usually not under standard cover, unless your government then advises against travel and the policy covers that case. CFAR cover is the main option if you want flexibility.' }
        ]
    },
    sources: {
        title: 'Sources',
        items: [
            { t: 'Your Europe (EU): air passenger rights', u: 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm' },
            { t: 'NAIC: travel insurance, cancel for any reason', u: 'https://content.naic.org/insurance-topics/travel-insurance' },
            { t: 'BBC News (19 March 2025): Hungary bans LGBTQ+ Pride marches', u: 'https://www.bbc.co.uk/news/articles/c5y0zrg9kpno' }
        ],
        note: 'Cover varies between policies and markets. Always check the policy wording.'
    },
    reviewed: 'Reviewed on 10 December 2026.',
    modified: '2026-12-10',
    related: ['pride', 'safety', 'couples']
};
export default g;
