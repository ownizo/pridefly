import type { Content } from './types';

const en: Content = {
    ui: {
        nav: { destinations: 'Destinations', guides: 'Guides', compare: 'Compare', about: 'About' },
        skip: 'Skip to content', language: 'Language', reviewed: 'Last reviewed: December 2026', readMore: 'Read more', home: 'Home',
        tags: { capital: 'Capital', beach: 'Beach & islands', city: 'City break', events: 'Big Pride events' },
        regions: { europe: 'Europe', americas: 'Americas', asia: 'Asia' },
        footerNote: 'PrideFly is an information and comparison website. We do not sell insurance and we are not an insurer or an insurance intermediary. Cover, prices, exclusions and the excess are always set by the insurer in the policy documents: read them before you buy.',
        footerLegal: 'Legal notice', footerPrivacy: 'Privacy', rights: 'All rights reserved.',
        notFoundTitle: 'Page not found', notFoundText: 'This page does not exist or has moved. Try the destinations or the guides.'
    },
    home: {
        metaTitle: 'PrideFly — travel insurance comparison for LGBTQ+ travellers',
        description: 'Compare travel insurance with LGBTQ+ travellers in mind: destination guides, visas, cancellations, medical cover, couples and chosen family, and the excess explained clearly.',
        kicker: 'Travel insurance, made for how we travel',
        h1: 'Travel with pride. Travel covered.',
        lead: 'PrideFly helps LGBTQ+ travellers understand and compare travel insurance: which cover matters for each destination, what to check about partners and chosen family, and how much you would pay out of pocket in a claim. Clear information, no small print surprises.',
        ctaCompare: 'Comparator (coming soon)', ctaGuides: 'Read the guides',
        helpTitle: 'What PrideFly helps you with',
        help: [
            { t: 'Choose the right cover', d: 'Medical expenses, repatriation, cancellation, delays and baggage: what each one does and how much you may need for your destination.' },
            { t: 'Travel safely everywhere', d: 'Practical, respectful guidance for countries where being LGBTQ+ is legal and celebrated, and for those where it is not.' },
            { t: 'Couples and chosen family', d: 'Who counts as "family" or "partner" in a policy matters for cancellation and for travelling together. We show you where to look.' },
            { t: 'No hidden excess', d: 'We always tell you to check the excess (the amount you pay yourself in a claim) and explain how it works. It is never left out.' }
        ],
        destTitle: 'Popular LGBTQ+ destinations', destLead: 'Cities, capitals and islands loved by our community, with the insurance points that matter for each one.',
        guidesTitle: 'Guides before you go', guidesLead: 'Visas, cancellations, medication, documents and Pride trips, written for LGBTQ+ travellers.',
        compareTitle: 'The comparator is on its way',
        compareText: 'We are connecting insurance partners. Until then, PrideFly shows no prices and takes no payments or personal data. When it launches, you will see real offers with their cover, exclusions and excess side by side.',
        compareCta: 'See what you will be able to compare',
        excessTitle: 'Always check the excess',
        excessText: 'The excess (also called deductible) is the part of each claim you pay yourself. Two policies at the same price can leave you with very different bills. Every offer we show will display it.',
        trustTitle: 'How we work',
        trust: [
            'We are a comparison and information site. Insurance is sold by the insurer or its authorised distributor, never by PrideFly.',
            'We do not invent prices, reviews or ratings. Offers will come from insurers in real time.',
            'Our guides are written for LGBTQ+ travellers and reviewed regularly. Always confirm entry rules with official sources.'
        ]
    },
    destIndex: {
        metaTitle: 'LGBTQ+ friendly destinations and travel insurance tips | PrideFly',
        description: 'Lisbon, Madrid, Berlin, Amsterdam, New York, Mykonos, Rio, Bangkok and more: LGBTQ+ context, Pride dates, entry rules and travel insurance tips for each destination.',
        h1: 'LGBTQ+ friendly destinations',
        lead: 'Each destination guide covers the local LGBTQ+ context, the best time to go, entry rules and the travel insurance points worth checking before you book.',
        capitalsTitle: 'Capitals',
        cautionTitle: 'Travelling somewhere less welcoming?',
        cautionText: 'Some countries still criminalise same-sex relationships or restrict LGBTQ+ expression. Read our safety guide before you go.'
    },
    destPage: {
        lgbt: 'LGBTQ+ context', when: 'When to go and Pride', entry: 'Entry and documents', insurance: 'Travel insurance: what to check',
        excessTitle: 'Do not forget the excess',
        excessText: 'Before you choose a policy for this trip, check the excess on medical expenses, baggage and cancellation. It is the amount you pay yourself in each claim, and it can differ a lot between offers.',
        sources: 'Laws and entry rules change. Confirm them with your government’s travel advice and the destination’s official sources before you travel.',
        related: 'Useful guides for this trip', ctaTitle: 'Comparing for this trip?', ctaText: 'The PrideFly comparator is coming soon. Meanwhile, use our checklist to compare policies yourself.'
    },
    guidesIndex: {
        metaTitle: 'LGBTQ+ travel insurance guides | PrideFly',
        description: 'Practical guides for LGBTQ+ travellers: how to compare travel insurance, the excess, safety, visas, cancellations, medication, baggage, couples and Pride trips.',
        h1: 'Guides for LGBTQ+ travellers',
        lead: 'Everything worth knowing before you buy travel insurance and before you fly, in plain language.'
    },
    compare: {
        metaTitle: 'Compare travel insurance (coming soon) | PrideFly',
        description: 'The PrideFly travel insurance comparator is coming soon. See what you will be able to compare and how to compare policies yourself in the meantime.',
        h1: 'Compare travel insurance', lead: 'Soon you will be able to compare travel insurance offers for your trip, side by side.',
        badge: 'Coming soon',
        notice: 'This is a preview. The comparator is not connected to any insurer yet: it does not show prices, does not collect your data and does not take payments.',
        fields: { destination: 'Destination', departure: 'Departure', ret: 'Return', travellers: 'Travellers', ages: 'Ages', submit: 'See offers' },
        willTitle: 'What you will be able to compare',
        will: [
            'Medical expenses and repatriation limits',
            'The excess on each type of claim, always visible',
            'Cancellation and trip interruption: covered reasons and limits',
            'Delays, missed connections and baggage',
            'Who is covered: partners, chosen family and travel companions',
            'Main exclusions, in plain language'
        ],
        meanwhileTitle: 'In the meantime',
        meanwhile: 'Read our step-by-step guide to comparing travel insurance and our explanation of the excess. They work with any insurer.'
    },
    about: {
        title: 'About PrideFly', metaTitle: 'About PrideFly', description: 'Who is behind PrideFly and how the site works.',
        blocks: [
            { h: 'Why PrideFly exists', p: ['LGBTQ+ travellers ask questions that generic insurance sites rarely answer: will my partner be covered if we are not married? What happens if I need help in a country where my relationship is not recognised? Can I travel with my medication? PrideFly brings those answers together and helps you compare travel insurance with them in mind.'] },
            { h: 'What we are, and what we are not', p: ['PrideFly is an information and comparison website. We do not sell insurance, we are not an insurer and we are not an insurance intermediary. When the comparator launches, any policy will be bought from the insurer or its authorised distributor, under their terms.', 'We may receive a commission from partners when you buy through PrideFly. That never changes the price you pay, and it will be stated clearly next to the offers.'] },
            { h: 'Who runs it', p: ['PrideFly is run by Ownizo, Unipessoal Lda., a Portuguese company that also runs other travel insurance information sites. See the legal notice for details.'] },
            { h: 'Our editorial rules', list: ['Original guides written for LGBTQ+ travellers, without stereotypes.', 'No invented prices, reviews, ratings or statistics.', 'The excess is always mentioned, never hidden.', 'Entry rules and laws are summarised with care, and we always point to official sources.'] }
        ]
    },
    legal: {
        title: 'Legal notice', metaTitle: 'Legal notice | PrideFly', description: 'Legal notice for pridefly.com.',
        blocks: [
            { h: 'Site operator', p: ['The website pridefly.com is run by Ownizo, Unipessoal Lda., Av. do Atlântico 16, Esc. 5.07, 1990-019 Lisboa, Portugal. Tax number (NIPC): 517169029.'] },
            { h: 'Activity', p: ['PrideFly is an information and comparison website about travel insurance. Ownizo, Unipessoal Lda. does not sell insurance, is not an insurer and is not registered as an insurance intermediary. Insurance products shown on the site will be sold by the respective insurers or their authorised distributors, under their own terms and conditions.'] },
            { h: 'Information on this site', p: ['Guides are for general information only and are not legal, medical or insurance advice. Laws, entry rules and policy terms change: always check official sources and the policy documents before travelling or buying.'] },
            { h: 'Intellectual property', p: ['Texts, brand, logo and design of PrideFly belong to Ownizo, Unipessoal Lda. Other brands mentioned belong to their owners.'] }
        ]
    },
    privacy: {
        title: 'Privacy', metaTitle: 'Privacy | PrideFly', description: 'How pridefly.com handles personal data.',
        blocks: [
            { h: 'Controller', p: ['Ownizo, Unipessoal Lda., Av. do Atlântico 16, Esc. 5.07, 1990-019 Lisboa, Portugal.'] },
            { h: 'What we collect today', p: ['This version of PrideFly does not have forms, accounts or analytics, and does not set advertising cookies. The comparator is not active and collects no data.'] },
            { h: 'When the comparator launches', p: ['This policy will be updated before any data is collected, explaining what is collected, why, with whom it is shared (for example the insurer that provides a quote) and your rights under the GDPR.'] }
        ]
    },
    destinations: {
        lisbon: {
            name: 'Lisbon', country: 'Portugal', metaTitle: 'Lisbon LGBTQ+ travel guide and travel insurance tips | PrideFly',
            summary: 'A relaxed, welcoming capital with Pride in June and a lively scene in Príncipe Real and Bairro Alto.',
            intro: 'Lisbon combines hills, river light and an easy-going social life. The LGBTQ+ scene concentrates around Príncipe Real and Bairro Alto, with bars that stay busy late, while beaches on the Cascais line and the Costa da Caparica are a short trip away.',
            lgbt: 'Portugal legalised same-sex marriage in 2010 and adoption by same-sex couples in 2016, and it has strong anti-discrimination protections. Lisbon is generally very welcoming, and public displays of affection are common in central areas.',
            when: 'June is the busiest month: the Pride march and the Arraial Lisboa Pride street party coincide with the city’s popular saints’ festivities. Spring and early autumn are mild and less crowded.',
            entry: 'Portugal is in the Schengen area. EU citizens travel with an ID card; many other nationalities enter visa-free for short stays but will need to register under the EU’s new entry systems. Visa applicants must show travel medical insurance.',
            insurance: [
                'EU travellers should carry the European Health Insurance Card (EHIC): it gives access to public healthcare, but does not cover repatriation or private clinics.',
                'June is peak season: check cancellation cover if you book flights and stays early for Pride.',
                'Pickpocketing is common on trams and in viewpoints: check the baggage and personal items limits and the excess per item.',
                'Cobbled, steep streets cause many falls: make sure medical expenses include emergency treatment and follow-up.'
            ]
        },
        madrid: {
            name: 'Madrid', country: 'Spain', metaTitle: 'Madrid LGBTQ+ travel guide and Pride (MADO) insurance tips | PrideFly',
            summary: 'Home of MADO, one of Europe’s biggest Pride celebrations, centred on the Chueca neighbourhood.',
            intro: 'Madrid is a capital that lives outdoors and late. Chueca has been the heart of LGBTQ+ Madrid for decades, with cafés, shops and terraces, and the city combines world-class museums with an energetic nightlife.',
            lgbt: 'Spain legalised same-sex marriage in 2005, one of the first countries in the world to do so. Madrid hosted WorldPride in 2017 and is considered very welcoming.',
            when: 'Madrid Pride (MADO) takes place in late June and early July, with a large parade on the Saturday. Summers are very hot; spring and autumn are more comfortable for sightseeing.',
            entry: 'Spain is in the Schengen area. Non-EU visitors may be asked at the border for proof of accommodation, return travel and sufficient funds. Visa applicants must show travel medical insurance.',
            insurance: [
                'During MADO, flights and hotels sell out: check what the policy pays if you have to cancel for a covered reason, and the excess on cancellation.',
                'Heat stroke and dehydration are real risks in July: medical expenses should include emergency care.',
                'Crowded events attract pickpockets: check whether phones and cash are covered and the per-item limit.',
                'If you are not an EU resident, Spanish private healthcare can be expensive: choose a medical limit that matches.'
            ]
        },
        barcelona: {
            name: 'Barcelona', country: 'Spain', metaTitle: 'Barcelona LGBTQ+ travel guide and insurance tips | PrideFly',
            summary: 'Beach, architecture and the "Gaixample" neighbourhood, with Pride in summer and major LGBTQ+ festivals.',
            intro: 'Barcelona mixes Gaudí, Mediterranean beaches and a lively LGBTQ+ area in the Eixample, often nicknamed the "Gaixample". The city is also a good base for Sitges, about 40 minutes away by train.',
            lgbt: 'Spain has full marriage equality since 2005 and Catalonia has its own anti-discrimination law protecting LGBTQ+ people. Barcelona is generally very welcoming.',
            when: 'Barcelona Pride usually takes place between late June and July, and the city hosts large LGBTQ+ festivals in summer. August is very busy and hot; May, June and September are more balanced.',
            entry: 'Barcelona is in the Schengen area: the same rules as the rest of Spain apply. Keep your passport or ID safe, as replacements take time.',
            insurance: [
                'Barcelona has a high rate of pickpocketing: check baggage cover, the limit for valuables and whether theft must be reported to the police within a deadline.',
                'Losing a passport means rebooking: check whether the policy covers extra costs to get an emergency document.',
                'Festival tickets are not usually covered by standard cancellation: read the list of covered costs.',
                'Water sports may need an extra option: check the list of excluded activities.'
            ]
        },
        sitges: {
            name: 'Sitges', country: 'Spain', metaTitle: 'Sitges LGBTQ+ travel guide, Carnival and Pride insurance tips | PrideFly',
            summary: 'A small seaside town with a long LGBTQ+ history, famous for its Carnival and Pride.',
            intro: 'Sitges is a whitewashed town on the coast south of Barcelona with beaches, a promenade and a compact old centre. It has welcomed LGBTQ+ visitors for decades and is easy to combine with a city break in Barcelona.',
            lgbt: 'Spain’s marriage equality and anti-discrimination laws apply. Sitges is one of the most openly LGBTQ+ friendly places on the Mediterranean.',
            when: 'Carnival (February or March, depending on the year) and Sitges Pride (usually in June) are the busiest moments. Summer is beach season; winter is quiet.',
            entry: 'Schengen rules apply. Most visitors fly into Barcelona and take the train or a transfer.',
            insurance: [
                'Small-town hotels often have strict cancellation terms: compare the cancellation limit with what you would lose.',
                'Beach theft is common: check whether items left unattended are excluded.',
                'If you rent a scooter or bike, check whether accidents are covered and whether a licence is required.',
                'For Carnival, a delayed flight could make you miss the main nights: check delay and missed departure cover.'
            ]
        },
        berlin: {
            name: 'Berlin', country: 'Germany', metaTitle: 'Berlin LGBTQ+ travel guide and CSD insurance tips | PrideFly',
            summary: 'A capital with a deep queer history, Schöneberg and a famous July Christopher Street Day.',
            intro: 'Berlin has one of the richest LGBTQ+ histories in Europe, from the 1920s to today. Schöneberg, around Nollendorfplatz, is the traditional LGBTQ+ area, and Kreuzberg and Neukölln add a younger, alternative scene. Museums and memorials tell the story of the community.',
            lgbt: 'Germany introduced same-sex marriage in 2017 and has broad anti-discrimination protections. Berlin is considered one of the most open cities in the world.',
            when: 'Berlin’s Christopher Street Day (CSD) parade is usually held in July, preceded by the Lesbian and Gay City Festival in Schöneberg. Winters are cold and dark but rich in culture.',
            entry: 'Germany is in the Schengen area. Visa applicants must show travel medical insurance valid for the whole Schengen area.',
            insurance: [
                'Without the EHIC, a doctor’s visit or hospital stay is paid privately: choose a medical expenses limit accordingly.',
                'Night travel and late events: check whether the policy has exclusions related to alcohol or drugs, and read them carefully.',
                'In winter, snow and ice can disrupt flights: check delay and missed connection cover.',
                'Bike rental is popular: check personal liability cover in case you injure someone or damage property.'
            ]
        },
        paris: {
            name: 'Paris', country: 'France', metaTitle: 'Paris LGBTQ+ travel guide and travel insurance tips | PrideFly',
            summary: 'Le Marais, museums and the Marche des Fiertés at the end of June.',
            intro: 'Paris offers a historic LGBTQ+ neighbourhood in Le Marais, with bars, bookshops and cafés, alongside the museums and walks that make it one of the world’s most visited cities.',
            lgbt: 'France legalised same-sex marriage and adoption in 2013. Paris is generally welcoming, and Le Marais is a visible and established LGBTQ+ area.',
            when: 'The Paris Pride march (Marche des Fiertés) usually takes place on a Saturday at the end of June. Spring and September are pleasant; summer is busy.',
            entry: 'France is in the Schengen area. Visa applicants must show travel medical insurance with at least €30,000 of cover.',
            insurance: [
                'Strikes can disrupt flights and trains in France: check whether the policy covers delays or cancellations caused by strikes and how it defines them.',
                'Pickpocketing is common in the metro and around monuments: check baggage limits and the excess.',
                'EU travellers can use the EHIC, but in France you often pay first and claim back part of the cost: travel insurance can cover the rest.',
                'For an expensive city break, compare the cancellation limit with the total you prepay.'
            ]
        },
        amsterdam: {
            name: 'Amsterdam', country: 'Netherlands', metaTitle: 'Amsterdam LGBTQ+ travel guide and Pride insurance tips | PrideFly',
            summary: 'The first country with same-sex marriage, the Homomonument and the Canal Parade in August.',
            intro: 'Amsterdam is compact, walkable and deeply connected to LGBTQ+ history. The Homomonument near the Westerkerk remembers those persecuted for their sexuality, and the city has LGBTQ+ venues spread across the centre.',
            lgbt: 'The Netherlands became the first country in the world to open civil marriage to same-sex couples, in 2001. Amsterdam is known for its openness.',
            when: 'Pride Amsterdam takes place in late July and early August, with the famous Canal Parade on the water. Spring brings the tulip season; winters are mild but wet.',
            entry: 'The Netherlands is in the Schengen area. Amsterdam Schiphol is a major hub, so many trips include connections.',
            insurance: [
                'Cycling is everywhere: check personal accident and liability cover, and whether you must wear a helmet to be covered.',
                'Accommodation during Pride is expensive and often non-refundable: compare the cancellation limit with your costs.',
                'Connections at Schiphol: check missed connection cover if you travel on separate tickets.',
                'Bike and phone theft are common: check the excess and whether items must be locked.'
            ]
        },
        london: {
            name: 'London', country: 'United Kingdom', metaTitle: 'London LGBTQ+ travel guide, ETA and insurance tips | PrideFly',
            summary: 'Soho, a huge cultural offer and Pride in London in summer. Most visitors now need an ETA.',
            intro: 'London has an enormous LGBTQ+ scene, with Soho as its historic centre and Vauxhall, Dalston and other areas each with their own character. Theatre, museums and parks make it easy to fill a long weekend.',
            lgbt: 'Same-sex marriage has been legal in England and Wales since 2014 and the UK has strong equality laws. London is generally very welcoming.',
            when: 'Pride in London is usually held in late June or early July. UK Black Pride and other community events take place over the summer.',
            entry: 'The UK is not in the EU or Schengen. Most visitors who do not need a visa, including EU citizens, now need an Electronic Travel Authorisation (ETA) before travelling. EU citizens need a passport (ID cards are generally not accepted).',
            insurance: [
                'The EHIC is accepted for medically necessary state healthcare in the UK, but it does not cover repatriation or private treatment.',
                'Without an ETA you can be refused boarding, and policies do not usually cover missing documents: apply in advance.',
                'Train strikes and weather can disrupt plans: check delay and missed departure cover.',
                'London is expensive: if you prepay hotels and shows, compare the cancellation limit with the total.'
            ]
        },
        'new-york': {
            name: 'New York', country: 'United States', metaTitle: 'New York LGBTQ+ travel guide and US travel insurance tips | PrideFly',
            summary: 'Stonewall, the NYC Pride March in June and some of the most expensive healthcare in the world.',
            intro: 'New York is where the modern LGBTQ+ rights movement is often said to have begun, at the Stonewall Inn in 1969, now part of the Stonewall National Monument. Greenwich Village, Chelsea and Hell’s Kitchen all have strong LGBTQ+ communities.',
            lgbt: 'Same-sex marriage has been legal nationwide in the United States since 2015, and New York State has strong protections. Rules on some topics differ between US states, so keep that in mind if you travel further.',
            when: 'The NYC Pride March takes place on the last Sunday of June, closing a month of events. Autumn is a popular time to visit; winters can be very cold.',
            entry: 'Citizens of Visa Waiver Program countries need an approved ESTA before travelling; others need a visa. Make sure the name and details match your passport exactly.',
            insurance: [
                'Healthcare in the US is extremely expensive: choose a high medical expenses limit, and check that repatriation is included.',
                'Some policies require you to call the assistance line before going to hospital: save the number before you fly.',
                'Winter storms can cancel flights: check delay and missed connection cover.',
                'If you rent a car, check whether the policy covers the rental excess or whether you need separate cover.'
            ]
        },
        miami: {
            name: 'Miami', country: 'United States', metaTitle: 'Miami LGBTQ+ travel guide and hurricane season insurance tips | PrideFly',
            summary: 'Miami Beach, Art Deco and spring Pride, with hurricane season from June to November.',
            intro: 'Miami Beach combines Art Deco architecture, long beaches and a lively LGBTQ+ presence, especially around South Beach. Wilton Manors, near Fort Lauderdale, is another well-known LGBTQ+ community nearby.',
            lgbt: 'Marriage equality applies across the US. Florida has passed several laws in recent years affecting LGBTQ+ people, particularly trans people, while Miami Beach itself remains a welcoming destination. Check current guidance before you go.',
            when: 'Miami Beach Pride is usually held in spring. Winter and spring are the most popular seasons; the Atlantic hurricane season runs from June to November.',
            entry: 'The same US entry rules apply: ESTA for Visa Waiver Program citizens, a visa for others.',
            insurance: [
                'Book during hurricane season? Check whether the policy covers cancellation or interruption due to a named storm, and when cover must be bought for it to apply.',
                'US medical costs are very high: choose a high medical limit.',
                'Sun, heat and water activities: check exclusions for some water sports.',
                'Beach theft: check whether items left unattended are excluded.'
            ]
        },
        'gran-canaria': {
            name: 'Gran Canaria', country: 'Spain (Canary Islands)', metaTitle: 'Gran Canaria LGBTQ+ travel guide, Maspalomas Pride insurance tips | PrideFly',
            summary: 'Winter sun in Maspalomas and Playa del Inglés, with Maspalomas Pride in May.',
            intro: 'Gran Canaria offers sunshine all year, dunes and beaches. Playa del Inglés and Maspalomas, in the south of the island, are among Europe’s best-known LGBTQ+ holiday areas, with many bars and venues around the Yumbo Centre.',
            lgbt: 'Spain’s marriage equality and anti-discrimination laws apply. The south of the island is very welcoming.',
            when: 'Maspalomas Pride usually takes place in May, and the Winter Pride in November. Winter is high season for northern Europeans escaping the cold.',
            entry: 'The Canary Islands are part of Spain and of the Schengen area, although they have special customs rules.',
            insurance: [
                'EU travellers can use the EHIC in the public health system, but many private clinics in resort areas do not accept it: medical cover avoids paying upfront.',
                'Long flights from northern Europe: check delay and missed departure cover.',
                'Sun and heat: medical expenses should include emergency care.',
                'If you hire a car or scooter, check accident and liability cover.'
            ]
        },
        mykonos: {
            name: 'Mykonos', country: 'Greece', metaTitle: 'Mykonos LGBTQ+ travel guide and island travel insurance tips | PrideFly',
            summary: 'A Greek island famous for its beaches and nightlife. Serious medical cases are often transferred to the mainland.',
            intro: 'Mykonos, in the Cyclades, combines whitewashed alleys, windmills and beaches with an international nightlife. It has welcomed LGBTQ+ travellers for decades, and the season is concentrated in summer.',
            lgbt: 'Greece legalised same-sex marriage in 2024. Mykonos is one of the most LGBTQ+ friendly places in Greece.',
            when: 'The season runs from May to October, peaking in July and August. Outside the season many venues close.',
            entry: 'Greece is in the Schengen area. Most visitors arrive via Athens, by plane or ferry.',
            insurance: [
                'Island health facilities are limited: serious cases may require transfer to Athens. Make sure medical transport and repatriation are included with a high limit.',
                'Ferries can be cancelled due to wind (the meltemi): check delay and missed connection cover.',
                'Quad and scooter accidents are common: check whether they are covered and whether a licence and helmet are required.',
                'Peak season prices are high: compare the cancellation limit with what you prepay.'
            ]
        },
        rio: {
            name: 'Rio de Janeiro', country: 'Brazil', metaTitle: 'Rio de Janeiro LGBTQ+ travel guide and insurance tips | PrideFly',
            summary: 'Ipanema, Carnival and a large LGBTQ+ community, with safety precautions worth taking seriously.',
            intro: 'Rio de Janeiro is one of the most beautiful cities in the world, with beaches, mountains and a famous Carnival. The area around Rua Farme de Amoedo in Ipanema is a well-known LGBTQ+ meeting point.',
            lgbt: 'Same-sex marriage has been possible in Brazil since 2013, and discrimination against LGBTQ+ people is treated as a crime. At the same time, rights organisations report high levels of violence against LGBTQ+ people, especially trans people, so stay alert.',
            when: 'Carnival takes place in February or March, depending on the year, and is the most famous and busiest time. The Rio Pride parade in Copacabana changes date from year to year: check with the organisers.',
            entry: 'EU citizens can visit Brazil without a visa for short stays. Since April 2025, citizens of the United States, Canada and Australia need an e-visa. Check the rules for your nationality.',
            insurance: [
                'Good private hospitals are expensive for visitors: choose a solid medical expenses limit.',
                'Phone and bag theft is common in crowds and on beaches: check the limits for electronics and whether a police report is required.',
                'During Carnival, flights and accommodation are prepaid and expensive: check cancellation limits.',
                'Check whether the assistance line has Portuguese- and English-speaking staff available 24 hours a day.'
            ]
        },
        'sao-paulo': {
            name: 'São Paulo', country: 'Brazil', metaTitle: 'São Paulo LGBTQ+ travel guide and Pride Parade insurance tips | PrideFly',
            summary: 'Home to one of the largest Pride parades in the world, on Avenida Paulista.',
            intro: 'São Paulo is Brazil’s largest city, with restaurants, museums and a nightlife that goes on all week. The area around Rua Frei Caneca and Avenida Paulista is the heart of LGBTQ+ São Paulo.',
            lgbt: 'Brazil’s marriage and anti-discrimination protections apply. As in Rio, rights organisations report high levels of violence against LGBTQ+ people, so take normal precautions, especially at night.',
            when: 'The São Paulo LGBT+ Pride Parade usually takes place in June on Avenida Paulista and is one of the largest in the world. The city is good to visit all year.',
            entry: 'Same rules as for the rest of Brazil: no visa for EU citizens on short stays; e-visa for US, Canadian and Australian citizens since April 2025.',
            insurance: [
                'At very large events, losing documents or phones is common: check baggage limits and emergency document cover.',
                'Private hospitals in São Paulo are good but expensive: choose an appropriate medical limit.',
                'Heavy summer rain can cause flooding and delays: check delay cover.',
                'For trips combining several Brazilian cities, check that domestic flights are covered.'
            ]
        },
        bangkok: {
            name: 'Bangkok', country: 'Thailand', metaTitle: 'Bangkok LGBTQ+ travel guide, Thailand entry and insurance tips | PrideFly',
            summary: 'Thailand’s marriage equality law took effect in 2025. Bangkok Pride takes place in June.',
            intro: 'Bangkok combines temples, markets, street food and a big LGBTQ+ nightlife, especially around Silom. It is also a gateway to the Thai islands and to the rest of Southeast Asia.',
            lgbt: 'Thailand’s marriage equality law took effect in January 2025, the first in Southeast Asia. The country is known for its visible LGBTQ+ community, although social attitudes outside the big cities can be more conservative.',
            when: 'Bangkok Pride takes place in June. November to February is the cooler, drier season; April is the hottest month and is when Songkran (Thai New Year) is celebrated.',
            entry: 'Many nationalities, including EU citizens, can enter Thailand without a visa for a limited stay, but the allowed length has changed recently. All foreign visitors must complete the Thailand Digital Arrival Card (TDAC) online before arrival.',
            insurance: [
                'Private hospitals in Bangkok are excellent but expensive: medical cover is essential.',
                'Scooter accidents are a leading cause of claims in Thailand: check whether motorbikes are covered and whether you need a valid licence and a helmet.',
                'Long-haul flights with connections: check missed connection cover.',
                'If you are going to the islands, check cover for water sports and medical evacuation.'
            ]
        }
    },
    guides: {
        compare: {
            title: 'How to compare travel insurance, step by step',
            metaTitle: 'How to compare travel insurance (LGBTQ+ checklist) | PrideFly',
            description: 'A practical checklist to compare travel insurance: medical limits, repatriation, cancellation, the excess, exclusions and who counts as a partner or family.',
            intro: 'Comparing travel insurance only by price is the most common mistake. Two policies can cost the same and leave you with very different bills when something goes wrong. Use this checklist with any insurer.',
            blocks: [
                { h: '1. Start with the trip, not the price', p: ['Write down where you are going, for how long, who travels with you and how much you prepay (flights, accommodation, events). These four answers decide which cover matters most.'] },
                { h: '2. Medical expenses and repatriation', p: ['This is the most important cover. Check the limit for medical expenses abroad and that medical repatriation or transport is included. For the United States, Canada or long-haul destinations, choose high limits. For Schengen visa applications, the policy must cover at least €30,000.'] },
                { h: '3. The excess on each cover', p: ['The excess is what you pay yourself in each claim. It can be different for medical expenses, baggage and cancellation. Compare it as carefully as the price: a cheaper policy with a high excess may cost you more. See [our excess guide](guide:excess).'] },
                { h: '4. Cancellation: covered reasons and limits', p: ['Cancellation pays only for the reasons listed in the policy (for example a serious illness). Check the list, the maximum amount and whether it covers the illness of a partner or relative, and how the policy defines them. More in [cancellations and delays](guide:cancellation).'] },
                { h: '5. Who is covered', p: ['If you travel as a couple or with friends, check how the policy defines "partner", "family" and "travel companion". Some require you to be married or to live at the same address. See [couples and chosen family](guide:couples).'] },
                { h: '6. Exclusions', list: ['Pre-existing medical conditions and whether they must be declared.', 'Sports and activities (scooters, diving, skiing).', 'Alcohol- or drug-related incidents.', 'Travel to countries with official advice against travel.', 'Valuables left unattended.'] },
                { h: '7. Assistance and claims', p: ['Check that there is a 24-hour assistance line, in which languages, and how claims are made. Keep receipts and reports: almost all claims need them.'] },
                { h: 'Quick checklist', list: ['Medical limit suited to the destination', 'Repatriation included', 'Excess known for each cover', 'Cancellation reasons and limit', 'Definition of partner and family', 'Main exclusions read', '24-hour assistance number saved'] }
            ]
        },
        excess: {
            title: 'The excess explained: what you pay yourself',
            metaTitle: 'Travel insurance excess explained | PrideFly',
            description: 'What the excess (deductible) is in travel insurance, how it works for medical expenses, baggage and cancellation, and why you should always check it before buying.',
            intro: 'The excess, also called deductible, is the part of a claim you pay yourself before the insurer pays the rest. It is one of the most important numbers in a policy, and one of the easiest to miss. At PrideFly we will always show it.',
            blocks: [
                { h: 'How it works', p: ['If your policy has a €100 excess on baggage and you claim €400 for a stolen bag, the insurer pays €300 and you pay €100. These numbers are only an example: each policy sets its own.'] },
                { h: 'It can change from cover to cover', p: ['The same policy can have no excess on medical expenses, a fixed excess on baggage and a percentage on cancellation. Read the table of benefits line by line.'] },
                { h: 'Per claim, per person or per trip', p: ['Check whether the excess applies per claim, per person or per trip. For a couple claiming for two bags, a per-person excess may be paid twice.'] },
                { h: 'Lower price, higher excess', p: ['Cheaper policies often have a higher excess. Some insurers let you pay more to reduce or remove it. Compare the total cost: price plus the excess you could realistically pay.'] },
                { h: 'Our rule', p: ['When the PrideFly comparator launches, every offer will show its excess clearly. We will never leave it out, even when the information comes from the insurer in another language.'] }
            ]
        },
        safety: {
            title: 'Travelling safely to countries where being LGBTQ+ is criminalised',
            metaTitle: 'LGBTQ+ travel safety in high-risk countries | PrideFly',
            description: 'Factual, practical guidance for LGBTQ+ travellers visiting countries that criminalise same-sex relationships or restrict LGBTQ+ expression, and what to check in your travel insurance.',
            intro: 'Many LGBTQ+ travellers visit, work in or pass through countries where same-sex relationships are illegal or where LGBTQ+ expression is restricted. This guide is not about telling you where not to go. It is about helping you decide with good information and travel more safely.',
            blocks: [
                { h: 'Know the law where you are going', p: ['Dozens of countries still criminalise consensual same-sex relationships, according to ILGA World’s database. They include popular holiday or transit destinations such as the United Arab Emirates, Qatar, Morocco, Malaysia, the Maldives and Jamaica. In a few countries, such as Iran, Saudi Arabia and Uganda, the law provides for the death penalty in certain cases.', 'In other places the law targets expression rather than relationships: Russia, for example, has designated the "international LGBT movement" as extremist, and Hungary has restricted Pride gatherings. Trans and non-binary people can face specific risks with documents and checks.'] },
                { h: 'Read official travel advice', p: ['Government travel advice usually has a section for LGBTQ+ travellers. Read the advice from your own country and, if useful, from others: for example the UK Foreign Office, the French Ministry for Europe and Foreign Affairs, the German Federal Foreign Office or the Portuguese Portal das Comunidades. Register your trip with your country’s traveller registration service where there is one.'] },
                { h: 'Practical precautions', list: ['Be careful with dating apps: in some countries police and criminals have used them for entrapment.', 'Think about what is on your phone and social media if devices may be checked at the border.', 'Book accommodation that accepts couples; with twin beds you avoid questions at check-in.', 'Keep the number of your embassy or consulate and of your insurer’s assistance line with you.', 'Share your itinerary with someone you trust.'] },
                { h: 'Travel insurance in these destinations', p: ['Check whether the policy remains valid if your government advises against all or non-essential travel to the destination: many policies exclude those regions. Check also how the assistance service handles emergencies discreetly and in which languages.', 'Read how the policy treats incidents arising from illegal acts. Ask the insurer directly if the wording is unclear: you have the right to a clear answer before buying.'] },
                { h: 'If something goes wrong', p: ['Contact your embassy or consulate as soon as possible, and then your insurer’s assistance line. Keep copies of every document and report.'] }
            ]
        },
        visas: {
            title: 'Visas and entry rules: what travel insurance has to do with it',
            metaTitle: 'Visas, ETIAS, ESTA, UK ETA and travel insurance | PrideFly',
            description: 'Schengen visa insurance requirements, the EU entry systems (EES and ETIAS), US ESTA, UK ETA and other travel authorisations explained for LGBTQ+ travellers.',
            intro: 'More and more countries ask for an online authorisation before you travel, and some require proof of travel insurance. Get these right well before departure: a missing document is rarely covered by insurance.',
            blocks: [
                { h: 'Schengen visa: insurance is mandatory', p: ['If you need a Schengen visa, you must show travel medical insurance valid in all Schengen countries, with at least €30,000 of cover for medical emergencies and repatriation, for the whole stay. Ask the insurer for a certificate that names these points.'] },
                { h: 'EES and ETIAS', p: ['The EU Entry/Exit System (EES) registers non-EU visitors at the border with fingerprints and a photo. ETIAS, a travel authorisation for visa-exempt visitors, is scheduled to start in the last quarter of 2026, with a transition period. Check the current status on the EU’s official site, travel-europe.europa.eu, and avoid unofficial sites that charge extra fees.'] },
                { h: 'United States: ESTA or visa', p: ['Citizens of Visa Waiver Program countries need an approved ESTA; others need a visa. Apply on the official government site and check that every detail matches your passport.'] },
                { h: 'United Kingdom: ETA', p: ['Most visitors who do not need a visa, including EU citizens, need an Electronic Travel Authorisation before travelling to the UK. EU citizens must travel with a passport.'] },
                { h: 'Other destinations', p: ['Canada (eTA), Australia (ETA or eVisitor), Brazil (e-visa for some nationalities since 2025) and Thailand (digital arrival card) all have their own rules. Some countries require proof of insurance or of funds at the border.'] },
                { h: 'Names, gender markers and documents', p: ['The name on your ticket, authorisation and insurance must match your passport exactly. If you have changed your name or gender marker, travel with the updated passport and make sure every booking uses it. Some countries may not recognise an "X" gender marker: check before you go.'] },
                { h: 'HIV and entry rules', p: ['A small number of countries still have HIV-related entry or residence restrictions, usually for long stays. If this concerns you, check official sources or organisations that track these rules before applying for a visa.'] }
            ]
        },
        cancellation: {
            title: 'Trip cancellation, delays and missed connections',
            metaTitle: 'Trip cancellation and flight delay cover explained | PrideFly',
            description: 'What trip cancellation insurance covers, the difference between insurance and EU passenger rights, and what to check for Pride trips and events.',
            intro: 'Cancellation cover reimburses prepaid costs you lose if you cannot travel for a reason listed in the policy. Delay cover helps with extra costs when your journey is disrupted. Neither covers everything, so it is worth knowing where the limits are.',
            blocks: [
                { h: 'What cancellation usually covers', p: ['Policies list the reasons that are covered, such as serious illness, accident or death of the insured person or a close relative, or certain serious events at home. Changing your mind is not one of them. Read the list and how "close relative" is defined.'] },
                { h: 'Buy early', p: ['Cancellation cover usually starts when you buy the policy. If you book a Pride trip months ahead, buying insurance at the same time protects you for longer. Some insurers set a deadline after booking.'] },
                { h: 'If an event is cancelled', p: ['If a festival or Pride event is cancelled or moved, that is often not, by itself, a covered reason to cancel your trip. Check the ticket conditions and the list of covered reasons.'] },
                { h: 'Flight delays: insurance and your rights', p: ['Under EU rules (Regulation 261/2004), passengers on flights departing from the EU, or arriving in it on an EU airline, may be entitled to assistance and compensation of €250 to €600 for long delays or cancellations, unless there are extraordinary circumstances. That is claimed from the airline. Travel insurance can add cover for extra costs, such as a hotel night or a missed connection, according to the policy. The EU is discussing changes to these rules, so check the current version.'] },
                { h: 'Missed connections', p: ['If you travel on separate tickets, airlines are not responsible for a missed connection. Some policies cover it, with conditions on minimum connection time.'] },
                { h: 'Checklist', list: ['Covered reasons and definition of relatives', 'Maximum amount per person', 'Excess on cancellation', 'Delay: from how many hours, and how much', 'Missed connection on separate tickets'] }
            ]
        },
        medical: {
            title: 'Medical cover and travelling with medication',
            metaTitle: 'Travel medical cover and travelling with medication, including HIV medication | PrideFly',
            description: 'How travel medical cover works, pre-existing conditions, and practical planning for travelling with medication, including HIV treatment and PrEP. No medical advice.',
            intro: 'Medical expenses and repatriation are the heart of travel insurance. If you take regular medication, including HIV treatment or PrEP, a little planning avoids problems at the border and abroad. This guide is about travel planning, not medical advice: talk to your doctor about your health.',
            blocks: [
                { h: 'Medical expenses and repatriation', p: ['Check the medical expenses limit, whether medical transport and repatriation are included, and whether you must call the assistance line before treatment. In the US and other expensive destinations, high limits matter.'] },
                { h: 'EHIC and travel insurance', p: ['EU travellers should carry the European Health Insurance Card in Europe. It gives access to public healthcare on the same terms as locals, but it does not cover repatriation, private clinics or trip costs. Travel insurance complements it.'] },
                { h: 'Pre-existing conditions', p: ['Many policies ask you to declare pre-existing medical conditions, and some exclude or limit them. Answer the questions honestly: an undeclared condition can lead to a refused claim. Medical information you declare is sensitive data, protected by law.'] },
                { h: 'Travelling with medication', list: ['Take enough medication for the whole trip plus a few extra days.', 'Keep it in your hand luggage, in its original packaging.', 'Carry a prescription or a doctor’s letter, ideally in English, with the generic name of each medicine.', 'Check the destination’s rules: some countries limit quantities or ban certain substances.', 'If your medication needs to stay cool, plan for the journey.'] },
                { h: 'HIV treatment and PrEP', p: ['People living with HIV can travel to most countries without restrictions, but a few still have HIV-related entry or residence rules, usually for long stays. For short trips, the main points are planning enough medication, carrying documents and knowing how to get help if you lose it. Check how your policy treats existing conditions, and ask the insurer if anything is unclear.'] },
                { h: 'Sexual health while travelling', p: ['Know where to find a clinic or pharmacy at your destination, and save the number of your insurer’s assistance line, which can usually direct you to medical services.'] }
            ]
        },
        baggage: {
            title: 'Baggage cover: lost, delayed and stolen luggage',
            metaTitle: 'Travel insurance baggage cover explained | PrideFly',
            description: 'What baggage cover pays for lost, delayed or stolen luggage, per-item limits, the excess and what to do at the airport.',
            intro: 'Baggage cover helps when your luggage is lost, damaged, delayed or stolen. Limits are often lower than people expect, so check them before trusting a policy with expensive outfits or electronics.',
            blocks: [
                { h: 'Delayed baggage', p: ['If your bag arrives late, some policies pay for essential purchases after a minimum delay. Keep the receipts and the airline’s report (PIR) issued at the airport.'] },
                { h: 'Lost or damaged baggage', p: ['The airline is responsible first, under international rules. Travel insurance can cover the rest, up to its limit and after the excess. Report the problem at the airport before leaving the baggage hall.'] },
                { h: 'Theft', p: ['For theft, insurers usually require a police report within a set time. Items left unattended, for example on the beach or in a car, are often excluded.'] },
                { h: 'Per-item limits and valuables', p: ['Most policies have a limit per item and a lower limit for valuables such as phones, cameras and jewellery. For festival outfits or expensive equipment, check whether separate cover is better.'] },
                { h: 'Checklist', list: ['Total baggage limit', 'Per-item and valuables limits', 'Excess on baggage', 'Delay: after how many hours', 'Police report deadline for theft'] }
            ]
        },
        couples: {
            title: 'Couples, chosen family and documents',
            metaTitle: 'Travel insurance for LGBTQ+ couples and chosen family | PrideFly',
            description: 'How travel insurance defines partners, family and travel companions, couple and family policies, and travelling with documents that match your name and gender.',
            intro: 'Many LGBTQ+ people travel with a partner they are not married to, or with chosen family: the friends who are family. Insurance policies have their own definitions, and they matter when you need to cancel or claim.',
            blocks: [
                { h: 'Who is a "partner" for the insurer?', p: ['Some policies cover a spouse only; others include a civil partner or a partner living at the same address, sometimes for a minimum time. If you are not married, check the definition before buying a couple policy.'] },
                { h: 'Cancellation because of someone you love', p: ['Cancellation usually covers serious illness or death of a "close relative". This often means spouses, parents, children and siblings. Chosen family may not count. If someone important to you is not covered by the definition, consider insuring them as a travel companion or ask the insurer.'] },
                { h: 'Couple, group and family policies', p: ['Couple and family policies can be cheaper than separate policies. Check whether a "family" policy requires legal ties or a shared address, and whether each person has the full limits or a shared limit.'] },
                { h: 'Names and gender markers', p: ['Your name and details must match your passport on tickets, authorisations and the policy. If your passport has not yet been updated after a name or gender change, book with the name in the passport you will travel with. Keep supporting documents if useful.'] },
                { h: 'Medical decisions abroad', p: ['In some countries, an unmarried partner may not be recognised as next of kin in hospital. Consider carrying a document naming who should be contacted and, where possible, legal documents that recognise your relationship.'] }
            ]
        },
        pride: {
            title: 'Pride trips and events: a planning guide',
            metaTitle: 'Pride trips and events calendar with travel insurance tips | PrideFly',
            description: 'When the major Pride events usually take place, how to plan a Pride trip and what to check in your travel insurance for crowded events.',
            intro: 'Pride trips are among the most special trips of the year, and also some of the busiest: flights and hotels sell out and prices go up. Plan early and choose insurance that matches what you prepay.',
            blocks: [
                { h: 'When the big events usually happen', list: ['February/March: Sitges Carnival, and Carnival in Rio de Janeiro.', 'May: Maspalomas Pride, Gran Canaria.', 'June: Lisbon, Paris, New York, São Paulo, Bangkok and many other cities.', 'Late June/July: Madrid (MADO), London, Barcelona.', 'July: Berlin’s Christopher Street Day.', 'Late July/August: Pride Amsterdam and the Canal Parade.'] },
                { p: ['Dates change every year: always confirm with the official organisers before booking.'], h: 'Confirm the dates' },
                { h: 'Planning tips', list: ['Book flights and accommodation early and check cancellation conditions.', 'Choose accommodation close to the events or with good night transport.', 'Drink water, use sunscreen and plan breaks: summer events are long and hot.', 'Agree on a meeting point with your group in case phones stop working.'] },
                { h: 'Insurance for Pride trips', p: ['Check the cancellation limit against what you prepay, the excess on baggage and phones, and medical expenses for emergencies. If the event is cancelled, that is often not a covered reason on its own: read the policy. See also [cancellations and delays](guide:cancellation).'] },
                { h: 'WorldPride and EuroPride', p: ['WorldPride and EuroPride move between host cities and attract visitors from around the world. If you plan to attend, book early and check visa and entry rules for the host country.'] }
            ]
        },
        capitals: {
            title: 'LGBTQ+ friendly capitals for your next city break',
            metaTitle: 'LGBTQ+ friendly capitals in Europe and beyond | PrideFly',
            description: 'European and world capitals known for welcoming LGBTQ+ travellers, with the legal context and travel insurance points for each.',
            intro: 'Capitals are often where LGBTQ+ rights, communities and culture are most visible. These cities combine a welcoming atmosphere with easy connections. Each has its own practical points for insurance.',
            blocks: [
                { h: 'Lisbon, Madrid, Paris and Berlin', p: ['[Lisbon](dest:lisbon), [Madrid](dest:madrid), [Paris](dest:paris) and [Berlin](dest:berlin) are in the Schengen area and have marriage equality. EU travellers can use the EHIC in public healthcare, but it does not cover repatriation: travel insurance fills the gaps.'] },
                { h: 'Amsterdam and London', p: ['[Amsterdam](dest:amsterdam) is the capital of the first country to open marriage to same-sex couples, in 2001. [London](dest:london) has one of the biggest scenes in the world, but most visitors now need an ETA before travelling.'] },
                { h: 'More European capitals', p: ['Copenhagen (Denmark was the first country to create registered partnerships, in 1989), Reykjavík (Iceland has had marriage equality since 2010), Brussels (Belgium, since 2003), Dublin (Ireland approved marriage equality by referendum in 2015) and Vienna (Austria, since 2019) are also good choices.'] },
                { h: 'Beyond Europe', p: ['[Bangkok](dest:bangkok) is the capital of the first country in Southeast Asia with marriage equality (2025). Buenos Aires (Argentina, 2010) and Mexico City (which approved same-sex marriage in 2009) are among Latin America’s most welcoming capitals. For long-haul capitals, choose high medical limits.'] },
                { h: 'Insurance for city breaks', list: ['Theft and pickpocketing: check baggage and valuables limits and the excess.', 'Strikes and delays: check delay cover.', 'Prepaid hotels and shows: compare the cancellation limit with the total.'] }
            ]
        }
    }
};
export default en;
