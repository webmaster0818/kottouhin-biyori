import Link from "next/link";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";

const SITE = "https://kottokaitori-biyori.com";
const PATH = "/learn/honmono-mikiwake/";

export const metadata = {
  alternates: { canonical: PATH },
  title: "「これがある骨董品は本物」という判断について｜確認する5つの手がかりと真贋の最終判断【2026年】",
  description:
    "骨董品が本物であると単独で断定できる決め手はありません。共箱・箱書き、第三者機関の鑑定書、落款・印章、来歴、経年変化の5つを照合し、互いに矛盾しないかを確かめます。重要文化財の指定が取り消された「永仁の壺」の例と、銃砲刀剣類登録証の意味、最終判断の方法をご説明します。",
};

const marks = [
  {
    h: "① 作家直筆の箱書きがある共箱（ともばこ）",
    body: "茶道具・陶磁器・掛軸などでは、作品を収める桐箱に作家本人が作品名や銘・花押を書いた箱を「共箱」と呼びます。作家と作品を結び付ける手がかりです。たとえば東京藝術大学大学美術館が所蔵する十三代今泉今右衛門の鉢は、文化遺産オンラインの解説に、箱の内側に作者名の銘記があると記録されています。",
    caution: "ただし、箱書きだけを根拠にすることはできません。箱と中身が別のもの（箱違い）である可能性や、箱書き自体が模倣である可能性があります。箱と作品の作風・時代が一致するかをあわせて確認します。",
  },
  {
    h: "② 第三者機関の鑑定書",
    body: "東美鑑定評価機構、日本美術刀剣保存協会（刀剣）などが発行した鑑定書は、発行元に照会できる手がかりです。刀剣の銃砲刀剣類登録証は鑑定書ではありません。文化庁は、登録を、美術品として価値のある刀剣類などの所持を例外的に認める制度と説明しています。作者を証明する書類ではないため、分けて確認します。",
    caution: "ただし、鑑定書だけでは対象の作品のものかどうかがわからないため、発行機関が実在し信頼できるか、対象の作品と鑑定書が一致するかまで確認が必要です。",
  },
  {
    h: "③ 落款・印章・銘の一致",
    body: "落款（署名）・印章・銘を、図録などに載っている同じ作家の作品と照合し、書体・大きさ・位置が一致するかを確認します。号が変わった作家では、制作時期と号が合うかも確認点です。たとえば萩焼の三輪休雪（十代）は、1967年に隠居して休和と号しています。",
    caution: "ただし、落款や印章は模倣される可能性があるため、一致したことだけで本物とは判断できません。",
  },
  {
    h: "④ 展覧会の出品歴・図録掲載などの来歴（プロヴナンス）",
    body: "過去の展覧会への出品歴、美術館の図録や作品集への掲載、著名なコレクションの旧蔵といった来歴は、作品の経歴を示す手がかりです。",
    caution: "ただし、来歴の記載は自己申告による場合もあります。図録の版・ページなど、第三者が検証できる形で裏付けられるかが重要です。",
  },
  {
    h: "⑤ 経年変化（古色）と、時代に合った材料・技法",
    body: "古色（経年による色調・質感の変化）、使用による摩耗、素材の劣化が、伝えられている制作年代と矛盾しないかを確認します。材料と技法が、その時代に使われていたものかどうかも確認点です。",
    caution: "ただし、古く見せる加工がされている可能性があるため、古色の有無だけで真贋を判断することはできません。",
  },
];

const fakeSigns = [
  "相場より極端に安く、その理由の説明がない",
  "共箱・鑑定書・来歴の内容が、作品や互いの内容と矛盾している",
  "制作時期に合わない号・印を使っている",
  "「必ず値上がりする」「今だけ」など、購入を急がせる勧誘",
  "出所・仕入れ先を尋ねても説明がない",
];

const faqs = [
  {
    q: "「これがあれば骨董品は本物」と断言できる要素はありますか？",
    a: "単独で本物と断定できる要素はありません。①作家直筆の箱書きがある共箱、②第三者機関の鑑定書、③落款・印章・銘の一致、④展覧会歴・図録掲載などの来歴、⑤時代に合った経年変化と材料・技法を照合し、互いに矛盾しないかを確かめます。いずれか1つだけを根拠に本物と判断することは避けてください。",
  },
  {
    q: "共箱や鑑定書があれば本物で確定ですか？",
    a: "確定はできません。共箱は箱と中身が別のもの（箱違い）である可能性があり、鑑定書は対象の作品のものかどうかの確認が必要です。共箱であれば箱書きと作品の作風・時代が一致するか、鑑定書であれば発行機関が信頼できるかと、対象の作品との一致まで確認することが大切です。",
  },
  {
    q: "素人でも本物か見分けられますか？",
    a: "完全な真贋判定には専門知識と経験が必要ですが、付属品（共箱・鑑定書）の有無、落款・印章の状態、価格の妥当性、来歴は、ご自身でも確認できます。確信が持てない品や高額品は、買取業者の無料査定で専門家の確認を受けることをおすすめします。",
  },
  {
    q: "真贋の最終判断はどこで出せばいいですか？",
    a: "まずは、買取業者の無料査定で専門家の見解を得る方法が手軽です。相続・財産分与や売却で正式な証明が必要な場合は、東美鑑定評価機構や作家ごとの鑑定機関、刀剣であれば日本美術刀剣保存協会など、第三者の鑑定機関に鑑定書の発行を依頼します。対象の作家と料金は機関ごとに異なるため、申し込み前にご確認ください。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: SITE },
    { "@type": "ListItem", position: 2, name: "骨董品の真贋を確かめる手がかり", item: `${SITE}${PATH}` },
  ],
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "「これがある骨董品は本物」という判断について｜確認する5つの手がかりと真贋の最終判断",
  description: "骨董品の真贋を確かめる手がかりと、1つの要素では断定できない理由、真贋の最終判断の方法をご説明します。",
  datePublished: "2026-07-07T00:00:00+09:00",
  dateModified: "2026-12-25T00:00:00+09:00",
  author: { "@type": "Organization", name: "骨董品買取びより", url: `${SITE}/about/` },
  publisher: { "@type": "Organization", name: "骨董品買取びより", url: SITE },
  mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${PATH}` },
};

export default function HonmonoMikiwakePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <div className="flex flex-col min-h-screen bg-[#FAF7F2]">
        <SiteHeader />

        <main className="flex-1">
          {/* Breadcrumb */}
          <div className="bg-white border-b border-[#E0D5C8]">
            <div className="max-w-4xl mx-auto px-4 py-3">
              <nav className="text-xs text-[#8B7D72]">
                <Link href="/" className="hover:text-[#8B4513] transition">ホーム</Link>
                <span className="mx-2">/</span>
                <Link href="/learn/how-to-identify-fakes/" className="hover:text-[#8B4513] transition">真贋の見分け方</Link>
                <span className="mx-2">/</span>
                <span className="text-[#5C4A3A]">確認する5つの手がかり</span>
              </nav>
            </div>
          </div>

          {/* Hero */}
          <section className="bg-[#3B2416] text-white">
            <div className="max-w-4xl mx-auto px-4 py-14 md:py-20 text-center">
              <h1 className="font-serif-jp text-3xl md:text-4xl font-bold mb-6 leading-tight">
                「これがある骨董品は本物」という判断について<br className="hidden md:inline" />
                確認する5つの手がかり
              </h1>
              <p className="text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed">
                単独で本物と断定できる決め手はありません。<br className="hidden md:inline" />
                真贋を確かめる手がかりと、最終判断の方法をご説明します。
              </p>
            </div>
          </section>

          <article className="max-w-4xl mx-auto px-4 py-10 md:py-14">
            {/* 要点 */}
            <div className="bg-white border-2 border-[#D4A574] rounded p-6 mb-10">
              <p className="font-bold text-[#8B4513] mb-2">真贋の判断で最も重要なのは、複数の要素をあわせて確認することです。</p>
              <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base">
                真贋は、1つの要素だけでは判断できません。<strong>①作家直筆の箱書きがある共箱、②第三者機関の鑑定書、③落款・印章・銘の一致、④展覧会歴・図録掲載などの来歴、⑤時代に合った経年変化と材料・技法</strong>を照合し、互いに矛盾しないかを確かめます。いずれか1つだけを根拠に本物と判断することは避けてください。確信が持てない品や高額品は、<Link href="/#ranking" className="text-[#8B4513] underline">買取業者の無料査定</Link>や第三者鑑定機関で、専門家の判断を受けることをおすすめします。
              </p>
            </div>

            {/* 贋作の多い人気作家は専門査定へ（作家×査定クラスタへの内部リンク集中） */}
            <div className="bg-[#FAF7F2] border border-[#E0D5C8] rounded p-6 mb-10">
              <h2 className="font-serif-jp text-xl font-bold text-[#5C4A3A] mb-3">作家物と思われる品は、専門の査定・鑑定をおすすめします</h2>
              <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base mb-4">
                落款や箱書きに作家名がある品は、作品ごとの相場を確認したうえで、買取業者の無料査定や第三者鑑定で専門家の判断を受けることをおすすめします。
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  ["katsushika-hokusai", "葛飾北斎"], ["utagawa-hiroshige", "歌川広重"], ["ito-jakuchu", "伊藤若冲"], ["maruyama-okyo", "円山応挙"],
                  ["uemura-shoen", "上村松園"], ["senju-hiroshi", "千住博"], ["go-shoseki", "呉昌碩"],
                ].map(([slug, name]) => (
                  <Link key={slug} href={`/artist/${slug}/`} className="inline-flex items-center rounded-sm border border-[#D4A574] bg-white px-4 py-2 text-sm font-bold text-[#8B4513] hover:bg-[#F5EEE4] transition">
                    {name}の査定・相場
                  </Link>
                ))}
              </div>
            </div>

            {/* 5つの特徴 */}
            <h2 className="font-serif-jp text-2xl font-bold text-[#5C4A3A] mb-6 pb-2 border-b-2 border-[#D4A574]">真贋を確かめる5つの手がかり</h2>
            <div className="space-y-5 mb-12">
              {marks.map((m, i) => (
                <div key={i} className="bg-white border border-[#E0D5C8] rounded p-6">
                  <h3 className="font-bold text-[#8B4513] text-lg mb-2">{m.h}</h3>
                  <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base mb-3">{m.body}</p>
                  <p className="text-xs md:text-sm text-[#8B7D72] bg-[#FAF7F2] rounded-lg p-3">
                    {m.caution}
                  </p>
                </div>
              ))}
            </div>

            {/* 指定が取り消された例 */}
            <h2 className="font-serif-jp text-2xl font-bold text-[#5C4A3A] mb-6 pb-2 border-b-2 border-[#D4A574]">重要文化財の指定が取り消された「永仁の壺」</h2>
            <div className="bg-white border border-[#E0D5C8] rounded p-6 mb-12">
              <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base">
                鎌倉時代の古陶として重要文化財に指定されていた「瀬戸飴釉永仁銘瓶子」は、1960年に偽作ではないかとの疑問が出され、陶芸家の<Link href="/artist/kato-tokuro/" className="text-[#8B4513] underline">加藤唐九郎</Link>が自作の模倣作だと表明して、指定が取り消されました（東京文化財研究所の物故者記事）。
                年号の銘や公的な指定があっても、後から判断が変わった例です。1つの手がかりだけで本物と断定することは避けてください。
              </p>
            </div>

            {/* 逆に危険なサイン */}
            <h2 className="font-serif-jp text-2xl font-bold text-[#5C4A3A] mb-6 pb-2 border-b-2 border-[#D4A574]">購入前に注意する点</h2>
            <div className="bg-white border border-[#E0D5C8] rounded p-6 mb-12">
              <ul className="space-y-2.5">
                {fakeSigns.map((s, i) => (
                  <li key={i} className="flex gap-3 text-sm md:text-base text-[#5C4A3A]">
                    <span className="text-[#C0392B] font-bold shrink-0">✕</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#8B7D72] mt-4">
                当てはまる項目があっても、それだけで偽物とは断定できません。購入や売却の前に、専門家の確認を受けてください。<Link href="/learn/how-to-identify-fakes/" className="text-[#8B4513] underline">品目別の見分け方</Link>もあわせてご確認ください。
              </p>
            </div>

            {/* 最終判断 */}
            <h2 className="font-serif-jp text-2xl font-bold text-[#5C4A3A] mb-6 pb-2 border-b-2 border-[#D4A574]">真贋の最終判断の方法</h2>
            <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base mb-4">
              上記の手がかりは、真贋を判断するための材料です。<strong>最終的な真贋の判定は、経験のある専門家と、必要に応じて第三者鑑定機関に委ねる</strong>ことをおすすめします。手順は次の2段階です。
            </p>
            <ol className="space-y-3 mb-12">
              {[
                "まず、買取業者の無料査定で専門家の見解を得る（費用をかけずに、真贋・価値の目安を確認できる）。",
                "相続・財産分与や売却で正式な証明が必要な場合は、東美鑑定評価機構や作家ごとの鑑定機関、刀剣であれば日本美術刀剣保存協会など、第三者の鑑定機関に鑑定書の発行を依頼する（対象の作家と料金は機関ごとに確認する）。",
              ].map((t, i) => (
                <li key={i} className="flex gap-3 bg-[#F5ECD7] rounded p-4">
                  <span className="shrink-0 w-7 h-7 rounded-sm bg-[#8B4513] text-white font-bold text-sm flex items-center justify-center">{i + 1}</span>
                  <span className="text-sm md:text-base text-[#5C4A3A] leading-relaxed">{t}</span>
                </li>
              ))}
            </ol>

            <p className="text-xs text-[#8B7D72] mb-12 leading-relaxed">
              出典（2026年12月25日確認）：<a href="https://www.tobunken.go.jp/materials/bukko/9862.html" target="_blank" rel="noopener noreferrer" className="text-[#8B4513] underline">東京文化財研究所 物故者記事「加藤唐九郎」</a>、
              <a href="https://www.tobunken.go.jp/materials/bukko/9876.html" target="_blank" rel="noopener noreferrer" className="text-[#8B4513] underline">同「三輪休和」</a>、
              <a href="https://www.bunka.go.jp/seisaku/bunka_gyosei/shokan_horei/juhotouken/index.html" target="_blank" rel="noopener noreferrer" className="text-[#8B4513] underline">文化庁「銃砲刀剣類の登録・届出」</a>、
              <a href="https://online.bunka.go.jp/heritages/detail/191781" target="_blank" rel="noopener noreferrer" className="text-[#8B4513] underline">文化遺産オンライン「色絵薄墨玉すだれ文鉢」</a>。手がかりの整理と注意点は当サイトによるものです。
            </p>

            {/* 関連リンク */}
            <div className="bg-white border border-[#E0D5C8] rounded p-6 mb-12">
              <h2 className="font-bold text-[#5C4A3A] mb-3">関連ページ</h2>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <Link href="/learn/how-to-identify-fakes/" className="block bg-[#FAF7F2] border border-[#E0D5C8] rounded p-4 hover:bg-[#F5ECD7] transition">
                  <p className="font-bold text-[#8B4513] mb-1">骨董品の贋作・偽物の見分け方</p>
                  <p className="text-xs text-[#8B7D72]">掛軸・陶磁器・刀剣など、品目別の確認ポイント</p>
                </Link>
                <Link href="/guide/gyosha-hikaku/" className="block bg-[#FAF7F2] border border-[#E0D5C8] rounded p-4 hover:bg-[#F5ECD7] transition">
                  <p className="font-bold text-[#8B4513] mb-1">骨董品買取業者の比較</p>
                  <p className="text-xs text-[#8B7D72]">無料査定で、専門家に真贋・価値を確認してもらう方法</p>
                </Link>
              </div>
            </div>

            {/* FAQ */}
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
