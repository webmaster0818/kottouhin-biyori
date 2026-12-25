import Link from "next/link";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";

const SITE = "https://kottokaitori-biyori.com";
const PATH = "/learn/gansaku-nisemono-chigai/";

export const metadata = {
  alternates: { canonical: PATH },
  title: "贋作と偽物（贋物）の違い｜模造・写し・レプリカとの比較表と、関係する法律【2026年12月】｜骨董品買取びより",
  description:
    "贋作（がんさく）は、作者の名を偽り、他人を欺く意図で作られた作品です。偽物（贋物）は本物でないもの全般を指します。模造・写し・レプリカとの違いを比較表で示し、贋作を売った場合に関係する刑法と著作権法の条文、買った品や相続した品が贋作と言われたときの確認点をご説明します。",
};

const terms = [
  { h: "贋作（がんさく）", b: "実際は別の人が手掛けたにもかかわらず、作者の名を騙って流通する美術作品の模写や模作です。他人を欺く明確な意図で作られる点で、複製や習作と区別されます。ただし、だます意図の立証は難しく、真作と贋作を誤って認定することもあるため、この定義だけで贋作と断定するのは難しいとされています（artscape「アートワード」贋作）。" },
  { h: "偽物・贋物（にせもの）", b: "「贋物」も「にせもの」または「がんぶつ」と読みます。本物ではないものの総称。贋作を含む広い言葉で、日常語として「本物でない」全般を指します。文脈によって、だます意図の有無まで含むかは変わります。" },
  { h: "模造（もぞう）・複製", b: "本物を模して作ったものです。教育・鑑賞・記録などの目的で作られ、必ずしもだます意図はありません。ただし、模造品が本物と偽って流通すると、贋作となります。" },
  { h: "写し（うつし）", b: "陶芸などで、過去の名品や様式を手本として作る正当な制作行為です。作者は自身の作品として制作しており、だます意図はありません。技量の証とされることもあります。作者の銘が入っていれば、その作者の作品です。" },
  { h: "レプリカ・復刻", b: "美術館の展示や販売用に、本物を再現したものです。多くは複製であることを明示して作られ、だます意図はありません。オリジナルとは価値が異なります。" },
];

const compareRows = [
  ["贋作", "あり", "偽っている", "真作として扱われない。真作と偽って売れば、詐欺にあたることがある"],
  ["偽物・贋物", "場合による", "場合による", "本物でないもの全般を指す、最も広い言葉"],
  ["模造・複製", "なし（展示・記録など）", "偽っていない", "本物と偽って流通すると、贋作として扱われる"],
  ["写し", "なし（過去の名品に倣う）", "偽っていない", "制作した作者本人の作品として評価される"],
  ["レプリカ・復刻", "なし（販売・展示用）", "偽っていない", "複製品として扱われる"],
];

const lawRows = [
  ["刑法 第246条（詐欺）", "人を欺いて財物を交付させた者", "10年以下の拘禁刑"],
  ["著作権法 第121条", "著作者でない者の実名や、広く知られた変名を著作者名として表示した著作物の複製物を頒布した者", "1年以下の拘禁刑もしくは100万円以下の罰金、またはその両方"],
];

const faqs = [
  { q: "買った品や相続した品が贋作と言われたら、どうすればよいですか？", a: "1社の査定だけで決めず、作家の鑑定を受け付けている機関や、別の業者の意見も確認してください。真贋の判断は、鑑定家や美術史家でも分かれることがあります。購入した品の場合は、領収書、作品の説明が書かれた資料、購入先とのやり取りを保管したうえで、購入先に説明を求めてください。解決しない場合は、消費者ホットライン（局番なしの188）に相談できます。" },
  { q: "贋作と知らずに持っているだけで罪になりますか？", a: "刑法の詐欺罪は「人を欺いて財物を交付させた者」、著作権法第121条は著作者名を偽った複製物を「頒布した者」を対象にしています（2026年12月16日確認）。いずれも、持っていることではなく、売る・配るといった行為についての規定です。贋作と分かった品を、真作として売ることは避けてください。個別の判断は弁護士などの専門家にご相談ください。" },
  { q: "贋作と偽物の違いは何ですか？", a: "「偽物」は本物でないものの総称で、贋作もその一種です。「贋作」は特に、本物・真作と偽って売る目的で作られたものを指し、だます意図がある点が特徴です。模造や写しは、だます意図がなければ贋作とは区別されます。" },
  { q: "「写し」は偽物ですか？", a: "いいえ。「写し」は陶芸などで過去の名品や様式を手本に作る正当な制作行為で、作者は自分の作品として制作しています。作者の銘が入っていればその作者の作品であり、だます意図のある贋作とは性質が異なります。" },
  { q: "模造品を本物として売ると罪になりますか？", a: "本物と偽って売却すれば、模造品であっても詐欺などの問題となり得ます。だます意図をもって真作と偽った時点で、実質的に贋作の販売にあたります。購入する側は、共箱・鑑定書・来歴などで真贋を確認することが大切です。" },
];

const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "ホーム", item: SITE }, { "@type": "ListItem", position: 2, name: "贋作・偽物・模造・写しの違い", item: `${SITE}${PATH}` } ] };
const articleLd = { "@context": "https://schema.org", "@type": "Article", headline: "贋作・偽物・模造・写しの違い｜骨董品の用語の整理", description: "骨董品の「贋作・偽物・模造・写し」の違いを、意図と作者表示の観点で整理しています。", datePublished: "2026-07-07T00:00:00+09:00", dateModified: "2026-12-16T00:00:00+09:00", author: { "@type": "Organization", name: "骨董品買取びより", url: `${SITE}/about/` }, publisher: { "@type": "Organization", name: "骨董品買取びより", url: SITE }, mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${PATH}` } };

export default function GansakuChigaiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="flex flex-col min-h-screen bg-[#FAF7F2]">
        <SiteHeader />
        <main className="flex-1">
          <div className="bg-white border-b border-[#E0D5C8]">
            <div className="max-w-4xl mx-auto px-4 py-3">
              <nav className="text-xs text-[#8B7D72]">
                <Link href="/" className="hover:text-[#8B4513] transition">ホーム</Link><span className="mx-2">/</span>
                <Link href="/learn/how-to-identify-fakes/" className="hover:text-[#8B4513] transition">真贋の見分け方</Link><span className="mx-2">/</span>
                <span className="text-[#5C4A3A]">贋作・偽物・模造・写しの違い</span>
              </nav>
            </div>
          </div>
          <section className="bg-[#3B2416] text-white">
            <div className="max-w-4xl mx-auto px-4 py-14 md:py-20 text-center">
              <h1 className="font-serif-jp text-3xl md:text-4xl font-bold mb-6 leading-tight">贋作と偽物（贋物）・模造・写しの違い</h1>
              <p className="text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed">似た言葉を、だます意図の有無と、作者を偽っているかという観点で<br className="hidden md:inline" />整理しています。</p>
            </div>
          </section>
          <article className="max-w-4xl mx-auto px-4 py-10 md:py-14">
            <div className="bg-white border-2 border-[#D4A574] rounded p-6 mb-10">
              <p className="font-bold text-[#8B4513] mb-2">贋作と偽物・模造品は、だます意図の有無と、作者を偽っているかどうかで区別します。</p>
              <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base">本物と偽って売る目的で作られたものが<strong>贋作</strong>です。だます意図なく手本として作られた「写し」や、鑑賞・記録用の「模造・レプリカ」は、贋作とは区別されます。ただし、模造品であっても<strong>本物と偽って流通すれば贋作</strong>となります。</p>
            </div>
            <h2 className="font-serif-jp text-2xl font-bold text-[#5C4A3A] mb-4 pb-2 border-b-2 border-[#D4A574]">贋作・偽物・模造・写し・レプリカの比較表</h2>
            <div className="overflow-x-auto mb-10">
              <table className="w-full text-sm border-collapse bg-white">
                <thead>
                  <tr className="bg-[#F5ECD7] text-[#2C1810]">
                    {["用語", "だます意図", "作者の表示", "扱い"].map((h) => (
                      <th key={h} className="text-left font-bold p-3 border border-[#E0D5C8]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row[0]} className="text-[#5C4A3A] align-top">
                      {row.map((cell, ci) => (
                        <td key={ci} className={`p-3 border border-[#E0D5C8] ${ci === 0 ? "font-bold text-[#8B4513] whitespace-nowrap" : ""}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* 作家別ページへの内部リンク */}
            <div className="bg-[#FAF7F2] border border-[#E0D5C8] rounded p-6 mb-10">
              <h2 className="font-serif-jp text-xl font-bold text-[#5C4A3A] mb-3">作家別の相場と査定のページ</h2>
              <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base mb-4">
                作者の名前が入った作品をお持ちの場合は、相場を確認したうえで、買取業者の査定や、作家の鑑定を受け付けている機関で判断を受けることをおすすめします。次の作家については、作家別のページで相場と査定の確認点をご説明しています。
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  ["katsushika-hokusai", "葛飾北斎"], ["ito-jakuchu", "伊藤若冲"], ["maruyama-okyo", "円山応挙"],
                  ["uemura-shoen", "上村松園"], ["senju-hiroshi", "千住博"], ["go-shoseki", "呉昌碩"],
                  ["higashiyama-kaii", "東山魁夷"], ["fujita-tsuguharu", "藤田嗣治"], ["kayama-matazo", "加山又造"],
                  ["sugiyama-yasushi", "杉山寧"], ["yusui-jukyu", "由水十久"],
                ].map(([slug, name]) => (
                  <Link key={slug} href={`/artist/${slug}/`} className="inline-flex items-center rounded-sm border border-[#D4A574] bg-white px-4 py-2 text-sm font-bold text-[#8B4513] hover:bg-[#F5EEE4] transition">
                    {name}の査定・相場
                  </Link>
                ))}
              </div>
            </div>

            <h2 className="font-serif-jp text-2xl font-bold text-[#5C4A3A] mb-6 pb-2 border-b-2 border-[#D4A574]">用語ごとの意味</h2>
            <div className="space-y-4 mb-12">
              {terms.map((t, i) => (
                <div key={i} className="bg-white border border-[#E0D5C8] rounded p-6">
                  <h3 className="font-bold text-[#8B4513] text-lg mb-2">{t.h}</h3>
                  <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base">{t.b}</p>
                </div>
              ))}
            </div>
            <h2 className="font-serif-jp text-2xl font-bold text-[#5C4A3A] mb-4 pb-2 border-b-2 border-[#D4A574]">贋作の販売に関係する法律</h2>
            <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base mb-4">贋作を真作と偽って売る行為には、刑法の詐欺罪のほか、作者名を偽った複製物を配ることを罰する著作権法の規定が関係します。</p>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm border-collapse bg-white">
                <thead>
                  <tr className="bg-[#F5ECD7] text-[#2C1810]">
                    {["条文", "対象になる人", "罰則"].map((h) => (
                      <th key={h} className="text-left font-bold p-3 border border-[#E0D5C8]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {lawRows.map((row) => (
                    <tr key={row[0]} className="text-[#5C4A3A] align-top">
                      {row.map((cell, ci) => (
                        <td key={ci} className={`p-3 border border-[#E0D5C8] ${ci === 0 ? "font-bold text-[#8B4513]" : ""}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#8B7D72] mb-12 leading-relaxed">出典（2026年12月16日確認）：<a href="https://artscape.jp/artword/5769/" target="_blank" rel="noopener noreferrer" className="text-[#8B4513] underline">artscape「アートワード」贋作</a>、e-Gov 法令検索 <a href="https://laws.e-gov.go.jp/law/140AC0000000045" target="_blank" rel="noopener noreferrer" className="text-[#8B4513] underline">刑法</a>・<a href="https://laws.e-gov.go.jp/law/345AC0000000048" target="_blank" rel="noopener noreferrer" className="text-[#8B4513] underline">著作権法</a>。条文が実際の取引に当てはまるかどうかは、個別の事情によって異なります。</p>
            <div className="bg-white border border-[#E0D5C8] rounded p-6 mb-12">
              <h2 className="font-bold text-[#5C4A3A] mb-3">関連ページ</h2>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <Link href="/learn/honmono-mikiwake/" className="block bg-[#FAF7F2] border border-[#E0D5C8] rounded p-4 hover:bg-[#F5ECD7] transition"><p className="font-bold text-[#8B4513] mb-1">真贋を確かめる5つの手がかり</p><p className="text-xs text-[#8B7D72]">本物と断定できる要素の有無についての解説</p></Link>
                <Link href="/learn/how-to-identify-fakes/" className="block bg-[#FAF7F2] border border-[#E0D5C8] rounded p-4 hover:bg-[#F5ECD7] transition"><p className="font-bold text-[#8B4513] mb-1">贋作・偽物の見分け方</p><p className="text-xs text-[#8B7D72]">品目別の確認ポイント</p></Link>
              </div>
            </div>
            <h2 className="font-serif-jp text-2xl font-bold text-[#5C4A3A] mb-6 pb-2 border-b-2 border-[#D4A574]">よくある質問</h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={i} className="bg-white border border-[#E0D5C8] rounded overflow-hidden">
                  <summary className="px-5 py-4 cursor-pointer font-bold text-[#5C4A3A] text-sm md:text-base">Q. {f.q}</summary>
                  <div className="px-5 pb-4 text-sm text-[#5C4A3A] leading-relaxed">A. {f.a}</div>
                </details>
              ))}
            </div>
          </article>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
