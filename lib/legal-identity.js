// Identity of the publisher of sellioagency.com and of the data controller (loi 09-08, art. 5).
// EVERY null field must be filled before the site goes live: the legal pages show « À compléter »
// in red while a field is missing, and LEGAL_READY stays false.

export const LEGAL = {
  name: null,          // raison sociale (ex. « Sellio SARL AU ») ou nom de l'auto-entrepreneur
  form: null,          // forme juridique (SARL AU, auto-entrepreneur…)
  address: null,       // siège / adresse de l'établissement
  rc: null,            // registre de commerce (ou n° d'auto-entrepreneur)
  ice: null,           // ICE
  email: null,         // e-mail de contact pour les demandes (droits, réclamations)
  cndp: null,          // n° de récépissé de la déclaration CNDP
  court: null,         // tribunal compétent (ex. « tribunaux de commerce de Tanger »)
};

export const SUPPORT_PHONE = '+212 6 32 86 56 18';

export const LEGAL_READY = Object.values(LEGAL).every((v) => typeof v === 'string' && v.trim() !== '');
