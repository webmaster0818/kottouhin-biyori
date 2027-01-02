import Link from "next/link";
import { Metadata } from "next";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import RelatedGuides from "@/app/components/RelatedGuides";

export const metadata: Metadata = {
  title: "骨董品と相続税｜美術品の評価方法と節税対策｜骨董品買取びより",
  description: "骨董品の相続税評価の方法をご説明します。国税庁の通達が定める売買実例価額・精通者意見価格、5万円以下の家財との違い、基礎控除、寄附の特例、よくある失敗例をまとめています。",
  alternates: { canonical: "/guide/souzokuzei" },
};

const evaluationMethods = [
  {
    title: "売買実例価額",
    text: "同じ作家・同じ種類の品が、実際に売買された価格です。オークションの落札結果や買取業者の買取実績で調べられます。骨董品は一点物が多いため、作家・年代・大きさ・状態の近い例を探し、品物との違いもあわせて記録しておきます。",
  },
  {
    title: "精通者意見価格",
    text: "書画骨とう品に詳しい専門家が示す価格です。意見を依頼するときは、相続税の申告に使うことを伝え、相続が発生した日を基準にした価格を書面で出せるか、費用はいくらかを先に確認してください。真贋を証明する鑑定書と、価格を示す評価書は内容が異なります。",
  },
];

const taxTips = [
  {
    title: "評価の根拠を書面で残します",
    text: "通達が挙げているのは売買実例価額と精通者意見価格等で、真贋の鑑定書の添付は定めていません。売買の例や専門家の意見は、いつ・どこで・誰が示した価格かがわかる形で保管し、申告を依頼する税理士に渡してください。",
  },
  {
    title: "基礎控除の範囲に収まるかを先に確認します",
    text: "相続税の基礎控除は「3,000万円＋600万円×法定相続人の数」です。骨董品の評価額を含めた遺産の総額が基礎控除以下であれば、相続税はかかりません。申告と納税の期限は、相続の開始を知った日の翌日から10か月以内です。",
  },
  {
    title: "相続前に売却する方法もあります",
    text: "生前に骨董品を売却して現金にしておくと、相続人の間で分けやすくなります。売却した利益には所得税がかかる場合があり、残った現金も相続財産に含まれるため、税額は売却する前に税理士へご確認ください。",
  },
  {
    title: "国や地方公共団体などに寄附する場合の特例",
    text: "相続した財産を相続税の申告期限までに国、地方公共団体、特定の公益法人、認定NPO法人に寄附した場合は、寄附した財産を相続税の対象としない特例があります。適用を受けるには、申告書への記載と証明書類の添付が必要です。美術館へ寄附する場合は、運営する法人が対象に含まれるか、品物を受け入れてもらえるかを先にご確認ください。",
  },
];

const mistakes = [
  {
    title: "古い品物だから価値がないと判断する",
    text: "外見だけで価値は判断できません。処分する前に写真を撮り、専門業者の査定を受けてください。処分した後では、評価の根拠を示せなくなります。",
  },
  {
    title: "相続税の申告に骨董品を含めない",
    text: "骨董品も相続財産に含まれます。価値がわからない品も一覧に書き出し、評価の方法を税理士に相談してください。申告が必要なのに漏れていた場合は、修正申告などの手続きが必要になります。",
  },
  {
    title: "相続人同士で分割方法を決めずに放置する",
    text: "骨董品は1点を分けることができません。誰が相続するか、売却して代金を分けるかを、遺産分割協議で決めてください。協議が終わるまでは、一部の相続人だけの判断で売却や処分をしないようにします。",
  },
];

export default function SouzokuzeiPage() {
  return (
    <>
      {/* JSONLD_INJECTED_v1 #0 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホーム\",\"item\":\"https://kottokaitori-biyori.com\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"骨董品と相続税の評価方法\",\"item\":\"https://kottokaitori-biyori.com/guide/souzokuzei/\"}]}" }} />
      {/* JSONLD_INJECTED_v1 #1 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"骨董品と相続税の評価方法\",\"description\":\"国税庁の通達にもとづく骨董品の相続税評価の方法と、基礎控除、寄附の特例、よくある失敗例\",\"datePublished\":\"2026-05-23T00:00:00+09:00\",\"dateModified\":\"2027-01-02T00:00:00+09:00\",\"author\":{\"@type\":\"Organization\",\"name\":\"骨董品買取びより\",\"url\":\"https://kottokaitori-biyori.com/about/\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"骨董品買取びより\",\"url\":\"https://kottokaitori-biyori.com\"},\"mainEntityOfPage\":{\"@type\":\"WebPage\",\"@id\":\"https://kottokaitori-biyori.com/guide/souzokuzei/\"}}" }} />
    <div className="flex flex-col min-h-screen bg-[#FAF7F2]">
      <SiteHeader />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#E0D5C8]">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <nav className="text-xs text-[#8B7D72]">
              <Link href="/" className="hover:text-[#8B4513] transition">ホーム</Link>
              <span className="mx-2">/</span>
              <span className="text-[#5C4A3A]">骨董品と相続税</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="bg-[#3B2416] text-white">
          <div className="max-w-4xl mx-auto px-4 py-14 md:py-20 text-center">
            <h1 className="font-serif-jp text-3xl md:text-4xl font-bold mb-6 leading-tight">
              骨董品と相続税<br className="hidden md:inline" />美術品の評価方法と税負担への対策
            </h1>
            <p className="text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed">
              相続で骨董品を取得した方に向けて、評価方法から<br className="hidden md:inline" />
              税負担への対策、よくある失敗例までご説明します。
            </p>
          </div>
        </section>

        {/* 評価方法 */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            {/* 要点 */}
            <div className="bg-[#FAF7F2] border-2 border-[#C9A96E]/50 rounded p-5 md:p-6 mb-8">
              <p className="font-serif-jp font-bold text-[#2C1810] mb-2">相続した骨董品の相続税評価で重要な点は、次のとおりです。</p>
              <p className="text-sm md:text-base text-[#5C4A3A] leading-relaxed">
                国税庁の財産評価基本通達は、販売業者以外の方が持つ書画骨とう品を「売買実例価額、精通者意見価格等を参酌して評価する」と定めています（通達135）。1個または1組が5万円以下の家財をまとめて評価できる扱いは家具などの一般動産についての定めで、書画骨とう品は別の項目で評価します。骨董品の評価額を含めた遺産の総額が基礎控除（3,000万円＋600万円×法定相続人の数）以下であれば、相続税はかかりません。
              </p>
            </div>
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">骨董品の相続税評価方法</h2>
            </div>
            <p className="text-[#5C4A3A] leading-relaxed mb-8">
              国税庁の財産評価基本通達135は、書画骨とう品の評価を、販売業者が持つものとそれ以外に分けています。相続したご家庭の骨董品は後者にあたり、売買実例価額や精通者意見価格などを参考にして評価します。1個または1組の価額が5万円以下の家庭用動産を一世帯ごとにまとめて評価できる定め（通達128）は一般動産についてのもので、通達135で評価する書画骨とう品は一般動産から除かれています。日用の食器や置物など、どちらにあたるか迷う品は税理士にご確認ください。
            </p>
            <div className="space-y-6">
              {evaluationMethods.map((m, i) => (
                <article key={i} className="bg-white rounded border border-[#E0D5C8] p-6 md:p-8">
                  <div className="flex gap-4 mb-3">
                    <span className="w-8 h-8 shrink-0 rounded-sm bg-[#C9A96E] text-white flex items-center justify-center font-bold text-sm">{i + 1}</span>
                    <h3 className="font-serif-jp text-lg font-bold text-[#2C1810] pt-0.5">{m.title}</h3>
                  </div>
                  <p className="text-[#5C4A3A] leading-relaxed text-sm">{m.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 節税対策 */}
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">骨董品の相続税と税負担への対策</h2>
            </div>
            <div className="space-y-6">
              {taxTips.map((t, i) => (
                <div key={i} className="bg-[#FAF7F2] rounded border border-[#E0D5C8] p-6 md:p-8">
                  <h3 className="font-serif-jp text-lg font-bold text-[#2C1810] mb-3">{t.title}</h3>
                  <p className="text-[#5C4A3A] leading-relaxed text-sm">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* よくある失敗 */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">よくある失敗例</h2>
            </div>
            <div className="space-y-6">
              {mistakes.map((m, i) => (
                <div key={i} className="bg-white rounded border border-[#E0D5C8] p-6 md:p-8">
                  <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mb-3">{m.title}</h3>
                  <p className="text-[#5C4A3A] leading-relaxed text-sm">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 出典 */}
        <section className="pb-12 md:pb-16">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="font-serif-jp text-xl font-bold text-[#2C1810] mb-4">出典</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[#5C4A3A] leading-relaxed">
              <li><a href="https://www.nta.go.jp/law/tsutatsu/kihon/sisan/hyoka_new/06/03.htm" target="_blank" rel="noopener noreferrer" className="underline">国税庁「財産評価基本通達 第6章 動産」135 書画骨とう品の評価</a>（2027年1月2日確認）</li>
              <li><a href="https://www.nta.go.jp/law/tsutatsu/kihon/sisan/hyoka_new/06/01.htm" target="_blank" rel="noopener noreferrer" className="underline">国税庁「財産評価基本通達 第6章 第1節 一般動産」128 評価単位</a>（2027年1月2日確認）</li>
              <li><a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4141.htm" target="_blank" rel="noopener noreferrer" className="underline">国税庁「No.4141 相続財産を公益法人などに寄附したとき」</a>（令和8年7月1日現在法令等・2027年1月2日確認）</li>
              <li><a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4102.htm" target="_blank" rel="noopener noreferrer" className="underline">国税庁「No.4102 相続税がかかる場合」</a></li>
            </ul>
            <p className="text-xs text-[#8B7D72] mt-4">個別の評価額や申告の要否は、税理士または税務署にご確認ください。</p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#3B2416] text-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-serif-jp text-2xl md:text-3xl font-bold mb-4">
              相続した骨董品の価値を無料で確認できます
            </h2>
            <p className="text-amber-200 mb-8">
              専門業者の無料査定で、お持ちの骨董品の適正価格を把握することをおすすめします。
            </p>
            <Link href="/#ranking" className="inline-block bg-[#C9A96E] hover:bg-[#B8975C] text-[#2C1810] font-bold px-10 py-4 rounded transition text-lg">
              おすすめ業者を見る
            </Link>
          </div>
        </section>
      </main>
      <RelatedGuides path="/guide/souzokuzei/" />
      <SiteFooter />
    </div>
  </>
  );
}
