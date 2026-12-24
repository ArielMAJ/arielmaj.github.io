import '../../globalStyles.css';

import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {getTranslations} from 'next-intl/server';

import ThemeProvider from '../../components/ThemeProvider';
import {siteUrl} from '../../data/content';
import {getPathname} from '../../i18n/navigation';
import {routing} from '../../i18n/routing';

export const generateStaticParams = () => routing.locales.map(locale => ({locale}));

export const generateMetadata = async ({params}: LayoutProps<'/[locale]'>): Promise<Metadata> => {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({locale, namespace: 'meta'});
  const url = getPathname({href: '/', locale});
  const title = t('title');
  const description = t('description');

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    icons: {icon: {url: '/favicon.ico', sizes: 'any'}, apple: '/apple-touch-icon.png'},
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(routing.locales.map(other => [other, getPathname({href: '/', locale: other})])),
        'x-default': '/',
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: locale.replace('-', '_'),
      images: {url: '/og-image.jpg', width: 1200, height: 630},
    },
    twitter: {card: 'summary_large_image', title, description, images: '/og-image.jpg'},
  };
};

const LocaleLayout = async ({children, params}: LayoutProps<'/[locale]'>) => {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    // next-themes sets the class before React starts, so the server can't know it
    <html data-scroll-behavior="smooth" lang={locale} suppressHydrationWarning>
      <head>
        {/* The page has its own languages, and translating it in the browser breaks React:
          https://github.com/facebook/react/issues/11538 */}
        <meta content="notranslate" name="google" />
      </head>
      <body>
        <NextIntlClientProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default LocaleLayout;
