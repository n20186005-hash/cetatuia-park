import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {hoia} from '@/data/hoia';
import {pageMetadata, origin} from '@/lib/metadata';

type Props = {params: Promise<{locale: string}>};
const path = '/guides/hoia-baciu-forest';
const museum = '/guides/romulus-vuia-national-ethnographic-park-2';

export async function generateMetadata({params}: Props) {
  const {locale} = await params;
  if (locale !== 'zh' && locale !== 'en') notFound();
  const copy = hoia[locale];
  return pageMetadata(locale, path, copy.title, copy.description);
}

export default async function ForestWalk({params}: Props) {
  const {locale} = await params;
  if (locale !== 'zh' && locale !== 'en') notFound();
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const other = zh ? 'en' : 'zh';
  const copy = hoia[locale];
  const links = [
    ['https://teljesitmenyturak.ekekolozsvar.ro/sites/teljesitmenyturak/files/kepek/downloads/terkepek/Kos-Gy52-58-K16-25-28-36-53-62-web-RO_2022.pdf', zh ? 'EKE 徒步路书与地图（PDF）' : 'EKE walking notes and map (PDF)'],
    ['https://storage.googleapis.com/stateless-cjcluj-ro/2026/11/5cdfa15c-2.-caiet-de-sarcini-supervizare-hoia-reluare.pdf', zh ? '克卢日县道路改造计划（PDF）' : 'Cluj County access plans (PDF)'],
    ['https://clujtourism.ro/portfolio/cheile-baciului/', zh ? '克卢日旅游局 · 峡谷保护区' : 'Cluj Tourism · Cheile Baciului'],
    ['https://peplaiuri.ro/en/hoia-baciu-forest', zh ? 'Pe Plaiuri · 森林入口与当地传说' : 'Pe Plaiuri · access and folklore'],
    ['https://www.muntii-nostri.ro/trails/download-atlas/cluj-napoca-dealul-sf-pavel-cluj-napoca/', zh ? 'Munții Noștri 骑行环线' : 'Munții Noștri cycle circuit'],
  ];
  const directions = new URLSearchParams({
    api: '1', origin: 'Parcul Cetățuia, Cluj-Napoca, Romania',
    destination: 'Strada General Eremia Grigorescu & Strada Tăietura Turcului, Cluj-Napoca, Romania',
    travelmode: 'walking',
  });
  const schema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      {'@type':'ListItem',position:1,name: zh ? '采图亚公园' : 'Cetățuia Park',item:origin+'/'+locale},
      {'@type':'ListItem',position:2,name:copy.title,item:origin+'/'+locale+path},
    ],
  };
  return <>
    <Header />
    <main>
      <article className="travel-guide">
        <header className="travel-guide-hero">
          <figure className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hoia-grigorescu.jpg" alt={zh ? 'Grigorescu 街区与 Hoia 林坡远景' : 'Grigorescu district and the wooded slope of Hoia'} className="h-full w-full object-cover" fetchPriority="high" />
            <div className="travel-guide-hero-shade absolute inset-0" />
          </figure>
          <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
            <nav className="mb-7 flex flex-wrap gap-4 text-sm text-white/90">
              <a href={'/'+locale}>Cetățuia Park</a>
              <a href={'/'+locale+'#nearby'}>{zh ? '周边游览' : 'Nearby attractions'}</a>
              <a className="underline" href={'/'+other+path} hrefLang={other} lang={other}>{zh ? 'English' : '中文'}</a>
            </nav>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 max-w-4xl">{copy.title}</h1>
            <p className="text-lg sm:text-xl text-white/90 leading-relaxed mb-6 max-w-2xl">{copy.description}</p>
            <div className="flex flex-wrap gap-3">
              <a className="travel-guide-pill" href="#walk">{zh ? '步行路线' : 'Walking route'}</a>
              <a className="travel-guide-pill" href={'/'+locale+museum}>{zh ? '露天博物馆' : 'Open-air museum'}</a>
            </div>
          </div>
        </header>
        <p className="mx-auto max-w-6xl px-4 sm:px-6 pt-3 text-right text-sm text-[var(--text-secondary)]">
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:Cluj-Napoca_-_Hoia_Forest_and_Grigorescu_district.jpg">Roamata · Wikimedia Commons · {zh ? '公有领域' : 'Public domain'}</a>
        </p>
        <div className="travel-guide-body mx-auto max-w-5xl px-4 sm:px-6">
          <section className="my-10">
            <h2 className="font-display text-2xl mb-4">{zh ? '从采图亚去森林' : 'From Cetățuia Park to Hoia Hill'}</h2>
            <p className="text-lg leading-relaxed mb-4">{copy.intro}</p>
            <a className="underline" href={'https://www.google.com/maps/dir/?'+directions}>{zh ? '从采图亚步行到坡脚路口 · Google 地图' : 'Walking directions to the foot of the hill · Google Maps'}</a>
          </section>
          <section id="walk" className="my-10">
            <h2 className="font-display text-2xl mb-4">{zh ? '博物馆一侧的短程折返路线' : 'A short out-and-back walk on the museum side'}</h2>
            <p>{copy.note}</p>
            {copy.steps.map(([heading, body], i) => <div key={heading} className="my-8">
              <h3 className="font-display text-xl mb-4">{i+1}. {heading}</h3>
              <p className="leading-relaxed text-lg">{body}</p>
            </div>)}
            <h2 className="font-display text-2xl mb-4">{zh ? '从其他方向入林' : 'Other forest entrances'}</h2>
            <p className="leading-relaxed text-lg">{copy.alternatives}</p>
          </section>
          <section className="my-12">
            <h2 className="font-display text-2xl mb-6">{zh ? '常见问题' : 'Questions before you go'}</h2>
            {copy.faq.map(([q,a]) => <div key={q} className="mb-6"><h3 className="font-semibold mb-2">{q}</h3><p>{a}</p></div>)}
          </section>
          <section className="my-10">
            <h2 className="font-display text-2xl mb-4">{zh ? '路线与资料' : 'Maps and sources'}</h2>
            <ul className="grid gap-3">{links.map(([url,label]) => <li key={url}><a className="underline" href={url}>{label}</a></li>)}</ul>
          </section>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}} />
    </main>
    <Footer />
  </>;
}
