import { Metadata } from "next";
import categories from "@/data/categories.json";
import companies from "@/data/companies.json";
import CategoryPageClient from "./CategoryPageClient";
import soubaDb from "@/data/soubaDb.json";
import artists from "@/data/artists.json";

// 作家名 → 記事ページslug（実在ページのみリンク化するため）
const ARTIST_NAME_TO_SLUG: Record<string, string> = Object.fromEntries(
  (artists as { name: string; slug: string }[]).map((a) => [a.name, a.slug])
);

// カテゴリslug → artists.jsonのcategory値
const ARTIST_CAT_MAP: Record<string, string> = {
  kakejiku: "掛軸",
  kaiga: "絵画",
  touken: "刀剣",
  toujiki: "陶磁器",
  sadougu: "茶道具",
  kimono: "着物",
  ukiyoe: "浮世絵",
};

type Props = { params: Promise<{ slug: string }> };

const SITE_URL = "https://kottokaitori-biyori.com";
const BUILD_DATE = "2026-05-23";

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return {};
  const stats = (soubaDb.stats as any[]).find((s) => s.category === ARTIST_CAT_MAP[slug]);
  const soubaDesc = stats
    ? `公開オークションの落札実績${stats.resultCount}件（作家${stats.artistCount}名）を一次確認して集計しています。中央値${stats.median}・最高${stats.max}の相場データも掲載しています。`
    : "";
  // カテゴリ個別にtitle/descriptionを指定したい場合はJSON側で上書きできる
  const overrides = cat as { metaTitle?: string; metaDescription?: string };
  return {
    title:
      overrides.metaTitle ??
      (stats
        ? `${cat.name}の買取相場｜落札中央値${stats.median}・査定のポイントと買取業者の比較｜骨董品買取びより`
        : `${cat.name}の買取｜査定のポイントと買取業者の比較｜骨董品買取びより`),
    description:
      overrides.metaDescription ??
      `${cat.priceRange ? `${cat.name}の買取相場は${cat.priceRange}です。` : ""}${soubaDesc}高く売るための査定のポイントと、おすすめの買取業者を比較しています。`,
    alternates: { canonical: `/category/${slug}` },
  };
}

// 関連品目（素材・用途・売られ方が近いもの）。双方向にしておく
const RELATED_CATEGORIES: Record<string, string[]> = {
  kakejiku: ["byoubu", "kosho", "nihonga", "inzai"],
  sadougu: ["tetsubin", "shikki", "kofu", "seiji", "hagiyaki", "kyusu", "ginbin", "karatsuyaki", "chataku", "kouro"],
  kaiga: ["byoubu", "ukiyoe", "nihonga", "hanga", "contemporary-art", "abura-e"],
  touken: ["bugu", "tantou", "wakizashi", "tsuba"],
  tantou: ["touken", "wakizashi", "tsuba", "bugu"],
  wakizashi: ["touken", "tantou", "tsuba", "bugu"],
  tsuba: ["touken", "bugu", "tantou", "wakizashi"],
  toujiki: ["seiyou-touki", "shikki", "seiji", "kutaniyaki", "hagiyaki", "kyusu", "karatsuyaki", "mashikoyaki", "oribeyaki", "hakuji"],
  oribeyaki: ["toujiki", "sadougu", "karatsuyaki", "hagiyaki", "mashikoyaki", "hakuji"],
  hakuji: ["seiji", "toujiki", "chugoku-bijutsu", "kouro", "oribeyaki", "kutaniyaki"],
  kutaniyaki: ["toujiki", "seiji", "sadougu", "hagiyaki", "karatsuyaki", "hakuji"],
  hagiyaki: ["toujiki", "kutaniyaki", "sadougu", "kyusu", "karatsuyaki", "mashikoyaki"],
  karatsuyaki: ["toujiki", "hagiyaki", "kutaniyaki", "sadougu", "mashikoyaki", "oribeyaki"],
  mashikoyaki: ["toujiki", "hagiyaki", "karatsuyaki", "kutaniyaki", "oribeyaki"],
  kyusu: ["toujiki", "tetsubin", "ginki", "sadougu", "hagiyaki", "ginbin", "chataku"],
  ginbin: ["ginki", "tetsubin", "kyusu", "sadougu", "ginpai", "chataku"],
  chataku: ["ginbin", "kyusu", "ginki", "sadougu"],
  kosen: ["gunsou", "kitte", "kinen-medal", "kinen-kouka", "kyusatsu", "gaikoku-coin", "koban"],
  kitte: ["kosen", "chugoku-kitte"],
  "chugoku-kitte": ["kitte", "chugoku-bijutsu", "kosen"],
  kimono: ["kofu"],
  tetsubin: ["sadougu", "kodougu", "kyusu", "ginbin"],
  butsuzou: ["kodougu", "chokoku"],
  "seiyou-touki": ["toujiki", "antique-glass", "ginki", "seiyou-antique", "baccarat", "bisque-doll", "figurine"],
  ukiyoe: ["kosho", "kaiga", "hanga"],
  kosho: ["kakejiku", "ukiyoe"],
  kodougu: ["tetsubin", "antique-kagu", "butsuzou", "mahjong-pai", "shogikoma"],
  "mahjong-pai": ["kodougu", "goban", "netsuke", "shogikoma"],
  netsuke: ["chokoku", "shikki", "mahjong-pai", "sango"],
  kofu: ["kimono", "sadougu", "hina-ningyo"],
  shikki: ["sadougu", "toujiki", "hina-ningyo"],
  "antique-kagu": ["seiyou-antique", "kodokei", "camera", "kodougu", "persian-carpet", "orgel"],
  kodokei: ["antique-kagu", "camera", "orgel", "kaichu-dokei", "seiyou-antique"],
  camera: ["kodokei", "antique-kagu"],
  ginki: ["seiyou-antique", "antique-glass", "seiyou-touki", "ginpai", "kyusu", "ginbin", "chataku"],
  ginpai: ["ginki", "kinen-medal", "gunsou", "kinpai", "ginbin"],
  kinpai: ["ginpai", "ginki", "kinen-medal"],
  "antique-glass": ["seiyou-antique", "ginki", "seiyou-touki", "baccarat"],
  baccarat: ["antique-glass", "seiyou-touki", "ginki", "seiyou-antique"],
  "bisque-doll": ["seiyou-touki", "hina-ningyo", "antique-glass", "figurine", "seiyou-antique"],
  figurine: ["seiyou-touki", "bisque-doll", "baccarat", "antique-glass", "seiyou-antique"],
  bugu: ["touken", "gunsou", "satsuki-ningyo", "tsuba"],
  byoubu: ["kakejiku", "kaiga"],
  gunsou: ["bugu", "kosen", "kinen-medal"],
  "hina-ningyo": ["kofu", "shikki", "satsuki-ningyo", "kokeshi", "bisque-doll"],
  "satsuki-ningyo": ["hina-ningyo", "bugu", "kokeshi"],
  kokeshi: ["hina-ningyo", "satsuki-ningyo", "chokoku"],
  nihonga: ["kaiga", "kakejiku", "byoubu", "ukiyoe", "hanga", "inzai", "abura-e"],
  "persian-carpet": ["antique-kagu", "seiyou-antique"],
  "kinen-medal": ["kosen", "gunsou", "ginpai", "kinen-kouka"],
  "kinen-kouka": ["kosen", "kinen-medal", "gaikoku-coin", "kyusatsu"],
  kyusatsu: ["kosen", "kinen-kouka", "gaikoku-coin", "kitte"],
  koban: ["kosen", "kinen-kouka", "kyusatsu", "kinpai", "gaikoku-coin"],
  "gaikoku-coin": ["kosen", "kinen-kouka", "kyusatsu", "chugoku-bijutsu"],
  "kaichu-dokei": ["kodokei", "ginki", "orgel", "seiyou-antique"],
  hanga: ["ukiyoe", "nihonga", "kaiga", "contemporary-art", "abura-e"],
  inzai: ["chugoku-bijutsu", "kakejiku", "nihonga", "hisui", "shodougu"],
  shodougu: ["inzai", "kakejiku", "shikki", "chugoku-bijutsu"],
  hisui: ["chugoku-bijutsu", "inzai", "butsuzou", "chokoku", "sango"],
  sango: ["hisui", "chokoku", "butsuzou"],
  shamisen: ["wagakki", "kodougu", "kimono", "goban"],
  wagakki: ["shamisen", "kodougu", "goban"],
  goban: ["kodougu", "shamisen", "antique-kagu", "shogikoma"],
  shogikoma: ["goban", "mahjong-pai", "kodougu"],
  "contemporary-art": ["kaiga", "hanga", "chokoku", "abura-e"],
  chokoku: ["butsuzou", "contemporary-art", "netsuke"],
  "abura-e": ["kaiga", "nihonga", "hanga", "contemporary-art"],
  orgel: ["kodokei", "antique-kagu", "seiyou-antique"],
  seiji: ["toujiki", "hakuji", "sadougu", "chugoku-bijutsu", "kouro"],
  kouro: ["kouboku", "sadougu", "seiji", "toujiki", "ginki"],
  kouboku: ["kouro", "sadougu", "chugoku-bijutsu"],
};
const EXTRA_CATEGORY_NAMES: Record<string, string> = { "seiyou-antique": "西洋アンティーク", "chugoku-bijutsu": "中国美術" };

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  const pageUrl = `${SITE_URL}/category/${slug}`;
  const bestCompany = cat?.bestCompany ? companies.find((c) => c.id === cat.bestCompany) : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "ホーム", "item": SITE_URL },
      { "@type": "ListItem", "position": 2, "name": "カテゴリ一覧", "item": `${SITE_URL}/` },
      { "@type": "ListItem", "position": 3, "name": cat?.name ?? slug, "item": pageUrl },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": (cat as { h1?: string } | undefined)?.h1 ?? `${cat?.name ?? slug}の買取：査定のポイントと買取業者の比較`,
    // 推奨業者を設定していないカテゴリ（業者比較を載せないページ）は、メタ説明文をそのまま使う
    "description": !cat?.bestCompany && (cat as { metaDescription?: string } | undefined)?.metaDescription
      ? (cat as { metaDescription?: string }).metaDescription
      : `${cat?.priceRange ? `${cat.name}の買取相場は${cat.priceRange}です。` : ""}${cat?.name ?? slug}を高く売るための査定のポイントと、おすすめの買取業者を比較しています。`,
    // 推奨業者を設定していないカテゴリは 2026-11-08 以降の追加ページのため、公開日に dateModified を使う
    "datePublished": `${(cat as { datePublished?: string } | undefined)?.datePublished ?? (!cat?.bestCompany && (cat as { dateModified?: string } | undefined)?.dateModified ? (cat as { dateModified: string }).dateModified : BUILD_DATE)}T00:00:00+09:00`,
    "dateModified": `${(cat as { dateModified?: string } | undefined)?.dateModified ?? BUILD_DATE}T00:00:00+09:00`,
    "author": { "@type": "Organization", "name": "骨董品買取びより", "url": `${SITE_URL}/about/` },
    "publisher": { "@type": "Organization", "name": "骨董品買取びより", "url": SITE_URL },
    "mainEntityOfPage": { "@type": "WebPage", "@id": pageUrl },
  };

  const faqSchema = cat?.faq && cat.faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": cat.faq.map((q: { q: string; a: string }) => ({
      "@type": "Question",
      "name": q.q,
      "acceptedAnswer": { "@type": "Answer", "text": q.a },
    })),
  } : null;

  const productSchema = bestCompany ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${cat?.name ?? slug}買取（${bestCompany.name}）`,
    "provider": { "@type": "Organization", "name": bestCompany.name },
    "areaServed": "JP",
    "serviceType": `${cat?.name ?? slug}買取`,
  } : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      {productSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />}
      <CategoryPageClient
        slug={slug}
        artistRows={(soubaDb.artists as any[]).filter((a) => a.category === ARTIST_CAT_MAP[slug]).slice(0, 12)}
        soubaStats={(soubaDb.stats as any[]).find((s) => s.category === ARTIST_CAT_MAP[slug]) ?? null}
        soubaGeneratedAt={(soubaDb as any).generatedAt ?? null}
        relatedCategoryLinks={(RELATED_CATEGORIES[slug] ?? []).map((s) => ({
          slug: s,
          name: EXTRA_CATEGORY_NAMES[s] ?? (categories as { slug: string; name: string }[]).find((c) => c.slug === s)?.name ?? s,
        }))}
        popularArtistLinks={(cat?.popularArtists ?? []).map((name: string) => ({
          name,
          slug: ARTIST_NAME_TO_SLUG[name] ?? null,
        }))}
      />
    </>
  );
}
