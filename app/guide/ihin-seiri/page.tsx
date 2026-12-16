import { Metadata } from "next";
import IhinSeiriClient from "./IhinSeiriClient";

const SITE_URL = "https://kottokaitori-biyori.com";
const PAGE_URL = `${SITE_URL}/guide/ihin-seiri/`;

export const metadata: Metadata = {
  title: "遺品整理の骨董品はどうする？｜片付ける前の5つの手順と業者の使い分け、相続税・相続放棄の注意点【2026年12月】｜骨董品買取びより",
  description: "遺品整理で骨董品が出てきたら、片付けを始める前に分けて保管し、相続人で共有してから査定に出します。遺品整理業者と骨董品買取業者の使い分け、自宅での買取のクーリング・オフ、相続税の評価、売却時の税金、相続放棄（3か月以内）の注意点を、公的機関の情報をもとにご説明します。",
  alternates: { canonical: "/guide/ihin-seiri" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "ホーム", "item": SITE_URL },
    { "@type": "ListItem", "position": 2, "name": "遺品整理で出てきた骨董品の扱い", "item": PAGE_URL },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "遺品整理の骨董品はどうする？片付ける前の手順と、業者の使い分け・相続の注意点",
  "description": "遺品整理で骨董品が出てきたら、片付けを始める前に分けて保管し、相続人で共有してから査定に出します。遺品整理業者と骨董品買取業者の使い分け、自宅での買取のクーリング・オフ、相続税の評価、売却時の税金、相続放棄（3か月以内）の注意点を、公的機関の情報をもとにご説明します。",
  "datePublished": "2026-05-25T00:00:00+09:00",
  "dateModified": "2026-12-16T00:00:00+09:00",
  "author": { "@type": "Organization", "name": "骨董品買取びより", "url": `${SITE_URL}/about/` },
  "publisher": { "@type": "Organization", "name": "骨董品買取びより", "url": SITE_URL },
  "mainEntityOfPage": { "@type": "WebPage", "@id": PAGE_URL },
};

export default function IhinSeiriPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <IhinSeiriClient />
    </>
  );
}
