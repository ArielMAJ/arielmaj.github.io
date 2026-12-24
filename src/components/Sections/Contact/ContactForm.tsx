'use client';

import {useTranslations} from 'next-intl';
import {FC, memo, useCallback, useMemo, useState} from 'react';

import {contactEmail} from '../../../data/data';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const ContactForm: FC = memo(() => {
  const t = useTranslations('contact');
  const defaultData = useMemo(
    () => ({
      name: '',
      email: '',
      message: '',
    }),
    [],
  );

  const [data, setData] = useState<FormData>(defaultData);

  const onChange = useCallback(
    <T extends HTMLInputElement | HTMLTextAreaElement>(event: React.ChangeEvent<T>): void => {
      const {name, value} = event.target;

      const fieldData: Partial<FormData> = {[name]: value};

      setData({...data, ...fieldData});
    },
    [data],
  );

  const handleSendMessage = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      // The site is static, so the message is handed to the visitor's own email app.
      const subject = encodeURIComponent(t('subject', {name: data.name}));
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    },
    [data, t],
  );

  const inputClasses =
    'bg-field border-0 ring-1 ring-line focus:border-0 focus:outline-hidden focus:ring-2 focus:ring-orange-600 rounded-md placeholder:text-muted placeholder:text-sm text-heading text-sm';

  return (
    <form className="grid min-h-[320px] grid-cols-1 gap-y-4" onSubmit={handleSendMessage}>
      <input
        aria-label={t('name')}
        autoComplete="name"
        className={inputClasses}
        name="name"
        onChange={onChange}
        placeholder={t('name')}
        required
        type="text"
      />
      <input
        aria-label={t('email')}
        autoComplete="email"
        className={inputClasses}
        name="email"
        onChange={onChange}
        placeholder={t('email')}
        required
        type="email"
      />
      <textarea
        aria-label={t('message')}
        className={inputClasses}
        maxLength={1000}
        name="message"
        onChange={onChange}
        placeholder={t('message')}
        required
        rows={6}
      />
      <button
        className="w-max rounded-full border-2 border-orange-600 bg-stone-900 px-4 py-2 text-sm font-medium text-white shadow-md outline-hidden hover:bg-stone-800 focus:ring-2 focus:ring-orange-600 focus:ring-offset-2 focus:ring-offset-surface"
        type="submit">
        {t('send')}
      </button>
      <p className="text-xs text-muted">{t('hint')}</p>
    </form>
  );
});

ContactForm.displayName = 'ContactForm';
export default ContactForm;
