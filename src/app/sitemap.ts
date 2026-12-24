import type {MetadataRoute} from 'next';

import {siteUrl} from '../data/content';
import {getPathname} from '../i18n/navigation';
import {Locale, routing} from '../i18n/routing';

const getUrl = (locale: Locale) => new URL(getPathname({href: '/', locale}), siteUrl).href;

const sitemap = (): MetadataRoute.Sitemap =>
  routing.locales.map(locale => ({
    url: getUrl(locale),
    alternates: {languages: Object.fromEntries(routing.locales.map(other => [other, getUrl(other)]))},
  }));

export default sitemap;
