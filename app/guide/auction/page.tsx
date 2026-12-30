import Link from "next/link";
import { Metadata } from "next";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import RelatedGuides from "@/app/components/RelatedGuides";
import companies from "@/data/companies.json";

export const metadata: Metadata = {
  title: "骨董品をオークションで売る方法｜出品の手順と注意点｜骨董品買取びより",
  description: "骨董品をオークションに出品する方法をご説明します。ヤフオク！・メルカリ・美術品専門オークションの比較、出品の手順、写真の撮影方法、業者買取との違いを掲載しています。",
  alternates: { canonical: "/guide/auction" },
};

const hikakaku = companies.find((c) => c.id === "hikakaku")!;

const platforms = [
  {
    name: "ヤフオク！",
    type: "総合オークション",
    merit: "利用者数が多く、骨董品のカテゴリも充実しています。オークション形式のため、想定以上の価格で落札される場合があります。過去の落札相場を確認できるため、出品価格の参考にもなります。",
    demerit: "出品手数料（落札額の10%）がかかり、梱包・発送の手間も生じます。真贋に関するトラブルやクレームにも、ご自身で対応する必要があります。",
    fee: "落札価格の10.0%（税込・2026年10月19日 Yahoo!オークション公式で確認）",
    bestFor: "一定の知識があり、手間をかけても高く売りたい方",
  },
  {
    name: "メルカリ",
    type: "フリマアプリ",
    merit: "スマートフォンで手軽に出品でき、幅広い利用者に販売できます。価格を決めて出品する方式で、匿名配送も利用できます。",
    demerit: "価格を自分で決めるため、相場を調べてから出品する必要があります。説明文の作成・購入者とのやり取り・梱包・発送も自分で行います。",
    fee: "販売額の10%",
    bestFor: "手軽さを重視し、比較的安価な骨董品を売りたい方",
  },
  {
    name: "専門オークション（毎日オークション・シンワオークション等）",
    type: "美術品専門オークション",
    merit: "美術品・骨董品を専門に扱う会社に、販売を委託する方法です。購入者とのやり取りを自分で行う必要がありません。",
    demerit: "販売委託手数料が高く（税込で落札額の11〜16.5%程度）、入金は開催日から原則35日以内です（シンワオークション・SBIアートオークション公式、2026年10月19日確認）。最低落札価格に達しない場合は不落札となり、品物は返却されます。",
    fee: "落札価格の11〜16.5%程度（税込・会社と落札額により異なる。別途カタログ掲載料などがかかる場合あり）",
    bestFor: "作家や来歴が明らかな高額品を売りたい方",
  },
];

const tips = [
  {
    title: "写真の撮影方法",
    text: "自然光のもとで、品物の全体・銘・落款・箱書き・傷の部分などを、6枚以上撮影してください。背景は白い布か無地の壁が適しています。暗い写真や手ブレした写真は避けてください。銘や落款は、拡大した写真も載せると、購入を検討する人が確認しやすくなります。",
  },
  {
    title: "商品説明の書き方",
    text: "作家名、品名、サイズ、素材、状態（傷・汚れの有無）、付属品（箱・鑑定書など）を正確に記載します。わかる範囲で具体的に記載してください。真贋を確かめていない品物は、確かめていないことと入手した経緯を事実のとおりに書き、本物とは書かないでください。",
  },
  {
    title: "開始価格の設定",
    text: "開始価格を低くすると、想定した金額を下回ったまま落札されるおそれがあります。似た品物の過去の落札価格を調べ、この金額なら売ってよいと思える価格を開始価格にしてください。高額品は最低落札価格の設定もご検討ください。",
  },
  {
    title: "終了日時の設定",
    text: "終了日時は、質問への回答や落札後の連絡にすぐ対応できる日に合わせてください。落札後は、梱包と発送の時間も必要です。",
  },
];

export default function AuctionPage() {
  return (
    <>
      {/* JSONLD_INJECTED_v1 #0 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホーム\",\"item\":\"https://kottokaitori-biyori.com\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"骨董品オークションの利用方法・相場\",\"item\":\"https://kottokaitori-biyori.com/guide/auction/\"}]}" }} />
      {/* JSONLD_INJECTED_v1 #1 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"骨董品オークションの利用方法・相場\",\"description\":\"骨董品オークションの利用方法と相場についてご説明します\",\"datePublished\":\"2026-05-23T00:00:00+09:00\",\"dateModified\":\"2026-12-30T00:00:00+09:00\",\"author\":{\"@type\":\"Organization\",\"name\":\"骨董品買取びより\",\"url\":\"https://kottokaitori-biyori.com/about/\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"骨董品買取びより\",\"url\":\"https://kottokaitori-biyori.com\"},\"mainEntityOfPage\":{\"@type\":\"WebPage\",\"@id\":\"https://kottokaitori-biyori.com/guide/auction/\"}}" }} />
    <div className="flex flex-col min-h-screen bg-[#FAF7F2]">
      <SiteHeader />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#E0D5C8]">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <nav className="text-xs text-[#8B7D72]">
              <Link href="/" className="hover:text-[#8B4513] transition">ホーム</Link>
              <span className="mx-2">/</span>
              <span className="text-[#5C4A3A]">骨董品をオークションで売る方法</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="bg-[#3B2416] text-white">
          <div className="max-w-4xl mx-auto px-4 py-14 md:py-20 text-center">
            <h1 className="font-serif-jp text-3xl md:text-4xl font-bold mb-6 leading-tight">
              骨董品をオークションで売る方法<br className="hidden md:inline" />出品の手順と注意点
            </h1>
            <p className="text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed">
              ヤフオク！・メルカリ・美術品専門オークションを比較しています。<br className="hidden md:inline" />
              出品の手順と、高く売るための注意点をご説明します。
            </p>
          </div>
        </section>

        {/* プラットフォーム比較 */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            {/* 要点 */}
            <div className="bg-[#FAF7F2] border-2 border-[#C9A96E]/50 rounded p-5 md:p-6 mb-8">
              <p className="font-serif-jp font-bold text-[#2C1810] mb-2">オークションでの売却が適しているのは、次のような方です。</p>
              <p className="text-sm md:text-base text-[#5C4A3A] leading-relaxed">
                骨董品の知識が豊富で、出品・梱包・発送の手間をかけられる方には、オークションが適しています。主な選択肢は、ヤフオク！（手数料10%）・メルカリ（10%）・美術品専門オークション（税込11〜16.5%程度）の3つです。一方、手間をかけずに確実に売りたい方や、真贋に関するトラブルを避けたい方には、販売手数料がかからない業者買取をおすすめします。まず業者の無料査定で相場を把握し、そのうえでオークションへの出品を検討する方法が適しています。
              </p>
            </div>
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">オークションサービスの比較</h2>
            </div>
            <div className="space-y-6">
              {platforms.map((p, i) => (
                <article key={i} className="bg-white rounded border border-[#E0D5C8] p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="font-serif-jp text-xl font-bold text-[#8B4513]">{p.name}</h3>
                    <span className="text-xs bg-[#F5ECD7] text-[#8B4513] px-3 py-1 rounded-sm">{p.type}</span>
                  </div>
                  <div className="space-y-3 mb-4">
                    <div><p className="text-sm font-bold text-[#2C1810] mb-1">メリット</p><p className="text-[#5C4A3A] leading-relaxed text-sm">{p.merit}</p></div>
                    <div><p className="text-sm font-bold text-[#2C1810] mb-1">デメリット</p><p className="text-[#5C4A3A] leading-relaxed text-sm">{p.demerit}</p></div>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <div className="bg-[#F5ECD7] rounded px-4 py-2"><p className="text-xs text-[#8B4513]"><strong>手数料:</strong> {p.fee}</p></div>
                    <div className="bg-[#F5ECD7] rounded px-4 py-2"><p className="text-xs text-[#8B4513]"><strong>適している方:</strong> {p.bestFor}</p></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 出品の注意点 */}
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">出品時の注意点</h2>
            </div>
            <div className="space-y-6">
              {tips.map((t, i) => (
                <div key={i} className="bg-[#FAF7F2] rounded border border-[#E0D5C8] p-6 md:p-8">
                  <div className="flex gap-4 mb-3">
                    <span className="w-8 h-8 shrink-0 rounded-sm bg-[#C9A96E] text-white flex items-center justify-center font-bold text-sm">{i + 1}</span>
                    <h3 className="font-serif-jp text-lg font-bold text-[#2C1810] pt-0.5">{t.title}</h3>
                  </div>
                  <p className="text-[#5C4A3A] leading-relaxed text-sm">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 業者買取との比較 */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">オークションと業者買取の比較</h2>
            </div>
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-8">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-[#E0D5C8]">
                      <th className="text-left py-3 px-2 text-[#8B4513] font-bold">比較項目</th>
                      <th className="text-left py-3 px-2 text-[#8B4513] font-bold">オークション</th>
                      <th className="text-left py-3 px-2 text-[#8B4513] font-bold">業者買取</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#5C4A3A]">
                    <tr className="border-b border-[#E0D5C8]"><td className="py-3 px-2 font-medium">売却価格</td><td className="py-3 px-2">高くなる可能性がある</td><td className="py-3 px-2">即決のため安定している</td></tr>
                    <tr className="border-b border-[#E0D5C8]"><td className="py-3 px-2 font-medium">手間</td><td className="py-3 px-2">出品・梱包・発送が必要</td><td className="py-3 px-2">ほとんどかからない（出張買取）</td></tr>
                    <tr className="border-b border-[#E0D5C8]"><td className="py-3 px-2 font-medium">売却までの期間</td><td className="py-3 px-2">出品期間と、落札後の入金手続きが必要</td><td className="py-3 px-2">店頭・出張では、その場で売却できる業者がある</td></tr>
                    <tr className="border-b border-[#E0D5C8]"><td className="py-3 px-2 font-medium">手数料</td><td className="py-3 px-2">10%（Yahoo!オークション・メルカリ）、11〜16.5%程度（専門オークション・税込）</td><td className="py-3 px-2">なし（買取価格に含まれる）</td></tr>
                    <tr><td className="py-3 px-2 font-medium">トラブルの対応</td><td className="py-3 px-2">真贋のクレーム・返品などに自身で対応</td><td className="py-3 px-2">出張買取は、書面を受け取った日から数えて8日以内ならクーリング・オフができる（対象外の品目・取引あり）</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-[#5C4A3A] mt-4 leading-relaxed">
                骨董品の知識が豊富で手間をかけられる方には、オークションが適しています。一方、手間をかけずに確実に売りたい方や、真贋に関するトラブルを避けたい方には、業者買取をおすすめします。まず業者の無料査定で相場を把握し、そのうえでオークションへの出品を検討する方法が適しています。
              </p>
              <p className="text-sm text-[#5C4A3A] mt-4 leading-relaxed">
                どの方法で売っても、書画・骨とうなどで1個または1組の価額が30万円を超えるものは、売って得た所得が所得税の課税の対象になります（国税庁 No.3105）。計算の方法は
                <Link href="/guide/baikyaku-zeikin/" className="text-[#8B4513] underline">美術品・骨董品を売ったときの税金</Link>でご説明しています。
              </p>
              <p className="text-xs text-[#8B7D72] mt-4 leading-relaxed">
                出典（2026年12月30日確認）：
                <a href="https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/" target="_blank" rel="noopener noreferrer" className="underline">消費者庁 特定商取引法ガイド「訪問購入」</a>／
                <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3105.htm" target="_blank" rel="noopener noreferrer" className="underline">国税庁 No.3105 譲渡所得の対象となる資産と課税方法</a>。
                各サービスの手数料は<Link href="/guide/gyosha-hikaku/" className="underline">売却先ごとの手数料と入金時期</Link>に、公式の出典と確認日を掲載しています。
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#3B2416] text-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-serif-jp text-2xl md:text-3xl font-bold mb-4">
              業者の無料査定で相場をご確認ください
            </h2>
            <p className="text-amber-200 mb-8">
              オークションに出品する前に、専門家の査定で適正価格を把握しておくことをおすすめします。
            </p>
            <Link href="/#ranking" className="inline-block bg-[#C9A96E] hover:bg-[#B8975C] text-[#2C1810] font-bold px-10 py-4 rounded transition text-lg">
              おすすめ業者を見る
            </Link>
          </div>
        </section>
      </main>
      <RelatedGuides path="/guide/auction/" />
      <SiteFooter />
    </div>
  </>
  );
}
