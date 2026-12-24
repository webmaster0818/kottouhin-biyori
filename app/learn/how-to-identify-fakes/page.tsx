import Link from "next/link";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";

export const metadata = {
  alternates: { canonical: "/learn/how-to-identify-fakes/" },
  title: "骨董品の本物・偽物の見分け方｜「これがあれば本物」の手がかり（共箱・極書・落款・鑑定書）と品目別の確認点",
  description:
    "「これがあれば本物」と単独で言える要素はなく、共箱・極書・落款・鑑定書が揃い互いに矛盾しないかで確かめます。掛軸・陶磁器・茶道具・絵画・刀剣の品目別の着眼点と、価値がある品かの確認点、東美鑑定評価機構などの鑑定機関もご説明します。",
};

export default function HowToIdentifyFakesPage() {
  return (
    <>
      {/* JSONLD_INJECTED_v1 #0 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホーム\",\"item\":\"https://kottokaitori-biyori.com\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"骨董品の見分け方\",\"item\":\"https://kottokaitori-biyori.com/learn/how-to-identify-fakes/\"}]}" }} />
      {/* JSONLD_INJECTED_v1 #1 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"骨董品の本物・偽物の見分け方（価値がある品かの確認も）\",\"description\":\"価値がある骨董品かどうかの確認と、本物・偽物（贋作）の見分け方を品目別に解説\",\"datePublished\":\"2026-05-23T00:00:00+09:00\",\"dateModified\":\"2026-12-24T00:00:00+09:00\",\"author\":{\"@type\":\"Organization\",\"name\":\"骨董品買取びより\",\"url\":\"https://kottokaitori-biyori.com/about/\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"骨董品買取びより\",\"url\":\"https://kottokaitori-biyori.com\"},\"mainEntityOfPage\":{\"@type\":\"WebPage\",\"@id\":\"https://kottokaitori-biyori.com/learn/how-to-identify-fakes/\"}}" }} />
      {/* FAQPage structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { q: "骨董品の本物と偽物は素人でも見分けられますか？", a: "完全な真贋判定には専門知識と経験が必要ですが、共箱・極箱などの付属品の有無、落款・銘・印章の状態、価格の妥当性といった基本的な確認によって、ある程度の絞り込みは可能です。高額品や確信が持てない品物は、買取業者の無料査定で専門家の確認を受けることをおすすめします。" },
          { q: "真贋を見分けるうえで最も重要なポイントは何ですか？", a: "品目によって着眼点は異なりますが、共通して重要なのは「来歴・付属品（共箱や鑑定書）」「作家の落款・銘・筆致の特徴」「時代に合った材料・技法であるか」の3点です。これらに不自然な点がある場合は、注意が必要です。" },
          { q: "鑑定書があれば本物と確定できますか？", a: "東美鑑定評価機構や日本美術刀剣保存協会など、信頼できる第三者機関の鑑定書は有力な証拠となります。ただし、鑑定書自体が偽造される場合もあるため、発行機関の信頼性もあわせて確認することが大切です。" },
          { q: "偽物（贋作）を買わないために一番大事なことは？", a: "「安すぎる品物を疑う」「信頼できる業者・経路から購入する」「急いで即決しない」の3つが基本です。共箱・鑑定書などの付属品や来歴の確認も、贋作を避けるうえで有効です。" },
          { q: "真贋に不安がある骨董品はどこに相談すればいいですか？", a: "まずは、買取業者の無料査定で専門家の確認を受ける方法が手軽です。相続・財産分与や高額品で正式な証明が必要な場合は、有料の第三者鑑定機関に鑑定書の発行を依頼してください。費用の例は、東美鑑定評価機構の日本画が鑑定料3万円＋鑑定証書発行料等3万円、日本美術刀剣保存協会の保存刀剣審査（刀剣・合格・非会員）が40,700円です（各公式サイト・2026年11月1日確認）。" },
          { q: "「これがある骨董品は本物」と言える要素はありますか？", a: "単独で本物と断定できる要素はありませんが、①作家直筆の箱書きがある共箱、②信頼できる第三者機関の鑑定書・登録証、③図録の作例と一致する落款・印章、④展覧会の出品歴や図録掲載などの来歴、⑤品物全体で矛盾のない経年変化の5つを照らし合わせて確認します。いずれか1つだけを根拠に本物と判断することは避けてください。" },
          { q: "骨董品が偽物かどうかの判定はどうすればいいですか？", a: "ご自身で確認できるのは、共箱・鑑定書などの付属品、落款・銘・印章の状態、価格の妥当性、時代に合った材料・技法であるかの4点です。ただし、最終的な真贋の判定には専門知識が必要なため、確信が持てない場合は買取業者の無料査定で専門家の確認を受けることをおすすめします。費用はかかりません。相続などで正式な証明が必要な場合は、第三者鑑定機関による鑑定書の発行をご検討ください。" },
          { q: "骨董品の見分け方は何から始めればいいですか？", a: "最初に確認すべきは「付属品（共箱・箱書き・鑑定書）」です。次に、落款・銘・印章を図録などの確かな作例と比べ、全体の経年変化に不自然な点がないかを確認します。品目（掛軸・陶磁器・茶道具・絵画・刀剣）ごとの着眼点は、本文の品目別の確認ポイントでご説明しています。" },
          { q: "価値のある骨董品かどうかは、どこを見れば見分けられますか？", a: "ご自身で確認できるのは、①作家名・銘・落款・窯印が読み取れるか、②制作年代、③共箱・箱書き・鑑定書・登録証などの付属品、④欠け・直し・シミ・錆などの状態、⑤同じ作家・品目の公開買取実績や落札結果、の5点です。作家名や銘が読めない品も、価値がないとは限らないため、処分する前に買取業者の無料査定で確認してください。" },
          { q: "骨董品は何年以上前のものを指しますか？", a: "税関の関税率表（第97.06項）では、「こつとう」を「製作後100年を超えたものに限る」と定めています（2026年8月版・2026年11月1日確認）。ただしこれは関税上の分類で、買取の場面では、明治以降の近代・現代の作家物も「骨董品」として扱われ、評価の対象になります。" },
          { q: "鑑定書を取るにはいくらかかりますか？", a: "機関と品目によって異なります。東美鑑定評価機構では、日本画・洋画の鑑定料が3万円（作家により1万円または5万円）、登録管理料・鑑定証書発行料が3万円、工芸は鑑定料2万円（作家により4万円）と発行料等1万円です（消費税込）。日本美術刀剣保存協会の保存刀剣審査は、刀剣・刀装が合格の場合で会員35,200円、非会員40,700円です（令和8年11月審査受付分から）。いずれも各公式サイトで2026年11月1日に確認しました。" },
        ].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }) }} />
    <div className="flex flex-col min-h-screen bg-[#FAF7F2]">
      <SiteHeader />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#E0D5C8]">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <nav className="text-xs text-[#8B7D72]">
              <Link href="/" className="hover:text-[#8B4513] transition">ホーム</Link>
              <span className="mx-2">/</span>
              <span className="text-[#5C4A3A]">骨董品の見分け方</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="bg-[#3B2416] text-white">
          <div className="max-w-4xl mx-auto px-4 py-14 md:py-20 text-center">
            <h1 className="font-serif-jp text-3xl md:text-4xl font-bold mb-6 leading-tight">
              骨董品の本物・偽物の見分け方（価値がある品かの確認も）
            </h1>
            <p className="text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed">
              売る前に確認する「価値の手がかり」と、鑑定士が確認する真贋判定のポイントを、<br className="hidden md:inline" />
              品目別にご説明します。
            </p>
          </div>
        </section>

        {/* 「これがあれば本物」の手がかり（冒頭の即答・2026-12-11） */}
        <section id="honmono-tegakari" className="pt-10">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#C9A96E] p-6 md:p-8">
              <h2 className="font-serif-jp text-lg md:text-xl font-bold text-[#2C1810] mb-4">
                「これがある骨董品は本物」と言える手がかりは？
              </h2>
              <p className="text-sm text-[#5C4A3A] leading-relaxed mb-4">
                「これがあれば本物」と<strong className="text-[#8B4513]">単独で断定できる要素はありません</strong>。本物の手がかりになるのは次の4つで、これらが揃い、互いに矛盾しないかを確かめます。
              </p>
              <ul className="space-y-3 text-sm mb-4">
                  <li className="border-l-2 border-[#C9A96E] pl-3"><strong className="text-[#2C1810]">共箱（ともばこ）</strong><span className="block text-[#5C4A3A] leading-relaxed">作家本人が署名・押印した箱です。東美鑑定評価機構は、工芸品の鑑定を「原則、共箱のついた作品のみ」受け付けると案内しています（荒川豊蔵・板谷波山・富本憲吉・加守田章二の陶芸は箱書きのない作品も可）。</span></li>
                  <li className="border-l-2 border-[#C9A96E] pl-3"><strong className="text-[#2C1810]">極書（きわめがき）・極箱</strong><span className="block text-[#5C4A3A] leading-relaxed">後の時代の鑑定家や家元などが、その品を真作と認めて書いた書付・箱です。作家本人の箱ではないため、誰が書いたものかを確認します。</span></li>
                  <li className="border-l-2 border-[#C9A96E] pl-3"><strong className="text-[#2C1810]">落款・印章・銘</strong><span className="block text-[#5C4A3A] leading-relaxed">作品に記された署名・印・銘です。図録や同じ作家の確かな作品と、書体・大きさ・位置が一致するかを照合します。</span></li>
                  <li className="border-l-2 border-[#C9A96E] pl-3"><strong className="text-[#2C1810]">鑑定書・鑑定証書</strong><span className="block text-[#5C4A3A] leading-relaxed">東美鑑定評価機構の鑑定証書、日本美術刀剣保存協会の審査書類など、発行した機関が実在し照会できるものが手がかりになります。刀剣の銃砲刀剣類登録証は所持のための登録の書類で、作者を証明するものではありません。</span></li>
              </ul>
              <p className="text-sm text-[#5C4A3A] leading-relaxed">
                共箱・極書・鑑定書は、それ自体が偽造される場合があります（偽物が多い理由と手口は<a href="#types" className="text-[#8B4513] underline">贋作の3つの種類</a>）。手がかりごとの詳しい見方は<a href="#real-signs" className="text-[#8B4513] underline">確認する5つの要素</a>、品目別の確認点は<a href="#kakejiku" className="text-[#8B4513] underline">掛軸</a>・<a href="#toujiki" className="text-[#8B4513] underline">陶磁器</a>・<a href="#touken" className="text-[#8B4513] underline">刀剣</a>の項目をご覧ください。
              </p>
              <p className="text-xs text-[#8B7D72] mt-4">
                出典：<a href="https://toobi-tocfa.or.jp/judge/" target="_blank" rel="noopener noreferrer" className="underline">東美鑑定評価機構「鑑定対象作家・鑑定料一覧」</a>（2026年12月11日確認）、<a href="https://www.touken.or.jp/" target="_blank" rel="noopener noreferrer" className="underline">日本美術刀剣保存協会</a>
              </p>
            </div>
          </div>
        </section>

        {/* 価値がある骨董品かどうかの見分け方（冒頭の即答） */}
        <section id="value-check" className="pt-10">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#C9A96E] p-6 md:p-8">
              <h2 className="font-serif-jp text-lg md:text-xl font-bold text-[#2C1810] mb-4">
                価値がある骨董品かどうかの見分け方：売る前に確認する5つの点
              </h2>
              <p className="text-sm text-[#5C4A3A] leading-relaxed mb-4">
                「骨董品の見分け方」には、<strong className="text-[#8B4513]">価値がある品かどうか</strong>と、<strong className="text-[#8B4513]">本物か偽物か</strong>の2つの意味があります。価値の手がかりは、次の5点をご自身で確認できます。本物か偽物かの確認は、このあとの項目でご説明します。
              </p>
              <ol className="space-y-3 text-sm">
                {[
                  ["作家名・銘・落款・窯印", "器の底（高台）、掛軸や絵画の落款・印章、刀剣の茎（なかご）の銘、鉄瓶の底や蓋裏の銘を確認します。作家名や工房名が読み取れるかどうかが、評価の出発点になります。"],
                  ["制作年代", "税関の関税率表（第97.06項）は「こつとう」を「製作後100年を超えたものに限る」と定めています（2026年8月版・2026年11月1日確認）。これは関税上の分類で、買取では100年未満の近代・現代の作家物も評価の対象になります。"],
                  ["付属品（共箱・箱書き・鑑定書・登録証）", "作家が署名・押印した共箱、鑑定機関の鑑定証書、購入時の資料は、作者を裏づける材料になります。刀剣は、都道府県の教育委員会が交付する銃砲刀剣類登録証が必要です。"],
                  ["状態", "欠け・ひび・直し（修復）の跡、シミ・ヤケ・虫食い、錆の程度を確認します。汚れを落としたり磨いたりすると評価が下がることがあるため、現状のまま査定に出してください。"],
                  ["同じ作家・品目の公開価格", "買取業者が公式サイトで公開している買取実績や、オークション会社の落札結果で、同じ作家・品目の例を確認できます。当サイトの作家別・品目別ページでは、出典を明記した公開価格を掲載しています。"],
                ].map(([h, b], i) => (
                  <li key={h} className="flex items-start gap-3 bg-[#FAF7F2] rounded border border-[#E0D5C8] p-4">
                    <span className="shrink-0 w-7 h-7 rounded-sm bg-[#8B4513] text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                    <div>
                      <p className="font-bold text-[#8B4513] mb-1">{h}</p>
                      <p className="text-[13px] text-[#5C4A3A] leading-relaxed">{b}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="text-sm text-[#5C4A3A] leading-relaxed mt-4">
                作家名や銘が読めない品、価値の見当がつかない品は、ご自身で判断して処分せず、買取業者の無料査定で確認してください。品目別の公開価格は<Link href="/category/kaiga/" className="text-[#8B4513] underline hover:no-underline">絵画</Link>・<Link href="/category/toujiki/" className="text-[#8B4513] underline hover:no-underline">陶磁器</Link>・<Link href="/category/tetsubin/" className="text-[#8B4513] underline hover:no-underline">鉄瓶・南部鉄器</Link>などの品目ページでご確認いただけます。
              </p>
              <p className="text-xs text-[#8B7D72] mt-3">
                出典：<a href="https://www.customs.go.jp/tariff/2026_08_08/data/j_97.htm" target="_blank" rel="noopener noreferrer" className="underline">税関 実行関税率表 第97類（2026年8月8日版）</a>
              </p>
            </div>
          </div>
        </section>

        {/* 要点：最初に確認すべき真贋のポイント */}
        <section className="pt-10">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-[#F5ECD7] rounded border border-[#C9A96E] p-6 md:p-8">
              <h2 className="font-serif-jp text-lg md:text-xl font-bold text-[#2C1810] mb-4">
                本物と偽物を見分けるために最初に確認する事項
              </h2>
              <p className="text-sm text-[#5C4A3A] leading-relaxed mb-4">
                品目を問わず、最初に確認すべき共通のポイントは次の5つです。1つでも不自然な点がある場合は、ご自身で判断せず、専門家の鑑定（買取業者の無料査定）をご利用ください。
              </p>
              <ul className="grid sm:grid-cols-2 gap-3 text-sm">
                {[
                  ["① 付属品（共箱・極箱・鑑定書）", "箱書き・極め・鑑定書の有無と、品物との整合性を確認"],
                  ["② 落款・銘・印章", "作家の落款・銘・窯印が本物の特徴と一致するか"],
                  ["③ 時代に合った材料・技法", "素材・釉薬・道具の使い方が制作年代と矛盾しないか"],
                  ["④ 価格の妥当性", "相場より極端に安い品や、条件の良すぎる取引には理由がある"],
                  ["⑤ 来歴と入手経路", "信頼できる業者・経路か、来歴に不自然な点がないか"],
                ].map(([h, b]) => (
                  <li key={h} className="bg-white rounded border border-[#E0D5C8] p-4">
                    <p className="font-bold text-[#8B4513] mb-1">{h}</p>
                    <p className="text-[#5C4A3A] leading-relaxed text-[13px]">{b}</p>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#8B7D72] mt-4">
                ※ 確実な真贋判定には、専門知識が必要です。高額品や確信が持てない品物は、下記の品目別のポイントを確認したうえで、専門家の査定を受けてください。
              </p>
            </div>
          </div>
        </section>

        {/* 「これがある骨董品は本物」への回答 */}
        <section id="real-signs" className="pt-10">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-8">
              <h2 className="font-serif-jp text-lg md:text-xl font-bold text-[#2C1810] mb-4">
                「これがある骨董品は本物」という考え方について：確認する5つの要素
              </h2>
              <p className="text-sm text-[#5C4A3A] leading-relaxed mb-4">
                「これがあれば本物」と<strong className="text-[#8B4513]">単独で断定できる要素は存在しません</strong>。ただし、次の5つは、本物かどうかを確かめるときの手がかりになります。複数を照らし合わせ、互いに矛盾がないかを確認します。
              </p>
              <div className="space-y-3">
                {[
                  ["作家直筆の箱書きがある共箱", "作家自身が署名・押印した共箱（ともばこ）は、作者と作品を結び付ける資料になります。箱と中身の時代・寸法が一致しているかもあわせて確認します。"],
                  ["信頼できる機関の鑑定書・登録証", "東美鑑定評価機構（2018年10月に東京美術倶楽部から鑑定業務を移管）の鑑定証書、日本美術刀剣保存協会の鑑定書など、実績のある第三者機関の書類は有力な裏付けとなります（書類自体の真偽の確認も必要です）。刀剣の銃砲刀剣類登録証は、都道府県の教育委員会が交付します。"],
                  ["落款・印章・銘の一致", "図録や展覧会の資料に載っている同じ作家の落款・印章と、書体・大きさ・位置を比べます。同じ作家でも時期によって号や印が変わるため、制作時期の近い作品と比べてください。"],
                  ["来歴（展覧会の出品歴・図録掲載・旧蔵歴）", "展覧会の出品票、図録への掲載、旧所蔵者の記録など、品物の経緯を示す資料は、査定や鑑定のときに提示してください。"],
                  ["経年変化の整合性", "紙の焼け、漆の擦れ、箱の古び方などが、品物全体で矛盾していないかを確認します。古色は人工的に付けられる場合があるため、古く見えることだけを根拠に本物とは判断できません。"],
                ].map(([h, b], i) => (
                  <div key={h} className="flex items-start gap-3 bg-[#FAF7F2] rounded border border-[#E0D5C8] p-4">
                    <span className="shrink-0 w-7 h-7 rounded-sm bg-[#8B4513] text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                    <div>
                      <p className="font-bold text-[#8B4513] mb-1 text-sm">{h}</p>
                      <p className="text-[13px] text-[#5C4A3A] leading-relaxed">{b}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-[#5C4A3A] leading-relaxed mt-4">
                注意すべき点として、これらの要素自体が偽造される場合があります（偽の箱書き・偽の鑑定書など）。そのため、1つの要素だけで判断せず、複数の要素の整合性を確認することが鑑定の基本です。判断に迷う品物は、<Link href="/guide/kantei-muryou" className="text-[#8B4513] underline hover:no-underline">無料鑑定・査定</Link>で専門家の確認を受けることをおすすめします。各要素の偽造の見分け方については、<Link href="/learn/honmono-mikiwake/" className="text-[#8B4513] underline hover:no-underline">本物に共通する5つの特徴と真贋の最終判断</Link>もご覧ください。
              </p>
            </div>
          </div>
        </section>

        {/* Table of Contents */}
        <section className="py-10">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-8">
              <h2 className="font-serif-jp text-lg font-bold text-[#2C1810] mb-4">目次</h2>
              <ol className="space-y-2 text-sm text-[#5C4A3A]">
                <li><a href="#why-fakes" className="hover:text-[#8B4513] transition">1. 骨董品に贋作が多い理由</a></li>
                <li><a href="#types" className="hover:text-[#8B4513] transition">2. 贋作の3つの種類</a></li>
                <li><a href="#kakejiku" className="hover:text-[#8B4513] transition">3. 掛軸の真贋判定ポイント</a></li>
                <li><a href="#toujiki" className="hover:text-[#8B4513] transition">4. 陶磁器の真贋判定ポイント</a></li>
                <li><a href="#sadougu" className="hover:text-[#8B4513] transition">5. 茶道具の真贋判定ポイント</a></li>
                <li><a href="#kaiga" className="hover:text-[#8B4513] transition">6. 絵画の真贋判定ポイント</a></li>
                <li><a href="#touken" className="hover:text-[#8B4513] transition">7. 刀剣の真贋判定ポイント</a></li>
                <li><a href="#pro-eyes" className="hover:text-[#8B4513] transition">8. 鑑定士が確認するポイント</a></li>
                <li><a href="#five-rules" className="hover:text-[#8B4513] transition">9. 贋作を購入しないための5つの注意点</a></li>
                <li><a href="#when-to-appraise" className="hover:text-[#8B4513] transition">10. 鑑定を依頼すべきケース</a></li>
              </ol>
            </div>
          </div>
        </section>

        {/* Section 1: Why Fakes */}
        <section id="why-fakes" className="pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-10">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-6 border-b border-[#E0D5C8] pb-4">
                1. 骨董品に贋作が多い理由
              </h2>
              <div className="text-[#5C4A3A] leading-relaxed space-y-4">
                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">高額で取引される作品がある</h3>
                <p>
                  公開オークションでは、数千万円で落札される作品があります（例：東山魁夷の日本画「緑の山湖」がシンワオークションで5,980万円・2024年）。著名な作家の名前が付くかどうかで金額が大きく変わるため、作家名や銘を偽った品が作られる動機になります。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">外見や年代測定だけでは決められない</h3>
                <p>
                  素材の年代が分かっても、作者までは分かりません。同じ時代に作られた模倣品は、年代測定では区別できないためです。科学的な分析で分かる範囲は、<Link href="/learn/kagaku-kantei/" className="text-[#8B4513] underline hover:no-underline">贋作の科学的鑑定</Link>のページでご説明しています。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">だます意図のない「写し」もある</h3>
                <p>
                  師の作品や古い名品を手本に作られた「写し」は、偽物として作られたものではありません。来歴が失われると、作者や時代を取り違えられる場合があります。用語の違いは、<Link href="/learn/gansaku-nisemono-chigai/" className="text-[#8B4513] underline hover:no-underline">贋作・偽物・模造・写しの違い</Link>をご覧ください。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Types */}
        <section id="types" className="pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-10">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-6 border-b border-[#E0D5C8] pb-4">
                2. 贋作の3つの種類
              </h2>
              <div className="text-[#5C4A3A] leading-relaxed space-y-4">
                <p>本物ではない品は、成り立ちによって次の3つに分けて考えると、確認する点が整理できます。</p>

                <div className="space-y-4">
                  <div className="bg-[#FAF7F2] rounded p-5 border border-[#E0D5C8]">
                    <h3 className="font-bold text-[#8B4513] mb-2">完全な偽物</h3>
                    <p className="text-sm">
                      最初から本物に見せかけて作られたものです。著名な作家の落款や銘をまねて、一から制作されます。同じ作家の確かな作品と、落款・材料・技法を照合して確認します。
                    </p>
                  </div>
                  <div className="bg-[#FAF7F2] rounded p-5 border border-[#E0D5C8]">
                    <h3 className="font-bold text-[#8B4513] mb-2">後から手を加えたもの（改変品）</h3>
                    <p className="text-sm">
                      元は本物の品に、価値を高めるために後から手が加えられたものです。無銘の陶磁器に有名窯の銘を後から入れる、掛軸に偽の落款を押す、刀剣に偽銘を切るなどの手口です。品物自体は古いため、素材の年代だけでは見分けられません。
                    </p>
                  </div>
                  <div className="bg-[#FAF7F2] rounded p-5 border border-[#E0D5C8]">
                    <h3 className="font-bold text-[#8B4513] mb-2">誤った鑑定（誤認品）</h3>
                    <p className="text-sm">
                      だます意図はなく、作者や時代を取り違えて伝わったものです。家で「○○の作」と聞いてきた品も、箱書きや購入時の資料など、裏づけがあるかを確認してください。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Kakejiku */}
        <section id="kakejiku" className="pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-10">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-6 border-b border-[#E0D5C8] pb-4">
                3. 掛軸の真贋判定ポイント
              </h2>
              <div className="text-[#5C4A3A] leading-relaxed space-y-4">
                <p>
                  <Link href="/category/kakejiku/" className="text-[#8B4513] underline hover:no-underline">掛軸</Link>は、落款・本紙・表装・箱の4つを分けて確認します。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">落款・印章の見方</h3>
                <p>
                  落款（らっかん）は、作者が作品に記す署名と印章のことです。図録に載っている同じ作家の作品と、署名の書体、印章の大きさと文字、押された位置を比べます。同じ作家でも、時期によって号や印が変わるため、制作時期の近い作品と比べてください。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">本紙（紙・絹）の状態</h3>
                <p>
                  本紙のヤケやシミ、折れが、絵や書の部分と余白で不自然に違っていないかを確認します。古く見せるための着色が行われる場合もあるため、茶色く変色していることだけでは、古い作品とは判断できません。
                </p>

                <p>
                  手描きか印刷かは、ルーペで確認します。規則的な網点が見える場合は、印刷による複製の可能性があります。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">表装は仕立て直されることがある</h3>
                <p>
                  表装（ひょうそう）は、本紙を裂地（きれじ）で囲んで仕立てた部分です。傷んだ掛軸は仕立て直されるため、表装が新しくても、本紙が偽物とは限りません。反対に、表装が古くても本紙が本物とは限らないため、本紙と分けて確認します。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Toujiki */}
        <section id="toujiki" className="pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-10">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-6 border-b border-[#E0D5C8] pb-4">
                4. 陶磁器の真贋判定ポイント
              </h2>
              <div className="text-[#5C4A3A] leading-relaxed space-y-4">
                <p>
                  <Link href="/category/toujiki/" className="text-[#8B4513] underline hover:no-underline">陶磁器</Link>は、銘だけで判断せず、器の形・釉薬・高台・箱をあわせて確認します。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">窯印・銘の確認方法</h3>
                <p>
                  高台の内側や底に、窯印や作家の銘が入っている場合があります。書体・大きさ・位置を、図録など確かな資料の作例と比べてください。有名な窯の銘は後の時代の品にも書かれるため、銘があることだけで、その時代・その窯の作とは判断できません。
                </p>

                <p>
                  銘が筆で描かれたものか、彫られたものか、印刷（転写）かも確認します。ルーペで規則的な網点が見える場合は、印刷による銘です。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">釉薬と貫入の見方</h3>
                <p>
                  釉薬（ゆうやく）の表面に入る細かいひびを「貫入」（かんにゅう）といいます。貫入は新しい器にも見られるため、貫入があることだけで古い品とは判断できません。擦れや汚れの付き方が、使われる部分と使われない部分で不自然でないかをあわせて確認します。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">高台の見方</h3>
                <p>
                  高台（こうだい）は、器の底にある輪状の部分です。釉薬がかかっていない部分では、土の色や削り方を確認できます。査定用の写真は、正面だけでなく、高台と底の銘も撮影してください。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Sadougu */}
        <section id="sadougu" className="pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-10">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-6 border-b border-[#E0D5C8] pb-4">
                5. 茶道具の真贋判定ポイント
              </h2>
              <div className="text-[#5C4A3A] leading-relaxed space-y-4">
                <p>
                  <Link href="/category/sadougu/" className="text-[#8B4513] underline hover:no-underline">茶道具</Link>は、作品そのものに加えて、箱と書付が査定の材料になります。箱・袋・書付は、作品と一緒に保管してください。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">共箱・極箱・書付の確認</h3>
                <p>
                  共箱（ともばこ）は作者本人が署名した箱、極箱（きわめばこ）は後の時代の鑑定家などが作者を認めて書いた箱です。家元が銘を付けたり花押（かおう）を記したりした「書付」のある品もあります。誰が書いたものかによって意味が変わるため、箱の蓋の表と裏をどちらも確認します。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">箱と中身が合っているか</h3>
                <p>
                  箱書きの品名・寸法と中身が合っているかを確かめます。箱と作品が別々に入れ替わった「箱違い」もあるため、立派な箱があることだけで、中身が本物とは判断できません。詳しい見方は、<Link href="/learn/tomobako-hakogaki/" className="text-[#8B4513] underline hover:no-underline">共箱と箱書きの見方</Link>でご説明しています。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">代を確認する</h3>
                <p>
                  楽吉左衛門のように、同じ名前を代々受け継ぐ家の作品は、何代目の作かによって評価が異なります。印や箱書きから代を確認し、分からない場合は写真で業者に相談してください。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Kaiga */}
        <section id="kaiga" className="pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-10">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-6 border-b border-[#E0D5C8] pb-4">
                6. 絵画の真贋判定ポイント
              </h2>
              <div className="text-[#5C4A3A] leading-relaxed space-y-4">
                <p>
                  <Link href="/category/kaiga" className="text-[#8B4513] underline hover:no-underline">絵画</Link>は、肉筆・版画・印刷複製のどれにあたるかを確かめてから、サインや来歴を確認します。
                </p>

                <div className="bg-[#FAF7F2] border border-[#E0D5C8] rounded p-5 not-prose">
                  <p className="font-bold text-[#8B4513] mb-2 text-base">人気作家は「肉筆・版画・複製」の種別の確認から始めてください</p>
                  <p className="text-sm mb-4">
                    人気の高い作家ほど、肉筆・版画・オフセット印刷の複製画が、同じ図柄で流通しています。真贋の前に種別を確認するだけでも、判断の見通しが立ちます。作家ごとの種別の見分け方と査定の確認点は、下記のページでご説明しています。
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      ["higashiyama-kaii", "東山魁夷"], ["fujita-tsuguharu", "藤田嗣治"],
                      ["kayama-matazo", "加山又造"], ["sugiyama-yasushi", "杉山寧"],
                    ].map(([slug, name]) => (
                      <Link key={slug} href={`/artist/${slug}/`} className="inline-flex items-center rounded-sm border border-[#D4A574] bg-white px-4 py-2 text-sm font-bold text-[#8B4513] hover:bg-[#F5EEE4] transition">
                        {name}の買取・査定
                      </Link>
                    ))}
                  </div>
                </div>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">サインと画風の一致</h3>
                <p>
                  画家のサイン（落款）が本物であっても、画風が作者のものと一致しなければ、真作とは言えません。画家の作風は制作時期ごとに変遷し、初期・中期・晩年で筆致や色彩が変化する場合があります。サインと画面の描写が同一時期のものとして矛盾がないかを、図録や資料と照合して確認します。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">絵の具の時代性</h3>
                <p>
                  使用されている絵の具（顔料）の成分は、時代を判定する重要な手がかりです。制作年代より後に作られるようになった顔料が使われていれば、制作年代に疑いが生じます。ただし、後の修復で新しい絵の具が加えられている場合もあります。
                </p>
                <p>
                  赤外線撮影やX線撮影により、肉眼では見えない下絵や修正の跡を確認できる場合があります。科学的な調査は、大学や専門の機関が行うもので、買取業者の無料査定とは異なります。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">裏面の確認</h3>
                <p>
                  絵画の裏面（キャンバスの裏、軸装の裏）には、修復歴、所有者のラベル、展覧会のシールなど、来歴を示す情報が残っている場合があります。はがさずに、写真を撮って査定で伝えてください。ただし、裏面の情報も偽造される場合があるため、他の判定ポイントとあわせて総合的に判断する必要があります。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Touken */}
        <section id="touken" className="pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-10">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-6 border-b border-[#E0D5C8] pb-4">
                7. 刀剣の真贋判定ポイント
              </h2>
              <div className="text-[#5C4A3A] leading-relaxed space-y-4">
                <p>
                  <Link href="/category/touken" className="text-[#8B4513] underline hover:no-underline">日本刀</Link>は、古くから「偽銘」（ぎめい：偽の銘を切ること）が知られている品目です。銘があることだけでは、その刀工の作とは判断できません。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">銘切りの特徴</h3>
                <p>
                  日本刀の銘は、刀工が茎（なかご：柄に収まる部分）に鏨（たがね）で切ります。銘の書体や位置を、同じ刀工の確かな作例と比べて確認します。錆を落としたり磨いたりすると手がかりが失われるため、茎には手を加えないでください。
                </p>
                <p>
                  本阿弥家による折紙（おりがみ：鑑定書）が付属している場合は、折紙自体の真贋も確認が必要です。折紙には発行年月日、鑑定した本阿弥家の当主名、裏花押などが記されており、これらの整合性を確認します。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">地金・刃紋の見方</h3>
                <p>
                  日本刀の地金（じがね）は、鍛錬の方法によって固有の肌模様（板目肌・杢目肌・柾目肌など）が現れます。刀工の流派によって用いる鍛法が異なるため、肌模様は流派の判定に役立ちます。
                </p>
                <p>
                  刃紋（はもん：焼き入れによって生じる波状の模様）も、刀工や流派の特徴が表れる部分です。直刃（すぐは）・互の目（ぐのめ）・丁子（ちょうじ）・乱れ刃など多様な刃紋があり、刀工ごとに得意とする刃紋の型があります。銘だけでなく、地金や刃紋が、銘の刀工の作風と合っているかもあわせて確認されます。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">登録証の確認</h3>
                <p>
                  日本において刀剣を所持するには、都道府県教育委員会が発行する「銃砲刀剣類登録証」が必要です。登録証には刀の形状、長さ、銘文などが記載されており、刀と登録証の内容が一致しているか確認することが重要です。登録証のない刀剣は違法所持となるため、買取にあたっては必ず確認されます。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 8: Pro Eyes */}
        <section id="pro-eyes" className="pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-10">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-6 border-b border-[#E0D5C8] pb-4">
                8. 鑑定士が確認するポイント
              </h2>
              <div className="text-[#5C4A3A] leading-relaxed space-y-4">
                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">一つの要素だけで決めない</h3>
                <p>
                  鑑定や査定では、落款・材料・技法・状態・箱・来歴を組み合わせて確認します。掛軸であれば、本紙・落款・印章・表装・箱を分けて見て、互いに矛盾がないかを確かめます。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">買取査定と、鑑定書の発行は別のもの</h3>
                <p>
                  買取業者の査定は、買い取る金額を決めるためのものです。作者を証明する書類が必要な場合は、鑑定証書を発行する機関に依頼します。東美鑑定評価機構は、鑑定対象の作家を公式サイトで公開しています。料金はこのページの下部に掲載しています。
                </p>

                <h3 className="font-serif-jp text-lg font-bold text-[#8B4513] mt-6 mb-3">査定のときに伝えること</h3>
                <p>
                  いつ、どこで、誰から入手したか、購入時の領収書や図録、箱や書付があるかを伝えてください。分からないことは、推測で補わず「不明」と伝えると、確認すべき点が明確になります。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 9: Five Rules */}
        <section id="five-rules" className="pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-10">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-6 border-b border-[#E0D5C8] pb-4">
                9. 贋作を購入しないための5つの注意点
              </h2>
              <div className="text-[#5C4A3A] leading-relaxed space-y-4">
                <div className="space-y-4">
                  {[
                    {
                      num: "1",
                      title: "安すぎる品物には理由がある",
                      text: "市場相場と比較して極端に安い品物は、本物ではない、または大きな損傷がある可能性があります。安い理由を売り手に確認してください。",
                    },
                    {
                      num: "2",
                      title: "信頼できる業者・経路から購入する",
                      text: "購入後に本物ではないと分かった場合の返品の条件を、購入前に確認してください。個人の出品では、作者や時代の説明が出品者の自己申告による場合があります。",
                    },
                    {
                      num: "3",
                      title: "付属品（箱・鑑定書）を確認する",
                      text: "共箱、極箱、鑑定書、折紙などの付属品は、品物の来歴を確かめる資料になります。ただし、付属品自体が偽造される場合もあるため、内容の整合性もご確認ください。",
                    },
                    {
                      num: "4",
                      title: "急いで決断しない",
                      text: "今買わないと売れてしまうという焦りは、冷静な判断を妨げます。価値のある骨董品であれば、検討する時間を設けても問題ありません。即決を迫る売り手にはご注意ください。",
                    },
                    {
                      num: "5",
                      title: "専門家の意見を求める",
                      text: "高額な品物の購入や売却を検討する際は、専門の鑑定士に相談することをおすすめします。第三者機関の鑑定は有料で、たとえば東美鑑定評価機構の日本画は鑑定料3万円と鑑定証書発行料等3万円です（同機構公式サイト・2026年11月1日確認）。贋作を購入するおそれを考えると、高額品では検討に値する費用です。",
                    },
                  ].map((item) => (
                    <div key={item.num} className="flex gap-5">
                      <div className="w-10 h-10 shrink-0 rounded-sm bg-[#8B4513] text-white flex items-center justify-center font-bold">
                        {item.num}
                      </div>
                      <div className="flex-1 pb-6 border-b border-[#E0D5C8] last:border-b-0 last:pb-0">
                        <h3 className="font-bold text-[#2C1810] mb-2">{item.title}</h3>
                        <p className="text-sm leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 10: When to Appraise */}
        <section id="when-to-appraise" className="pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-10">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-6 border-b border-[#E0D5C8] pb-4">
                10. 鑑定を依頼すべきケース
              </h2>
              <div className="text-[#5C4A3A] leading-relaxed space-y-4">
                <p>以下のような場合は、ご自身で判断せず、専門の鑑定士に依頼することを強くおすすめします。</p>

                <ul className="space-y-3">
                  <li className="flex items-start gap-3 bg-[#FAF7F2] rounded p-4 border border-[#E0D5C8]">
                    <span className="text-[#C9A96E] shrink-0 mt-0.5">●</span>
                    <span><strong className="text-[#8B4513]">遺品整理や蔵の整理で見つかった品物:</strong> 価値がわからないまま処分すると、高額な品物を手放してしまう可能性があります。まとめて査定を依頼してください。</span>
                  </li>
                  <li className="flex items-start gap-3 bg-[#FAF7F2] rounded p-4 border border-[#E0D5C8]">
                    <span className="text-[#C9A96E] shrink-0 mt-0.5">●</span>
                    <span><strong className="text-[#8B4513]">作家名や窯元がわからない品物:</strong> 銘がなくても買取の対象になる品があります。処分する前に査定で確認してください。</span>
                  </li>
                  <li className="flex items-start gap-3 bg-[#FAF7F2] rounded p-4 border border-[#E0D5C8]">
                    <span className="text-[#C9A96E] shrink-0 mt-0.5">●</span>
                    <span><strong className="text-[#8B4513]">真贋に不安がある品物:</strong> 本物かどうかわからないままでは、適切な判断ができません。専門家の鑑定で確認してください。</span>
                  </li>
                  <li className="flex items-start gap-3 bg-[#FAF7F2] rounded p-4 border border-[#E0D5C8]">
                    <span className="text-[#C9A96E] shrink-0 mt-0.5">●</span>
                    <span><strong className="text-[#8B4513]">相続・財産分与が関わる場合:</strong> 相続財産としての正確な評価が必要な場合は、鑑定書を発行できる専門機関に依頼してください。</span>
                  </li>
                  <li className="flex items-start gap-3 bg-[#FAF7F2] rounded p-4 border border-[#E0D5C8]">
                    <span className="text-[#C9A96E] shrink-0 mt-0.5">●</span>
                    <span><strong className="text-[#8B4513]">売却を検討している場合:</strong> 買取業者の無料査定を利用すれば、費用をかけずに買取金額の目安を確認できます。査定額は業者によって異なるため、複数の業者に依頼してください。</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        <section className="pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="font-serif-jp text-xl font-bold text-[#2C1810] mb-6">関連記事</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link href="/learn/honmono-mikiwake" className="bg-white rounded border border-[#E0D5C8] p-5 transition group">
                <p className="text-xs text-[#C9A96E] mb-1">LEARN</p>
                <h3 className="font-bold text-[#2C1810] group-hover:text-[#8B4513] transition mb-2">本物の可能性を示す5つの判断材料</h3>
                <p className="text-sm text-[#5C4A3A]">単独で本物と断定できる決め手の有無と、本物の可能性を高める要素を注意点とあわせてご説明します。</p>
              </Link>
              <Link href="/learn/kagaku-kantei" className="bg-white rounded border border-[#E0D5C8] p-5 transition group">
                <p className="text-xs text-[#C9A96E] mb-1">LEARN</p>
                <h3 className="font-bold text-[#2C1810] group-hover:text-[#8B4513] transition mb-2">贋作の科学的鑑定でわかること・わからないこと</h3>
                <p className="text-sm text-[#5C4A3A]">蛍光X線分析・放射性炭素年代測定など、科学的な真贋鑑定の仕組みと適用範囲をご説明します。</p>
              </Link>
              <Link href="/learn/gansaku-nisemono-chigai" className="bg-white rounded border border-[#E0D5C8] p-5 transition group">
                <p className="text-xs text-[#C9A96E] mb-1">LEARN</p>
                <h3 className="font-bold text-[#2C1810] group-hover:text-[#8B4513] transition mb-2">贋作・偽物・模造・写しの違い</h3>
                <p className="text-sm text-[#5C4A3A]">紛らわしい真贋用語を、だます意図の有無で整理しています。査定前に確認すべき基礎知識です。</p>
              </Link>
              <Link href="/learn/what-is-kottouhin" className="bg-white rounded border border-[#E0D5C8] p-5 transition group">
                <p className="text-xs text-[#C9A96E] mb-1">LEARN</p>
                <h3 className="font-bold text-[#2C1810] group-hover:text-[#8B4513] transition mb-2">骨董品の定義・歴史・分類</h3>
                <p className="text-sm text-[#5C4A3A]">骨董品の基礎知識をご説明します。初めての方は、こちらをご覧ください。</p>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded border border-[#E0D5C8] p-6 md:p-10">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-6 border-b border-[#E0D5C8] pb-4">
                よくある質問
              </h2>
              <div className="space-y-5">
                {[
                  { q: "骨董品の本物と偽物は素人でも見分けられますか？", a: "完全な真贋判定には専門知識と経験が必要ですが、共箱・極箱などの付属品の有無、落款・銘・印章の状態、価格の妥当性といった基本的な確認によって、ある程度の絞り込みは可能です。高額品や確信が持てない品物は、買取業者の無料査定で専門家の確認を受けることをおすすめします。" },
                  { q: "真贋を見分けるうえで最も重要なポイントは何ですか？", a: "品目によって着眼点は異なりますが、共通して重要なのは「来歴・付属品（共箱や鑑定書）」「作家の落款・銘・筆致の特徴」「時代に合った材料・技法であるか」の3点です。これらに不自然な点がある場合は、注意が必要です。" },
                  { q: "鑑定書があれば本物と確定できますか？", a: "東美鑑定評価機構や日本美術刀剣保存協会など、信頼できる第三者機関の鑑定書は有力な証拠となります。ただし、鑑定書自体が偽造される場合もあるため、発行機関の信頼性もあわせて確認することが大切です。" },
                  { q: "偽物（贋作）を買わないために一番大事なことは？", a: "「安すぎる品物を疑う」「信頼できる業者・経路から購入する」「急いで即決しない」の3つが基本です。共箱・鑑定書などの付属品や来歴の確認も、贋作を避けるうえで有効です。" },
                  { q: "真贋に不安がある骨董品はどこに相談すればいいですか？", a: "まずは、買取業者の無料査定で専門家の確認を受ける方法が手軽です。相続・財産分与や高額品で正式な証明が必要な場合は、有料の第三者鑑定機関に鑑定書の発行を依頼してください。費用の例は、東美鑑定評価機構の日本画が鑑定料3万円＋鑑定証書発行料等3万円、日本美術刀剣保存協会の保存刀剣審査（刀剣・合格・非会員）が40,700円です（各公式サイト・2026年11月1日確認）。" },
                  { q: "「これがある骨董品は本物」と言える要素はありますか？", a: "単独で本物と断定できる要素はありませんが、①作家直筆の箱書きがある共箱、②信頼できる第三者機関の鑑定書・登録証、③図録の作例と一致する落款・印章、④展覧会の出品歴や図録掲載などの来歴、⑤品物全体で矛盾のない経年変化の5つを照らし合わせて確認します。いずれか1つだけを根拠に本物と判断することは避けてください。" },
                  { q: "骨董品が偽物かどうかの判定はどうすればいいですか？", a: "ご自身で確認できるのは、共箱・鑑定書などの付属品、落款・銘・印章の状態、価格の妥当性、時代に合った材料・技法であるかの4点です。ただし、最終的な真贋の判定には専門知識が必要なため、確信が持てない場合は買取業者の無料査定で専門家の確認を受けることをおすすめします。費用はかかりません。相続などで正式な証明が必要な場合は、第三者鑑定機関による鑑定書の発行をご検討ください。" },
                  { q: "骨董品の見分け方は何から始めればいいですか？", a: "最初に確認すべきは「付属品（共箱・箱書き・鑑定書）」です。次に、落款・銘・印章を図録などの確かな作例と比べ、全体の経年変化に不自然な点がないかを確認します。品目（掛軸・陶磁器・茶道具・絵画・刀剣）ごとの着眼点は、本文の品目別の確認ポイントでご説明しています。" },
          { q: "価値のある骨董品かどうかは、どこを見れば見分けられますか？", a: "ご自身で確認できるのは、①作家名・銘・落款・窯印が読み取れるか、②制作年代、③共箱・箱書き・鑑定書・登録証などの付属品、④欠け・直し・シミ・錆などの状態、⑤同じ作家・品目の公開買取実績や落札結果、の5点です。作家名や銘が読めない品も、価値がないとは限らないため、処分する前に買取業者の無料査定で確認してください。" },
          { q: "骨董品は何年以上前のものを指しますか？", a: "税関の関税率表（第97.06項）では、「こつとう」を「製作後100年を超えたものに限る」と定めています（2026年8月版・2026年11月1日確認）。ただしこれは関税上の分類で、買取の場面では、明治以降の近代・現代の作家物も「骨董品」として扱われ、評価の対象になります。" },
          { q: "鑑定書を取るにはいくらかかりますか？", a: "機関と品目によって異なります。東美鑑定評価機構では、日本画・洋画の鑑定料が3万円（作家により1万円または5万円）、登録管理料・鑑定証書発行料が3万円、工芸は鑑定料2万円（作家により4万円）と発行料等1万円です（消費税込）。日本美術刀剣保存協会の保存刀剣審査は、刀剣・刀装が合格の場合で会員35,200円、非会員40,700円です（令和8年11月審査受付分から）。いずれも各公式サイトで2026年11月1日に確認しました。" },
                ].map((f) => (
                  <div key={f.q} className="border-b border-[#E0D5C8] last:border-b-0 pb-5 last:pb-0">
                    <h3 className="font-bold text-[#8B4513] mb-2">Q. {f.q}</h3>
                    <p className="text-sm text-[#5C4A3A] leading-relaxed">A. {f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#3B2416] text-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-serif-jp text-2xl md:text-3xl font-bold mb-4">
              専門家による鑑定のご案内
            </h2>
            <p className="text-amber-200 mb-8 leading-relaxed">
              真贋に不安がある骨董品も、専門の買取業者であれば無料で査定を受けられます。<br />
              専門家による確認をご利用ください。
            </p>
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer"
                className="bg-[#C9A96E] hover:bg-[#B8975C] text-[#2C1810] font-bold px-6 py-4 rounded transition text-center">
                <span className="block text-xs mb-1">一括査定で比較</span>
                ヒカカク！
              </a>
              <a href="https://www.tifana.net" target="_blank" rel="noopener noreferrer"
                className="bg-[#C9A96E] hover:bg-[#B8975C] text-[#2C1810] font-bold px-6 py-4 rounded transition text-center">
                <span className="block text-xs mb-1">まとめて売るなら</span>
                ティファナ
              </a>
              <a href="https://www.uriel-cuore.co.jp" target="_blank" rel="noopener noreferrer"
                className="bg-[#C9A96E] hover:bg-[#B8975C] text-[#2C1810] font-bold px-6 py-4 rounded transition text-center">
                <span className="block text-xs mb-1">出張買取が中心</span>
                ウリエル
              </a>
            </div>
            <p className="text-xs text-amber-200/70">いずれも査定無料・キャンセル料なし</p>
          </div>
        </section>

        {/* 公的鑑定機関一覧 */}
        <section className="py-12 bg-[#FAF7F2] border-t border-[#E0D5C8]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="font-serif-jp text-xl font-bold text-[#2C1810] mb-6 text-center">
              主要な公的・第三者鑑定機関
            </h2>
            <p className="text-sm text-[#5C4A3A] mb-6 leading-relaxed text-center">
              本物の証明や、売却時の評価の裏付けに利用される主な鑑定機関です。
            </p>
            <div className="grid md:grid-cols-2 gap-3 text-sm">
              <a href="https://toobi-tocfa.or.jp/judge/" target="_blank" rel="noopener noreferrer" className="block bg-white border border-[#E0D5C8] rounded p-4 hover:bg-[#F5ECD7] transition">
                <p className="font-bold text-[#8B4513] text-sm mb-1">一般財団法人 東美鑑定評価機構</p>
                <p className="text-xs text-[#8B7D72]">鑑定対象作家（日本画・洋画・工芸）の鑑定証書発行。日本画・洋画は鑑定料3万円＋発行料等3万円（作家により異なる）</p>
              </a>
              <a href="https://toobi.co.jp/service/judge/" target="_blank" rel="noopener noreferrer" className="block bg-white border border-[#E0D5C8] rounded p-4 hover:bg-[#F5ECD7] transition">
                <p className="font-bold text-[#8B4513] text-sm mb-1">東京美術倶楽部（評価）</p>
                <p className="text-xs text-[#8B7D72]">相続・資産登録向けの評価証の発行（1点目5万円・2点目以降1万円、外税）。鑑定業務は2018年10月に東美鑑定評価機構へ移管</p>
              </a>
              <a href="https://www.touken.or.jp/" target="_blank" rel="noopener noreferrer" className="block bg-white border border-[#E0D5C8] rounded p-4 hover:bg-[#F5ECD7] transition">
                <p className="font-bold text-[#8B4513] text-sm mb-1">日本美術刀剣保存協会</p>
                <p className="text-xs text-[#8B7D72]">刀剣の鑑定書(保存刀剣・特別保存刀剣等)発行。保存審査は刀剣・合格で非会員40,700円</p>
              </a>
              <a href="https://syoukokai.jp/art/" target="_blank" rel="noopener noreferrer" className="block bg-white border border-[#E0D5C8] rounded p-4 hover:bg-[#F5ECD7] transition">
                <p className="font-bold text-[#8B4513] text-sm mb-1">公益財団法人 頌古会</p>
                <p className="text-xs text-[#8B7D72]">内閣府認定。美術品・古美術・絵画の鑑定</p>
              </a>
            </div>
            <p className="text-xs text-[#8B7D72] mt-6 text-center">
              ※ 料金は各機関の公式サイトで2026年11月1日に確認したもので、作家・品目・審査結果によって異なります。高額品の場合は、利用を検討する価値があります。最新の料金は各機関の公式情報をご確認ください。
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  </>
  );
}
