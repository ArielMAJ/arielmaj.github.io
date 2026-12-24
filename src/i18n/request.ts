import {notFound} from 'next/navigation';
import * as rootParams from 'next/root-params';
import {hasLocale} from 'next-intl';
import {getRequestConfig} from 'next-intl/server';

import {messages} from './messages';
import {routing} from './routing';

export default getRequestConfig(async ({locale: requested}) => {
  const locale = requested ?? (await rootParams.locale());
  if (!hasLocale(routing.locales, locale)) notFound();
  return {locale, messages: messages[locale], timeZone: 'America/Sao_Paulo'};
});
