import {clsx, type ClassValue} from 'clsx'; import {twMerge} from 'tailwind-merge';
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
export const money = (value: number, locale='ru-RU') => new Intl.NumberFormat(locale,{style:'currency',currency:'KZT',maximumFractionDigits:0}).format(value);
