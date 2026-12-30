import {guides} from '@/data/guides';
import {hoia} from '@/data/hoia';

const nearby = [...guides, {slug: 'hoia-baciu-forest', ...hoia}];

export default function NearbyGuides({locale}:{locale:string}){const l=locale==='zh'?'zh':'en';return <section id="nearby" className="section-padding"><div className="max-w-5xl mx-auto"><h2 className="font-display text-3xl mb-8">{l==='zh'?'周边游览':'Nearby attractions'}</h2><div className="grid md:grid-cols-3 gap-6"><a href={`/${l}/cluj-travel-map`} className="rounded-xl p-6 border border-[var(--border-color)] hover:underline"><h3 className="font-display text-xl mb-3">{l==='zh'?'克卢日旅行地图':'Cluj travel map'}</h3><p>{l==='zh'?'从老城到霍亚林缘，按时间选一条线。':'Pick a walk by time, from the old town to the edge of Hoia.'}</p></a>{nearby.map(g=><a key={g.slug} href={`/${l}/guides/${g.slug}`} className="rounded-xl p-6 border border-[var(--border-color)] hover:underline"><h3 className="font-display text-xl mb-3">{g[l].title}</h3><p className="leading-relaxed">{g[l].description}</p></a>)}</div></div></section>}
