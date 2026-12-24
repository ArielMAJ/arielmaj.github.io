import {useTranslations} from 'next-intl';

import {Link} from '../../i18n/navigation';

const NotFound = () => {
  const t = useTranslations('notFound');
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-y-4 bg-surface px-4 text-center text-body">
      <h1 className="text-3xl font-bold text-heading">{t('title')}</h1>
      <p>{t('description')}</p>
      <Link className="rounded-full bg-orange-700 px-6 py-3 font-bold text-white hover:bg-orange-800" href="/">
        {t('home')}
      </Link>
    </main>
  );
};

export default NotFound;
