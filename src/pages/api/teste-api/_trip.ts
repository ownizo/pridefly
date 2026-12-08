import { AtlasError } from '../../../lib/atlas/client';
import type { AtlasIntent, AtlasTrip } from '../../../lib/atlas/types';

const INTENTS: AtlasIntent[] = ['forTourism', 'schengenArea', 'annual', 'studyInternship', 'whv', 'cruise', 'digitalNomad', 'expat', 'groupTravel', 'humanitarian', 'auPair', 'cancellation'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const CC = /^[A-Z]{2}$/;

/** Constrói um objeto trip só com os campos permitidos (o resto é validado pela própria API). */
export function sanitizeTrip(input: any): AtlasTrip {
    if (!input || typeof input !== 'object') throw new AtlasError(400, 'BAD_TRIP');
    const intent = INTENTS.includes(input.intent) ? input.intent : undefined;
    if (!intent) throw new AtlasError(400, 'BAD_INTENT');
    if (!DATE.test(input.startDate ?? '') || !DATE.test(input.endDate ?? '')) throw new AtlasError(400, 'BAD_DATES');
    const countryResidence = String(input.countryResidence ?? '').toUpperCase();
    if (!CC.test(countryResidence)) throw new AtlasError(400, 'BAD_COUNTRY_RESIDENCE');
    const arrivalCountries = (Array.isArray(input.arrivalCountries) ? input.arrivalCountries : []).map((c: unknown) => String(c).toUpperCase()).filter((c: string) => CC.test(c)).slice(0, 20);
    if (!arrivalCountries.length) throw new AtlasError(400, 'NO_DESTINATIONS');
    const travellers = (Array.isArray(input.travellers) ? input.travellers : [])
        .map((t: any) => Number(t?.age))
        .filter((a: number) => Number.isInteger(a) && a >= 0 && a <= 120)
        .slice(0, 50)
        .map((age: number) => ({ age }));
    if (!travellers.length) throw new AtlasError(400, 'NO_TRAVELLERS');
    const trip: AtlasTrip = { intent, startDate: input.startDate, endDate: input.endDate, countryResidence, arrivalCountries, travellers };
    if (typeof input.stateResidence === 'string' && /^[A-Z]{2}$/.test(input.stateResidence)) trip.stateResidence = input.stateResidence;
    if (typeof input.currency === 'string' && /^[A-Z]{3}$/.test(input.currency)) trip.currency = input.currency;
    if (input.shouldCoverCancellation === true) trip.shouldCoverCancellation = true;
    if (input.shouldCoverExtremeSports === true) trip.shouldCoverExtremeSports = true;
    if (input.isAnnual === true) trip.isAnnual = true;
    const price = Number(input.tripPrice);
    if (input.tripPrice !== undefined && input.tripPrice !== null && input.tripPrice !== '' && Number.isFinite(price) && price >= 0) trip.tripPrice = price;
    if (DATE.test(input.tripBoughtDate ?? '')) trip.tripBoughtDate = input.tripBoughtDate;
    return trip;
}

export const LANGUAGES = ['bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'hr', 'hu', 'is', 'it', 'lt', 'lv', 'mt', 'nl', 'no', 'pl', 'pt', 'ro', 'sk', 'sl', 'sv', 'tr'];
export const language = (l: unknown) => (typeof l === 'string' && LANGUAGES.includes(l) ? l : 'pt');
