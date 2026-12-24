import {DevicePhoneMobileIcon, EnvelopeIcon, MapPinIcon} from '@heroicons/react/24/outline';
import {useTranslations} from 'next-intl';
import {FC, memo} from 'react';

import {SectionId} from '../../../data/content';
import {contact} from '../../../data/data';
import {ContactType, ContactValue} from '../../../data/dataDef';
import FacebookIcon from '../../Icon/FacebookIcon';
import GithubIcon from '../../Icon/GithubIcon';
import InstagramIcon from '../../Icon/InstagramIcon';
import LinkedInIcon from '../../Icon/LinkedInIcon';
import TwitterIcon from '../../Icon/TwitterIcon';
import Section from '../../Layout/Section';
import ContactForm from './ContactForm';

const icons: Record<ContactType, ContactValue['Icon']> = {
  [ContactType.Email]: EnvelopeIcon,
  [ContactType.Phone]: DevicePhoneMobileIcon,
  [ContactType.Location]: MapPinIcon,
  [ContactType.Github]: GithubIcon,
  [ContactType.LinkedIn]: LinkedInIcon,
  [ContactType.Facebook]: FacebookIcon,
  [ContactType.Twitter]: TwitterIcon,
  [ContactType.Instagram]: InstagramIcon,
};

const Contact: FC = memo(() => {
  const t = useTranslations('contact');
  return (
    <Section className="charcoal bg-surface" sectionId={SectionId.Contact}>
      <div className="flex flex-col gap-y-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <EnvelopeIcon aria-hidden="true" className="hidden h-16 w-16 text-heading md:block" />
          <h2 className="text-2xl font-bold text-heading">{t('title')}</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="order-2 col-span-1 md:order-1">
            <ContactForm />
          </div>
          <div className="order-1 col-span-1 flex flex-col gap-y-4 md:order-2">
            <p className="prose leading-6 text-body">{t('description')}</p>
            <dl className="flex flex-col space-y-4 text-base sm:space-y-2">
              {contact.items.map(({type, text, href}) => {
                const Icon = icons[type];
                return (
                  <div key={type}>
                    <dt className="sr-only">{type}</dt>
                    <dd className="flex items-center">
                      <a
                        className="-m-2 flex rounded-md p-2 text-body hover:text-accent focus:ring-2 focus:ring-orange-500 focus:outline-hidden"
                        href={href}
                        rel="noopener noreferrer"
                        target="_blank">
                        <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-heading sm:h-5 sm:w-5" />
                        <span className="ml-3 text-sm sm:text-base">{text}</span>
                      </a>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </Section>
  );
});

Contact.displayName = 'Contact';
export default Contact;
