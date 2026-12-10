import Link from "next/link";
import { Metadata } from "next";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import RelatedGuides from "@/app/components/RelatedGuides";
import companies from "@/data/companies.json";
import artists from "@/data/artists.json";

export const metadata: Metadata = {
  title: "人間国宝の作品の買取｜作家14名の公開買取価格（出典を記載）と共箱・証紙など査定で見られる点【2026年12月】｜骨董品買取びより",
  description: "人間国宝（重要無形文化財保持者）の作品の買取価格を、緑和堂・六角堂が公式サイトで公開している買取実績・参考買取価格で作家14名分確認しました（濱田庄司・島岡達三・松井康成・加藤孝造・松田権六・志村ふくみなど）。分野別の主な作家と、共箱・証紙など査定で見られる点もご説明します。",
  alternates: { canonical: "/guide/ningen-kokuhou" },
};

const hikakaku = companies.find((c) => c.id === "hikakaku")!;

// 人間国宝の作家のうち、公開された買取価格を作家ページに出典つきで掲載している作家（価格は data/artists.json の priceRange をそのまま表示）
const priceRows = [
  { slug: "hamada-shoji", field: "陶芸（民芸陶器）", source: "緑和堂の買取実績11件（2026年12月8日確認）" },
  { slug: "shimaoka-tatsuzo", field: "陶芸（民芸陶器・縄文象嵌）", source: "緑和堂の買取実績20件（2026年11月21日確認）" },
  { slug: "kinjo-jiro", field: "陶芸（琉球陶器）", source: "緑和堂の買取実績14件（2026年11月20日確認）" },
  { slug: "isezaki-jun", field: "陶芸（備前焼）", source: "緑和堂の買取実績14件（2026年11月21日確認）" },
  { slug: "matsui-kosei", field: "陶芸（練上手）", source: "緑和堂の買取実績13件（2026年11月21日確認）" },
  { slug: "kato-kozo", field: "陶芸（瀬戸黒）", source: "緑和堂の買取実績10件（2026年11月21日確認）" },
  { slug: "yoshita-minori", field: "陶芸（釉裏金彩）", source: "緑和堂の買取実績6件（2026年11月21日確認）" },
  { slug: "nakajima-hiroshi", field: "陶芸（青磁）", source: "緑和堂の買取実績4件・すべて湯呑とぐい呑（2026年12月7日確認）" },
  { slug: "ito-sekisui", field: "陶芸（無名異焼）", source: "緑和堂の買取実績3件（2026年11月22日確認）" },
  { slug: "yamada-jozan", field: "陶芸（常滑焼・急須）", source: "緑和堂の買取実績2件（2026年11月23日確認）" },
  { slug: "matsuda-gonroku", field: "漆芸（蒔絵）", source: "緑和堂の買取実績1件（2026年11月21日確認）" },
  { slug: "otomaru-kodo", field: "漆芸（彫漆）", source: "緑和堂の買取実績4件（2026年11月22日確認）" },
  { slug: "mae-fumio", field: "漆芸（沈金）", source: "緑和堂の買取実績1件（2026年11月22日確認）" },
  { slug: "shimura-fukumi", field: "染織（紬織）", source: "六角堂の参考買取価格2点（2026年11月1日確認）。個別の取引記録ではありません" },
].map((r) => {
  const a = artists.find((x) => x.slug === r.slug)!;
  return { ...r, name: a.name, price: a.priceRange };
});

const fields = [
  {
    name: "陶芸",
    description: "人間国宝の作品の中で、最も買取の需要が高いジャンルです。茶碗・花器・皿などの陶磁器作品は、コレクターや茶道の愛好者からの需要が安定しています。特に、志野・備前・萩・唐津・有田などの伝統的な窯の人間国宝の作品は、高額査定が期待できます。",
    artists: [
      { name: "荒川豊蔵", note: "志野焼。桃山時代の志野を再興", specialty: "志野" },
      { name: "金重陶陽", note: "備前焼。備前焼中興の祖と称される", specialty: "備前" },
      { name: "三輪壽雪（十一代三輪休雪）", note: "萩焼。白萩の独自世界", specialty: "萩" },
      { name: "濱田庄司", note: "民藝運動の中心人物。益子焼を代表する陶芸家", specialty: "益子" },
      { name: "富本憲吉", note: "色絵磁器。独自の文様を確立した近代陶芸の作家", specialty: "色絵" },
      { name: "清水卯一", note: "鉄釉の独自技法", specialty: "鉄釉" },
      { name: "島岡達三", note: "縄文象嵌の技法", specialty: "象嵌" },
      { name: "加藤土師萌", note: "色絵磁器の名手", specialty: "色絵磁器" },
    ],
  },
  {
    name: "漆芸",
    description: "蒔絵・沈金・螺鈿などの漆芸技法は日本独自の伝統工芸であり、人間国宝の作品は国内外で高い評価を受けています。香合・棗・硯箱・文箱など、用途に応じた多彩な作品があります。",
    artists: [
      { name: "松田権六", note: "蒔絵の第一人者", specialty: "蒔絵" },
      { name: "大場松魚", note: "蒔絵。金銀の繊細な表現", specialty: "蒔絵" },
      { name: "前大峰", note: "沈金。能登の伝統技法", specialty: "沈金" },
    ],
  },
  {
    name: "染織",
    description: "着物や帯の制作技法で認定された人間国宝の作品は、着物のコレクターから高い需要があります。証紙や共箱の有無が、査定額を大きく左右します。",
    artists: [
      { name: "志村ふくみ", note: "紬織。草木染の第一人者", specialty: "紬織" },
      { name: "羽田登喜男", note: "友禅。京友禅と加賀友禅の融合", specialty: "友禅" },
    ],
  },
  {
    name: "金工・彫金",
    description: "鍛金・鋳金・彫金など金属加工の技法で認定された人間国宝の作品も、美術品として高い評価を受けています。花器・香炉・茶釜などが代表的な作品です。",
    artists: [
      { name: "高橋敬典", note: "茶の湯釜。山形鋳物の伝統", specialty: "茶釜" },
      { name: "大角幸枝", note: "鍛金。銀器の繊細な造形", specialty: "鍛金" },
    ],
  },
];

const sellingTips = [
  {
    title: "共箱・証紙を必ず揃える",
    text: "人間国宝の作品では、共箱（作家本人が箱書きをした箱）と証紙の有無が、査定額を大きく左右します。共箱は作者を裏づける資料として重視されます。箱や袋、包み紙も処分せずに保管してください。",
  },
  {
    title: "専門性の高い業者に依頼する",
    text: "陶芸作品は陶磁器の専門業者、着物は着物の専門業者への依頼を検討してください。",
  },
  {
    title: "複数の業者から見積もりを取る",
    text: "人間国宝の作品は、業者によって在庫状況や販路が異なるため、査定額に差が出ることがあります。3社以上に査定を依頼し、最も高い金額を提示した業者に売却することが基本です。ヒカカク！では、一括で複数の業者に査定を依頼できます。",
  },
  {
    title: "ご自身でクリーニングを行わない",
    text: "人間国宝の作品は繊細なものが多く、専門知識のないクリーニングによって傷が付くおそれがあります。特に、漆芸品は水拭きで漆が傷む場合があり、陶芸品は研磨剤で釉薬が削れる場合があります。現状のまま査定に出してください。",
  },
];

export default function NingenKokuhouPage() {
  return (
    <>
      {/* JSONLD_INJECTED_v1 #0 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホーム\",\"item\":\"https://kottokaitori-biyori.com\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"人間国宝・帝室技芸員作品の買取\",\"item\":\"https://kottokaitori-biyori.com/guide/ningen-kokuhou/\"}]}" }} />
      {/* JSONLD_INJECTED_v1 #1 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"人間国宝・帝室技芸員作品の買取\",\"description\":\"人間国宝・帝室技芸員作品の買取 を専門家視点で解説\",\"datePublished\":\"2026-05-23T00:00:00+09:00\",\"dateModified\":\"2026-12-10T00:00:00+09:00\",\"author\":{\"@type\":\"Organization\",\"name\":\"骨董品買取びより\",\"url\":\"https://kottokaitori-biyori.com/about/\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"骨董品買取びより\",\"url\":\"https://kottokaitori-biyori.com\"},\"mainEntityOfPage\":{\"@type\":\"WebPage\",\"@id\":\"https://kottokaitori-biyori.com/guide/ningen-kokuhou/\"}}" }} />
    <div className="flex flex-col min-h-screen bg-[#FAF7F2]">
      <SiteHeader />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#E0D5C8]">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <nav className="text-xs text-[#8B7D72]">
              <Link href="/" className="hover:text-[#8B4513] transition">ホーム</Link>
              <span className="mx-2">/</span>
              <span className="text-[#5C4A3A]">人間国宝の作品買取</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="bg-[#3B2416] text-white">
          <div className="max-w-4xl mx-auto px-4 py-14 md:py-20 text-center">
            <h1 className="font-serif-jp text-3xl md:text-4xl font-bold mb-6 leading-tight">
              人間国宝の作品の買取<br className="hidden md:inline" />作家別の公開買取価格と査定のポイント
            </h1>
            <p className="text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed">
              重要無形文化財保持者（人間国宝）の作品は、<br className="hidden md:inline" />
              高い芸術性と希少性から、高額査定が期待できます。
            </p>
          </div>
        </section>

        {/* 人間国宝とは */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            {/* 要点 */}
            <div className="bg-[#FAF7F2] border-2 border-[#C9A96E]/50 rounded p-5 md:p-6 mb-8">
              <p className="font-serif-jp font-bold text-[#2C1810] mb-2">人間国宝の作品の買取価格は、作家14名の公開例で5,000円〜100万円です（最高額は松田権六の蒔絵作品1件）。作家・器種・共箱や証紙の有無で評価が大きく変わります。</p>
              <p className="text-sm md:text-base text-[#5C4A3A] leading-relaxed">
                分野（陶芸・漆芸・染織・金工）ごとに作品の種類と評価のされ方が異なり、一律の買取相場は示せません。共箱・証紙は作者を裏づける資料として重視されます。作家別の公開オークションの落札実績は、<Link href="/guide/sakka-souba/" className="text-[#8B4513] underline">作家別の落札実績インデックス</Link>（出典・確認日を記載）でご確認いただけます。故人となった人間国宝の作品は、新たな作品が制作されないことによる希少性から、市場価値が上昇する傾向にあります。高額での売却のためには、専門性の高い業者3社以上から見積もりを取ることが基本です。
              </p>
            </div>
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-8 mb-8">
              <h2 className="font-serif-jp text-xl font-bold text-[#8B4513] mb-4">人間国宝の作家別・公開されている買取価格（14名）</h2>
              <p className="text-[#5C4A3A] leading-relaxed text-sm mb-4">
                買取業者が公式サイトで公開している買取実績・参考買取価格のうち、作家名が明記されたものの最低額と最高額です。件数が少ない作家は、相場の幅を示すものではありません。器種・状態・共箱の有無ごとの内訳は、各作家のページに出典とあわせて掲載しています。
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse min-w-[560px]">
                  <caption className="text-left text-xs text-[#8B7D72] mb-2">人間国宝の作品の公開買取価格（当サイトで整理・2026年12月10日更新）</caption>
                  <thead>
                    <tr className="bg-[#FAF7F2]">
                      <th className="border border-[#E0D5C8] p-2 text-left">作家</th>
                      <th className="border border-[#E0D5C8] p-2 text-left">分野（認定の種目）</th>
                      <th className="border border-[#E0D5C8] p-2 text-left">公開されている買取価格</th>
                      <th className="border border-[#E0D5C8] p-2 text-left">出典</th>
                    </tr>
                  </thead>
                  <tbody>
                    {priceRows.map((r) => (
                      <tr key={r.slug}>
                        <td className="border border-[#E0D5C8] p-2 font-bold"><Link href={`/artist/${r.slug}/`} className="text-[#8B4513] underline">{r.name}</Link></td>
                        <td className="border border-[#E0D5C8] p-2">{r.field}</td>
                        <td className="border border-[#E0D5C8] p-2">{r.price}</td>
                        <td className="border border-[#E0D5C8] p-2 text-xs text-[#5C4A3A]">{r.source}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#8B7D72] leading-relaxed mt-3">
                出典：緑和堂 公式サイトの作家別の買取実績、六角堂 公式サイトの参考買取価格（各作家ページに URL と確認日を記載）。価格は買取業者が公開した過去の金額で、現在の査定額を保証するものではありません。同じ作家でも、湯呑・ぐい呑などの小品と、茶碗・壺・大皿・蒔絵の箱物では金額が大きく異なります。
              </p>
            </div>
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-8">
              <h2 className="font-serif-jp text-xl font-bold text-[#8B4513] mb-4">人間国宝とは</h2>
              <p className="text-[#5C4A3A] leading-relaxed text-sm mb-3">
                人間国宝とは、文化財保護法に基づき「重要無形文化財の保持者」として文部科学大臣から認定された個人を指します。正式には「重要無形文化財保持者」といい、「人間国宝」は通称です。陶芸・漆芸・染織・金工・木竹工・刀剣など、伝統的な工芸技術の分野で卓越した技を持つ人物が認定されます。
              </p>
              <p className="text-[#5C4A3A] leading-relaxed text-sm">
                人間国宝の認定は存命中のみ有効で、亡くなると認定は解除されます。そのため、故人となった人間国宝の作品は、新たな作品が制作されないことによる希少性から、市場価値が上昇する傾向にあります。特に、晩年の代表作や受賞歴のある作品は、非常に高額で取引されています。
              </p>
            </div>
          </div>
        </section>

        {/* 分野別一覧 */}
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">分野別・人間国宝の作品と主な作家</h2>
            </div>
            <div className="space-y-8">
              {fields.map((f, i) => (
                <article key={i} className="bg-[#FAF7F2] rounded border border-[#E0D5C8] p-6 md:p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif-jp text-xl font-bold text-[#8B4513]">{f.name}</h3>
                  </div>
                  <p className="text-[#5C4A3A] leading-relaxed text-sm mb-4">{f.description}</p>
                  <div className="space-y-3">
                    {f.artists.map((a, j) => (
                      <div key={j} className="bg-white rounded p-4 flex flex-col sm:flex-row sm:items-center gap-2">
                        <span className="font-bold text-[#2C1810] text-sm shrink-0">{a.name}</span>
                        <span className="text-xs text-[#8B7D72]">({a.specialty})</span>
                        <span className="text-xs text-[#5C4A3A] sm:ml-auto">{a.note}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 高く売るコツ */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">人間国宝の作品を高く売るためのポイント</h2>
            </div>
            <div className="space-y-6">
              {sellingTips.map((t, i) => (
                <div key={i} className="bg-white rounded border border-[#E0D5C8] p-6 md:p-8">
                  <div className="flex gap-4 mb-3">
                    <span className="w-8 h-8 shrink-0 rounded-sm bg-[#8B4513] text-white flex items-center justify-center font-bold text-sm">{i + 1}</span>
                    <h3 className="font-serif-jp text-lg font-bold text-[#2C1810] pt-0.5">{t.title}</h3>
                  </div>
                  <p className="text-[#5C4A3A] leading-relaxed text-sm">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#3B2416] text-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-serif-jp text-2xl md:text-3xl font-bold mb-4">
              人間国宝の作品の無料査定
            </h2>
            <p className="text-amber-200 mb-8">
              専門業者の査定で、お持ちの作品の適正価格を確認できます。
            </p>
            <Link href="/#ranking" className="inline-block bg-[#C9A96E] hover:bg-[#B8975C] text-[#2C1810] font-bold px-10 py-4 rounded transition text-lg">
              おすすめ業者を見る
            </Link>
          </div>
        </section>
      </main>
      <RelatedGuides path="/guide/ningen-kokuhou/" />
      <SiteFooter />
    </div>
  </>
  );
}
