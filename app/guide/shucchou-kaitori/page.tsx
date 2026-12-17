import Link from "next/link";
import { Metadata } from "next";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import RelatedGuides from "@/app/components/RelatedGuides";
import companies from "@/data/companies.json";

export const metadata: Metadata = {
  title: "骨董品の出張査定・出張買取｜査定だけ頼む場合の費用と法律のルール、当日の流れ｜骨董品買取びより",
  description: "骨董品の出張査定（訪問査定）は、査定だけでも頼めます。5社の出張費・査定料の条件、査定だけを依頼した場合と売買まで請求した場合で変わる勧誘・クーリング・オフの扱いを、特定商取引法で確認して掲載しています。当日の流れと確認事項もご覧ください。",
  alternates: { canonical: "/guide/shucchou-kaitori" },
};

const uriel = companies.find((c) => c.id === "uriel")!;

const steps = [
  {
    title: "電話・Webで申し込む",
    text: "電話・LINE・Webフォームから出張買取を申し込みます。希望日時、品目の概要、点数、住所を伝えると、業者が訪問日を確定します。多くの業者は最短で即日〜翌日に対応しており、土日祝日も対応しています。事前に品物の写真を送って簡易査定を受けておくと、訪問時の査定が円滑に進みます。",
  },
  {
    title: "査定士が自宅を訪問する",
    text: "予約した日時に、査定士が1〜2名で訪問します。所要時間は、品物の点数により30分〜2時間程度です。査定士は会社の身分証を提示しますので、必ずご確認ください。査定中は原則として同席し、品物の由来など価格に影響する情報を伝えると、評価が上がる場合があります。",
  },
  {
    title: "その場で査定額が提示される",
    text: "査定が終わると、その場で買取金額が提示されます。1点ずつ明細を提示する業者と、合計額のみを提示する業者があるため、明細を希望する場合は最初にお伝えください。査定額に納得できなければキャンセルでき、多くの業者はキャンセル料を請求しません。",
  },
  {
    title: "成約と現金での支払い",
    text: "金額に納得した場合は成約となります。本人確認書類（運転免許証・保険証など）を提示し、買取契約書に署名します。多くの業者はその場で現金で支払いますが、高額の場合は銀行振込となる場合もあります。特定商取引法に基づき、契約書面の受領日から8日以内であればクーリング・オフが可能です（自宅での売買契約を自分から請求した場合や、家具・書籍などは対象外）。",
  },
];

const merits = [
  { title: "大型品や壊れやすい品も査定できる", text: "掛軸・茶道具・仏像・大型の陶磁器など、運搬が難しい品物でも、自宅から動かさずに査定を受けられます。蔵の整理や遺品整理のように品数が多い場合も、一度の訪問でまとめて査定が完結します。" },
  { title: "出張費・査定費が無料", text: "多くの業者は、出張費・査定費・キャンセル料をすべて無料としています。離島など一部を除き、全国に対応している業者がほとんどです。査定額に納得できない場合のキャンセル料も無料の業者を選ぶことが基本です。" },
  { title: "その場で現金化できる", text: "成約後は、その場で現金で支払いを受けられます（高額の場合は振込となる場合があります）。早期に現金化が必要な相続財産の整理や、引越し前の処分などに適しています。" },
  { title: "蔵・倉庫の中まで査定できる", text: "蔵の奥に保管されていた古い品物も、査定士が直接確認して価値を判断します。正体のわからない古い品物も、持ち出さずに査定を受けられる点が出張買取の利点です。" },
];

const demerits = [
  { title: "予約が必要", text: "事前に日程の調整が必要で、即日に対応できない地域もあります。離島や山間部は対象外とする業者もあるため、申し込みの際に対応地域をご確認ください。" },
  { title: "立ち会いが必要", text: "査定中は、原則として同席が必要です（少なくとも開始時と終了時）。一人暮らしの高齢者の場合、家族の同席を求める業者もあります。" },
  { title: "業者選びを誤るおそれ", text: "悪質な業者による「押し買い」のおそれがあります。特に、事前の連絡なく訪問する業者には注意が必要です。信頼できる大手業者や専門業者を事前に選んでおくことが重要です。" },
];

const checklists = [
  "事前に公式サイトで「古物商許可番号」（公安委員会発行）を確認する",
  "複数の業者から見積もりを取り、相場を把握する",
  "訪問時は査定士の名刺・身分証を必ず確認する",
  "査定中は離席せず、明細の提示を受ける",
  "契約書面を受け取り、クーリング・オフ（8日間）の対象になるかを確認する",
  "「今しか買えない」「他社より高い」などの強引な勧誘に注意する",
];

const goodItems = [
  "大型の掛軸・屏風（運搬が難しい）",
  "壊れやすい茶道具・陶磁器（梱包や運搬による損傷を避けたい場合）",
  "大型の仏像・神具",
  "蔵・倉庫の整理で大量の骨董品が見つかった場合",
  "遺品整理に伴う一括処分",
  "高額品（数十万円以上）で運搬時の紛失リスクを避けたい場合",
];

const badItems = [
  "切手・古銭・小型の貨幣類（宅配買取のほうが手軽）",
  "持ち運べる1〜2点の小型品（店頭買取のほうが早い）",
  "業者が対応していない地域（離島・山間部の一部）",
];

const ruleRows = [
  ["業者からの勧誘", "禁止。査定の依頼だけを受けた業者が、査定を超えて買取を勧誘することは法に抵触する（法第58条の6第1項）", "禁止の対象から外れる（法第58条の17第2項）"],
  ["断った後の勧誘", "その場で続けることも、後日改めて勧誘することも禁止（法第58条の6第3項）", "同じく禁止"],
  ["契約書面の交付", "必要（法第58条の7・第58条の8）", "義務の対象から外れる"],
  ["クーリング・オフ", "書面を受け取った日から数えて8日以内なら可能（法第58条の14）。期間内は品物の引き渡しも拒める（法第58条の15）", "適用されない。業者が独自に返品・キャンセルを受け付けている場合は、その条件による"],
];

const feeRows: [string, string, string, string, string][] = [
  ["日晃堂", "/review/nikkoudou/", "査定料・出張費・キャンセル料は無料。出張費は査定だけの依頼でも無料", "全国（一部離島を除く）", "2026年11月14日"],
  ["古美術八光堂", "/review/hakkoudo/", "相談・査定・見積もり・出張費・買取手数料は無料。キャンセル料もかからない", "全国", "2026年11月25日"],
  ["緑和堂", "/review/ryokuwado/", "査定料・鑑定料・出張費は無料", "関西・中部・関東・九州を中心に全国", "2026年11月15日"],
  ["永寿堂", "/review/eijudo/", "買取が成立しない場合も、出張費などの費用はかからない", "名古屋市・愛知県全域ほか", "2026年12月7日"],
  ["古美術やかた", "/review/kyoto-yakata/", "出張費用・査定・見積り手数料は無料。相続・贈与の際の評価価格査定は有料", "全国", "2026年12月3日"],
];

const faqs = [
  { q: "骨董品の出張査定は、査定だけでも頼めますか？", a: "頼めます。日晃堂は、出張費は査定だけの依頼でも無料と公式サイトに記載しています（2026年11月14日確認）。申し込みの際に「査定だけを希望」と伝えてください。特定商取引法では、査定の依頼だけを受けた業者が、査定を超えて買取を勧誘することは認められていません。" },
  { q: "出張査定（訪問査定）と出張買取の違いは何ですか？", a: "出張査定は自宅で金額を出してもらうところまで、出張買取は金額に納得して売るところまでを指します。出張買取を申し込んだ場合も、提示額を聞いてから売るかどうかを決められます。" },
  { q: "出張買取で売った後に取り消せますか？", a: "訪問購入に当たる契約は、法律で決められた書面を受け取った日から数えて8日以内であれば、書面またはメールなどの電磁的記録でクーリング・オフができます。ただし、自宅で売買契約をすることを自分から請求した場合などは適用されません。たんすなどの家具や書籍も対象外です（特定商取引法施行令第34条）。" },
  { q: "頼んでいない業者が突然来た場合はどうすればよいですか？", a: "勧誘を依頼していない人の自宅を訪ねて買取を勧誘することは、特定商取引法で禁止されています。家に入れずに断り、困ったときは消費者ホットライン（188）にご相談ください。" },
];

export default function ShucchouKaitoriPage() {
  return (
    <>
      {/* JSONLD_INJECTED_v1 #0 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホーム\",\"item\":\"https://kottokaitori-biyori.com\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"骨董品の出張買取サービス\",\"item\":\"https://kottokaitori-biyori.com/guide/shucchou-kaitori/\"}]}" }} />
      {/* JSONLD_INJECTED_v1 #1 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"骨董品の出張査定・出張買取\",\"description\":\"骨董品の出張査定・出張買取の費用、法律のルール、当日の流れ\",\"datePublished\":\"2026-05-23T00:00:00+09:00\",\"dateModified\":\"2026-12-17T00:00:00+09:00\",\"author\":{\"@type\":\"Organization\",\"name\":\"骨董品買取びより\",\"url\":\"https://kottokaitori-biyori.com/about/\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"骨董品買取びより\",\"url\":\"https://kottokaitori-biyori.com\"},\"mainEntityOfPage\":{\"@type\":\"WebPage\",\"@id\":\"https://kottokaitori-biyori.com/guide/shucchou-kaitori/\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
    <div className="flex flex-col min-h-screen bg-[#FAF7F2]">
      <SiteHeader />
      <main className="flex-1">
        <div className="bg-white border-b border-[#E0D5C8]">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <nav className="text-xs text-[#8B7D72]">
              <Link href="/" className="hover:text-[#8B4513] transition">ホーム</Link>
              <span className="mx-2">/</span>
              <span className="text-[#5C4A3A]">骨董品の出張買取</span>
            </nav>
          </div>
        </div>

        <section className="bg-[#3B2416] text-white">
          <div className="max-w-4xl mx-auto px-4 py-14 md:py-20 text-center">
            <h1 className="font-serif-jp text-3xl md:text-4xl font-bold mb-6 leading-tight">
              骨董品の出張査定・出張買取<br className="hidden md:inline" />費用と法律のルール、当日の流れ
            </h1>
            <p className="text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed">
              査定だけを頼む場合の扱い、5社の費用の条件、当日の流れと業者選びの注意点をご説明します。
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            {/* 要点 */}
            <div className="bg-[#FAF7F2] border-2 border-[#C9A96E]/50 rounded p-5 md:p-6 mb-8">
              <p className="font-serif-jp font-bold text-[#2C1810] mb-2">骨董品の出張査定は、査定だけでも頼めます。</p>
              <p className="text-sm md:text-base text-[#5C4A3A] leading-relaxed">
                出張査定（訪問査定）は、査定士が自宅で品物を見て金額を出す方法で、提示額を聞いてから売るかどうかを決められます。日晃堂は、出張費は査定だけの依頼でも無料と公式サイトに記載しています。出張買取は、「申し込み、査定士による自宅訪問、その場での査定額の提示、成約と現金での支払い」の4つの手順で、自宅で査定から現金化までが完結します。出張費・査定費はほとんどの業者で無料で、金額に納得できなければキャンセルも可能です。契約後は、特定商取引法に基づき、書面を受け取った日から8日以内であればクーリング・オフができます（自宅での売買契約を自分から請求した場合や、家具・書籍などは<Link href="#satei-dake" className="text-[#8B4513] underline underline-offset-2 hover:text-[#6B3410]">対象外</Link>）。掛軸・茶道具など運搬が難しい品や、蔵の整理・遺品整理で品数が多い場合に適した方法です。捨てる・譲るも含めて処分の方法を選びたい場合は<Link href="/learn/how-to-dispose/" className="text-[#8B4513] underline underline-offset-2 hover:text-[#6B3410]">骨董品の処分方法</Link>を、東京で掛軸を売る場合は<Link href="/kakejiku-kaitori-tokyo/" className="text-[#8B4513] underline underline-offset-2 hover:text-[#6B3410]">掛軸買取 東京の業者比較</Link>をご覧ください。
              </p>
            </div>
            <div className="bg-white rounded p-6 md:p-10 border border-[#E0D5C8]">
              <h2 className="font-serif-jp text-xl md:text-2xl font-bold text-[#2C1810] mb-4">出張買取とは</h2>
              <p className="text-[#5C4A3A] leading-relaxed">
                出張買取とは、査定士が自宅を訪問して品物を査定・買取する方法です。掛軸・茶道具・仏像・大型の陶磁器など運搬が難しい品物や、蔵・倉庫から大量の骨董品が見つかった場合に最も適した方法で、骨董品買取の主流となっています。出張費・査定費は、ほとんどの業者で無料です。店舗に持ち込んで売る方法は、<Link href="/guide/mochikomi-satei/" className="text-[#8B4513] underline underline-offset-2 hover:text-[#6B3410]">骨董品の買取の持ち込み</Link>でご説明しています。売る以外の方法（寄付・自治体のごみ・処分業者への依頼）も含めた骨董品の処分方法の全体と捨て方は、<Link href="/learn/how-to-dispose/" className="text-[#8B4513] underline underline-offset-2 hover:text-[#6B3410]">骨董品の処分方法・捨て方</Link>でご説明しています。
              </p>
            </div>
          </div>
        </section>

        <section id="satei-dake" className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">出張査定だけを頼む場合と、買取まで頼む場合の違い</h2>
            </div>
            <p className="text-[#5C4A3A] leading-relaxed mb-4">
              自宅での買取は、特定商取引法の「訪問購入」に当たります。消費者庁の特定商取引法ガイドは、査定の依頼があっただけの場合に、査定を超えて買取を勧誘することは法に抵触すると説明しています。一方、自宅で売買契約をすることを自分から請求した場合は、クーリング・オフなどの規定が適用されません。売るかどうかを決めていないときは、申し込みの電話やフォームで「査定だけを希望」と伝え、その記録を残してください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border-collapse text-[#2C1810]">
                <caption className="text-left text-xs text-[#5C4A3A] mb-2">特定商取引法の訪問購入の規定（2026年12月17日確認）</caption>
                <thead><tr><th className="p-3 text-left border border-[#E0D5C8] bg-[#F5ECD7] whitespace-nowrap">項目</th><th className="p-3 text-left border border-[#E0D5C8] bg-[#F5ECD7] whitespace-nowrap">査定だけを依頼した場合</th><th className="p-3 text-left border border-[#E0D5C8] bg-[#F5ECD7] whitespace-nowrap">自宅での売買契約を自分から請求した場合</th></tr></thead>
                <tbody>
                  {ruleRows.map((r, i) => (
                    <tr key={i}>{r.map((c, j) => (
                      <td key={j} className={`p-3 border border-[#E0D5C8] align-top leading-relaxed ${j === 0 ? "font-bold" : ""}`}>{c}</td>
                    ))}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-[#5C4A3A] leading-relaxed">
              品物によっても扱いが変わります。たんす・机・棚などの家具、書籍、レコードは訪問購入の規制の対象外です（施行令第34条）。和だんすや古書を売る場合はクーリング・オフを前提にせず、金額に納得してから引き渡してください。過去1年以内に取引のある店舗業者の訪問など、ほかにも適用されない場合があります（施行令第37条）。
            </p>
            <p className="mt-3 text-xs text-[#5C4A3A] leading-relaxed">
              出典：<a href="https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/" target="_blank" rel="noopener noreferrer" className="underline">消費者庁 特定商取引法ガイド「訪問購入」</a>／<a href="https://laws.e-gov.go.jp/law/351AC0000000057" target="_blank" rel="noopener noreferrer" className="underline">e-Gov法令検索「特定商取引に関する法律」</a>／<a href="https://laws.e-gov.go.jp/law/351CO0000000295" target="_blank" rel="noopener noreferrer" className="underline">同 施行令</a>（2026年12月17日確認）
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">出張買取の流れ（4つの手順）</h2>
            </div>
            <div className="space-y-6">
              {steps.map((s, i) => (
                <div key={i} className="bg-[#FAF7F2] rounded border border-[#E0D5C8] p-6 md:p-8">
                  <div className="flex gap-4 mb-3">
                    <span className="w-10 h-10 shrink-0 rounded-sm bg-[#8B4513] text-white flex items-center justify-center font-bold">{i + 1}</span>
                    <h3 className="font-serif-jp text-lg font-bold text-[#2C1810] pt-1.5">{s.title}</h3>
                  </div>
                  <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-5xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">出張買取のメリット</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {merits.map((m, i) => (
                <div key={i} className="bg-white rounded border border-[#E0D5C8] p-6">
                  <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mb-2">{m.title}</h3>
                  <p className="text-[#5C4A3A] leading-relaxed text-sm">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">出張買取のデメリット・注意点</h2>
            </div>
            <div className="space-y-4">
              {demerits.map((d, i) => (
                <div key={i} className="bg-[#FAF7F2] rounded border border-[#E0D5C8] p-6">
                  <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mb-2">{d.title}</h3>
                  <p className="text-[#5C4A3A] leading-relaxed text-sm">{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">悪質な業者を避けるための確認事項</h2>
            </div>
            <div className="bg-[#F5ECD7] rounded border border-[#C9A96E] p-6 md:p-8">
              <ul className="space-y-3">
                {checklists.map((c, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#2C1810]">
                    <span className="text-[#8B4513] shrink-0 font-bold mt-0.5"></span>
                    <span className="leading-relaxed text-sm md:text-base">{c}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-[#5C4A3A] leading-relaxed">
                ※「押し買い」は、特定商取引法で規制されている悪質な手口です。家に上がってから退去しない、強引に契約を迫るなどの兆候がある場合は、直ちに警察（110番）または消費生活センター（188）にご相談ください。
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">出張買取に適した品物・適さない品物</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#FAF7F2] rounded border-2 border-[#8B4513] p-6">
                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mb-4">○ 出張買取に適した品物</h3>
                <ul className="space-y-2">
                  {goodItems.map((g, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#2C1810]">
                      <span className="text-[#8B4513] shrink-0 mt-0.5">●</span>
                      <span className="leading-relaxed">{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#FAF7F2] rounded border-2 border-[#8B7D72] p-6">
                <h3 className="font-serif-jp text-lg font-bold text-[#8B7D72] mb-4">△ 他の方法が適した品物</h3>
                <ul className="space-y-2">
                  {badItems.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#2C1810]">
                      <span className="text-[#8B7D72] shrink-0 mt-0.5">●</span>
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-[#5C4A3A]">
                  小型品や少量の場合は、<Link href="/guide/takuhai-kaitori" className="text-[#8B4513] underline hover:no-underline">宅配買取</Link>もご検討ください。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">出張買取でおすすめの業者</h2>
            </div>
            <div className="bg-[#FAF7F2] rounded border-2 border-[#C9A96E] p-6 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-white border border-[#2C1810] text-[#2C1810] w-12 h-12 rounded-sm flex items-center justify-center font-bold text-lg">1</div>
                <div>
                  <p className="text-xs text-[#C9A96E] font-medium">{uriel.type}</p>
                  <h3 className="font-serif-jp text-xl md:text-2xl font-bold text-[#2C1810]">{uriel.name}</h3>
                </div>
              </div>
              <p className="text-[#5C4A3A] leading-relaxed mb-4">出張買取が中心で（店頭は2026年9月開店の川崎の1店舗と催事）、骨董品を運搬することなく自宅で査定が完結します。公式サイトの骨董品ページで、掛軸・中国美術・茶道具の買取を案内しており（2026年10月14日確認）、遺品整理と連携したサービスもあります。</p>
              <p className="text-sm text-[#5C4A3A] leading-relaxed mb-4">{uriel.description}</p>
              <p className="text-sm mb-6">
                <Link href="/review/uriel/" className="text-[#8B4513] font-bold underline underline-offset-2 hover:text-[#6B3410]">ウリエルの口コミ・評判と出張エリアの詳細</Link>
              </p>
              <a href={uriel.officialUrl} target="_blank" rel="noopener noreferrer"
                className="block bg-[#8B4513] hover:bg-[#6B3410] text-white text-center py-4 rounded font-bold transition text-lg">
                {uriel.name}で無料査定する
              </a>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">骨董品の出張査定にかかる費用（5社の公式サイトの記載）</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border-collapse text-[#2C1810]">
                <caption className="text-left text-xs text-[#5C4A3A] mb-2">出張費・査定料の条件と対応地域。掲載順は順位を示すものではありません</caption>
                <thead><tr><th className="p-3 text-left border border-[#E0D5C8] bg-[#F5ECD7] whitespace-nowrap">業者</th><th className="p-3 text-left border border-[#E0D5C8] bg-[#F5ECD7] whitespace-nowrap">費用の条件</th><th className="p-3 text-left border border-[#E0D5C8] bg-[#F5ECD7] whitespace-nowrap">対応地域</th><th className="p-3 text-left border border-[#E0D5C8] bg-[#F5ECD7] whitespace-nowrap">確認日</th></tr></thead>
                <tbody>
                  {feeRows.map(([name, href, fee, area, date]) => (
                    <tr key={href}>
                      <td className="p-3 border border-[#E0D5C8] align-top font-bold whitespace-nowrap"><Link href={href} className="text-[#8B4513] underline underline-offset-2 hover:text-[#6B3410]">{name}</Link></td>
                      <td className="p-3 border border-[#E0D5C8] align-top leading-relaxed">{fee}</td>
                      <td className="p-3 border border-[#E0D5C8] align-top leading-relaxed">{area}</td>
                      <td className="p-3 border border-[#E0D5C8] align-top whitespace-nowrap">{date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-[#5C4A3A] leading-relaxed">出典：各社の公式サイト。条件は変更される場合があるため、申し込みの際にご確認ください。</p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">出張査定・出張買取のよくある質問</h2>
            </div>
            <div className="space-y-5">
              {faqs.map((f) => (
                <div key={f.q} className="bg-white rounded border border-[#E0D5C8] p-6">
                  <h3 className="font-bold text-[#8B4513] mb-2">Q. {f.q}</h3>
                  <p className="text-sm text-[#5C4A3A] leading-relaxed">A. {f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#3B2416] text-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-serif-jp text-2xl md:text-3xl font-bold mb-4">
              無料の出張査定のご案内
            </h2>
            <p className="text-amber-200 mb-8">
              査定料・出張費・キャンセル料がすべて無料の業者をおすすめします。
            </p>
            <Link href="/#ranking" className="inline-block bg-[#C9A96E] hover:bg-[#B8975C] text-[#2C1810] font-bold px-10 py-4 rounded transition text-lg">
              おすすめ業者を見る
            </Link>
          </div>
        </section>
      </main>
      <RelatedGuides path="/guide/shucchou-kaitori/" />
      <SiteFooter />
    </div>
  </>
  );
}
