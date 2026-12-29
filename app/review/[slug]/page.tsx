import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import companies from "@/data/companies.json";
import compares from "@/data/compares.json";
import OfficialShot from "@/app/components/OfficialShot";
import AffPixel from "@/app/components/AffPixel";

// Existing static review pages — exclude these from dynamic generation to avoid conflict
const EXISTING_STATIC = new Set(["hikakaku", "tifana", "uriel"]);

const SITE_URL = "https://kottokaitori-biyori.com";

type Props = { params: Promise<{ slug: string }> };

type TopicSection = {
  id: string; placement?: string; title: string; lead?: string; bullets?: string[];
  table?: { caption?: string; headers: string[]; rows: string[][] }; note?: string;
  links?: { href: string; label: string }[];
  extLinks?: { href: string; label: string }[];
  affLinks?: { lead: string; text: string; href: string; img?: string }[];
};


// 口コミ情報の有無：出典のある公開口コミの傾向・Google口コミのデータがあるか、
// 個別に書いた seoTitle が口コミ・評判を扱う（本文に出典のある口コミ件数・評価を載せている）ページ
function hasReviewData(company: unknown): boolean {
  const c = company as { reviewTrend?: unknown; googleReviews?: unknown; seoTitle?: string };
  return Boolean(c.reviewTrend || c.googleReviews || /口コミ|評判/.test(c.seoTitle ?? ""));
}

export async function generateStaticParams() {
  return companies
    .filter((c) => !EXISTING_STATIC.has(c.slug))
    .map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const company = companies.find((c) => c.slug === slug);
  if (!company) return {};
  // 口コミ情報がある業者だけ、既定の title に「口コミ・評判」を入れる
  const hasReviewInfo = hasReviewData(company);
  return {
    title: (company as any).seoTitle ?? (hasReviewInfo
      ? `${company.name}の口コミ・評判｜骨董品買取の特徴と利用方法｜骨董品買取びより`
      : `${company.name}の骨董品買取｜特徴・買取方法・運営会社を公式サイトで確認｜骨董品買取びより`),
    description: (company as any).seoDescription ?? (hasReviewInfo
      ? `${company.name}の口コミ・評判を、公式サイトの情報にもとづいて掲載しています。${company.tagline}。${company.name}の特徴・メリット・デメリット・利用方法をご説明します。`
      : `${company.name}の骨董品買取について、公式サイトで確認した情報を掲載しています。${company.tagline}。${company.name}の特徴・メリット・デメリット・利用方法をご説明します。`),
    alternates: { canonical: `/review/${slug}` },
  };
}

export default async function DynamicReviewPage({ params }: Props) {
  const { slug } = await params;
  const company = companies.find((c) => c.slug === slug);
  if (!company || EXISTING_STATIC.has(slug)) notFound();

  const pageUrl = `${SITE_URL}/review/${slug}/`;
  const asOfLabel: string | undefined = (company as any).asOfLabel;
  const asOfSuffix = asOfLabel ? `【${asOfLabel}】` : "";
  const pageLabel = hasReviewData(company) ? `${company.name}の口コミ・評判` : `${company.name}の骨董品買取`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "ホーム", "item": SITE_URL },
      { "@type": "ListItem", "position": 2, "name": "業者レビュー一覧", "item": `${SITE_URL}/review/` },
      { "@type": "ListItem", "position": 3, "name": company.name, "item": pageUrl },
    ],
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": `${pageLabel}${asOfSuffix}`,
    "description": `${pageLabel}と特徴を掲載しています。${company.tagline}。`,
    "datePublished": `${(company as any).datePublished ?? "2026-05-25"}T00:00:00+09:00`,
    "dateModified": `${(company as any).updatedAt ?? "2026-05-25"}T00:00:00+09:00`,
    "author": { "@type": "Organization", "name": "骨董品買取びより", "url": `${SITE_URL}/about/` },
    "publisher": { "@type": "Organization", "name": "骨董品買取びより", "url": SITE_URL },
    "mainEntityOfPage": { "@type": "WebPage", "@id": pageUrl },
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${company.name}の骨董品買取`,
    "provider": { "@type": "Organization", "name": company.name, "url": company.officialUrl },
    "areaServed": company.areas,
    "serviceType": "骨董品買取",
    "description": company.description,
  };

  const topicSections: TopicSection[] = (company as any).topicSections ?? [];
  const renderTopic = (sec: TopicSection) => (
            <section key={sec.id} id={sec.id} className="py-12 md:py-16">
              <div className="max-w-4xl mx-auto px-4">
                <div className="bg-white rounded p-6 md:p-10 border border-[#E0D5C8]">
                  <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-4 border-b border-[#E0D5C8] pb-3">
                    {sec.title}
                  </h2>
                  {sec.lead && (
                    <p className="text-[#5C4A3A] leading-relaxed mb-5 text-sm md:text-base">{sec.lead}</p>
                  )}
                  {sec.bullets && (
                    <ul className="space-y-2.5 mb-5">
                      {sec.bullets.map((b, i) => (
                        <li key={i} className="text-sm text-[#2C1810] leading-relaxed flex gap-2">
                          <span className="text-[#8B4513] shrink-0 font-bold"></span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.table && (
                    <div className="overflow-x-auto mb-4">
                      {sec.table.caption && (
                        <p className="text-sm font-bold text-[#8B4513] mb-2">{sec.table.caption}</p>
                      )}
                      <table className="w-full text-sm border-collapse bg-white border border-[#E0D5C8]">
                        <thead className="bg-[#8B4513] text-white">
                          <tr>
                            {sec.table.headers.map((h, i) => (
                              <th key={i} className="px-3 py-2.5 text-left">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, ri) => (
                            <tr key={ri} className="border-b border-[#E0D5C8]">
                              {row.map((cell, ci) => (
                                <td key={ci} className={`px-3 py-2.5 ${ci === 0 ? "font-bold" : "text-[#5C4A3A]"}`}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {sec.links && sec.links.length > 0 && (
                    <div className="mb-4 bg-[#FAF7F2] rounded border border-[#E0D5C8] p-4">
                      <p className="text-sm font-bold text-[#8B4513] mb-2">関連ページ</p>
                      <ul className="space-y-1.5">
                        {sec.links.map((l, i) => (
                          <li key={i} className="text-sm leading-relaxed flex gap-2">
                            <span className="text-[#C9A96E] shrink-0">▶</span>
                            <Link href={l.href} className="text-[#8B4513] underline underline-offset-2 hover:text-[#6B3410] transition">
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {(sec.affLinks ?? []).map((l) => (
                    <p key={l.href} className="text-sm text-[#3D2E24] mb-4">
                      {l.lead}
                      <a href={l.href} target="_blank" rel="sponsored nofollow noopener" className="text-[#8B4513] underline underline-offset-2 font-bold">{l.text}</a>
                      <AffPixel src={l.img} />
                      <span className="text-xs text-[#8B7D72] ml-1">（PR）</span>
                    </p>
                  ))}
                  {sec.extLinks && sec.extLinks.length > 0 && (
                    <div className="mb-4 rounded border border-[#E0D5C8] p-4">
                      <p className="text-sm font-bold text-[#8B4513] mb-2">地図・出典（外部サイトが開きます）</p>
                      <ul className="space-y-1.5">
                        {sec.extLinks.map((l, i) => (
                          <li key={i} className="text-sm leading-relaxed flex gap-2">
                            <span className="text-[#C9A96E] shrink-0">↗</span>
                            <a href={l.href} target="_blank" rel="noopener" className="text-[#8B4513] underline underline-offset-2 hover:text-[#6B3410] transition break-all">
                              {l.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {sec.note && <p className="text-xs text-[#8B7D72]">{sec.note}</p>}
                </div>
              </div>
            </section>
          );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {(company as any).faqs && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: (company as any).faqs.map((f: { q: string; a: string }) => ({
            "@type": "Question", name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }) }} />
      )}
      <div className="flex flex-col min-h-screen bg-[#FAF7F2]">
        <SiteHeader />
        <main className="flex-1">
          {/* Hero */}
          <section className="bg-[#3B2416] text-white">
            <div className="max-w-6xl mx-auto px-4 py-10 md:py-14">
              <h1 className="font-serif-jp text-2xl md:text-4xl font-bold mb-6 leading-tight">
                {(company as any).h1 ?? pageLabel}
              </h1>
              <p className="text-lg md:text-xl text-amber-100 max-w-3xl leading-relaxed">
                {(company as any).heroLead ?? `骨董品買取の特徴と利用方法${asOfSuffix}`}
              </p>
            </div>
          </section>

          {/* Breadcrumb */}
          <div className="bg-white border-b border-[#E0D5C8]">
            <div className="max-w-4xl mx-auto px-4 py-3">
              <nav className="text-xs text-[#8B7D72]">
                <Link href="/" className="hover:text-[#8B4513] transition">ホーム</Link>
                <span className="mx-2">/</span>
                <span className="text-[#5C4A3A]">{pageLabel}</span>
              </nav>
            </div>
          </div>

          {/* 検索意図への回答（店舗一覧など。placement: "top" のセクション） */}
          {topicSections.filter((sec) => sec.placement === "top").map(renderTopic)}

          {/* Overview */}
          <section className="py-12 md:py-16">
            <div className="max-w-4xl mx-auto px-4">
              <div className="border-t-2 border-[#2C1810] pt-5">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="font-serif-jp text-2xl font-bold text-[#8B4513] tabular-nums">{company.rank}</span>
                  <h2 className="font-serif-jp text-xl md:text-2xl font-bold text-[#2C1810]">{company.name}</h2>
                  <span className="text-xs text-[#8B7D72]">{company.type}</span>
                </div>
                <p className="text-sm text-[#8B4513] font-medium mb-5">{company.tagline}</p>
                <div className="grid md:has-[figure]:grid-cols-[320px_1fr] gap-5 md:gap-7">
                  <OfficialShot slug={company.slug} name={company.name} />
                  <div>
                    <p className="text-[15px] text-[#3D2E24] leading-relaxed mb-4">{company.description}</p>
                    <dl className="text-sm border-t border-[#E0D5C8]">
                      <div className="grid grid-cols-[6.5em_1fr] gap-2 py-2 border-b border-[#E0D5C8]">
                        <dt className="text-[#8B7D72]">対応品目</dt>
                        <dd className="text-[#2C1810]">{company.categories.join("・")}</dd>
                      </div>
                      <div className="grid grid-cols-[6.5em_1fr] gap-2 py-2 border-b border-[#E0D5C8]">
                        <dt className="text-[#8B7D72]">対応エリア</dt>
                        <dd className="text-[#2C1810]">{company.areas}</dd>
                      </div>
                      <div className="grid grid-cols-[6.5em_1fr] gap-2 py-2 border-b border-[#E0D5C8]">
                        <dt className="text-[#8B7D72]">買取方法</dt>
                        <dd className="text-[#2C1810]">{company.buyMethod.join("・")}</dd>
                      </div>
                    </dl>
                    {((company as any).itemAffLinks ?? []).map((l: { lead: string; text: string; href: string; img?: string }) => (
                      <p key={l.href} className="text-sm text-[#3D2E24] mt-3">
                        {l.lead}
                        <a href={l.href} target="_blank" rel="sponsored nofollow noopener" className="text-[#8B4513] underline underline-offset-2 font-bold">{l.text}</a>
                        <AffPixel src={l.img} />
                        <span className="text-xs text-[#8B7D72] ml-1">（PR）</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Features */}
          <section className="py-12 md:py-16 bg-white">
            <div className="max-w-4xl mx-auto px-4">
              <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
                <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">
                  {company.name}の特徴
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {company.features.map((f, idx) => (
                  <div key={idx} className="bg-[#FAF7F2] rounded border border-[#E0D5C8] p-5 flex gap-3 items-start">
                    <span className="bg-[#8B4513] text-white w-7 h-7 rounded-sm flex items-center justify-center text-xs font-bold shrink-0">{idx + 1}</span>
                    <p className="text-[#2C1810] font-medium">{f}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 公式確認済みの事実情報 */}
          {(company as any).verifiedData && (
            <section className="py-12 md:py-16 bg-white">
              <div className="max-w-4xl mx-auto px-4">
                <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
                  <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">
                    公式サイトで確認した事実情報
                  </h2>
                  <p className="text-sm text-[#8B7D72] mt-2">
                    {(company as any).verifiedData.verifiedAt}確認 ／ 出典: {(company as any).verifiedData.source}
                  </p>
                </div>
                <ul className="space-y-3 bg-[#FAF7F2] rounded p-6 border border-[#E0D5C8]">
                  {(company as any).verifiedData.facts.map((f: string, i: number) => (
                    <li key={i} className="text-[#2C1810] text-sm leading-relaxed flex gap-2">
                      <span className="text-[#8B4513] shrink-0 font-bold"></span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* 品目・店舗などの深掘りセクション（データ駆動・任意） */}
          {topicSections.filter((sec) => sec.placement !== "top").map(renderTopic)}

          {/* 公開口コミの傾向（買取比較メディア等の二次情報・出典明記） */}
          {(company as any).reviewTrend && (
            <section className="py-12 md:py-16 bg-[#FAF7F2]" id="review-trend">
              <div className="max-w-4xl mx-auto px-4">
                <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
                  <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">
                    {company.name}の公開口コミの傾向
                  </h2>
                  <p className="text-xs text-[#8B7D72] mt-3">出典：{(company as any).reviewTrend.source}。口コミの本文は転載せず、傾向の要約のみを掲載しています。</p>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="bg-white rounded border border-[#E8DFD3] p-5">
                    <h3 className="font-bold text-[#2C7A4B] mb-3 text-sm">良い評判の傾向</h3>
                    <ul className="space-y-2">
                      {(company as any).reviewTrend.good.map((g: string, i: number) => (
                        <li key={i} className="text-sm text-[#5C4A3A] leading-relaxed flex gap-2"><span className="text-[#2C7A4B] shrink-0">・</span>{g}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white rounded border border-[#E8DFD3] p-5">
                    <h3 className="font-bold text-[#B4553A] mb-3 text-sm">気になる評判の傾向</h3>
                    <ul className="space-y-2">
                      {(company as any).reviewTrend.bad.map((b: string, i: number) => (
                        <li key={i} className="text-sm text-[#5C4A3A] leading-relaxed flex gap-2"><span className="text-[#B4553A] shrink-0">・</span>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                {(company as any).reviewTrend.note && (
                  <p className="text-xs text-[#8B7D72] leading-relaxed mt-4 bg-white rounded-lg border border-[#E8DFD3] p-4">{(company as any).reviewTrend.note}</p>
                )}
              </div>
            </section>
          )}

          {/* Google口コミ（取得データがある場合のみ） */}
          {(company as any).googleReviews && (
            <section className="py-12 md:py-16 bg-white" id="google-reviews">
              <div className="max-w-4xl mx-auto px-4">
                <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
                  <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">
                    {(company as any).googleReviews.placeName}のGoogle口コミ
                  </h2>
                  <p className="text-sm text-[#5C4A3A] mt-3">
                    Google平均評価 <span className="text-xl font-bold text-[#8B4513]">★{(company as any).googleReviews.rating}</span>
                    （{(company as any).googleReviews.count}件）
                  </p>
                  <p className="text-xs text-[#8B7D72] mt-1">
                    出典: Googleマップ（{(company as any).googleReviews.fetchedAt}取得）。表示はGoogleが返す最新レビューの一部で、高評価に偏る場合があります。
                  </p>
                </div>
                <div className="space-y-4">
                  {(company as any).googleReviews.reviews.map((r: { author: string; rating: number; when: string; text: string }, i: number) => (
                    <div key={i} className="bg-[#FAF7F2] rounded p-5 border border-[#E0D5C8]">
                      <div className="flex items-center gap-2 mb-2 text-sm">
                        <span className="font-bold text-[#2C1810]">{r.author}さん</span>
                        <span className="text-[#C9A96E]">{"★".repeat(r.rating)}</span>
                        <span className="text-xs text-[#8B7D72]">{r.when}</span>
                      </div>
                      <p className="text-sm text-[#5C4A3A] leading-relaxed">{r.text}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#8B7D72] mt-4 text-center">
                  最新の口コミと全件の口コミは、Googleマップでご確認ください。
                </p>
              </div>
            </section>
          )}

          {/* Pros & Cons */}
          <section className="py-12 md:py-16">
            <div className="max-w-4xl mx-auto px-4">
              <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
                <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">
                  メリット・デメリット
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white border-2 border-[#5A8A5A] rounded p-6">
                  <h3 className="text-lg font-bold text-[#5A8A5A] mb-4 flex items-center gap-2">
                    <span className="text-2xl">○</span> メリット
                  </h3>
                  <ul className="space-y-3">
                    {company.pros.map((p, i) => (
                      <li key={i} className="text-[#2C1810] text-sm leading-relaxed flex gap-2">
                        <span className="text-[#5A8A5A] shrink-0">●</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white border-2 border-[#C49A6C] rounded p-6">
                  <h3 className="text-lg font-bold text-[#C49A6C] mb-4 flex items-center gap-2">
                    <span className="text-2xl">△</span> デメリット
                  </h3>
                  <ul className="space-y-3">
                    {company.cons.map((c, i) => (
                      <li key={i} className="text-[#2C1810] text-sm leading-relaxed flex gap-2">
                        <span className="text-[#C49A6C] shrink-0">●</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* こんな方におすすめ */}
          <section className="py-12 md:py-16 bg-white">
            <div className="max-w-4xl mx-auto px-4">
              <div className="bg-[#FAF7F2] rounded p-8 border border-[#E0D5C8]">
                <h2 className="font-serif-jp text-2xl font-bold text-[#2C1810] mb-4">適している方</h2>
                <p className="text-[#5C4A3A] leading-relaxed text-lg">{company.bestFor}</p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          {(company as any).faqs && (
            <section className="py-12 md:py-16">
              <div className="max-w-4xl mx-auto px-4">
                <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
                  <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">よくある質問</h2>
                </div>
                <div className="space-y-4">
                  {(company as any).faqs.map((f: { q: string; a: string }, i: number) => (
                    <div key={i} className="bg-white rounded p-6 border border-[#E0D5C8]">
                      <h3 className="font-bold text-[#8B4513] mb-2">Q. {f.q}</h3>
                      <p className="text-sm text-[#5C4A3A] leading-relaxed">A. {f.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* CTA */}
          <section className="py-12 md:py-16">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810] mb-6">
                {company.name}に査定を依頼する
              </h2>
              <p className="text-[#5C4A3A] mb-8 leading-relaxed max-w-2xl mx-auto">
                {(company as any).ctaNote ?? "公式サイトから無料査定を申し込めます。査定料・キャンセル料は、原則として無料です。"}
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <a
                  href={(company as any).affiliateUrl && (company as any).affiliateUrl !== "#" ? (company as any).affiliateUrl : company.officialUrl}
                  target="_blank"
                  rel={(company as any).affiliateUrl && (company as any).affiliateUrl !== "#" ? "sponsored nofollow noopener" : "noopener noreferrer"}
                  referrerPolicy={String((company as any).affiliateUrl).includes("moshimo.com") ? "no-referrer-when-downgrade" : undefined}
                  className="bg-[#8B4513] hover:bg-[#6B3410] text-white px-8 py-4 rounded font-bold transition inline-block">
                  {company.name}の公式サイトへ
                </a><AffPixel src={(company as any).affiliateUrl && (company as any).affiliateUrl !== "#" ? (company as any).affiliateImpression : null} />
                <Link href="/guide/gyosha-hikaku/"
                  className="bg-white border-2 border-[#8B4513] text-[#8B4513] px-8 py-4 rounded font-bold hover:bg-[#FAF7F2] transition inline-block">
                  他の業者と比較する
                </Link>
              </div>
              {(company as any).affiliateUrl && (company as any).affiliateUrl !== "#" && (
                <p className="mt-3 text-xs text-[#8B7D72]">※「{company.name}の公式サイトへ」は広告（PR）リンクです</p>
              )}
            </div>
          </section>

          {/* この業者を含む比較記事 */}
          {(() => {
            const related = (compares as { slug: string; title: string }[]).filter((x) => x.slug.split("-vs-").includes(slug));
            if (related.length === 0) return null;
            return (
              <section className="py-12 bg-[#FAF7F2] border-t border-[#E0D5C8]">
                <div className="max-w-4xl mx-auto px-4">
                  <h2 className="font-serif-jp text-xl font-bold text-[#2C1810] mb-6">{company.name}と他社の比較</h2>
                  <div className="grid md:grid-cols-3 gap-4">
                    {related.map((x) => (
                      <Link key={x.slug} href={`/compare/${x.slug}/`}
                        className="block bg-white rounded p-5 border border-[#E0D5C8] transition">
                        <p className="text-xs text-[#C9A96E] mb-1">比較</p>
                        <p className="font-bold text-[#2C1810]">{x.title}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            );
          })()}

          {/* 関連リンク */}
          <section className="py-12 bg-white border-t border-[#E0D5C8]">
            <div className="max-w-4xl mx-auto px-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                <h2 className="font-serif-jp text-xl font-bold text-[#2C1810]">関連する他社の口コミ</h2>
                <Link href="/review/" className="text-sm text-[#8B4513] underline underline-offset-2 hover:text-[#6B3410]">業者レビュー一覧へ</Link>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {companies
                  .filter((c) => c.slug !== slug)
                  .slice(0, 3)
                  .map((c) => (
                    <Link key={c.slug}
                      href={EXISTING_STATIC.has(c.slug) ? `/review/${c.slug}` : `/review/${c.slug}`}
                      className="block bg-[#FAF7F2] rounded p-5 border border-[#E0D5C8] transition">
                      <p className="text-xs text-[#C9A96E] mb-1">{c.type}</p>
                      <p className="font-bold text-[#2C1810]">{c.name}</p>
                      <p className="text-xs text-[#8B7D72] mt-2 line-clamp-2">{c.tagline}</p>
                    </Link>
                  ))}
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
