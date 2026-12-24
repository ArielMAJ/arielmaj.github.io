import {notFound} from 'next/navigation';

/** Any address that doesn't exist shows `not-found.tsx`, in the right language */
const UnknownPage = () => notFound();

export default UnknownPage;
