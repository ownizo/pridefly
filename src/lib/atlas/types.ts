/** Tipos da HelloSafe Travel Insurance API (spec 2.7.0, só os campos que usamos). */

export type AtlasIntent =
    | 'forTourism' | 'schengenArea' | 'annual' | 'studyInternship' | 'whv' | 'cruise'
    | 'digitalNomad' | 'expat' | 'groupTravel' | 'humanitarian' | 'auPair' | 'cancellation';

export interface AtlasTrip {
    intent: AtlasIntent;
    startDate: string;
    endDate: string;
    countryResidence: string;
    stateResidence?: string;
    arrivalCountries: string[];
    travellers: { age: number }[];
    tripPrice?: number;
    tripBoughtDate?: string;
    currency?: string;
    shouldCoverCancellation?: boolean;
    shouldCoverExtremeSports?: boolean;
    isAnnual?: boolean;
}

export interface AtlasQuoteRequest { trip: AtlasTrip; sessionId?: string; language?: string }

export interface AtlasMoney { amount: number; amountInCents: number; currency: string }

export interface AtlasGuarantee {
    state: string;
    value?: number | null;
    /** Franquia, nas unidades de guaranteeCurrency. Nunca omitir na apresentação. */
    franchise?: number;
    /** Condições da seguradora (franquia, sublimites), na língua do pedido. Mostrar tal como vem. */
    franchiseDetails?: string;
}

export interface AtlasOffer {
    id: number;
    name: string | null;
    plan: string | null;
    insurer: { name: string | null; logoUrl: string | null };
    iconUrl?: string;
    price: { amount: number; amountInCents: number; currency: string; insurerAmount?: number; insurerCurrency?: string; isStartingPrice?: boolean; period?: string | null };
    guaranteeCurrency: string;
    guarantees: Record<string, AtlasGuarantee>;
    highlights?: { included?: unknown[]; excluded?: unknown[] };
    documents?: { cgvUrl: string | null; ipidUrl: string | null };
    position?: number;
}

export interface AtlasQuoteResponse {
    ok: boolean;
    mode: 'sandbox' | 'live';
    sessionId: string;
    offers: AtlasOffer[];
    unpricedCount?: number;
    redirectOnlyCount?: number;
    nearMissCount?: number;
    trip: AtlasTrip;
    quote?: { mode: string; days: number; travellers: number; expiresAt: string };
    meta?: { apiVersion: string; language: string; notice?: string; partnerFee?: Record<string, number> };
}

export interface AtlasLinkRequest { sessionId: string; trip: AtlasTrip; language?: string; offerId?: number; linkCode?: string; clickRef?: string }

export interface AtlasLinkResponse {
    ok: boolean;
    mode: 'sandbox' | 'live';
    subscriptionId: string;
    orderRef: string | null;
    url: string;
    ref: string | null;
    offerId: number | null;
    replayed?: boolean;
    updated?: boolean;
    expiresAt?: string;
}

export interface AtlasMetaResponse {
    ok: boolean;
    apiVersion: string;
    key: { keyId: string; mode: 'sandbox' | 'live'; scopes: string[]; quota?: unknown; lifetime?: unknown };
    trip: { intents: unknown[]; languages: unknown[]; usStates?: unknown[]; maxTravellers: number; maxDestinations: number; notes?: string[] };
    guarantees: { slug: string; label: string; group: string; deprecated?: boolean }[];
    states: { state: string; meaning: string }[];
}

export interface AtlasSalesQuery { since?: string; status?: 'pending' | 'validated' | 'cancelled'; linkCode?: string; cursor?: string; limit?: number }

export interface AtlasSale {
    orderId: string;
    status: 'pending' | 'validated' | 'cancelled';
    reason: string | null;
    occurredAt: string;
    soldAt: string;
    validatedAt: string | null;
    channel: 'api' | 'link';
    ref: string | null;
    linkCode: string | null;
    clickRef: string | null;
    offerId: number | null;
    insurer: string | null;
    premium?: AtlasMoney | null;
    paid?: AtlasMoney | null;
    commission?: AtlasMoney | null;
}

export interface AtlasSalesResponse { ok: boolean; mode: 'sandbox' | 'live'; sales: AtlasSale[]; nextCursor: string | null }
