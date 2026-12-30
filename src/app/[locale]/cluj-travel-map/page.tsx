import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {pageMetadata} from '@/lib/metadata';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';

type Props = {params: Promise<{locale:string}>};
const routes = [
  [
    "Old town • 75–100 min",
    "老城人文 · 75–100 分钟",
    "Start with a church on a busy square and finish with one tucked into a smaller square. Compare their scale from the pavement. Leave interiors for a separate visit around services.",
    "先在大广场看教堂，再到小广场看修道院。从街边比较两座建筑与广场的比例。沿途看外观不用订票，入内请避开礼拜。",
    [
      [
        "Union Square",
        "统一广场",
        "union-square-saint-michael",
        "Morning · 25–30 min. Start opposite St Michael’s and walk towards its tower until the roof disappears from view.",
        "上午从圣米迦勒教堂对面出发，停留 25–30 分钟。朝塔楼走近，看看屋顶何时退出视野。"
      ],
      [
        "Carolina Obelisk",
        "卡罗琳方尖碑",
        "museum-square-carolina-obelisk",
        "Walk northwest via Matei Corvin for 8–12 min. Spend 15–20 min before lunch circling the monument to read the reliefs.",
        "沿 Matei Corvin 街向西北走 8–12 分钟。午前留 15–20 分钟，绕碑读浮雕。"
      ],
      [
        "Franciscan church",
        "方济各会教堂",
        "church-of-franciscan-monastery",
        "Cross Museum Square in 2–4 min. Allow 10–15 min for the façade before a café break. All three exterior stops are self-guided.",
        "穿过博物馆广场约 2–4 分钟。午餐前留 10–15 分钟看立面，再到广场喝杯咖啡。"
      ]
    ]
  ],
  [
    "Garden habitats • 2–2½ h",
    "植物生态 · 2–2.5 小时",
    "Use the university map letters. If greenhouse admission ends early, visit D first and retrace the path outdoors. Check the ticket includes greenhouse entry.",
    "按大学园图标号找路。如果温室即将停止入场，先去 D 再原路回看露天区。购票时确认包含温室。",
    [
      [
        "Ornamental sector I",
        "观赏植物区 I",
        "alexandru-borza-botanical-garden",
        "Start inside the paid garden on Republicii in the morning. Allow 20–25 min to compare colour blocks from both ends of a bed.",
        "上午从 Republicii 街的植物园购票入场。留 20–25 分钟，从花坛两端比较配色。"
      ],
      [
        "Japanese garden C",
        "日式庭园 C",
        "alexandru-borza-botanical-garden",
        "Follow garden signs for 5–15 min. Spend 20–30 min in the late morning watching how reflections change around the water. Stay on public paths.",
        "循园内路牌步行 5–15 分钟。上午稍晚在园内开放步道停留 20–30 分钟，换角度观察水面倒影。"
      ],
      [
        "Greenhouse complex D",
        "温室群 D",
        "alexandru-borza-botanical-garden",
        "Allow 10–15 min on foot and 30–40 min inside before lunch. Compare leaf sizes. If closed, use this time for the outdoor collections and walk back to the gate.",
        "步行预留 10–15 分钟，午前入内看 30–40 分钟，比较叶片大小。若温室关闭，就把时间留给露天植物和回程。"
      ]
    ]
  ],
  [
    "River to skyline • 1½–2 h",
    "河岸与山景 · 1.5–2 小时",
    "Cluj is inland. Use the Someșul Mic as a line to follow from street level and then pick out from above. No booking for the outdoor walk.",
    "克卢日地处内陆。先在街边找小索梅什河的走向，再登高辨认河道。这条户外线无需预约。",
    [
      [
        "Babos Palace",
        "鲍博什宫",
        "babos-palace",
        "Start on Regele Ferdinand in the early afternoon. Take 10–15 min to find the corner spire from the opposite pavement. View from outside.",
        "午后从 Regele Ferdinand 街出发。在对面人行道留 10–15 分钟找街角尖塔，只看外观。"
      ],
      [
        "Horea bridge",
        "霍雷亚桥",
        "babos-palace",
        "Walk 2–5 min to the crossing. Spend 5–10 min by the river comparing the corner buildings, then cross north in daylight.",
        "步行 2–5 分钟到桥边。趁天亮留 5–10 分钟对比桥头建筑，再向北过桥。"
      ],
      [
        "Cetățuia cross",
        "采图亚山十字架",
        "",
        "Head west along Dragalina and take the open signed ascent. Budget 25–40 min uphill and 20 min at the viewpoint. Allow another 30 min to descend before dark. Skip the climb on icy steps.",
        "沿 Dragalina 街向西，按开放路标上山。上坡留 25–40 分钟，观景留 20 分钟。另留半小时在天黑前下山，台阶结冰就停在河边。"
      ]
    ]
  ],
  [
    "Family park break • 1–1½ h",
    "亲子公园 · 1–1.5 小时",
    "Keep everyone in Central Park. Give children a small hunt for a roof, its reflection and a fountain. No boat or event ticket needed.",
    "全程留在中央公园。让孩子依次找屋顶、水里的屋顶和喷泉。无需买船票或活动票。",
    [
      [
        "Casino pavilion",
        "Casino 展馆",
        "central-park-casino",
        "Begin outside in mid-morning. Give children 10 min to choose one roof detail to draw. No indoor access needed.",
        "上午稍晚从展馆外出发，留 10 分钟让孩子挑一处屋顶细节画下来，无需入馆。"
      ],
      [
        "Park lake",
        "公园湖畔",
        "central-park-casino",
        "Walk 3–5 min towards the water. Before lunch spend 15–25 min looking for the reflected roof from the path, keeping little ones away from the edge.",
        "往湖边走 3–5 分钟。午前留 15–25 分钟在步道上找屋顶倒影，牵好孩子远离水边。"
      ],
      [
        "Fountain benches",
        "喷泉长椅",
        "central-park-casino",
        "Loop back towards the Casino for 5–10 min. Finish with 15–25 min for a snack and sketch comparison, even if the fountain is off.",
        "沿湖折回展馆方向约 5–10 分钟。午餐前留 15–25 分钟吃点心、对照画稿，即使喷泉停喷水也能休息。"
      ]
    ]
  ],
  [
    "Village life & woodland • 5–6 h",
    "乡野与林缘 · 5–6 小时",
    "A rural heritage day starting and ending downtown. Verify both museum sites separately before choosing a date. Pack lunch and reserve daylight for the woods.",
    "从市中心往返，看特兰西瓦尼亚乡村生活。选日期前分别核对两个馆区开放情况，带上午餐，给林间路留足日光。",
    [
      [
        "Reduta museum",
        "Reduta 民族志博物馆",
        "the-ethnographic-museum-of-transylvania",
        "Start on Memorandumului at morning opening. Spend 45–60 min choosing a household tool to look for later. Check indoor admission at the desk.",
        "上午开馆时从 Memorandumului 街的展馆开始，向售票处确认门票。留 45–60 分钟挑一件农家用具，稍后去院落里找它。"
      ],
      [
        "Romulus Vuia park",
        "罗穆卢斯·武亚露天园",
        "romulus-vuia-national-ethnographic-park-2",
        "Allow 20–35 min by taxi including pickup. Before lunch spend 75–100 min comparing farmyards and the Cizer wooden church. Budget separately for park admission.",
        "打车连候车留 20–35 分钟。午前花 75–100 分钟对照农家院落与 Cizer 木教堂。另留园区门票预算。"
      ],
      [
        "Hoia woodland fork",
        "霍亚林间岔口",
        "hoia-baciu-forest",
        "After lunch return to the Nicolae Pătrașcu turn outside the museum. Allow 15–30 min uphill, 10 min at the first fork and 15–30 min back. No tour required. If the path is unclear, return early. Allow 30–45 min for pickup and a ride downtown.",
        "午后从园外折回 Nicolae Pătrașcu 街口。沿坡走 15–30 分钟，在首个林间岔口停 10 分钟，原路返回留 15–30 分钟。无需跟团，路迹不清就提前折返。候车和乘车回市区留 30–45 分钟。"
      ]
    ]
  ]
] as const;
const colours = ["#944729","#206443","#21578c","#8b5a05","#744188"];
const sources = [["https://clujtourism.ro/en/churches-and-monasteries/","Churches","教堂资料"],["https://gradinabotanica.ubbcluj.ro/en/map/","Garden plan","园区地图"],["https://gradinabotanica.ubbcluj.ro/en/opening-hours/","Greenhouse hours","温室时间"],["https://clujtourism.ro/en/portfolio/nation-heroes-cross-cetatuia-park/","Hilltop cross","山顶十字架"],["https://clujtourism.ro/en/portfolio/simion-barnutiu-central-park/","Central Park","中央公园"],["https://clujtourism.ro/portfolio/muzeul-etnografic-al-transilvaniei/","Reduta","民族志馆"],["https://clujtourism.ro/en/portfolio/romulus-vuia-national-ethnographic-park-2/","Open-air museum","露天园"],["https://www.ctpcj.ro/index.php/en/about-us/ticketing-en","CTP tickets","公交购票"],["https://digital-strategy.ec.europa.eu/en/policies/112","112","欧洲急救电话"]] as const;
const questions = [["Just one hour?","只有一小时怎么玩？","Stay in Museum Square for the obelisk and church. Skip Union Square and leave time to sit outside.","只走博物馆广场的方尖碑和教堂，省去统一广场，留点时间在露天座位休息。"],["Can I skip taxis?","不打车可以吗？","Walk routes 1–4 individually. For route 5 check CTP connections both ways before leaving Reduta and add waiting time.","前四线各自可以步行。第五线离开展馆前先查 CTP 往返安排，另加候车时间。"],["What works with a stroller?","推婴儿车怎么选？","Try the short lake walk. Turn around at the first uneven stretch and leave the hill steps for another day.","选公园湖畔短线，遇到不平路面就折回，避开上山台阶。"],["What if it rains?","下雨怎么办？","Start indoors at Reduta if open. Save the woodland for dry ground. Greenhouse hours can be shorter than garden hours.","Reduta 开馆时可先逛室内，等路面干了再进林。温室可能比植物园提早关门。"]] as const;

export async function generateMetadata({params}:Props) {
  const {locale} = await params;
  const zh = locale === 'zh';
  return pageMetadata(locale, '/cluj-travel-map',
    zh?'克卢日旅行地图｜老城、河岸与乡野五条路线':'Cluj-Napoca Travel Map | Five Walks from Town to Woodland',
    zh?'按时间挑选克卢日五条主题路线，查找十五站的步行衔接、亲子休息点与温室入场安排。':'Choose one of five Cluj routes. Plan 15 stops with walking times, family breaks, greenhouse entry tips and a woodland turnaround.');
}

const link = 'inline-flex items-center min-h-12 underline underline-offset-4 focus-visible:outline-2';
export default async function TravelMap({params}:Props) {
  const {locale} = await params;
  if(locale !== 'zh' && locale !== 'en') notFound();
  setRequestLocale(locale);
  const zh = locale === 'zh';
  return <>
    <Header/>
    <main>
      <header className="bg-[#234830] text-white px-5 pt-28 pb-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-6xl mb-5">{zh?'克卢日旅行地图：从老城到林缘的五条路线':'Cluj-Napoca travel map · Five routes from town to woodland'}</h1>
          <p className="leading-7">{zh?'只有一小时就去湖畔，想登高就从河桥开始。留半天看乡野，或把上午给老城和植物园二选一。各线时间从首站算起，含短休，接驳为规划预留。':'Take an hour by the lake or start at the river for a climb. Save half a day for rural heritage, or choose the old town or garden for a morning. Budgets start at the first stop and include short breaks. Transfers are planning estimates.'}</p>
        </div>
      </header>
      <article className="max-w-4xl mx-auto px-5 py-10 leading-7 wrap-anywhere">
        <div className="grid md:grid-cols-2 items-center gap-6">
          <figure>
          <svg viewBox="0 0 400 475" width="400" height="475" className="w-full h-auto max-w-lg mx-auto" role="img" aria-labelledby="map-title">
<title id="map-title">{zh?'克卢日分区示意，北在上。西北是林缘，南边是植物园。编号对应下方五线。':'Cluj districts, north up. Woodland northwest, garden south. Numbers match the walks below.'}</title>
<rect width="400" height="475" rx="20" fill="#faf4df"/>
<g fill="#d7e6ca"><path d="M8 96Q65 0 167 86L125 139H8Z"/><ellipse cx="108" cy="284" rx="94" ry="42"/><ellipse cx="238" cy="400" rx="105" ry="48"/></g>
<path d="M0 220Q115 246 214 193T400 155" fill="none" stroke="#a7d5e3" strokeWidth="15"/>
<g fill="#283e35" fontSize="16" fontWeight="600">
<text x="20" y="32">Cluj-Napoca</text><text x="353" y="34">↑ N</text>
<text x="20" y="69">Hoia</text><text x="108" y="76">Vuia</text><text x="193" y="90">Cetățuia</text>
<text x="280" y="133">Horea</text><text x="325" y="222">Babos</text>
<text x="15" y="204">Someșul Mic</text><text x="257" y="316">Unirii</text>
<text x="24" y="270">Central Park</text><text x="153" y="346">Reduta</text>
<text x="199" y="449">Botanica</text></g>
<g fill="#944729"><polyline points="304,285 274,252 239,243" fill="none" stroke="#944729" strokeWidth="4" strokeDasharray="6 5"/><circle cx="304" cy="285" r="16"/><text x="304" y="290" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">1.1</text><circle cx="274" cy="252" r="16"/><text x="274" y="257" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">1.2</text><circle cx="239" cy="243" r="16"/><text x="239" y="248" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">1.3</text></g>
<g fill="#206443"><polyline points="188,397 242,382 298,407" fill="none" stroke="#206443" strokeWidth="4" strokeDasharray="6 5"/><circle cx="188" cy="397" r="16"/><text x="188" y="402" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">2.1</text><circle cx="242" cy="382" r="16"/><text x="242" y="387" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">2.2</text><circle cx="298" cy="407" r="16"/><text x="298" y="412" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">2.3</text></g>
<g fill="#21578c"><polyline points="350,192 308,161 225,119" fill="none" stroke="#21578c" strokeWidth="4" strokeDasharray="6 5"/><circle cx="350" cy="192" r="16"/><text x="350" y="197" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">3.1</text><circle cx="308" cy="161" r="16"/><text x="308" y="166" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">3.2</text><circle cx="225" cy="119" r="16"/><text x="225" y="124" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">3.3</text></g>
<g fill="#8b5a05"><polyline points="111,294 52,306 108,324 155,290" fill="none" stroke="#8b5a05" strokeWidth="4" strokeDasharray="6 5"/><circle cx="111" cy="294" r="16"/><text x="111" y="299" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">4.1</text><circle cx="52" cy="306" r="16"/><text x="52" y="311" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">4.2</text><circle cx="155" cy="290" r="16"/><text x="155" y="295" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">4.3</text></g>
<g fill="#744188"><polyline points="186,311 208,217 123,104 47,106" fill="none" stroke="#744188" strokeWidth="4" strokeDasharray="6 5"/><circle cx="186" cy="311" r="16"/><text x="186" y="316" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">5.1</text><circle cx="123" cy="104" r="16"/><text x="123" y="109" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">5.2</text><circle cx="47" cy="106" r="16"/><text x="47" y="111" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">5.3</text></g>
</svg>
          <figcaption>{zh?'分区示意，站距和园内布局不按比例。请按现场路标行走。':'District sketch. Distances and park layouts are schematic. Follow local signs.'}</figcaption></figure>
          <nav aria-label={zh?'路线图例':'Route key'}>{routes.map((r,i)=>
            <a key={i} className="flex gap-3 items-center py-3 min-h-12 hover:underline focus-visible:outline-2" href={'#walk-'+i}>
              <span className="shrink-0 text-white text-center w-8 rounded-full" style={{backgroundColor:colours[i]}}>{i+1}</span>{r[zh?1:0]}
            </a>)}</nav>
        </div>
        {routes.map((r,i)=><section key={i} id={'walk-'+i} className="scroll-mt-24 mt-12 border-t pt-6">
          <h2 className="font-display text-3xl mb-4">{i+1} · {r[zh?1:0]}</h2>
          <p>{r[zh?3:2]}</p>
          <ol className="mt-4 grid gap-4 md:grid-cols-3">{r[4].map((s,j)=>
            <li key={j} className="p-4 rounded-xl border border-[var(--border-color)]">
              <h3 className="font-display text-xl mb-2">{i+1}.{j+1} {s[zh?1:0]}</h3>
              <p>{s[zh?4:3]}</p>
              <a className={link} href={'/'+locale+(s[2]?'/guides/'+s[2]:'')}>{zh?'查看相关指南':'Related guide'} · {i+1}.{j+1}</a>
            </li>)}</ol>
          {i===2 && <aside className="mt-6 rounded-xl border border-[var(--border-color)] p-4 space-y-3">
            <h3 className="font-display text-xl">{zh?'想沿路解谜？马加什国王寻宝游戏':'Prefer puzzles? King Matthias Treasure Hunt'}</h3>
            <p>{zh?'上面三站可免费自走。想边逛边解谜，可另选这款约 90–120 分钟的付费离线游戏，沿游戏自己的路线探索采图亚山和克卢日市内景点。费用仅用于自助游戏，不是公园门票，也不含导游。付款前请核对游戏语言、起点和下载说明。':'Walk the three stops above for free. For a puzzle walk, the paid offline game follows its own route through Cluj-Napoca, including Cetățuia Hill, in about 90–120 minutes. You pay for a self-guided game. No park ticket or guide is included. Check the language, starting point and download instructions before booking.'}</p>
            <p className="text-sm leading-6">{zh?'通过下方推广链接预订，本站可能获得佣金。':'We may earn a commission if you book through this affiliate link.'}</p>
            <a href={'https://hk.trip.com/things-to-do/detail/106970801/?Allianceid=7974128&SID=339471119&trip_sub1=&trip_sub3=D22931953'}
              rel="sponsored" className="flex w-full sm:max-w-[320px] min-h-[64px] items-center justify-center rounded-xl bg-[#234830] hover:bg-[#16321f] text-white text-center text-lg font-bold px-3 py-3 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-amber-500">
              {zh?'在 Trip.com 查看游戏价格':'Check game price on Trip.com'}
            </a>
          </aside>}
        </section>)}
        <h2 className="font-display text-3xl mt-12 mb-4">{zh?'出发前':'Before setting out'}</h2>
        <p>{zh?'夏天先走山坡，午间到树荫下休息。提前保存园图、保险和证件副本，按国籍核对入境要求。CTP 售票机可看现金或刷卡选项，另备少量列伊。按设备备欧式两圆脚转接头。紧急情况拨 112。':'In summer climb early and take a shaded lunch break. Save maps, insurance and ID copies offline and check entry rules for your passport. Look for cash or card options at CTP machines and carry spare lei. Pack a European two-pin adapter if needed. Call 112 in an emergency.'}</p>
        <div className="flex flex-wrap gap-x-5">{sources.map(s=><a className={link} key={s[0]} href={s[0]}>{s[zh?2:1]}</a>)}</div>
        <h2 className="font-display text-3xl mt-10">{zh?'常见问题':'Common questions'}</h2>
        {questions.map(q=><div key={q[0]}><h3 className="font-bold mt-5">{q[zh?1:0]}</h3><p>{q[zh?3:2]}</p></div>)}
      </article>
    </main>
    <Footer/>
  </>;
}
