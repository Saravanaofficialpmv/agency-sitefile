/**
 * Hey Labs — Centralized Brand Configuration
 * Official brand name: Hey Labs (Logo typography: HEY LABS)
 *
 * NOTE: Retain existing domain/email/booking/social integrations until
 * official Hey Labs endpoints are supplied.
 */
(function (global) {
    'use strict';

    global.HEY_LABS_BRAND = Object.freeze({
        name: 'Hey Labs',
        logoTypography: 'HEY LABS',
        logoAsset: 'logo1.svg',
        colors: {
            primaryBlack: '#0B0B0B',
            accentOrange: '#F97316',
            primaryWhite: '#FFFFFF',
            secondaryText: '#A1A1AA',
            darkSurface: '#151515',
            border: '#262626'
        },
        typography: {
            fontFamily: "'Outfit', sans-serif"
        },
        favicon: '/favicon-32x32.png',
        siteUrl: 'https://www.heydigital.work',
        domainHost: 'heydigital.work',
        email: 'support@heydigital.work',
        phone: '+91 84893 10240',
        calLink: 'hey-labs/30min',
        social: {
            instagram: 'https://www.instagram.com/heydotin?evlk=MnlxMW5wZDMzY3Nk',
            linkedin: 'https://www.linkedin.com/company/hey-digitals/'
        }
    });
})(window);
