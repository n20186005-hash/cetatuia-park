import type {Metadata} from 'next';

export const origin = 'https://www.cetatuiapark.com';

export function languageUrls(path: string) {
  const zh = `${origin}/zh${path}`;
  return {zh, en: `${origin}/en${path}`, 'x-default': zh};
}

export function pageMetadata(locale: string, path: string, title: string, description: string): Metadata {
  const url = `${origin}/${locale}${path}`;
  return {
    title, description,
    robots: {index: true, follow: true},
    alternates: {canonical: url, languages: languageUrls(path)},
    openGraph: {title, description, url, siteName: 'Cetățuia Park', type: 'website', locale: locale === 'zh' ? 'zh_CN' : 'en_US'},
  };
}
