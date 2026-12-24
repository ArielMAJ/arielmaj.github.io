import {NextPage} from 'next';
import Head from 'next/head';
import {memo, PropsWithChildren} from 'react';

import {siteUrl, socialLinks} from '../../data/data';
import {HomepageMeta} from '../../data/dataDef';

const ogImage = `${siteUrl}/og-image.jpg`;

const personSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  jobTitle: 'Software Engineer',
  name: 'Ariel Menezes',
  sameAs: socialLinks.map(({href}) => href),
  url: siteUrl,
});

const Page: NextPage<PropsWithChildren<HomepageMeta>> = memo(({children, title, description}) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta content={description} name="description" />

        <link href={`${siteUrl}/`} key="canonical" rel="canonical" />

        <link href="/favicon.ico" rel="icon" sizes="any" />
        <link href="/apple-touch-icon.png" rel="apple-touch-icon" />

        {/* Open Graph : https://ogp.me/ */}
        <meta content={title} property="og:title" />
        <meta content={description} property="og:description" />
        <meta content={`${siteUrl}/`} property="og:url" />
        <meta content="website" property="og:type" />
        <meta content={ogImage} property="og:image" />
        <meta content="1200" property="og:image:width" />
        <meta content="630" property="og:image:height" />

        {/* Twitter: https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/markup */}
        <meta content="summary_large_image" name="twitter:card" />
        <meta content={title} name="twitter:title" />
        <meta content={description} name="twitter:description" />
        <meta content={ogImage} name="twitter:image" />

        <script dangerouslySetInnerHTML={{__html: personSchema}} type="application/ld+json" />
      </Head>
      {children}
    </>
  );
});

Page.displayName = 'Page';
export default Page;
