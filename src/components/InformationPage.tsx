import type {ReactNode} from 'react';
import {origin, pageMetadata} from '@/lib/metadata';

const pages = {
  'privacy-policy': {
    key: 'privacy',
    zh: '了解采图亚公园指南如何保存语言与主题偏好，以及加载地图和字体时浏览器会向哪些外部服务发送请求。',
    en: 'Learn how the Cetățuia Park guide stores language and theme preferences and which external services your browser contacts for maps and fonts.',
  },
  'terms-of-service': {
    key: 'terms',
    zh: '查看采图亚公园指南的使用条款，了解内容使用、知识产权和责任限制。',
    en: 'Read the terms for using the Cetățuia Park guide, including permitted use, intellectual property and limits of liability.',
  },
  'cookie-settings': {
    key: 'cookieSettings',
    zh: '了解如何在浏览器中清除采图亚公园指南的主题和语言偏好，以及这些设置对地图和字体请求的影响。',
    en: 'Find out how to clear saved theme and language preferences for the Cetățuia Park guide and what this means for embedded maps and fonts.',
  },
} as const;

type Page = keyof typeof pages;

async function details(locale: string, page: Page) {
  const entry = pages[page];
  const messages = (await import(`@/messages/${locale}.json`)).default;
  const title: string = messages[entry.key].title;
  return {title, description: locale === 'zh' ? entry.zh : entry.en};
}

export async function informationMetadata(locale: string, page: Page) {
  const {title, description} = await details(locale, page);
  return pageMetadata(locale, '/' + page, title, description);
}

export default async function InformationPage({locale, page, children}: {
  locale: string;
  page: Page;
  children: ReactNode;
}) {
  const {title, description} = await details(locale, page);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: `${origin}/${locale}/${page}`,
    inLanguage: locale === 'zh' ? 'zh-CN' : 'en',
  };
  return <>
    {children}
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}} />
  </>;
}
