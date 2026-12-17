import {guides} from '@/data/guides';
import {hoia} from '@/data/hoia';

const nearby = [...guides, {slug: 'hoia-baciu-forest', ...hoia}];

export default function NearbyGuides({locale}:{locale:string}){const l=locale==='zh'?'zh':'en';return <section id="nearby" className="section-padding"><div className="max-w-5xl mx-auto"><h2 className="font-display text-3xl mb-8">{l==='zh'?'周边游览':'Nearby attractions'}</h2><div className="grid md:grid-cols-3 gap-6">{nearby.map(g=><a key={g.slug} href={`/${l}/guides/${g.slug}`} className="rounded-xl p-6 border border-[var(--border-color)] hover:underline"><h3 className="font-display text-xl mb-3">{g[l].title}</h3><p className="leading-relaxed">{g[l].description}</p></a>)}</div></div></section>}
