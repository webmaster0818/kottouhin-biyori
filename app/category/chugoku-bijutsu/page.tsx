import Link from "next/link";
import { Metadata } from "next";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import PublishedPriceTable, { yen, type PriceGroup } from "@/app/components/PublishedPriceTable";

export const metadata: Metadata = {
  title: "中国美術の買取・査定｜中国書画・陶磁器・硯の公開価格29件と買取業者6社の比較｜骨董品買取びより",
  description: "中国美術・中国骨董の買取価格を、緑和堂・日晃堂・八光堂・福ちゃんの公式サイトで確認した29件（7,000円〜480万円）で掲載。中国書画・陶磁器・文房具・漆器の価格の幅、中国美術を扱う買取業者6社の比較、査定前の確認点をご説明します（2026年12月15日確認）。",
  alternates: { canonical: "/category/chugoku-bijutsu" },
};


const priceGroups: PriceGroup[] = [
  {
    name: "書画・拓本",
    rows: [
      { item: "斉白石 掛軸", shop: "緑和堂", kind: "参考買取価格", price: 4800000, url: "https://www.ryokuwado.com/genre-list/chinese-art-t/" },
      { item: "斉白石 掛軸", shop: "八光堂", kind: "買取相場価格", price: 4500000, url: "https://www.hakkoudo.com/chinese-kottou/" },
      { item: "李鱓 画帳", shop: "八光堂", kind: "買取相場価格", price: 3500000, url: "https://www.hakkoudo.com/chinese-kottou/chinese-bijyutsu/" },
      { item: "拓本 三希堂法帖", shop: "緑和堂", kind: "参考買取価格", price: 1000000, url: "https://www.ryokuwado.com/genre-list/chinese-art-t/" },
      { item: "仇英 巻物", shop: "八光堂", kind: "買取相場価格", price: 800000, url: "https://www.hakkoudo.com/chinese-kottou/chinese-bijyutsu/" },
      { item: "王成喜『葡萄図』", shop: "緑和堂", kind: "参考買取価格", price: 300000, url: "https://www.ryokuwado.com/genre-list/chinese-art-t/" },
      { item: "楼閣人物図", shop: "緑和堂", kind: "買取価格", date: "2026年7月14日", price: 70000, url: "https://www.ryokuwado.com/genre/chinese-art/" },
      { item: "斎良已『墨蝦』", shop: "緑和堂", kind: "買取価格", date: "2026年6月14日", price: 60000, url: "https://www.ryokuwado.com/genre/chinese-art/" },
      { item: "高式熊 掛軸", shop: "日晃堂", kind: "買取参考価格", price: 30000, url: "https://nikkoudou-kottou.com/results/china-kottou/" },
    ],
  },
  {
    name: "陶磁器",
    rows: [
      { item: "大清乾隆年製 辰砂花瓶", shop: "八光堂", kind: "買取相場価格", price: 3800000, url: "https://www.hakkoudo.com/chinese-kottou/chinese-bijyutsu/" },
      { item: "傅堯笙 跨虎図 粉彩陶板衝立", shop: "日晃堂", kind: "買取参考価格", price: 1000000, url: "https://nikkoudou-kottou.com/results/china-kottou/" },
      { item: "李達『油滴天目茶碗』", shop: "緑和堂", kind: "買取価格", date: "2026年4月16日", price: 500000, url: "https://www.ryokuwado.com/genre/chinese-art/" },
      { item: "粉彩耳付花瓶 乾隆年製", shop: "八光堂", kind: "買取相場価格", price: 400000, url: "https://www.hakkoudo.com/chinese-kottou/chinese-bijyutsu/" },
      { item: "大明年製 染付 飾皿", shop: "緑和堂", kind: "買取価格", date: "2026年5月17日", price: 200000, url: "https://www.ryokuwado.com/genre/chinese-art/" },
      { item: "染付芙蓉手皿", shop: "緑和堂", kind: "買取価格", date: "2026年12月5日", price: 100000, url: "https://www.ryokuwado.com/genre/ceramics/chinese-ceramics/" },
      { item: "唐物青磁水指", shop: "日晃堂", kind: "買取参考価格", price: 40000, url: "https://nikkoudou-kottou.com/results/china-kottou/" },
      { item: "辰砂花瓶（作家名なし）", shop: "日晃堂", kind: "買取参考価格", price: 7000, url: "https://nikkoudou-kottou.com/results/china-kottou/" },
    ],
  },
  {
    name: "文房具・急須",
    rows: [
      { item: "唐墨（曹素功・紫玉光ほか）", shop: "緑和堂", kind: "買取価格", date: "2026年8月31日", price: 140000, url: "https://www.ryokuwado.com/genre/chinese-art/" },
      { item: "宋坑端渓長方硯", shop: "緑和堂", kind: "参考買取価格", price: 100000, url: "https://www.ryokuwado.com/genre-list/chinese-art-t/" },
      { item: "急須（中国で購入した品）", shop: "福ちゃん", kind: "買取価格", price: 60000, url: "https://www.fuku-chan.info/kottou/china-kottou/" },
      { item: "唐物朱泥急須", shop: "日晃堂", kind: "買取参考価格", price: 30000, url: "https://nikkoudou-kottou.com/results/china-kottou/" },
      { item: "元記銘 朱泥急須 獅球壷", shop: "緑和堂", kind: "買取価格", date: "2026年12月12日", price: 20000, url: "https://www.ryokuwado.com/genre/chinese-art/" },
      { item: "中国瓢硯（時代物）", shop: "日晃堂", kind: "買取参考価格", price: 8000, url: "https://nikkoudou-kottou.com/results/china-kottou/" },
    ],
  },
  {
    name: "漆器・銅器",
    rows: [
      { item: "堆黒 四段重箱", shop: "八光堂", kind: "買取相場価格", price: 1400000, url: "https://www.hakkoudo.com/chinese-kottou/chinese-bijyutsu/" },
      { item: "香炉（中国骨董）", shop: "福ちゃん", kind: "買取価格", price: 510000, url: "https://www.fuku-chan.info/kottou/china-kottou/" },
      { item: "堆朱 人物図 皿", shop: "緑和堂", kind: "参考買取価格", price: 200000, url: "https://www.ryokuwado.com/genre-list/chinese-art-t/" },
      { item: "饕餮文三足銅香炉", shop: "日晃堂", kind: "買取参考価格", price: 200000, url: "https://nikkoudou-kottou.com/results/china-kottou/" },
      { item: "大明宣徳年製 青銅香炉", shop: "日晃堂", kind: "買取参考価格", price: 35000, url: "https://nikkoudou-kottou.com/results/china-kottou/" },
      { item: "堆朱花瓶", shop: "日晃堂", kind: "買取参考価格", price: 30000, url: "https://nikkoudou-kottou.com/results/china-kottou/" },
    ],
  },
];

const CHECKED = "2026年12月15日";
const allRows = priceGroups.flatMap((g) => g.rows);
const priceOf = (rows: { price: number }[]) => rows.map((r) => r.price);
const rangeText = (rows: { price: number }[]) => `${yen(Math.min(...priceOf(rows)))}〜${yen(Math.max(...priceOf(rows)))}`;

const shops = [
  { name: "古美術八光堂", slug: "hakkoudo", handles: "中国骨董・中国書画・中国美術・李朝・香木の買取ページを分けて掲載", method: "出張・店頭・メール／LINE査定", fee: "相談・出張・査定料は無料" },
  { name: "緑和堂", slug: "ryokuwado", handles: "中国掛軸・印材・書道具・堆朱・青銅器・龍泉窯・景徳鎮窯などを買取対象として掲載。買取日と地域つきの実績を公開", method: "店頭・出張・宅配", fee: "査定・鑑定料、出張費は無料" },
  { name: "日晃堂", slug: "nikkoudou", handles: "中国骨董の買取参考価格の一覧を公開（香炉・急須・堆朱・掛軸など）", method: "出張・店頭・宅配", fee: "査定料・出張費は無料" },
  { name: "福ちゃん", slug: "fukuchan", handles: "鶏血石・青銅器・青磁器・朱泥・堆朱・硯などを掲載。欠けのある陶磁器や真贋不明の品も査定", method: "出張・宅配・店舗", fee: "出張買取の手数料は無料" },
  { name: "バイセル", slug: "buysell", handles: "骨董品の買取品目に中国美術の専用ページを掲載", method: "出張・店頭・宅配", fee: "出張料・査定料は無料" },
  { name: "ウリエル", slug: "uriel", handles: "骨董品の買取品目に中国美術を掲載", method: "出張が中心・川崎の店舗（予約制）", fee: "査定料・出張費用は無料" },
];

const artistLinks = [
  ["qi-baishi", "斉白石"], ["go-shoseki", "呉昌碩"], ["cho-taisen", "張大千"], ["xu-beihong", "徐悲鴻"], ["fu-baoshi", "傅抱石"],
  ["li-keran", "李可染"], ["huang-binhong", "黄賓虹"], ["pan-tianshou", "潘天寿"], ["bun-choumei", "文徴明"], ["hachidai-sanjin", "八大山人"],
];
const itemLinks = [
  ["/category/seiji/", "青磁の買取"], ["/category/hisui/", "翡翠の買取"], ["/category/inzai/", "印材の買取"], ["/category/shodougu/", "書道具の買取"],
  ["/category/kouro/", "香炉の買取"], ["/category/kouboku/", "香木の買取"], ["/category/kyusu/", "急須の買取"], ["/category/kakejiku/", "掛軸の買取"],
  ["/category/chugoku-kitte/", "中国切手の買取"], ["/learn/chugokuga/", "中国画の見方"],
];

const faqs = [
  { q: "中国美術の買取相場はいくらですか？", a: `買取業者4社が公式サイトで公開している価格から選んだ${allRows.length}件では、${rangeText(allRows)}と幅があります。高額例として、八光堂は銅製仏像に3,000万円の買取相場価格を掲載しています。${priceGroups.map((g) => `${g.name}は${rangeText(g.rows)}`).join("、")}です（${CHECKED}確認）。買取相場価格や買取参考価格として掲載された値を含み、同じ金額での買取を約束するものではありません。` },
  { q: "中国書画は作者が分からなくても査定できますか？", a: "査定を依頼できます。緑和堂は中国美術の買取ページで、作家名や年代が分からない品にも対応すると案内しています。落款・印章、画面全体、表装の裏、箱の書き込みを写真に撮って送ると、相談が進めやすくなります。" },
  { q: "箱や由来の資料がない中国美術も売れますか？", a: "八光堂は公式サイトのよくある質問で、中国美術品には箱のないものも多く見受けられると説明し、箱や由来が分からない品の査定を受け付けています。残っている箱・領収書・手紙があれば、品物と一緒に提示してください。" },
  { q: "中国旅行の土産品でも査定してもらえますか？", a: "緑和堂は公式サイトのよくある質問で、旅行の際に買った土産品も査定の対象と案内しています。福ちゃんの買取実績にも、中国で購入した急須を6万円で買い取った例があります。" },
  { q: "汚れた香炉や青銅器は洗ってから査定に出すほうがよいですか？", a: "洗わずに、そのまま査定に出してください。八光堂は中国美術の査定について、洗ったり修復したりせず、そのままの状態で相談するよう案内しています。" },
];

const SITE_URL = "https://kottokaitori-biyori.com";
const PAGE_URL = `${SITE_URL}/category/chugoku-bijutsu/`;
const schemas = [
  { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "中国美術", item: PAGE_URL },
  ] },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
];

const categories = [
  {
    name: "中国絵画・書画",
    description: "中国絵画には、水墨画、花鳥画、山水画、人物画など多様な種類があります。近代の斉白石、張大千、呉昌碩、徐悲鴻らの作品が知られています。公開価格では、斉白石の掛軸が緑和堂で480万円（参考買取価格）、八光堂で450万円（買取相場価格）です。作者の落款・印章と、箱や来歴の資料を一緒に確認します。",
    artists: ["斉白石", "張大千", "呉昌碩", "徐悲鴻", "傅抱石", "李可染"],
  },
  {
    name: "中国陶磁器",
    description: "宋代の青磁・白磁、元代の青花（染付）、明代の五彩、清代の粉彩など、時代と窯によって種類が分かれます。緑和堂は、宮廷の窯で焼かれた官窯の作品は民間用の窯の作品より高い評価が付くと説明しています。一方で乾隆帝時代の銘款を模した作品が多く、本物は極めて稀とも記載しています。底の銘だけで判断せず、実物の査定を受けてください。",
    artists: [],
  },
  {
    name: "翡翠・玉器",
    description: "中国では、翡翠（ひすい）は「玉」として古くから珍重されてきました。特に、ミャンマー産の緑色が濃く透明度の高い翡翠は「琅玕（ろうかん）」と呼ばれます。査定では、色と透明度、彫りの細工、樹脂の含浸や染色の有無が確認されます。",
    artists: [],
  },
  {
    name: "中国書道具",
    description: "硯（端渓硯・歙州硯）、墨（古墨）、筆、紙の文房四宝に加え、水滴・筆架・印材（鶏血石・田黄石）なども対象になります。公開価格では、曹素功などの唐墨が14万円、宋坑の端渓長方硯が10万円です（いずれも緑和堂）。墨や硯の箱に書かれた銘も写真に撮ってください。",
    artists: [],
  },
  {
    name: "紫砂壺（しさこ）",
    description: "中国茶を淹れるための紫砂（しさ）の急須は、宜興（ぎこう）で作られるものが最も有名です。明代の時大彬、清代の陳鳴遠、近代の顧景舟らの名が知られています。作者の名の入った品でも価格には差があり、緑和堂の一覧には「陳鳴遠 作『紫砂壺』」1万円の例があります。蓋裏・底・把手の印を確認してください。",
    artists: ["顧景舟", "時大彬", "陳鳴遠", "蒋蓉"],
  },
  {
    name: "仏像・仏教美術",
    description: "金銅仏、木彫仏、石仏のほか、チベット仏教の仏像や仏画があります。八光堂の中国骨董のページでは、銅製仏像に3,000万円、硯屏のチベット仏画に10万円の買取相場価格が掲載されています。台座や光背が外れている場合も、一緒に保管してください。",
    artists: [],
  },
];

const marketTrends = [
  "緑和堂は、過去に国外へ持ち出された美術品を中国で買い戻す動きがあると説明しています。中国美術品の市場は少し落ち着きを見せてきたものの、日本の美術品に比べて価格が高い状況が続いているとしています。",
  "福ちゃんは、2007年に中国で、1911年以前に作られた文物の持ち出しが禁止になったと説明しています。そのため、20年以上前から日本にある品は、購入した当時より価値が高くなっていることがあるとしています。",
  "贋作も多く、見極めが難しい分野です。福ちゃんの中国骨董のページにも、その旨が記載されています。銘や落款だけで判断せず、複数の業者で実物の査定を受けてください。",
];

export default function ChugokuBijutsuPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF7F2]">
      {schemas.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <SiteHeader />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#E0D5C8]">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <nav className="text-xs text-[#8B7D72]">
              <Link href="/" className="hover:text-[#8B4513] transition">ホーム</Link>
              <span className="mx-2">/</span>
              <Link href="/#category" className="hover:text-[#8B4513] transition">品目別</Link>
              <span className="mx-2">/</span>
              <span className="text-[#5C4A3A]">中国骨董品・中国美術品</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="bg-[#3B2416] text-white">
          <div className="max-w-4xl mx-auto px-4 py-14 md:py-20 text-center">
            <h1 className="font-serif-jp text-3xl md:text-4xl font-bold mb-6 leading-tight">
              中国美術・中国骨董の買取と査定<br className="hidden md:inline" />公開価格と買取業者の比較
            </h1>
            <p className="text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed">
              中国書画・陶磁器・文房具・漆器の公開価格と、中国美術を扱う買取業者、査定前の確認点をご説明します。
            </p>
          </div>
        </section>

        {/* 価格の即答・公開価格の表 */}
        <section className="pt-12 md:pt-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white border-2 border-[#C9A96E]/50 rounded p-5 md:p-6 mb-10">
              <p className="font-serif-jp font-bold text-[#2C1810] mb-2">中国美術の公開買取価格は、下の表の{allRows.length}件で{rangeText(allRows)}です。高額例には銅製仏像の3,000万円があります</p>
              <p className="text-sm md:text-base text-[#5C4A3A] leading-relaxed">
                緑和堂・日晃堂・八光堂・福ちゃんの公式サイトに掲載された中国美術の価格から{allRows.length}件を選んで分類すると、{priceGroups.map((g) => `${g.name}は${rangeText(g.rows)}（${g.rows.length}件）`).join("、")}です。同じ「辰砂花瓶」でも7,000円と380万円の例があり、時代・作者・銘の真贋と状態で大きく変わります。表のほかに、八光堂は銅製仏像に3,000万円、緑和堂は清時代の青磁に1,800万円を高額例として掲載しています（{CHECKED}確認）。
              </p>
            </div>
            <div className="mb-6 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">中国書画・陶磁器・文房具の公開買取価格{allRows.length}件</h2>
            </div>
            <PublishedPriceTable groups={priceGroups} caption={`各社の公式サイトに掲載された価格から抜粋して分類（中国切手・古銭は除く・${CHECKED}確認）`} />
            <p className="text-xs text-[#8B7D72] mt-3 leading-relaxed">※ 「買取相場価格」「買取参考価格」「参考買取価格」は各社の表記で、掲載時点の参考の価格です。各社とも、状態や相場によって価格が変わると記載しています。</p>
          </div>
        </section>

        {/* 業者の比較 */}
        <section className="pt-12 md:pt-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-6 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">中国美術を扱う買取業者{shops.length}社の比較</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[640px] bg-white">
                <thead><tr className="bg-[#F5ECD7] text-[#5C4A3A]">
                  <th scope="col" className="text-left font-bold p-3 border border-[#E0D5C8]">業者</th><th scope="col" className="text-left font-bold p-3 border border-[#E0D5C8]">中国美術の取り扱い（公式サイト）</th><th scope="col" className="text-left font-bold p-3 border border-[#E0D5C8]">買取方法</th><th scope="col" className="text-left font-bold p-3 border border-[#E0D5C8]">査定の費用</th>
                </tr></thead>
                <tbody>
                  {shops.map((c) => (
                    <tr key={c.slug} className="align-top">
                      <td className="p-3 border border-[#E0D5C8] font-bold"><Link href={`/review/${c.slug}/`} className="text-[#8B4513] underline hover:no-underline">{c.name}</Link></td>
                      <td className="p-3 border border-[#E0D5C8] text-[#5C4A3A]">{c.handles}</td>
                      <td className="p-3 border border-[#E0D5C8] text-[#5C4A3A]">{c.method}</td>
                      <td className="p-3 border border-[#E0D5C8] text-[#5C4A3A]">{c.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#8B7D72] mt-3 leading-relaxed">※ 取り扱いは各社の公式サイトで{CHECKED}に確認しました。掲載順は優劣を示すものではありません。日晃堂・福ちゃん・バイセルは、いずれもBuySell Technologiesのグループです。</p>
          </div>
        </section>

        {/* 品目別解説 */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">中国骨董品の品目と特徴</h2>
            </div>
            <div className="space-y-6">
              {categories.map((c, i) => (
                <article key={i} className="bg-white rounded border border-[#E0D5C8] p-6 md:p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif-jp text-xl font-bold text-[#8B4513]">{c.name}</h3>
                  </div>
                  <p className="text-[#5C4A3A] leading-relaxed text-sm mb-3">{c.description}</p>
                  {c.artists.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {c.artists.map((a) => (
                        <span key={a} className="text-xs bg-[#FAF7F2] text-[#8B4513] px-3 py-1 rounded-sm border border-[#E0D5C8]">{a}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 市場動向 */}
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">中国美術品市場の動向</h2>
            </div>
            <div className="bg-[#FAF7F2] rounded border border-[#E0D5C8] p-6 md:p-8">
              <ul className="space-y-4">
                {marketTrends.map((t, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#C9A96E] shrink-0 mt-0.5">・</span>
                    <p className="text-[#5C4A3A] leading-relaxed text-sm">{t}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 高く売るポイント */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">中国骨董品を高く売るポイント</h2>
            </div>
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-8">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 shrink-0 rounded-sm bg-[#8B4513] text-white flex items-center justify-center font-bold text-sm">1</span>
                  <div><h4 className="font-bold text-[#2C1810] mb-1">中国美術の買取実績を公開している業者に依頼する</h4><p className="text-sm text-[#5C4A3A] leading-relaxed">緑和堂・日晃堂・八光堂は、中国美術の価格を公式サイトに掲載しています。お手元の品と近い分類の実績がある業者を選ぶと、提示された金額を比べやすくなります。</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 shrink-0 rounded-sm bg-[#8B4513] text-white flex items-center justify-center font-bold text-sm">2</span>
                  <div><h4 className="font-bold text-[#2C1810] mb-1">複数の業者から見積もりを取る</h4><p className="text-sm text-[#5C4A3A] leading-relaxed">同じグループの業者だけでなく、運営会社の異なる業者にも依頼してください。書画・陶磁器・文房具が混ざっている場合は、一式の合計額に加えて品物ごとの金額も確認します。</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 shrink-0 rounded-sm bg-[#8B4513] text-white flex items-center justify-center font-bold text-sm">3</span>
                  <div><h4 className="font-bold text-[#2C1810] mb-1">付属品や来歴を整理する</h4><p className="text-sm text-[#5C4A3A] leading-relaxed">箱書き、鑑定書、購入時の領収書、展覧会図録など、品物の来歴を示す資料は、査定の際に一緒に提示してください。書画は落款・印章、陶磁器は底の銘、硯と墨は箱の銘も写真に撮っておきます。</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-12 md:pb-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-6 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">中国美術の買取・査定のよくある質問</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="bg-white rounded border border-[#E0D5C8] p-5 md:p-6">
                  <h3 className="font-bold text-[#2C1810] mb-2">{f.q}</h3>
                  <p className="text-sm text-[#5C4A3A] leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
            <h2 className="font-serif-jp text-xl font-bold text-[#2C1810] mt-10 mb-3">中国書画の作家別・品目別のページ</h2>
            <div className="flex flex-wrap gap-2">
              {artistLinks.map(([slug, name]) => (
                <Link key={slug} href={`/artist/${slug}/`} className="text-sm bg-white text-[#8B4513] px-3 py-1.5 rounded-sm border border-[#E0D5C8] hover:underline">{name}の買取</Link>
              ))}
              {itemLinks.map(([href, name]) => (
                <Link key={href} href={href} className="text-sm bg-white text-[#8B4513] px-3 py-1.5 rounded-sm border border-[#E0D5C8] hover:underline">{name}</Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#3B2416] text-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-serif-jp text-2xl md:text-3xl font-bold mb-4">
              中国骨董品の価値を無料査定でご確認ください
            </h2>
            <p className="text-amber-200 mb-8">
              専門業者の査定で、お持ちの中国美術品の適正価格を確認できます。
            </p>
            <Link href="/#ranking" className="inline-block bg-[#C9A96E] hover:bg-[#B8975C] text-[#2C1810] font-bold px-10 py-4 rounded transition text-lg">
              おすすめの業者を確認する
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
