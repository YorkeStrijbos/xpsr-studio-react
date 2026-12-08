/*
 * Waar het contactformulier naartoe gaat. POST als JSON.
 * TODO XPSR: kies en vul in: een Make-webhook die de aanvraag in de ClickUp Sales Pipeline zet, of een
 * Formspree-endpoint. Zolang dit [IN TE VULLEN] is, toont het formulier na "Verstuur" het foutscherm met
 * mailadres, telefoon en "Kopieer je bericht" (er opent nooit een mailprogramma).
 */
export const CONTACT_ENDPOINT = '[IN TE VULLEN]';

/** Sneller dan dit na het openen versturen = waarschijnlijk een bot. */
export const MIN_FILL_MS = 3000;
