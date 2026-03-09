import { en } from './en';
import { hy } from './hy';
import { ru } from './ru';

export const translations = {
  en,
  hy,
  ru,
};

export type TranslationKey = keyof typeof en;
export type Language = 'en' | 'hy' | 'ru';