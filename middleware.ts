import createMiddleware from 'next-intl/middleware';
import {locales} from './i18n';
export default createMiddleware({locales, defaultLocale: 'ru', localePrefix: 'always'});
export const config = {matcher: ['/', '/(kk|ru|en)/:path*']};
