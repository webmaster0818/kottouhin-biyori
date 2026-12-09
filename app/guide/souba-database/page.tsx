import Link from "next/link";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import db from "@/data/soubaDb.json";

const SITE_URL = "https://kottokaitori-biyori.com";

export const metadata = {
  alternates: { canonical: "/guide/souba-database/" },
  title: `骨董品・絵画の落札価格データベース2026｜${db.artistTotal}作家・${db.resultTotal}件の公開オークション実績の独自集計（絵画の中央値・作家別の最高額）`,
  description: `国内外の公開オークションの落札結果（シンワオークション・古裂會・Christie's・Bonhams等）を一次確認し、${db.artistTotal}作家・${db.resultTotal}件を独自に集計した骨董品の落札相場データベースです。ジャンル別の最高額・中央値、円建て落札額の上位20件、海外の主な実績を掲載しています（${db.generatedAt}更新）。`,
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "落札相場データベース2026", item: `${SITE_URL}/guide/souba-database/` },
  ],
};
const datasetLd = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "骨董品 落札相場データベース2026",
  description: `公開オークションの落札結果を一次確認し集計した、日本の骨董・美術品${db.artistTotal}作家・${db.resultTotal}件の落札実績データセット。`,
  url: `${SITE_URL}/guide/souba-database/`,
  creator: { "@type": "Organization", name: "骨董品買取びより", url: SITE_URL },
  temporalCoverage: "2020/2026",
  dateModified: "2026-07-03",
  license: `${SITE_URL}/content-policy/`,
};
const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "骨董品 落札相場データベース2026",
  description: `公開オークション実績${db.resultTotal}件の独自集計。ジャンル別相場とTOP20ランキング。`,
  datePublished: "2026-07-03T00:00:00+09:00",
  dateModified: "2026-12-09T00:00:00+09:00",
  author: { "@type": "Organization", name: "骨董品買取びより", url: `${SITE_URL}/about/` },
  publisher: { "@type": "Organization", name: "骨董品買取びより", url: SITE_URL },
  mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/guide/souba-database/` },
};

const paintingStat = db.stats.find((s) => s.category === "絵画");
const ceramicStat = db.stats.find((s) => s.category === "陶磁器");
const paintingArtists = db.artists.filter((a) => a.category === "絵画");
const paintingTop = paintingArtists
  .filter((a) => typeof a.topJpy === "number")
  .sort((a, b) => (b.topJpy as number) - (a.topJpy as number))
  .slice(0, 12);

export default function SoubaDatabasePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <div className="flex flex-col min-h-screen bg-[#FAF7F2]">
        <SiteHeader />
        <main className="flex-1">
          {/* Breadcrumb */}
          <div className="bg-white border-b border-[#E0D5C8]">
            <div className="max-w-5xl mx-auto px-4 py-3">
              <nav className="text-xs text-[#8B7D72]">
                <Link href="/" className="hover:text-[#8B4513] transition">ホーム</Link>
                <span className="mx-2">/</span>
                <span className="text-[#5C4A3A]">落札相場データベース2026</span>
              </nav>
            </div>
          </div>

          {/* Hero */}
          <section className="bg-[#3B2416] text-white">
            <div className="max-w-5xl mx-auto px-4 py-14 md:py-20 text-center">
              <h1 className="font-serif-jp text-3xl md:text-4xl font-bold mb-6 leading-tight">
                骨董品 落札相場データベース<span className="text-[#D4A574]">2026</span>
              </h1>
              <p className="text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed">
                国内外の公開オークションの落札結果を当編集部が一次確認し、独自に集計しています。<br className="hidden md:inline" />
                実際の取引にもとづく相場を、出典を明記して掲載しています。
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                {[
                  ["収録作家", `${db.artistTotal}名`],
                  ["収録実績", `${db.resultTotal}件`],
                  ["最終更新", db.generatedAt],
                ].map(([k, v]) => (
                  <div key={k} className="bg-white/10 rounded px-6 py-3">
                    <p className="text-xs text-amber-200 mb-1">{k}</p>
                    <p className="text-xl font-bold">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 集計方法 */}
          <section className="py-10">
            <div className="max-w-5xl mx-auto px-4">
              <div className="bg-[#F5ECD7] rounded border border-[#C9A96E] p-6 md:p-8">
                <h2 className="font-serif-jp text-lg font-bold text-[#2C1810] mb-3">集計方法と信頼性について</h2>
                <ul className="text-sm text-[#5C4A3A] space-y-2 leading-relaxed">
                  <li>・収録対象は、シンワオークション・古裂會の公式落札結果、Christie's・Bonhams等の公式ロット結果、および信頼できる報道で、<strong className="text-[#8B4513]">当編集部が出典に直接アクセスして作品名と金額の一致を確認できたもののみ</strong>です。</li>
                  <li>・シンワオークションの金額は「落札価格（手数料込）」列の実数値、古裂會は「公表の落札価格」（手数料の内外は非公表）、海外ハウスはプレミアム込み表記を採用しています。</li>
                  <li>・ログイン壁の集計サイト・不落札ロット・買取業者の査定額表示は収録していません。江戸期以前の作家や刀剣は「伝」「銘」「カタログ帰属」等の表記を各作家ページに明記しています。</li>
                  <li>・公開実績を一次確認できなかった作家（正宗・青木繁・志村ふくみ等7名）は、数値を掲載せず対象外としています。</li>
                </ul>
              </div>
            </div>
          </section>

          {/* ジャンル別統計 */}
          <section className="pb-12">
            <div className="max-w-5xl mx-auto px-4">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-2">ジャンル別の落札相場サマリー（円建て実績）</h2>
              <p className="text-sm text-[#5C4A3A] mb-6">中央値は一般的な成立価格の目安、最高額は優品の上限例です。中国美術・浮世絵は海外の実績が中心のため、下段の海外オークションの主な実績をご覧ください。</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse bg-white border border-[#E0D5C8]">
                  <thead className="bg-[#8B4513] text-white">
                    <tr>
                      <th className="px-4 py-3 text-left">ジャンル</th>
                      <th className="px-4 py-3 text-right">収録作家</th>
                      <th className="px-4 py-3 text-right">円建て実績数</th>
                      <th className="px-4 py-3 text-right">落札中央値</th>
                      <th className="px-4 py-3 text-right">最高額</th>
                    </tr>
                  </thead>
                  <tbody>
                    {db.stats.map((s, i) => (
                      <tr key={s.category} className={`border-b border-[#E0D5C8] ${i % 2 ? "bg-[#FAF7F2]" : "bg-white"}`}>
                        <td className="px-4 py-3 font-bold text-[#2C1810]">{s.category}</td>
                        <td className="px-4 py-3 text-right">{s.artistCount}名</td>
                        <td className="px-4 py-3 text-right">{s.resultCount}件</td>
                        <td className="px-4 py-3 text-right text-[#5C4A3A]">{s.median}</td>
                        <td className="px-4 py-3 text-right font-bold text-[#8B4513]">{s.max}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 絵画の価格（作家別の最高額） */}
          <section className="pb-12">
            <div className="max-w-5xl mx-auto px-4">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-2">絵画の落札価格：中央値と作家別の最高額</h2>
              <p className="text-sm text-[#5C4A3A] mb-3">
                当データベースに収録した絵画（日本画・洋画）の円建て落札実績は{paintingStat?.resultCount}件で、中央値は{paintingStat?.median}、最高額は{paintingStat?.max}です。同じ集計で陶磁器の中央値は{ceramicStat?.median}で、絵画は陶磁器より中央値が高い一方、作家と作品によって金額の幅が大きいことがわかります。
              </p>
              <p className="text-sm text-[#5C4A3A] mb-6">
                次の表は、絵画の作家{paintingArtists.length}名のうち、円建ての最高額が高い順に{paintingTop.length}名を並べたものです。件数は外貨建ての実績を含む収録件数で、金額の注記（手数料込みか、公表値か）は収録時の表記のままです。
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse bg-white border border-[#E0D5C8]">
                  <thead className="bg-[#8B4513] text-white">
                    <tr>
                      <th className="px-3 py-3 text-left">作家</th>
                      <th className="px-3 py-3 text-right">収録件数</th>
                      <th className="px-3 py-3 text-left">最高額の作品</th>
                      <th className="px-3 py-3 text-right">最高額</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paintingTop.map((a, i) => (
                      <tr key={a.slug} className={`border-b border-[#E0D5C8] ${i % 2 ? "bg-[#FAF7F2]" : "bg-white"}`}>
                        <td className="px-3 py-3 font-bold">
                          <Link href={`/artist/${a.slug}/`} className="text-[#2C1810] underline hover:text-[#8B4513]">{a.name}</Link>
                        </td>
                        <td className="px-3 py-3 text-right">{a.count}件</td>
                        <td className="px-3 py-3 text-[#5C4A3A]">{a.topTitle}</td>
                        <td className="px-3 py-3 text-right font-bold text-[#8B4513]">{a.topHammer}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#8B7D72] mt-3">※落札額は公開オークションの結果で、買取価格ではありません。出典URLは各作家ページの実績表をご覧ください。</p>
            </div>
          </section>

          {/* TOP20 */}
          <section className="pb-12">
            <div className="max-w-5xl mx-auto px-4">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-2">円建て落札額の上位20件</h2>
              <p className="text-sm text-[#5C4A3A] mb-6">当データベースの収録実績のうち、円建て落札額の上位20件です。作家名から、出典を明記した詳細ページへ移動できます。</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse bg-white border border-[#E0D5C8]">
                  <thead className="bg-[#8B4513] text-white">
                    <tr>
                      <th className="px-3 py-3 text-left">順位</th>
                      <th className="px-3 py-3 text-left">作家</th>
                      <th className="px-3 py-3 text-left">作品</th>
                      <th className="px-3 py-3 text-right">落札額</th>
                      <th className="px-3 py-3 text-left">オークション</th>
                      <th className="px-3 py-3 text-left">年</th>
                    </tr>
                  </thead>
                  <tbody>
                    {db.top20.map((t, i) => (
                      <tr key={t.rank} className={`border-b border-[#E0D5C8] ${i % 2 ? "bg-[#FAF7F2]" : "bg-white"}`}>
                        <td className="px-3 py-3 font-bold text-[#8B4513]">{t.rank}位</td>
                        <td className="px-3 py-3 font-bold">
                          <Link href={`/artist/${t.slug}/`} className="text-[#2C1810] underline hover:text-[#8B4513]">{t.artist}</Link>
                        </td>
                        <td className="px-3 py-3 text-[#5C4A3A]">{t.title}</td>
                        <td className="px-3 py-3 text-right font-bold text-[#8B4513] whitespace-nowrap">{t.amount}</td>
                        <td className="px-3 py-3 text-[#5C4A3A]">{t.house}</td>
                        <td className="px-3 py-3 text-[#8B7D72]">{t.year}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#8B7D72] mt-3">※手数料込みか公表値かの別と出典URLは、各作家ページの実績表をご覧ください。</p>
            </div>
          </section>

          {/* 海外ハイライト */}
          <section className="pb-12">
            <div className="max-w-5xl mx-auto px-4">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-2">海外オークションの主な実績</h2>
              <p className="text-sm text-[#5C4A3A] mb-6">Christie's・Bonhams等の外貨建ての主な実績です（為替換算は行わず、公表通貨のまま掲載しています）。</p>
              <div className="grid md:grid-cols-2 gap-4">
                {db.overseas.map((o, i) => (
                  <div key={i} className="bg-white rounded border border-[#E0D5C8] p-5 flex items-start justify-between gap-3">
                    <div>
                      <Link href={`/artist/${o.slug}/`} className="font-bold text-[#2C1810] underline hover:text-[#8B4513]">{o.artist}</Link>
                      <p className="text-sm text-[#5C4A3A] mt-1">{o.title}</p>
                      <p className="text-xs text-[#8B7D72] mt-1">{o.house}（{o.year}）</p>
                    </div>
                    <p className="font-bold text-[#8B4513] whitespace-nowrap">{o.amount}{o.currency}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 作家索引（上位） */}
          <section className="pb-12">
            <div className="max-w-5xl mx-auto px-4">
              <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-2">収録作家一覧（落札実績を掲載した{db.artistTotal}名）</h2>
              <p className="text-sm text-[#5C4A3A] mb-6">各作家ページに、出典を明記した落札実績表と相場の読み方を掲載しています。</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {db.artists.map((a) => (
                  <Link key={a.slug} href={`/artist/${a.slug}/`} className="bg-white rounded-lg border border-[#E0D5C8] px-3 py-2.5 text-sm hover:border-[#C9A96E] transition flex items-center justify-between gap-2">
                    <span className="font-medium text-[#2C1810] truncate">{a.name}</span>
                    <span className="text-xs text-[#8B7D72] whitespace-nowrap">{a.count}件</span>
                  </Link>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link href="/guide/sakka-souba/" className="inline-block bg-[#8B4513] hover:bg-[#6B3410] text-white px-8 py-3.5 rounded font-bold transition">
                  作家別の買取相場一覧へ →
                </Link>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-14 bg-[#3B2416] text-white">
            <div className="max-w-3xl mx-auto px-4 text-center">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold mb-4">お手元の品の相場を確認する方法</h2>
              <p className="text-amber-200 mb-8 leading-relaxed">
                落札相場は、真贋・状態・付属品によって大きく変わります。<br className="hidden md:inline" />
                無料査定で、専門家の評価をご確認ください。
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/guide/gyosha-hikaku/" className="bg-[#C9A96E] hover:bg-[#B8975C] text-[#2C1810] font-bold px-8 py-4 rounded transition">
                  骨董品買取業者を比較する
                </Link>
                <Link href="/guide/kantei-muryou/" className="bg-white/10 border border-white/30 text-white font-bold px-8 py-4 rounded transition hover:bg-white/20">
                  無料鑑定・査定の使い方
                </Link>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
