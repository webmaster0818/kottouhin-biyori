import Link from "next/link";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import RelatedGuides from "@/app/components/RelatedGuides";

const SITE = "https://kottokaitori-biyori.com";

export interface GuideTip {
  title: string;
  text: string;
  detail?: string;
  point?: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideArticleProps {
  slug: string; // 例: "satei-kijun"
  heroLabel: string; // 例: "APPRAISAL"
  title: string;
  subtitle: string;
  breadcrumbName: string;
  conclusion?: { q: string; a: string }; // 結論即答ブロック（ヒーロー直後に表示）
  leadLinks?: { text: string; links: { href: string; label: string }[]; after?: string }[]; // 即答ブロック内の役割の書き分けと関連ページへのリンク（自社カニバリ対策・2026-12-02）
  intro?: string;
  tips: GuideTip[];
  summaryIntro: string;
  summaryChecklist: string[];
  ctaText: string; // サマリ内CTAの文言
  ctaUrl: string; // CTAリンク先(公式 or /#ranking)
  faq?: GuideFaq[];
  deepDive?: { h: string; body: string }[]; // 追加の詳しい解説セクション
  updatedAt?: string; // 指定時はヒーローに「最終更新」を出し、Article の dateModified に使う（例: "2026-10-23"）
  tables?: { h: string; lead?: string; caption?: string; headers: string[]; rows: string[][]; note?: string }[]; // 冒頭の比較表（出典を記載）
  sources?: { label: string; url: string }[]; // 出典の一覧（deepDive の後に表示）
  sourcesCheckedAt?: string; // 出典の確認日（例: "2026年11月13日"）
  basePath?: "guide" | "learn"; // URL の階層（既定は /guide/）。/learn/ の用語解説記事でも同じ型を使う
  datePublished?: string; // 例: "2026-11-17"（未指定は 2026-06-07）
}

export default function GuideArticle(p: GuideArticleProps) {
  const base = p.basePath ?? "guide";
  const url = `${SITE}/${base}/${p.slug}/`;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: SITE },
      { "@type": "ListItem", position: 2, name: p.breadcrumbName, item: url },
    ],
  };
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.subtitle,
    datePublished: p.datePublished ? `${p.datePublished}T00:00:00+09:00` : "2026-06-07T00:00:00+09:00",
    dateModified: p.updatedAt ? `${p.updatedAt}T00:00:00+09:00` : "2026-06-07T00:00:00+09:00",
    author: { "@type": "Organization", name: "骨董品買取びより", url: `${SITE}/about/` },
    publisher: { "@type": "Organization", name: "骨董品買取びより", url: SITE },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
  const faqSchema =
    p.faq && p.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: p.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <div className="flex flex-col min-h-screen bg-[#FAF7F2]">
        <SiteHeader />
        <main className="flex-1">
          <section className="bg-[#3B2416] text-white">
            <div className="max-w-6xl mx-auto px-4 py-10 md:py-14">
              <h1 className="font-serif-jp text-2xl md:text-4xl font-bold mb-6 leading-tight">{p.title}</h1>
              <p className="text-lg md:text-xl text-amber-100 max-w-3xl leading-relaxed">{p.subtitle}</p>
              {p.updatedAt && (
                <p className="mt-4 text-sm text-amber-200/80">
                  最終更新：{(() => { const [y, m, d] = p.updatedAt.split("-").map(Number); return `${y}年${m}月${d}日`; })()}
                </p>
              )}
            </div>
          </section>

          {p.conclusion && (
            <div className="max-w-4xl mx-auto px-4 pt-10 md:pt-14">
              {/* 結論即答 */}
              <div className="bg-[#FAF7F2] border-2 border-[#C9A96E]/50 rounded p-5 md:p-6 mb-8">
                <p className="font-serif-jp font-bold text-[#2C1810] mb-2">{p.conclusion.q}</p>
                <p className="text-sm md:text-base text-[#5C4A3A] leading-relaxed">
                  {p.conclusion.a}
                </p>
                {p.leadLinks?.map((l, li) => (
                  <p key={li} className="text-sm text-[#5C4A3A] leading-relaxed mt-3">
                    {l.text}
                    {l.links.map((k, ki) => (
                      <span key={k.href}>{ki > 0 ? "・" : ""}<Link href={k.href} className="text-[#8B4513] underline">{k.label}</Link></span>
                    ))}
                    {l.after ?? ""}
                  </p>
                ))}
              </div>
            </div>
          )}

          {p.intro && (
            <section className="py-10 md:py-14">
              <div className="max-w-4xl mx-auto px-4">
                <p className="text-[#5C4A3A] leading-relaxed">{p.intro}</p>
              </div>
            </section>
          )}

          {p.tables && p.tables.length > 0 && (
            <section className={`py-12 md:py-16 ${p.intro ? "pt-0 md:pt-0" : ""}`}>
              <div className="max-w-4xl mx-auto px-4 space-y-10">
                {p.tables.map((t, ti) => (
                  <div key={ti}>
                    <h2 className="font-serif-jp text-xl md:text-2xl font-bold text-[#2C1810] mb-3 border-l-4 border-[#8B4513] pl-3">{t.h}</h2>
                    {t.lead && <p className="text-[#5C4A3A] leading-relaxed mb-4">{t.lead}</p>}
                    {t.caption && <p className="text-sm font-bold text-[#8B4513] mb-2">{t.caption}</p>}
                    <div className="overflow-x-auto bg-white rounded border border-[#E0D5C8]">
                      <table className="w-full text-sm min-w-[640px]">
                        <thead>
                          <tr className="text-left text-[#8B7355] border-b border-[#E0D5C8]">
                            {t.headers.map((h, hi) => (
                              <th key={hi} className="px-4 py-3 align-top">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {t.rows.map((row, ri) => (
                            <tr key={ri} className="border-b border-[#F0E8DC] align-top">
                              {row.map((cell, ci) => (
                                <td key={ci} className={`px-4 py-3 leading-relaxed ${ci === 0 ? "font-bold text-[#2C1810]" : "text-[#5C4A3A]"}`}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {t.note && <p className="mt-3 text-xs text-[#8B7355] leading-relaxed">{t.note}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className={`py-12 md:py-16 ${p.intro || (p.tables && p.tables.length > 0) ? "pt-0 md:pt-0" : ""}`}>
            <div className="max-w-4xl mx-auto px-4 space-y-8">
              {p.tips.map((tip, idx) => (
                <article key={idx} className="bg-white rounded overflow-hidden border border-[#E0D5C8]">
                  <div className="p-6 md:p-8">
                    <div className="flex gap-5 mb-4">
                      <div className="w-12 h-12 shrink-0 rounded-sm bg-[#8B4513] text-white flex items-center justify-center font-bold text-xl">
                        {idx + 1}
                      </div>
                      <h2 className="font-serif-jp text-lg md:text-xl font-bold text-[#2C1810] flex-1 pt-2">{tip.title}</h2>
                    </div>
                    <p className="text-[#5C4A3A] leading-relaxed mb-4">{tip.text}</p>
                    {tip.detail && <p className="text-sm text-[#5C4A3A] leading-relaxed mb-4">{tip.detail}</p>}
                    {tip.point && (
                      <div className="bg-[#F5ECD7] rounded p-4">
                        <p className="text-sm text-[#8B4513] font-medium">
                          {tip.point}
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {p.deepDive && p.deepDive.length > 0 && (
            <section className="py-12 md:py-16 bg-white">
              <div className="max-w-4xl mx-auto px-4 space-y-8">
                {p.deepDive.map((s, i) => (
                  <div key={i}>
                    <h2 className="font-serif-jp text-xl md:text-2xl font-bold text-[#2C1810] mb-3 border-l-4 border-[#8B4513] pl-3">
                      {s.h}
                    </h2>
                    <p className="text-[#5C4A3A] leading-relaxed">{s.body}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {p.sources && p.sources.length > 0 && (
            <section className="pb-12 md:pb-16 bg-white">
              <div className="max-w-4xl mx-auto px-4">
                <h2 className="font-serif-jp text-lg font-bold text-[#2C1810] mb-3">出典{p.sourcesCheckedAt ? `（${p.sourcesCheckedAt}確認）` : ""}</h2>
                <ul className="space-y-1 text-sm text-[#5C4A3A]">
                  {p.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#8B4513] break-all">{s.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          <section className={`py-12 md:py-16 ${p.deepDive && p.deepDive.length > 0 ? "" : "bg-white"}`}>
            <div className="max-w-4xl mx-auto px-4">
              <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
                <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">まとめ</h2>
              </div>
              <div className="bg-[#FAF7F2] rounded border border-[#E0D5C8] p-6 md:p-10">
                <p className="text-[#5C4A3A] leading-relaxed mb-6">{p.summaryIntro}</p>
                <div className="space-y-3 mb-6">
                  {p.summaryChecklist.map((c, i) => (
                    <div key={i} className="flex items-start gap-2 text-[#2C1810]">
                      <span className="text-[#C9A96E] shrink-0 mt-0.5">・</span>
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={p.ctaUrl}
                  target={p.ctaUrl.startsWith("http") ? "_blank" : undefined}
                  rel={p.ctaUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="block bg-[#8B4513] hover:bg-[#6B3410] text-white text-center py-4 rounded font-bold transition text-lg"
                >
                  {p.ctaText}
                </a>
              </div>
            </div>
          </section>

          {p.faq && p.faq.length > 0 && (
            <section className="py-12 md:py-16">
              <div className="max-w-4xl mx-auto px-4">
                <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
                  <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">よくある質問</h2>
                </div>
                <div className="space-y-4">
                  {p.faq.map((f, i) => (
                    <div key={i} className="bg-white rounded border border-[#E0D5C8] p-5">
                      <p className="font-bold text-[#2C1810] mb-2">Q. {f.q}</p>
                      <p className="text-sm text-[#5C4A3A] leading-relaxed">A. {f.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          <section className="py-12 md:py-16">
            <div className="max-w-4xl mx-auto px-4">
              <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
                <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">関連する買取ガイド</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { href: "/guide/satei-kijun", label: "骨董品の査定基準とは" },
                  { href: "/guide/takaku-uru", label: "骨董品を高く売る方法" },
                  { href: "/guide/ikkatsu-satei", label: "一括査定の活用法" },
                  { href: "/guide/souba", label: "骨董品の買取相場" },
                  { href: "/guide/shucchou-kaitori", label: "出張買取の流れ" },
                  { href: "/guide/satei-hiyou", label: "査定費用の有無" },
                ]
                  .filter((g) => g.href !== `/${base}/${p.slug}`)
                  .slice(0, 4)
                  .map((g) => (
                    <Link
                      key={g.href}
                      href={g.href}
                      className="bg-white hover:bg-[#F5ECD7] rounded p-4 transition border border-[#E0D5C8] text-sm font-medium text-[#8B4513]"
                    >
                      {g.label} →
                    </Link>
                  ))}
              </div>
            </div>
          </section>

          <section className="py-16 bg-[#3B2416] text-white">
            <div className="max-w-3xl mx-auto px-4 text-center">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold mb-4">複数の買取業者の査定額を比較できます</h2>
              <p className="text-amber-200 mb-8">複数の業者に査定を依頼すると、品物ごとの適正な価格を把握しやすくなります。</p>
              <Link href="/#ranking" className="inline-block bg-[#C9A96E] hover:bg-[#B8975C] text-[#2C1810] font-bold px-10 py-4 rounded transition text-lg">
                おすすめ業者を見る
              </Link>
            </div>
          </section>
        </main>
        <RelatedGuides path={`/${base}/${p.slug}/`} />
        <SiteFooter />
      </div>
    </>
  );
}
