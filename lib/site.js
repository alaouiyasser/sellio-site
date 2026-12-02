// Links used across the site. The dashboard URL can be changed on Vercel without touching code.
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://app.sellioagency.com').replace(/\/$/, '');
export const SIGNUP_URL = `${APP_URL}/signup`;
export const LOGIN_URL = `${APP_URL}/login`;

// Sellio support WhatsApp (0660486829).
export const SUPPORT_WA = 'https://wa.me/212660486829';
