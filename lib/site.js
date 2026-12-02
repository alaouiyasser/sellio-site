// Links used across the site. The dashboard URL can be changed on Vercel without touching code.
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://sellio-dashboard.vercel.app').replace(/\/$/, '');
export const SIGNUP_URL = `${APP_URL}/signup`;
export const LOGIN_URL = `${APP_URL}/login`;

// Sellio support WhatsApp (same number as the Instagram hand-off).
export const SUPPORT_WA = 'https://wa.me/212632865618';
