import en from '../messages/en.json';
import es from '../messages/es.json';
import ptBR from '../messages/pt-BR.json';
import type {Locale} from './routing';

export type Messages = typeof en;

/** The type makes sure that every language has all the texts */
export const messages: Record<Locale, Messages> = {en, es, 'pt-BR': ptBR};
