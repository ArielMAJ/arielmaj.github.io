import {useTranslations} from 'next-intl';

import About from '../../components/Sections/About';
import Contact from '../../components/Sections/Contact';
import Footer from '../../components/Sections/Footer';
import Header from '../../components/Sections/Header';
import Hero from '../../components/Sections/Hero';
import Portfolio from '../../components/Sections/Portfolio';
import Publications from '../../components/Sections/Publications';
import Resume from '../../components/Sections/Resume';
import {siteUrl} from '../../data/content';
import {socialLinks} from '../../data/data';

const Home = () => {
  const t = useTranslations('meta');
  const personSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    jobTitle: t('jobTitle'),
    name: 'Ariel Menezes',
    sameAs: socialLinks.map(({href}) => href),
    url: siteUrl,
  });

  return (
    <>
      <script dangerouslySetInnerHTML={{__html: personSchema}} type="application/ld+json" />
      <Header />
      <main>
        <Hero />
        <About />
        <Resume />
        <Portfolio />
        <Publications />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Home;
