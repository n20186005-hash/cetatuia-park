import InformationPage, {informationMetadata} from '@/components/InformationPage';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import CookieSettingsClient from './CookieSettingsClient';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata> {
  const {locale} = await params;
  return informationMetadata(locale, 'cookie-settings');
}

export default async function CookiePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <InformationPage locale={locale} page="cookie-settings"><CookieSettingsClient /></InformationPage>;
}
