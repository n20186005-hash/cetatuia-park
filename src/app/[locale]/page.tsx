import NearbyGuides from '@/components/NearbyGuides';
import SourceNotes from '@/components/SourceNotes';
import {notFound} from 'next/navigation';
import {pageMetadata} from '@/lib/metadata';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import InfoSection from '@/components/InfoSection';
import RouteSection from '@/components/RouteSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import HotelsSection from '@/components/HotelsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MapEmbed from '@/components/MapEmbed';
import Footer from '@/components/Footer';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}) {
 const {locale}=await params;
 if(!['zh','en'].includes(locale))notFound();
 const messages=(await import(`@/messages/${locale}.json`)).default;
 return pageMetadata(locale,'',messages.meta.title,messages.meta.description);
}
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <InfoSection />
        <RouteSection />
        <PhotoSpotsSection />
        <HotelsSection />
        <Reviews />
        <Gallery />
        <MapEmbed />
        <NearbyGuides locale={locale}/>
        <section className="section-padding">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl mb-6">{locale==='zh'?'常见问题':'Questions before you go'}</h2>
            {(locale === 'zh' ? [
              ['采图亚适合看什么？', '先看老城全景，再看山顶十八世纪堡垒的遗迹。想近看圣米迦勒教堂，可下山去联合广场。'],
              ['导航搜哪个名字？', '输入 Parcul Cetățuia，核对地址为克卢日 Strada Emil Racoviță 60a。只搜 Cetățuia 时，请先确认地图选中了正确的城市。'],
              ['公园全天开放吗？', '2026 年 11 月 23 日的 Google 地图记录显示全天开放。管理方时刻表尚未核实，夜间照明和各入口通行情况请另行确认。'],
              ['山顶的历史建筑都能进去吗？', '公园的开放信息不涵盖每栋建筑。先按户外观景安排行程，遇到围栏或限制入内的标志时请留在开放区域。'],
              ['推婴儿车可以直接跟着地图走吗？', '公园定位点没有标明沿途的台阶。出发前查看最后一段上坡路和返程路线，确认两段都适合推车再走。'],
              ['去 Hoia-Baciu 森林可以直接沿公园小径走吗？', '森林在西面的另一座山上。先穿过市区到 Tăietura Turcului 街坡脚，再沿博物馆方向上坡。'],
            ] : [
              ['What can I see from Cetățuia?', 'Look across the old town, then explore the remains of the eighteenth-century fortification on the plateau. For a closer look at St Michael’s Church, head down to Union Square.'],
              ['What name should I use for directions?', 'Search for Parcul Cetățuia and check that the result is on Strada Emil Racoviță 60a in Cluj-Napoca. Searching for Cetățuia alone can bring up places in other cities.'],
              ['Is the park open around the clock?', 'Google Maps listed 24-hour opening on 23 November 2026. The operator’s timetable remains unconfirmed. Check lighting and entrance access separately before an evening visit.'],
              ['Can I enter the historic buildings?', 'Park hours do not establish access to individual buildings. Plan around the outdoor viewpoint and follow signs and barriers at each structure.'],
              ['Can I follow the map pin with a stroller?', 'The pin tells you where the park is. Check the final climb and the return route for stairs before committing to either with a stroller.'],
              ['Can I follow a park path straight to Hoia-Baciu?', 'The forest is on another hill to the west. Cross town to the foot of Tăietura Turcului, then climb towards the open-air museum.'],
            ]).map(([q,a]) => <div key={q} className="mb-6"><h3 className="font-semibold mb-2">{q}</h3><p>{a}</p></div>)}
            <a className="underline" href={`/${locale}/guides/hoia-baciu-forest`}>{locale==='zh'?'查看森林入口和折返路线':'See the forest entrances and return walk'}</a>
          </div>
        </section>
        <SourceNotes locale={locale} checkedDate="2026-11-23"/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'TouristAttraction',name:locale==='zh'?'采图亚公园':'Cetățuia Park',alternateName:'Parcul Cetățuia',url:`https://www.cetatuiapark.com/${locale}`,geo:{'@type':'GeoCoordinates',latitude:46.7753341,longitude:23.5816514},address:{'@type':'PostalAddress',streetAddress:'Strada Emil Racoviță 60a',postalCode:'400124',addressLocality:'Cluj-Napoca',addressCountry:'RO'}})}}/>
      </main>
      <Footer />
    </>
  );
}
