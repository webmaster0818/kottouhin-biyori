import Link from "next/link";
import { Metadata } from "next";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import areas from "@/data/areas.json";
import companies from "@/data/companies.json";
import areaCoverage1105 from "@/data/area-coverage.json";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = areas.find((a) => a.slug === slug);
  if (!area) return {};
  const cov = areaCoverage[slug];
  const listedCount = cov ? companies.filter((c) => c.id in cov.listed).length : companies.length;
  const meta = areaMetaOverride[slug];
  if (meta) return { title: meta.title, description: meta.description, alternates: { canonical: `/area/${slug}` } };
  return {
    title: `${area.fullName}の骨董品・美術品買取おすすめ業者｜骨董品買取びより`,
    description: `${area.fullName}で骨董品・美術品を売却する際の業者選びについて、絵画・掛軸・茶道具・陶磁器・刀剣などを扱う買取業者${listedCount}社の対応エリア・買取方法を掲載しています。出張買取・宅配買取の対応状況もご説明します。`,
    alternates: { canonical: `/area/${slug}` },
  };
}

// 当該県への対応を各社の公式サイトで確認できた業者だけを掲載するエリア（2026-10-31 公式確認）
// recommended：おすすめ業者／listed：業者一覧に掲載する業者と、その確認内容
type AreaCoverage = { pref: string; checkedOn: string; recommended: string[]; listed: Record<string, string> };
const NIKKOUDOU_ALL = "「日本全国どこでも出張費はいただきません」";
const NATIONWIDE: Record<string, string> = {
  nanboya: "出張買取のページに「全国どこでも出張が可能です」と記載",
  gyokkodo: "宅配買取のページに、沖縄県・離島を除く全国からの宅配買取に対応と記載（食器・陶器・ガラス製品などの割れ物は宅配買取の対象外）",
  bikando: "出張買取のページに「全国を出張費無料での買取も行っております」と記載（一部離島は対応できない場合あり）",
  tifana: "トップページに宅配買取「全国どこでも」「送料無料」と記載（出張買取は東京都・埼玉県・神奈川県・千葉県の一部地域）",
  otakaraya: "出張買取のページに「全国あらゆる場所に専門の査定士がお伺いいたします」と記載",
  eijudo: "買取対応エリアのページに「愛知・名古屋を中心に全国へ骨董品を出張買取します」「その他の地域も出張買取いたします」と記載",
  "antique-tokyo": "トップページに「北海道から沖縄まで、日本全国宅配買取にご対応致します」と記載（出張買取は東京23区全域と神奈川・埼玉・千葉。23区外も相談可と出張買取のご案内に記載・2026年11月30日確認）",
};
// 仙台・新潟以外の28エリア（2026-11-05 公式確認・data/area-coverage.json）
const areaCoverage: Record<string, AreaCoverage> = {
  ...(areaCoverage1105 as Record<string, AreaCoverage>),
  sendai: {
    pref: "宮城県",
    checkedOn: "2026年10月31日",
    recommended: ["nikkoudou", "ryokuwado", "hakkoudo"],
    listed: {
      nikkoudou: `宮城県のページに仙台市などでの出張買取の実績と${NIKKOUDOU_ALL}を掲載`,
      buysell: "対応エリアのページに「バイセルの出張買取は、日本全国のお申し込みに対応しています」と記載し、宮城県を掲載",
      fukuchan: "即日出張買取の対象地域に宮城県仙台市を掲載",
      ryokuwado: "宮城県のページに「宮城県全域で出張買取・宅配買取に対応いたします」と記載",
      hakkoudo: "宮城県のページに「仙台市を中心に県内全域、無料出張査定に伺います」と記載",
      nanboya: NATIONWIDE.nanboya,
      eizawa: "宮城県のページに出張買取の対象地域（仙台市・石巻市・大崎市など）を掲載",
      kingram: "宮城県の店舗一覧に仙台西多賀店（仙台市太白区）を掲載",
      gyokkodo: NATIONWIDE.gyokkodo,
      bikando: NATIONWIDE.bikando,
      hikakaku: "宮城県の地域ページに買取業者を掲載（ヒカカク！は買取業者の比較サイトです）",
      tifana: NATIONWIDE.tifana,
      otakaraya: NATIONWIDE.otakaraya,
      iwano: "鑑定地域のページに「全国どこでもお伺いし、鑑定・買取いたします」と記載し、買取実績地域に宮城県を掲載",
      shukado: "宮城県のページに「日本全国無料出張」と記載",
      eishodo: "宮城県のページに「宮城県内のご指定場所に無料で『出張買取』致します」と記載",
      eijudo: NATIONWIDE.eijudo,
      sasaki: "出張買取のページに「東京23区を中心に、日本全国どこへでも出張いたします」と記載し、宮城県を掲載（予約状況により伺えない場合あり）",
      "antique-tokyo": NATIONWIDE["antique-tokyo"],
    },
  },
  niigata: {
    pref: "新潟県",
    checkedOn: "2026年10月31日",
    recommended: ["nikkoudou"],
    listed: {
      nikkoudou: `新潟県のページに「新潟市、長岡市を中心に市区町村全域が買取対象エリア」と${NIKKOUDOU_ALL}を掲載`,
      buysell: "対応エリアのページに「バイセルの出張買取は、日本全国のお申し込みに対応しています」と記載し、新潟県を掲載",
      ryokuwado: "新潟県のページに「新潟県全域にて出張買取・宅配買取承ります」と記載",
      hakkoudo: "新潟県のページに「新潟市、長岡市、上越市など県内全域で無料の出張買取を承ります」と記載",
      nanboya: NATIONWIDE.nanboya,
      eizawa: "新潟県のページに「新潟県内に出張買取にお伺いいたします」と記載",
      gyokkodo: NATIONWIDE.gyokkodo,
      bikando: NATIONWIDE.bikando,
      hikakaku: "新潟県の地域ページに買取業者を掲載（ヒカカク！は買取業者の比較サイトです）",
      tifana: NATIONWIDE.tifana,
      otakaraya: NATIONWIDE.otakaraya,
      iwano: "鑑定地域のページに「全国どこでもお伺いし、鑑定・買取いたします」と記載し、買取実績地域に新潟県を掲載",
      shukado: "新潟県のページに「日本全国無料出張」と記載",
      eishodo: "新潟県のページに「骨董品の出張買取にお伺い致します」と記載",
      eijudo: NATIONWIDE.eijudo,
      sasaki: "出張買取のページに「東京23区を中心に、日本全国どこへでも出張いたします」と記載し、新潟県を掲載（予約状況により伺えない場合あり）",
      "antique-tokyo": NATIONWIDE["antique-tokyo"],
    },
  },
};

// エリア個別の title・description・h1（任意。指定したエリアだけ上書き）
const areaMetaOverride: Record<string, { title: string; description: string; h1: string; dateModified: string }> = {
  fukuoka: {
    title: "福岡の骨董品買取おすすめ業者｜福岡市内で持ち込める店舗6か所（博多・天神・西新・高宮）と出張対応20社【2026年12月】｜骨董品買取びより",
    description: "福岡市で骨董品・美術品を売るときの買取業者を比較しています。古美術八光堂 博多店・緑和堂 福岡支店・本郷美術骨董館 九州福岡支店・なんぼや（博多マルイ・天神・西新）の市内6店舗の所在地と営業時間（2026年12月7日 各社公式サイトで確認）と、福岡県への出張・宅配に対応する20社の対応エリアを掲載しています。",
    h1: "福岡県福岡市の骨董品買取おすすめ業者と、市内で持ち込める店舗",
    dateModified: "2026-12-17",
  },
  hiroshima: {
    title: "広島の骨董品買取｜広島市内で持ち込める店舗2か所（本通・京橋町）と出張・宅配対応19社【2026年12月】｜骨董品買取びより",
    description: "広島市で骨董品・美術品を売るときの買取業者を比較しています。なんぼや・八光堂 広島本通店と本郷美術骨董館 広島支店（予約制）の所在地・営業時間（2026年12月10日 各社公式サイトで確認）と、広島県への出張・宅配に対応する19社の対応エリア・買取方法を掲載しています。",
    h1: "広島県広島市の骨董品買取おすすめ業者と、市内で持ち込める店舗",
    dateModified: "2026-12-17",
  },
  tokyo: {
    title: "東京の骨董品買取｜都内で持ち込める店舗12か所（銀座・本郷・中野ほか）と出張・宅配対応20社【2026年12月】｜骨董品買取びより",
    description: "東京都で骨董品・美術品を売るときの買取業者を比較しています。銀座・本郷・世田谷・中野・自由が丘・板橋・荻窪の12店舗の所在地、最寄り駅、営業時間（2026年12月に各社公式サイトで確認）と、東京都への出張・宅配に対応する20社の対応エリア・買取方法を掲載しています。",
    h1: "東京都の骨董品買取おすすめ業者と、都内で持ち込める店舗",
    dateModified: "2026-12-17",
  },
  shizuoka: {
    title: "静岡の美術品・骨董品買取｜静岡市内の店舗5か所・県内の買取実績17件・出張対応19社【2026年12月】｜骨董品買取びより",
    description: "静岡市・静岡県で美術品や骨董品を売るときの買取業者を比較しています。緑和堂が公開する県内の絵画・茶道具などの買取実績17件（8,000円〜500万円・中央値4万2,000円）、静岡市内で持ち込める総合買取店5か所の所在地と営業時間、静岡県への出張・宅配に対応する19社を掲載しています（2026年12月16日確認）。",
    h1: "静岡県静岡市の美術品・骨董品買取おすすめ業者と、市内で持ち込める店舗",
    dateModified: "2026-12-16",
  },
  niigata: {
    title: "新潟の美術品・骨董品買取｜新潟市内の店舗5か所・市内の買取実績10件・出張対応17社【2026年12月】｜骨董品買取びより",
    description: "新潟市・新潟県で美術品や骨董品を売るときの買取業者を比較しています。緑和堂が公開する新潟市の絵画・仏像・工芸品などの買取実績10件（6,000円〜15万円・中央値3万1,000円）、新潟市内で持ち込める総合買取店5か所の所在地と営業時間、出張・宅配に対応する17社を掲載しています（2026年12月16日確認）。",
    h1: "新潟県新潟市の美術品・骨董品買取おすすめ業者と、市内で持ち込める店舗",
    dateModified: "2026-12-16",
  },
  okayama: {
    title: "岡山の美術品・骨董品買取｜岡山市の買取実績11件（2.5万〜10万円）と出張・宅配対応18社【2026年12月】｜骨董品買取びより",
    description: "岡山市・岡山県で美術品や骨董品、絵画を売るときの買取業者を比較しています。緑和堂が公開する岡山市の買取実績11件（2万5,000円〜10万円・中央値4万5,000円。うち絵画・版画は5件で4万〜10万円）と、出張・宅配に対応する18社の対応エリア・買取方法を掲載しています（2026年12月24日確認）。",
    h1: "岡山県岡山市の美術品・骨董品買取おすすめ業者と、市内の買取実績",
    dateModified: "2026-12-24",
  },
  matsuyama: {
    title: "愛媛の美術品・骨董品買取｜松山市内で持ち込める店舗と出張・宅配対応19社【2026年12月】｜骨董品買取びより",
    description: "松山市・愛媛県で美術品や骨董品、絵画を売るときの買取業者を比較しています。松山市内で持ち込めるキングラム2店舗の所在地と営業時間（2026年12月31日 公式サイトで確認）、緑和堂の松山支店の案内、愛媛県への出張・宅配に対応する19社の対応エリアと買取方法を掲載しています。",
    h1: "愛媛県松山市の美術品・骨董品買取おすすめ業者と、市内で持ち込める店舗",
    dateModified: "2026-12-31",
  },
};

// エリア内で持ち込みできる店舗（任意。各社の公式の店舗ページで確認できたものだけ）
const areaShops: Record<string, { checkedOn: string; lead: string; rows: { shop: string; address: string; access: string; hours: string; source: string; sourceUrl: string; review?: string }[]; note: string; faqNote?: string; more?: { text: string; href: string; label: string; after: string } }> = {
  fukuoka: {
    checkedOn: "2026年12月7日",
    lead: "福岡市内には、骨董品・美術品の買取を店頭で受け付ける店舗が、当サイトが確認した範囲で6か所あります。博多駅の周辺に3か所（古美術八光堂 博多店・本郷美術骨董館 九州福岡支店・なんぼや 博多マルイ店）、天神・西新・高宮に各1か所です。品物が少ない場合は店頭で、量が多い・大きい場合は出張買取で、複数の業者の査定額を比べてください。",
    rows: [
      { shop: "古美術八光堂 博多店", address: "福岡市博多区博多駅東2-2-13 博多駅前ビル1F", access: "各線「博多」駅 筑紫口から徒歩5分", hours: "10:00〜18:00（休憩12:00〜13:00）・年中無休（出張買取・年末年始などで臨時休業あり。来店前に予約状況の確認を案内）", source: "古美術八光堂 博多店", sourceUrl: "https://www.hakkoudo.com/shop/hakata-shop/", review: "/review/hakkoudo/" },
      { shop: "本郷美術骨董館 九州福岡支店", address: "福岡市博多区博多駅前2-10-19 福岡ファッションビル（FFB）1F", access: "JR博多駅 博多口から徒歩約7分・地下鉄祇園駅（P2出口）すぐ", hours: "月〜土 10:00〜18:00、日・祝 10:00〜17:00", source: "本郷美術骨董館 九州福岡支店", sourceUrl: "https://www.hongou.jp/kyushu/", review: "/review/hongou/" },
      { shop: "なんぼや 博多マルイ店", address: "福岡市博多区博多駅中央街9-1 博多マルイ 4F", access: "JR「博多駅」博多口から徒歩3分程度", hours: "10:00〜21:00（最終受付20:30）・定休日なし", source: "なんぼや 福岡県の骨董品買取店舗一覧", sourceUrl: "https://nanboya.com/kottou-kaitori/shop/fukuoka/", review: "/review/nanboya/" },
      { shop: "なんぼや 福岡天神店", address: "福岡市中央区大名2-1-58 モンブランビル2F", access: "西鉄「西鉄福岡駅」三越口・地下鉄「天神」6番出口から徒歩6分程度", hours: "10:30〜19:00・定休日なし", source: "なんぼや 福岡天神店", sourceUrl: "https://nanboya.com/kottou-kaitori/shop/fukuoka-brandshop/", review: "/review/nanboya/" },
      { shop: "なんぼや 福岡西新店", address: "福岡市早良区西新4-1-1 PRALIVA 2F", access: "地下鉄空港線 西新駅直結", hours: "10:00〜19:00・定休日なし（施設に準ずる）", source: "なんぼや 福岡西新店", sourceUrl: "https://nanboya.com/kottou-kaitori/shop/fukuoka-nishijin-brandshop/", review: "/review/nanboya/" },
      { shop: "緑和堂 福岡支店", address: "福岡市南区清水3丁目20-27", access: "西鉄天神大牟田線 高宮駅から徒歩10分（駐車場2台分）", hours: "11:00〜18:30・水曜定休", source: "緑和堂 店舗一覧", sourceUrl: "https://www.ryokuwado.com/shop-list/", review: "/review/ryokuwado/" },
    ],
    note: "※ 所在地・営業時間は各社の公式サイトの店舗ページで2026年12月7日に確認した内容です。臨時休業や予約制の場合があるため、来店前に各社の公式サイトでご確認ください。本郷美術骨董館は、下の「買取業者の対応エリアと買取方法」の一覧（2026年11月5日確認）には含めていません。業者の詳細は業者レビューをご覧ください。",
  },
  hiroshima: {
    checkedOn: "2026年12月10日",
    lead: "広島市内には、骨董品・美術品の買取を店頭で受け付ける店舗が、当サイトが各社の公式サイトで確認した範囲で2か所あります。中区本通の「なんぼや・八光堂 広島本通店」と、南区京橋町の本郷美術骨董館 広島支店（完全予約制）です。品物が少ない場合は店頭で、量が多い場合や大きな品がある場合は、下の一覧の出張買取に対応する業者も比べてください。",
    rows: [
      { shop: "なんぼや・八光堂 広島本通店", address: "広島市中区本通2-2 カナヤビル1F", access: "公式の店舗一覧に最寄り駅の記載なし", hours: "11:00〜19:00・年中無休（年末年始など臨時休業あり）", source: "古美術八光堂 店舗一覧", sourceUrl: "https://www.hakkoudo.com/shop/", review: "/review/hakkoudo/" },
      { shop: "本郷美術骨董館 広島支店", address: "広島市南区京橋町1-7 アスティ広島京橋ビルディング1F", access: "広島グランドインテリジェントホテルの隣（駐車場はビル裏側のコインパーキング）", hours: "平日 10:00〜17:00（来店・査定・買取は完全予約制）・土日祝休み", source: "本郷美術骨董館 広島支店", sourceUrl: "https://www.hongou.jp/hiroshima/", review: "/review/hongou/" },
    ],
    note: "※ 所在地・営業時間は各社の公式サイトで2026年12月10日に確認した内容です。古美術八光堂の店舗一覧には「広島店」（広島市中区東白島町）も掲載されていますが、同店の店舗ページはなんぼやの店舗ページに転送され、公式サイトには広島店がなんぼや・八光堂として移転リニューアルした旨のお知らせがあります。来店前に各社の公式サイトか電話でご確認ください。本郷美術骨董館は、下の「買取業者の対応エリアと買取方法」の一覧（2026年11月5日確認）には含めていません。",
  },
  tokyo: {
    checkedOn: "2026年12月15日",
    lead: "東京都内で骨董品・美術品の持ち込みを受け付ける店舗を、骨董・美術の専門店を中心に12か所まとめました。銀座に5か所（古美術八光堂・なんぼや・秋華洞・古美術ささき・アート買取協会）があり、1日で複数の店舗を回って査定額を比べられます。ほかは文京区本郷、世田谷区の瀬田と北沢、中野区、目黒区、板橋区、杉並区です。日曜・祝日は休みの店が多いため、土日に持ち込む場合は、年中無休の古美術八光堂・なんぼやや、日・祝も営業する本郷美術骨董館が候補になります。",
    rows: [
      { shop: "古美術八光堂 銀座本店", address: "中央区銀座5-7-4 鳩居堂ビル6F", access: "東京メトロ「銀座駅」A2番出口から徒歩約1分", hours: "10:00〜18:00・年中無休（年末年始などは臨時休業あり）", source: "古美術八光堂 銀座本店", sourceUrl: "https://www.hakkoudo.com/shop/ginza-shop/", review: "/review/hakkoudo/" },
      { shop: "なんぼや 銀座本店", address: "中央区銀座5-7-4 鳩居堂ビルB1F", access: "東京メトロ「銀座駅」A2出口から徒歩1分程度", hours: "10:00〜19:30", source: "なんぼや 東京都の骨董品買取店舗一覧", sourceUrl: "https://nanboya.com/kottou-kaitori/shop/tokyo/", review: "/review/nanboya/" },
      { shop: "秋華洞（絵画骨董買取プロ）", address: "中央区銀座6-4-8 曽根ビル7F", access: "「銀座駅」C3出口から徒歩5分", hours: "月〜土 10:00〜18:00・日祝休み", source: "秋華洞 アクセス", sourceUrl: "https://www.aojc.co.jp/access/", review: "/review/shukado/" },
      { shop: "古美術ささき 銀座店", address: "中央区銀座1-14-7 吉澤ビル1F", access: "店頭買取は事前の連絡が必要", hours: "11:00〜18:00・日祝休み", source: "古美術ささき 公式サイト", sourceUrl: "https://www.kobijutsu.ne.jp/", review: "/review/sasaki/" },
      { shop: "アート買取協会 東京支社", address: "中央区銀座8-18-4 東銀座ビル7F", access: "都営大江戸線「築地市場駅」A3出口から徒歩2分・日比谷線「東銀座駅」6番出口から徒歩5分", hours: "9:30〜18:30・日祝休み（来店日時を予約する流れ）", source: "アート買取協会 東京支社", sourceUrl: "https://www.artkaitori.com/company-profile/tokyo/", review: "/review/artkaitori/" },
      { shop: "本郷美術骨董館 東大赤門前本店", address: "文京区本郷5-25-17 本郷美術ビル2F", access: "丸ノ内線・大江戸線「本郷三丁目駅」から徒歩5分", hours: "月〜土 10:00〜18:00、日・祝 10:00〜17:00", source: "本郷美術骨董館 東大赤門前本店", sourceUrl: "https://www.hongou.jp/honten/", review: "/review/hongou/" },
      { shop: "本郷美術骨董館 世田谷支店", address: "世田谷区瀬田2-20-15 ボンアート瀬田1F", access: "東急大井町線「上野毛駅」から徒歩10分・専用駐車場あり", hours: "月〜土 10:00〜18:00、日・祝 10:00〜17:00", source: "本郷美術骨董館 世田谷支店", sourceUrl: "https://www.hongou.jp/setagaya/", review: "/review/hongou/" },
      { shop: "古美術ささき 本店", address: "世田谷区北沢3-2-11 レガーロ東北沢1F", access: "小田急線「東北沢駅」東口から徒歩3〜4分・店頭買取は事前の連絡が必要", hours: "11:00〜18:00・日祝休み", source: "古美術ささき 公式サイト", sourceUrl: "https://www.kobijutsu.ne.jp/", review: "/review/sasaki/" },
      { shop: "緑和堂 東京支店", address: "中野区新井2-1-16", access: "JR「中野駅」から徒歩7分", hours: "11:00〜18:30・水曜定休", source: "緑和堂 店舗一覧", sourceUrl: "https://www.ryokuwado.com/shop-list/", review: "/review/ryokuwado/" },
      { shop: "緑和堂 自由が丘支店", address: "目黒区緑が丘2-7-11 グレイス自由が丘1階", access: "東急線「自由が丘駅」から徒歩5分", hours: "11:00〜18:30・水曜定休", source: "緑和堂 店舗一覧", sourceUrl: "https://www.ryokuwado.com/shop-list/", review: "/review/ryokuwado/" },
      { shop: "福和堂", address: "板橋区南常盤台1-15-10", access: "来店前に電話での相談をおすすめします", hours: "受付 8:00〜19:00（事前予約を除く）", source: "福和堂 公式サイト", sourceUrl: "https://fk-vintage.com/", review: "/review/fk-vintage/" },
      { shop: "キングラム 荻窪店", address: "杉並区上荻1-18-14 キャッスル荻窪101", access: "総合リユース店（骨董品・茶道具も買取品目）", hours: "10:00〜18:45（買取受付18:30まで）", source: "キングラム 東京都の店舗一覧", sourceUrl: "https://kingram.jp/shop/area/kanto/tokyo/", review: "/review/kingram/" },
    ],
    note: "※ 所在地・営業時間は各社の公式サイトで2026年12月15日に確認した内容です（古美術ささきは2026年12月9日確認）。都内のすべての店舗を網羅したものではなく、なんぼやは東京都の骨董品買取の店舗一覧に銀座本店を含む42店舗（このほかパートナー運営の文京白山店）、キングラムは東京都の店舗一覧に10店舗を掲載しています。予約制の場合や臨時休業があるため、来店前に各社の公式サイトか電話でご確認ください。本郷美術骨董館・アート買取協会・福和堂は、下の「買取業者の対応エリアと買取方法」の一覧（2026年11月5日確認）には含めていません。",
  },
  shizuoka: {
    checkedOn: "2026年12月16日",
    lead: "静岡市内で品物を持ち込める店舗は、当サイトが各社の公式サイトで確認した範囲で5か所あります（1か所は2026年12月25日開店と案内されていた店舗です）。いずれも貴金属やブランド品なども扱う総合買取店で、骨董・美術品だけを専門に扱う店舗は含まれていません。作家の絵画や茶道具、箱書きのある品は、美術品を専門に扱う業者の出張・宅配買取の査定額とも比べてください。",
    rows: [
      { shop: "おたからや 静岡本店", address: "静岡市葵区呉服町2丁目7-3", access: "JR「静岡駅」北口から徒歩6分", hours: "10:00〜19:00・年中無休（年末年始を除く）", source: "おたからや 静岡本店", sourceUrl: "https://www.otakaraya.jp/shop/shizuoka-honten/", review: "/review/otakaraya/" },
      { shop: "おたからや 新静岡駅前店", address: "静岡市葵区伝馬町1-3 サンタ・マーサビル 1階C区画", access: "新静岡セノバ「けやき通り口」から徒歩約1分", hours: "10:00〜19:00・年中無休（年末年始を除く）", source: "おたからや 静岡市の店舗一覧", sourceUrl: "https://www.otakaraya.jp/shop/shizuoka/shizuoka_shi/", review: "/review/otakaraya/" },
      { shop: "おたからや 静岡大橋西店", address: "静岡市駿河区東新田2丁目5-30", access: "川原通り沿い・静岡大橋西交差点すぐ（近隣駐車場あり）", hours: "10:00〜19:00・年中無休（年末年始を除く）", source: "おたからや 静岡大橋西店", sourceUrl: "https://www.otakaraya.jp/shop/shizuoka-oohashinishi/", review: "/review/otakaraya/" },
      { shop: "おたからや エスポット清水天王店", address: "静岡市清水区天王南2-1 エスポット清水天王 1階", access: "静鉄バス「清水警察署前」から徒歩約2分（敷地内に無料駐車場あり）", hours: "10:00〜19:00・年中無休（年末年始を除く）", source: "おたからや エスポット清水天王店", sourceUrl: "https://www.otakaraya.jp/shop/ep-shimizutennou/", review: "/review/otakaraya/" },
      { shop: "バイセル 静岡西脇店（公式の案内では2026年12月25日開店）", address: "静岡市駿河区西脇33-1", access: "バス停「中村町下」から徒歩2分（店舗敷地内に駐車場あり）", hours: "10:00〜19:00", source: "バイセル 静岡西脇店", sourceUrl: "https://buysell-kaitori.com/store/shizuoka-nishiwaki/", review: "/review/buysell/" },
    ],
    note: "※ 所在地・営業時間は各社の公式サイトで2026年12月16日に確認した内容です。市内のすべての店舗を網羅したものではありません。福ちゃんの静岡店（事前予約が必要）は、所在地を確認できていないため表に含めていません。おたからやは、浜松市・富士市・焼津市・磐田市・湖西市・菊川市などにも店舗を掲載しています。来店前に電話で品目を伝え、骨董品・美術品の査定を受けられるかをご確認ください。",
  },
  niigata: {
    checkedOn: "2026年12月16日",
    lead: "新潟市内で品物を持ち込める店舗のうち、当サイトが各社の公式サイトで所在地と営業時間を確認した5か所です。いずれも貴金属やブランド品なども扱う総合買取店で、骨董・美術品だけを専門に扱う店舗は含まれていません。作家の絵画や仏像、箱書きのある品は、美術品を専門に扱う業者の出張・宅配買取の査定額とも比べてください。",
    rows: [
      { shop: "バイセル 万代シテイバスセンター店", address: "新潟市中央区万代1丁目6番1号 万代シテイバスセンター 3F", access: "JR「新潟駅」万代口から徒歩約10分", hours: "10:00〜19:00（入居施設の営業時間に準じる）", source: "バイセル 万代シテイバスセンター店", sourceUrl: "https://buysell-kaitori.com/store/bandaicity-buscenter/", review: "/review/buysell/" },
      { shop: "おたからや シーナシーナ丸大新潟店", address: "新潟市中央区本町通り6番町1122-1 シーナシーナ丸大新潟 2階", access: "柾谷小路・本町交差点から約150m", hours: "10:00〜20:00・年中無休（年末年始を除く）", source: "おたからや 新潟市の店舗一覧", sourceUrl: "https://www.otakaraya.jp/shop/niigata/niigata_shi/", review: "/review/otakaraya/" },
      { shop: "おたからや 白根大通店", address: "新潟市南区上塩俵1917", access: "バス停「大通黄金7丁目」から徒歩約4分", hours: "10:00〜19:00・年中無休（年末年始を除く）", source: "おたからや 新潟市の店舗一覧", sourceUrl: "https://www.otakaraya.jp/shop/niigata/niigata_shi/", review: "/review/otakaraya/" },
      { shop: "おたからや PLANT-5横越店", address: "新潟市江南区横越中央8丁目2-2 PLANT-5横越店 1階", access: "バス停「プラント5」からすぐ", hours: "10:00〜19:00・年中無休（年末年始を除く）", source: "おたからや 新潟市の店舗一覧", sourceUrl: "https://www.otakaraya.jp/shop/niigata/niigata_shi/", review: "/review/otakaraya/" },
      { shop: "おたからや 原信巻店", address: "新潟市西蒲区赤鏥330-1 原信巻店 敷地内", access: "バス停「メディカルセンター病院前」から徒歩約8分", hours: "10:00〜19:00・年中無休（年末年始を除く）", source: "おたからや 新潟市の店舗一覧", sourceUrl: "https://www.otakaraya.jp/shop/niigata/niigata_shi/", review: "/review/otakaraya/" },
    ],
    note: "※ 所在地・営業時間は各社の公式サイトで2026年12月16日に確認した内容です。市内のすべての店舗を網羅したものではなく、おたからやの公式サイトの新潟市の欄には、この4店舗を含む16件が掲載されています。来店前に電話で品目を伝え、骨董品・美術品の査定を受けられるかをご確認ください。",
  },
  matsuyama: {
    checkedOn: "2026年12月31日",
    lead: "松山市内で品物を持ち込める店舗のうち、当サイトが2026年12月31日に公式サイトで所在地と営業時間を確認した2か所です。どちらもブランド品や貴金属なども扱う総合買取店で、買取品目に骨董品・茶道具・陶磁器を挙げています。骨董品・古美術品の専門店では、緑和堂も松山市に支店を置いています。",
    rows: [
      { shop: "キングラム 松山南久米店", address: "松山市南久米町548-5", access: "店舗ページに最寄り駅の記載なし", hours: "10:00〜19:00・年中無休（正月を除く）", source: "キングラム 松山南久米店", sourceUrl: "https://kingram.jp/shop/matsuyamaminamikume/", review: "/review/kingram/" },
      { shop: "キングラム パルティ・フジ衣山店", address: "松山市衣山1-188 パルティ・フジ衣山1階", access: "店舗ページに最寄り駅の記載なし", hours: "10:00〜19:00・年中無休（正月を除く）", source: "キングラム パルティ・フジ衣山店", sourceUrl: "https://kingram.jp/shop/kinuyama/", review: "/review/kingram/" },
    ],
    note: "※ 所在地・営業時間はキングラムの公式サイトで2026年12月31日に確認した内容です。両店の店舗ページには、12月30日〜1月3日は休業とのお知らせが掲載されています。市内のすべての店舗を網羅したものではありません。",
    faqNote: "ほかに、骨董品・古美術品の専門店の緑和堂も松山市に支店を置いています。",
    more: { text: "緑和堂の松山支店の所在地と営業時間は、", href: "/review/ryokuwado/", label: "緑和堂の口コミと店舗", after: "のページでご案内しています。" },
  },
};

// 県内の買取実績（任意。業者の公式ページに地域・金額・買取日が載っている美術品・骨董品だけ）
const areaRecords: Record<string, { h: string; lead: string; caption: string; rows: string[][]; note: string; sourceUrl: string; source: string }> = {
  shizuoka: {
    h: "静岡県内で買い取られた美術品・骨董品の例（17件）",
    lead: "緑和堂の静岡県のページには、お客様の地域・金額・買取日のついた買取実績が掲載されています。このうち2024年以降の絵画・茶道具・工芸品など17件を表にまとめました。金額は8,000円〜500万円、中央値は4万2,000円で、10万円以上は4件です。静岡市の品は4件で、1万円〜6万8,000円でした。",
    caption: "緑和堂が公開する静岡県の買取実績（美術品・骨董品のみ・2026年12月16日確認）",
    rows: [
      ["亀文堂 波多野正平「月明梅香 象嵌 鉄瓶」", "5,000,000円", "藤枝市・出張買取", "2025年1月19日"],
      ["純銀 霰湯沸", "200,000円", "三島市・宅配買取", "2026年3月16日"],
      ["井上直久「クリスタルショップ」", "150,000円", "磐田市・出張買取", "2026年5月30日"],
      ["村上隆「パンダと子パンダとお花ボール」", "110,000円", "浜松市中央区・出張買取", "2026年5月21日"],
      ["宋 李迪「風雨歸牧圖」", "70,000円", "富士市・宅配買取", "2025年6月26日"],
      ["前島秀章「鬼の居ぬま」", "68,000円", "静岡市・宅配買取", "2025年6月26日"],
      ["鈴木政輝「帆船」", "65,000円", "浜松市・出張買取", "2026年3月19日"],
      ["清課堂「南鐐青海盆」", "50,000円", "浜松市・出張買取", "2025年5月19日"],
      ["山口一郎「花 黄」", "42,000円", "浜松市・店頭買取", "2026年5月17日"],
      ["ピエール・ルシュール 風景画", "40,000円", "浜松市・出張買取", "2026年4月3日"],
      ["谷本ためひろ「パリの魚屋さん」", "32,000円", "静岡市葵区・出張買取", "2026年5月2日"],
      ["リヤドロ「華の姉妹」", "30,000円", "静岡市・店頭買取", "2024年2月29日"],
      ["伴清一郎「金魚遣い」", "25,000円", "浜松市中央区・出張買取", "2026年6月9日"],
      ["輪島塗 萩蒔絵光琳形 硯箱", "25,000円", "焼津市・出張買取", "2026年2月28日"],
      ["金谷五郎三郎「毛織薬鑵」", "20,000円", "磐田市・店頭買取", "2026年11月22日"],
      ["加藤卓男「ラスター彩 陶板 ループタイ」", "10,000円", "静岡市・出張買取", "2024年3月17日"],
      ["江崎べっ甲店 茶杓", "8,000円", "浜松市・宅配買取", "2026年5月25日"],
    ],
    note: "※ 万年筆・時計・喫煙具・模型・古銭などは除いています。中央値と件数は当サイトの集計です。緑和堂の店舗は静岡県内にないため、「店頭買取」は県外の店舗での買取とみられます。買取価格は当日の価格で、同じ作家・品目でも状態や付属品によって変わります。このほかバイセルの公式サイトには、静岡市葵区で日本画3点（後藤純男「斑鳩初秋」など）を合計1万6,500円で買い取った実績（2026年5月4日）が掲載されています（2026年12月7日確認）。",
    source: "緑和堂 静岡県の骨董品・美術品買取",
    sourceUrl: "https://www.ryokuwado.com/area/shizuoka/",
  },
  niigata: {
    h: "新潟市で買い取られた美術品・骨董品の例（10件）",
    lead: "緑和堂の新潟県のページには、お客様の地域・金額・買取日のついた買取実績が掲載されています。新潟市の10件を金額の高い順に表にまとめました。金額は6,000円〜15万円、中央値は3万1,000円で、10万円以上は河鍋暁斎の烏図と鈴木英人の作品の2件です。10件のうち9件は宅配買取でした。",
    caption: "緑和堂が公開する新潟市の買取実績（2026年12月16日確認）",
    rows: [
      ["河鍋暁斎 烏図", "150,000円", "新潟市・宅配買取", "2025年1月7日"],
      ["鈴木英人「果てしなき君との旅」", "120,000円", "新潟市・宅配買取", "2024年12月28日"],
      ["鎌倉期 誕生佛", "70,000円", "新潟市・宅配買取", "2025年10月18日"],
      ["藤城清治「生命賛歌」", "50,000円", "新潟市・店頭買取", "2025年1月19日"],
      ["山本五十六元帥 海軍刀 模造刀", "32,000円", "新潟市・宅配買取", "2025年7月5日"],
      ["如来合掌坐像", "30,000円", "新潟市・宅配買取", "2026年7月11日"],
      ["吉田遠志「早春三友図」", "30,000円", "新潟市・宅配買取", "2025年3月8日"],
      ["三代 早川尚古斎「提梁 花籃」", "30,000円", "新潟市・宅配買取", "2025年1月26日"],
      ["小松幸清「本桑和巾」", "12,000円", "新潟市・宅配買取", "2025年11月4日"],
      ["井上康徳「青白磁線八角 小鉢」", "6,000円", "新潟市・宅配買取", "2025年10月27日"],
    ],
    note: "※ 中央値と件数は当サイトの集計です。緑和堂の店舗は新潟県内にないため、「店頭買取」は県外の店舗での買取とみられます。買取価格は当日の価格で、同じ作家・品目でも状態や付属品によって変わります。",
    source: "緑和堂 新潟県の骨董品・美術品買取",
    sourceUrl: "https://www.ryokuwado.com/area/niigata/",
  },
  okayama: {
    h: "岡山市で買い取られた美術品・骨董品の例（11件）",
    lead: "緑和堂の岡山県のページには、お客様の地域・金額・買取日のついた買取実績が掲載されています。岡山市の11件を金額の高い順に表にまとめました。金額は2万5,000円〜10万円、中央値は4万5,000円です。このうち絵画・版画は5件で4万〜10万円、岡山県の伝統的工芸品である備前焼は、隠崎隆一の徳利が3万5,000円でした。11件のうち6件が宅配買取、5件が出張買取です。",
    caption: "緑和堂が公開する岡山市の買取実績（美術品・骨董品のみ・2026年12月24日確認）",
    rows: [
      ["小杉小二郎「モンホーの野の花」", "100,000円", "岡山市・出張買取", "2024年12月29日"],
      ["見附正康「赤絵細描瓔珞文 茶碗」", "90,000円", "岡山市・出張買取", "2024年12月20日"],
      ["赤鶴一透斎吉成「小癋見」", "65,000円", "岡山市・宅配買取", "2025年11月18日"],
      ["笹倉鉄平「カダケスの夏」シルクスクリーン", "60,000円", "岡山市・出張買取", "2023年9月29日"],
      ["REUGE オルゴール 72弁「月の光／美しく青きドナウ／アニバーサリーソング」", "47,000円", "岡山市・宅配買取", "2025年9月18日"],
      ["鶴田一郎「永遠の愛」", "45,000円", "岡山市・宅配買取", "2025年11月4日"],
      ["藤城清治「水芭蕉の夢」", "40,000円", "岡山市・宅配買取", "2024年12月28日"],
      ["笹倉鉄平「スタースノー」シルクスクリーン", "40,000円", "岡山市・出張買取", "2023年9月29日"],
      ["隠崎隆一「備前徳利」", "35,000円", "岡山市・宅配買取", "2025年6月24日"],
      ["古伊万里 染付八角皿", "30,000円", "岡山市・出張買取", "2024年12月29日"],
      ["三浦竹軒「着彩草花紋 茶銚」", "25,000円", "岡山市・宅配買取", "2024年12月29日"],
    ],
    note: "※ 玩具（ソフビ人形）1件は除いています。中央値と件数は当サイトの集計です。買取価格は当日の価格で、同じ作家・品目でも状態や付属品、買取方法によって変わります。",
    source: "緑和堂 岡山県の骨董品・美術品買取",
    sourceUrl: "https://www.ryokuwado.com/area/okayama/",
  },
};

// エリア固有のFAQ（任意）
const areaExtraFaqs: Record<string, { q: string; a: string }[]> = {
  shizuoka: [
    { q: "静岡で絵画などの美術品を売るには、どの方法がありますか？", a: "美術品を専門に扱う業者の出張買取か宅配買取と、静岡市内の総合買取店への持ち込みがあります。緑和堂は公式サイトに「静岡県全域にて出張買取・宅配買取承ります」と記載し、浜松市・磐田市・静岡市などでの絵画の買取実績を公開しています（2026年12月16日確認）。作家名や鑑定書が分かる絵画は、写真で複数の業者に査定を依頼してから、訪問を受けるかどうかを決めてください。" },
  ],
  niigata: [
    { q: "新潟で絵画などの美術品を売るには、どの方法がありますか？", a: "美術品を専門に扱う業者の宅配買取か出張買取と、新潟市内の総合買取店への持ち込みがあります。緑和堂は公式サイトに「新潟県全域にて出張買取・宅配買取承ります」と記載しており、公開している新潟市の買取実績10件のうち9件が宅配買取です（2026年12月16日確認）。掛軸や版画、小さな工芸品のように送れる品は宅配、大きな額や家具のように梱包が難しい品は出張が向いています。" },
    { q: "新潟市での美術品の買取額はどのくらいですか？", a: "緑和堂が公開している新潟市の買取実績10件は6,000円〜15万円で、中央値は3万1,000円です（2026年12月16日・当サイト集計）。最も高いのは河鍋暁斎の烏図の15万円、次が鈴木英人の「果てしなき君との旅」の12万円でした。1社の過去の実績のため、新潟県全体の相場を示すものではありません。" },
  ],
  matsuyama: [
    { q: "愛媛で絵画などの美術品を売るには、どの方法がありますか？", a: "業者の出張買取・宅配買取と、松山市内の店舗への持ち込みがあります。愛媛県のページを設けている古美術永澤は、国内の出張料と宅配の送料を無料と案内しています（2026年11月5日確認）。作家名やサイン、鑑定書の有無を先に伝えると、取り扱いの可否を確認しやすくなります。" },
  ],
};

const sellingTips: Record<string, { title: string; text: string }[]> = {
  osaka: [
    { title: "出張買取の対応エリアを確認する", text: "ウリエルは、出張買取の対応エリアに大阪府を掲載しています。一部対応できない市町村があるため、事前にご確認ください（ウリエル公式サイト・2026年10月26日確認）。" },
    { title: "四天王寺の骨董市を確認する", text: "四天王寺では毎月21日・22日に縁日が催され、境内に露店が並びます（四天王寺公式サイト）。市場の相場を把握する機会として活用できます。" },
  ],
  fukuoka: [
    { title: "出張買取の対応エリアを確認する", text: "ウリエルは、出張買取の対応エリアに福岡県を掲載しています。一部対応できない市町村があるため、事前にご確認ください（ウリエル公式サイト・2026年10月26日確認）。" },
  ],
};

// 地域別 骨董市・催事情報
const localMarkets: Record<string, { name: string; place: string; schedule: string; note: string }[]> = {
  tokyo: [
    { name: "大江戸骨董市", place: "東京国際フォーラム 地上広場", schedule: "月2回", note: "公式は「日本最大規模のアウトドア骨董市」と紹介。毎回250店以上が参加" },
    { name: "平和島全国古民具骨董まつり", place: "東京流通センター", schedule: "年4回(2026年度は5・9・12月、2027年3月)", note: "公式は「国内で最も古い室内骨董イベント」と紹介。毎回100店舗以上が出店" },
    { name: "新井薬師骨董市", place: "新井薬師(梅照院)境内(中野区新井)", schedule: "毎月第1日曜(月により変更あり)", note: "新井薬師の境内で開かれる骨董市。雨天中止(新井薬師公式サイト)" },
    { name: "東京美術倶楽部 美術品オークション", place: "東京美術倶楽部", schedule: "交換会はほぼ毎日・大会は年に数回", note: "約500名の美術商の団体が開く業者向けの競り(交換会)。古物商の許可を持つ業者のみ参加でき、一般の方は入場できません(公式サイト)" },
  ],
  osaka: [
    { name: "四天王寺骨董市", place: "四天王寺", schedule: "毎月21・22日", note: "毎月21日(お大師さん)・22日(お太子さん)の縁日。21日の大師会には境内に露店が並ぶ" },
    { name: "大阪美術倶楽部", place: "大阪美術倶楽部", schedule: "入札会・交換会(業者向け)", note: "大阪美術商協同組合(組合員408名・2025年3月現在)が美術品の入札会・交換会を開く会場" },
  ],
  nagoya: [
    { name: "大須骨董市", place: "大須観音", schedule: "毎月18・28日", note: "名古屋市の観光サイトでは「毎月18日28日の縁日には骨董市開催」と紹介。開催時間は早朝5時から夕方4時頃まで(大須商店街)" },
    { name: "覚王山日泰寺の縁日", place: "覚王山日泰寺 参道・駐車場", schedule: "毎月21日", note: "日泰寺公式によると、弘法大師の月命日として毎月21日が縁日となり、参道や駐車場に店が並ぶ" },
  ],
  kyoto: [
    { name: "弘法市", place: "東寺(教王護国寺)", schedule: "毎月21日", note: "東寺公式によると、毎月21日に境内が1000店近くの露店で賑わう" },
    { name: "天神市", place: "北野天満宮", schedule: "毎月25日", note: "北野天満宮公式によると、毎月25日に境内一円で開催。1月の初天神・12月の終い天神には約千軒の露店が並ぶ" },
  ],
  yokohama: [
    { name: "横浜骨董ワールド", place: "横浜産貿ホール マリネリア(山下公園前)", schedule: "年2回(6月・10月)", note: "和洋の骨董・アンティークを扱う屋内イベント。次回は2027年6月19・20日(主催者公式)" },
  ],
  utsunomiya: [
    { name: "益子陶器市", place: "栃木県益子町 城内坂周辺", schedule: "春(GW)・秋(11月3日前後)", note: "1966年に始まった陶器市。販売店約50店舗のほか約800以上のテントが並び、春秋あわせて約60万人の人出(益子町観光協会)" },
  ],
  mito: [
    { name: "笠間の陶炎祭(ひまつり)", place: "茨城県笠間市 笠間芸術の森公園 イベント広場", schedule: "毎年GW(4月末〜5月初旬)", note: "笠間焼協同組合が主催。200軒以上の陶芸家・窯元・地元販売店が出店(公式サイト)" },
  ],
  otsu: [
    { name: "信楽陶器まつり", place: "滋賀県甲賀市信楽町(町内の協賛店舗)", schedule: "毎年10月(2026年は10月10〜18日)", note: "信楽焼の産地で開かれる陶器市(陶都・信楽まつり実行委員会)" },
  ],
  okayama: [
    { name: "備前焼まつり", place: "岡山県備前市伊部 周辺", schedule: "毎年10月第3土・日", note: "備前焼陶友会会員の店舗と特設会場で開催。2日間で約10万人が訪れる(岡山県観光連盟)" },
  ],
  naha: [
    { name: "壺屋やちむん通り", place: "沖縄県那覇市壺屋", schedule: "常設(通年)", note: "窯元・工房・販売店が並ぶ約400mの石畳の通り。秋に「壺屋やちむん通り祭り」を開催(やちむん通り会)" },
  ],
  saitama: [
    { name: "浦和宿ふるさと市", place: "調公園(さいたま市浦和区岸町)", schedule: "毎月第4土曜(7月・12月は変更の場合あり)", note: "浦和宿ふるさと市実行委員会が主催する骨董市。入場無料(主催者公式)" },
    { name: "北越谷 香取神社骨董市", place: "香取神社境内(埼玉県越谷市大沢)", schedule: "毎月第2土曜", note: "香取神社の境内で開かれる骨董市。雨天時は店舗数が少なくなる(香取神社公式)" },
  ],
  chiba: [
    { name: "中山法華経寺 骨董市", place: "大本山 中山法華経寺(千葉県市川市中山)", schedule: "年2回(春の千部会・秋の御会式)", note: "千部会・御会式の期間に祖師堂前で開かれる骨董市。2026年秋は11月15〜18日(ちば観光ナビ)" },
  ],
  maebashi: [
    { name: "骨董お宝市", place: "上野総社神社 境内(群馬県前橋市元総社町)", schedule: "毎月第1日曜(3月・11月は変更あり)", note: "骨董商やアマチュアが掘り出し物を持ち寄る神社の骨董市。雨天時の扱いは神社と観光協会で案内が異なるため、事前にご確認ください" },
  ],
  shizuoka: [
    { name: "静岡護国神社蚤の市", place: "靜岡縣護國神社 参道(静岡市葵区)", schedule: "毎月最終土・日", note: "参道に約100件の店が並ぶ、古美術・骨董・古民具・古布などの骨董屋による蚤の市(主催者公式)" },
  ],
  hamamatsu: [
    { name: "浜松骨董まつり", place: "グランドホテル浜松(静岡県浜松市)", schedule: "1月1〜3日(2024年の開催実績)", note: "ホテルの正月催事として開かれる骨董の展示即売会。2025年以降の開催は公式情報で確認できていません" },
  ],
  kanazawa: [
    { name: "石川護國神社 蚤の市", place: "石川護國神社 境内(金沢市石引)", schedule: "毎月第2日曜(8時〜14時)", note: "神社境内で開かれる蚤の市。美術品・工芸品・家庭用品などが出品される(石川護國神社公式)" },
  ],
  niigata: [
    { name: "新潟骨董即売会", place: "新潟市産業振興センター(新潟市中央区)", schedule: "年2回(春は3日間・秋は2日間)", note: "県内骨董業者を中心に県内外の和洋骨董ディーラーが出店。無料鑑定・買取相談会も併催(主催者公式)" },
    { name: "十輪寺えんま堂の骨董市", place: "越後村上 町屋通り(村上市)", schedule: "3〜10月の毎月第4日曜", note: "越後村上 町屋通り(大町通り)で開かれる定期骨董市(村上市観光協会)" },
  ],
  nagano: [
    { name: "まつもと古市", place: "松本城大手門枡形跡広場ほか(松本市)", schedule: "おおむね毎月1回(土日)", note: "古道具など古いものを扱う市。入場無料・小雨決行(主催者公式)" },
  ],
  nara: [
    { name: "奈良 蚤の市", place: "奈良県コンベンションセンター 天平広場(奈良市)", schedule: "年複数回", note: "奈良 蔦屋書店が主催。ヨーロッパ・アメリカ・日本などの食器やインテリア雑貨を扱う約60店が集まる(主催者発表)" },
    { name: "奈良登大路陶器市", place: "春日大社参道(奈良市)", schedule: "毎年秋(2026年は11月21〜23日)", note: "入場無料・雨天決行(公式サイト)" },
  ],
  wakayama: [
    { name: "てとこと市", place: "本町公園(和歌山市)", schedule: "毎月第2日曜", note: "手しごと・手づくりの品や、アンティークなどの「古き良きもの」が集まるマルシェ(公式サイト)" },
  ],
  matsuyama: [
    { name: "道後宝厳寺 砥部焼テント市", place: "宝厳寺第2駐車場(松山市道後湯月町)", schedule: "10月(2024年・2025年の開催実績)", note: "砥部焼の窯元が出店して器を販売し、絵付け体験も行われる(松山市発表)。2024年までの名称は「砥部焼まつりin道後」" },
  ],
  takamatsu: [
    { name: "骨董アートコレクション 高松", place: "サンメッセ香川(高松市林町)", schedule: "年複数回(2026年冬は12月19〜21日)", note: "全国から集めた骨董品・美術工芸品・刀剣・掛け軸などを展示販売(公式サイト)" },
    { name: "四国レトロ商店街蚤の市", place: "サンメッセ香川(高松市林町)", schedule: "年複数回(2026年は12月26・27日)", note: "昭和雑貨・古道具・古着などの古物雑貨専門店による即売会(主催者公式)" },
  ],
  kitakyushu: [
    { name: "門司港蚤の市", place: "ハーバーデッキ・プレミアホテル門司港横(北九州市門司区)", schedule: "定期開催(次回は2026年11月28日)", note: "古物・骨董を扱う蚤の市。入場無料・雨天決行(荒天中止)(公式サイト)" },
  ],
  kumamoto: [
    { name: "おしろ蚤の市", place: "熊本県護国神社 境内(熊本城二の丸広場隣接)", schedule: "不定期(次回vol.8は中止と告知)", note: "骨董・古道具・古着・雑貨など県内外の店約80店が出店する蚤の市(主催者公式SNS)" },
    { name: "古町蚤の市", place: "カリーノMSビル(熊本市中央区)", schedule: "定期開催(屋内)", note: "古道具・アンティーク・古着・雑貨などが並ぶ古町地区の屋内蚤の市(公式サイト)" },
  ],
};

// 地域別 国・県の指定工芸品
const localPopularItems: Record<string, { item: string; reason: string }[]> = {
  tokyo: [
    { item: "江戸指物", reason: "国の伝統的工芸品(1997年指定)" },
    { item: "東京銀器", reason: "国の伝統的工芸品(1979年指定)" },
    { item: "江戸切子", reason: "国の伝統的工芸品(2002年指定)" },
    { item: "江戸木版画", reason: "国の伝統的工芸品(2007年指定)" },
  ],
  osaka: [
    { item: "大阪欄間", reason: "国の伝統的工芸品(1975年指定)" },
    { item: "大阪唐木指物", reason: "国の伝統的工芸品(1977年指定)" },
    { item: "大阪浪華錫器", reason: "国の伝統的工芸品(1983年指定)" },
  ],
  nagoya: [
    { item: "常滑焼", reason: "国の伝統的工芸品(1976年指定)" },
    { item: "赤津焼", reason: "国の伝統的工芸品(1977年指定)" },
    { item: "瀬戸染付焼", reason: "国の伝統的工芸品(1997年指定)" },
    { item: "尾張七宝", reason: "国の伝統的工芸品(1995年指定)" },
  ],
  kyoto: [
    { item: "京焼・清水焼", reason: "国の伝統的工芸品(1977年指定)" },
    { item: "京漆器・京指物", reason: "国の伝統的工芸品(1976年指定)" },
    { item: "京人形", reason: "国の伝統的工芸品(1986年指定)" },
    { item: "京表具", reason: "国の伝統的工芸品(1997年指定)" },
  ],
  yokohama: [
    { item: "鎌倉彫", reason: "国の伝統的工芸品(1979年指定)" },
    { item: "小田原漆器・箱根寄木細工", reason: "国の伝統的工芸品(1984年指定)" },
  ],
  fukuoka: [
    { item: "博多人形", reason: "国の伝統的工芸品(1976年指定)" },
    { item: "小石原焼", reason: "国の伝統的工芸品(1975年指定)" },
    { item: "上野焼", reason: "国の伝統的工芸品(1983年指定)" },
  ],
  kobe: [
    { item: "丹波立杭焼", reason: "国の伝統的工芸品(1978年指定)" },
    { item: "出石焼", reason: "国の伝統的工芸品(1980年指定)" },
  ],
  sapporo: [
    { item: "二風谷イタ(木彫りの盆)", reason: "国の伝統的工芸品(2013年指定)" },
    { item: "二風谷アットゥㇱ(樹皮の織物)", reason: "国の伝統的工芸品(2013年指定)" },
  ],
  sendai: [
    { item: "宮城伝統こけし", reason: "国の伝統的工芸品(1981年指定)" },
    { item: "仙台箪笥", reason: "国の伝統的工芸品(2015年指定)" },
  ],
  hiroshima: [
    { item: "宮島細工", reason: "国の伝統的工芸品(1982年指定)" },
    { item: "熊野筆", reason: "国の伝統的工芸品(1975年指定)" },
  ],
  saitama: [
    { item: "岩槻人形", reason: "国の伝統的工芸品(2007年指定)" },
    { item: "春日部桐箪笥", reason: "国の伝統的工芸品(1979年指定)" },
  ],
  chiba: [
    { item: "房州うちわ", reason: "国の伝統的工芸品(2003年指定)" },
    { item: "千葉工匠具", reason: "国の伝統的工芸品(2017年指定)" },
  ],
  utsunomiya: [
    { item: "益子焼", reason: "国の伝統的工芸品(1979年指定)" },
    { item: "結城紬", reason: "国の伝統的工芸品(1977年指定)" },
  ],
  maebashi: [
    { item: "高崎だるま", reason: "群馬県ふるさと伝統工芸品(1993年度指定)" },
    { item: "前橋びな", reason: "群馬県ふるさと伝統工芸品(2001年度指定)" },
    { item: "桐生織", reason: "国の伝統的工芸品(1977年指定)" },
  ],
  mito: [
    { item: "笠間焼", reason: "国の伝統的工芸品(1992年指定)" },
    { item: "結城紬", reason: "国の伝統的工芸品(1977年指定)" },
  ],
  shizuoka: [
    { item: "駿河竹千筋細工", reason: "国の伝統的工芸品(1976年指定)・静岡県の郷土工芸品" },
    { item: "駿河雛具・駿河雛人形", reason: "国の伝統的工芸品(1994年指定)" },
    { item: "駿河漆器・駿河蒔絵", reason: "静岡県の郷土工芸品(1980年指定)" },
    { item: "賤機焼(しずはたやき)", reason: "静岡県の郷土工芸品(1980年指定)" },
  ],
  hamamatsu: [
    { item: "ざざんざ織", reason: "静岡県の郷土工芸品(1980年指定)" },
    { item: "浜松注染そめ", reason: "静岡県の郷土工芸品(2001年指定)" },
  ],
  kanazawa: [
    { item: "九谷焼", reason: "国の伝統的工芸品(1975年指定)" },
    { item: "輪島塗・山中漆器", reason: "国の伝統的工芸品(1975年指定)" },
    { item: "金沢漆器", reason: "国の伝統的工芸品(1980年指定)" },
  ],
  niigata: [
    { item: "村上木彫堆朱", reason: "国の伝統的工芸品(1976年指定)・新潟県無形文化財" },
    { item: "燕鎚起銅器", reason: "燕市の金工品・国の伝統的工芸品(1981年指定)" },
  ],
  nagano: [
    { item: "木曽漆器", reason: "国の伝統的工芸品(1975年指定)" },
    { item: "松本家具", reason: "国の伝統的工芸品(1976年指定)" },
    { item: "信州紬", reason: "国の伝統的工芸品(1975年指定)" },
  ],
  nara: [
    { item: "高山茶筌", reason: "国の伝統的工芸品(1975年指定)" },
    { item: "奈良筆", reason: "国の伝統的工芸品(1977年指定)" },
    { item: "奈良墨", reason: "国の伝統的工芸品(2018年指定)" },
  ],
  wakayama: [
    { item: "紀州漆器", reason: "国の伝統的工芸品(1978年指定)" },
    { item: "紀州箪笥", reason: "国の伝統的工芸品(1987年指定)" },
  ],
  otsu: [
    { item: "信楽焼", reason: "国の伝統的工芸品(1975年指定)" },
    { item: "近江上布", reason: "国の伝統的工芸品(1977年指定)" },
  ],
  okayama: [
    { item: "備前焼", reason: "国の伝統的工芸品(1982年指定)" },
    { item: "勝山竹細工", reason: "国の伝統的工芸品(1979年指定)" },
  ],
  matsuyama: [
    { item: "砥部焼", reason: "国の伝統的工芸品(1976年指定)" },
  ],
  takamatsu: [
    { item: "香川漆器(讃岐漆器)", reason: "国の伝統的工芸品(1976年指定)" },
  ],
  kitakyushu: [
    { item: "小倉織", reason: "福岡県知事指定特産工芸品・民芸品" },
    { item: "小石原焼", reason: "国の伝統的工芸品(1975年指定)" },
    { item: "上野焼", reason: "国の伝統的工芸品(1983年指定)" },
  ],
  kumamoto: [
    { item: "肥後象がん", reason: "国の伝統的工芸品(2003年指定)" },
    { item: "小代焼・天草陶磁器", reason: "国の伝統的工芸品(2003年指定)" },
  ],
  kagoshima: [
    { item: "薩摩焼", reason: "国の伝統的工芸品(2002年指定)" },
    { item: "薩摩切子", reason: "鹿児島県指定の伝統的工芸品(1989年指定)" },
  ],
  naha: [
    { item: "壺屋焼(やちむん)", reason: "国の伝統的工芸品(1976年指定)" },
    { item: "琉球漆器", reason: "国の伝統的工芸品(1986年指定)" },
    { item: "琉球びんがた(紅型)", reason: "国の伝統的工芸品(1984年指定)" },
  ],
};

// 特徴・品目を国・県の指定工芸品に差し替えた日（個別の dateModified が無いエリア用）
const CRAFTS_UPDATED_1216 = new Set(["utsunomiya", "otsu", "saitama", "kanazawa", "wakayama", "matsuyama", "takamatsu", "kumamoto", "kagoshima", "naha"]);

// 地方区分（同じ地方のエリアページへの導線用）
const AREA_REGIONS: { name: string; slugs: string[] }[] = [
  { name: "北海道・東北", slugs: ["sapporo", "sendai"] },
  { name: "関東", slugs: ["tokyo", "yokohama", "saitama", "chiba", "utsunomiya", "maebashi", "mito"] },
  { name: "中部", slugs: ["nagoya", "shizuoka", "hamamatsu", "kanazawa", "niigata", "nagano"] },
  { name: "近畿", slugs: ["osaka", "kyoto", "kobe", "nara", "wakayama", "otsu"] },
  { name: "中国・四国", slugs: ["hiroshima", "okayama", "matsuyama", "takamatsu"] },
  { name: "九州・沖縄", slugs: ["fukuoka", "kitakyushu", "kumamoto", "kagoshima", "naha"] },
];

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = areas.find((a) => a.slug === slug);
  if (!area) return <div>エリアが見つかりません</div>;

  const coverage = areaCoverage[slug];
  const bestIds = coverage ? coverage.recommended : [area.bestCompany];
  const bestCompanies = bestIds
    .map((id) => companies.find((c) => c.id === id))
    .filter((c): c is (typeof companies)[number] => Boolean(c));
  const bestNames = bestCompanies.map((c) => c.name).join("・");
  const listedCompanies = coverage ? companies.filter((c) => c.id in coverage.listed) : companies;
  const tips = sellingTips[slug] || [];
  const markets = localMarkets[slug] || [];
  const popularItems = localPopularItems[slug] || [];
  const region = AREA_REGIONS.find((r) => r.slugs.includes(slug));
  const nearbyAreas = (region?.slugs ?? [])
    .filter((s) => s !== slug)
    .map((s) => areas.find((a) => a.slug === s))
    .filter((a): a is (typeof areas)[number] => Boolean(a));

  const SITE_URL = "https://kottokaitori-biyori.com";
  const pageUrl = `${SITE_URL}/area/${slug}/`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "ホーム", "item": SITE_URL },
      { "@type": "ListItem", "position": 2, "name": "エリア一覧", "item": `${SITE_URL}/` },
      { "@type": "ListItem", "position": 3, "name": area.fullName, "item": pageUrl },
    ],
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": `${area.fullName}の骨董品買取おすすめ業者`,
    "description": `${area.fullName}で骨董品を売却する際の業者選びについて、${area.fullName}対応の買取業者を比較しています。`,
    "datePublished": "2026-05-23T00:00:00+09:00",
    "dateModified": `${areaMetaOverride[slug]?.dateModified ?? (CRAFTS_UPDATED_1216.has(slug) ? "2026-12-16" : "2026-12-17")}T00:00:00+09:00`,
    "author": { "@type": "Organization", "name": "骨董品買取びより", "url": `${SITE_URL}/about/` },
    "publisher": { "@type": "Organization", "name": "骨董品買取びより", "url": SITE_URL },
    "mainEntityOfPage": { "@type": "WebPage", "@id": pageUrl },
  };
  const localBusinessSchema = bestCompanies.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${area.fullName}の骨董品買取サービス（${bestNames}）`,
    "provider": bestCompanies.length === 1
      ? { "@type": "Organization", "name": bestCompanies[0].name }
      : bestCompanies.map((c) => ({ "@type": "Organization", "name": c.name })),
    "areaServed": { "@type": "AdministrativeArea", "name": area.fullName },
    "serviceType": "骨董品買取",
  } : null;

  // 買取方法の比較(共通)
  const methodRows = [
    { m: "出張買取", merit: "自宅で完結し、大型品や大量の品にも対応", who: "量が多い方・大型品や割れ物がある方" },
    { m: "宅配買取", merit: "梱包して送付するのみで、全国から利用可能", who: "近隣に業者がない方・小型品の方" },
    { m: "店頭買取", merit: "持ち込んだその場で現金化できる", who: "小型品を早期に現金化したい方" },
  ];
  // エリアFAQ(地域名から生成)
  const areaFaqs = [
    { q: `${area.fullName}で骨董品を売るならどこがおすすめ？`, a: `${area.fullName}に対応する買取業者の複数に査定を依頼し、最も高い金額を提示した業者に売却するのが基本です。${bestCompanies.length > 0 ? `当サイトでは、${bestNames}を含む業者の対応エリア・買取方法を掲載しています。` : ""}出張・宅配・店頭から、ご都合に合う方法をお選びください。` },
    { q: `${area.fullName}は出張買取に対応していますか？`, a: `出張買取の対応エリアは業者ごとに異なります。このページの業者一覧の「対応エリア」欄と各社の公式サイトで、${area.fullName}が対象かどうかと出張費の有無をご確認ください。` },
    { q: `${area.fullName}で査定だけ受けることはできますか？`, a: `査定だけの依頼を受け付けるかどうか、査定料やキャンセル料がかかるかどうかは、業者ごとに異なります。申し込みの前に、各社の公式サイトでご確認ください。` },
    ...(areaShops[slug] ? [{ q: `${slug === "tokyo" ? "東京都内" : `${area.name}市内`}で骨董品を持ち込める店はどこですか？`, a: `当サイトが各社の公式サイトで確認した範囲（${areaShops[slug].checkedOn}）では、${areaShops[slug].rows.map((r) => `${r.shop}（${r.address.replace(new RegExp(`^${area.name}市`), "")}）`).join("、")}の${areaShops[slug].rows.length}か所です。${areaShops[slug].faqNote ?? ""}営業時間や予約の要否は店舗ごとに異なるため、来店前に各社の公式サイトでご確認ください。` }] : []),
    ...(areaExtraFaqs[slug] ?? []),
  ];
  const shops = areaShops[slug];
  const records = areaRecords[slug];
  const areaFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": areaFaqs.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })),
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF7F2]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {localBusinessSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(areaFaqSchema) }} />
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#3B2416] text-white">
          <div className="max-w-6xl mx-auto px-4 py-10 md:py-14">
            <h1 className="font-serif-jp text-2xl md:text-4xl font-bold mb-6 leading-tight">
              {areaMetaOverride[slug]?.h1 ?? `${area.fullName}の骨董品買取`}
            </h1>
            <p className="text-lg md:text-xl text-amber-100 max-w-3xl leading-relaxed">
              {area.fullName}に対応する買取業者を比較しています。骨董品・美術品（絵画・掛軸・茶道具・陶磁器・刀剣など）の売却にご活用ください。
            </p>
          </div>
        </section>

        {/* 要点（AEO） */}
        <section className="pt-10 md:pt-14">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white border-2 border-[#D4A574] rounded p-6">
              <p className="font-bold text-[#8B4513] mb-2">{area.fullName}で骨董品を高く売るための基本の手順は、次のとおりです。</p>
              <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base mb-3">
                ①<strong>複数の業者の無料査定を比較</strong>し、最も高い金額を提示した業者に売却する（1社だけで決めない）、
                ②<Link href="/guide/sakka-souba/" className="text-[#8B4513] underline">作家</Link>・品目を特定して
                <Link href="/guide/souba-database/" className="text-[#8B4513] underline">実際の落札相場</Link>を把握する、
                ③出張・宅配・店頭から都合に合う方法を選ぶ、の3つの手順が基本です。
                {area.fullName}では、{bestCompanies.length > 0 ? `${bestNames}などの` : ""}出張・宅配に対応した業者を利用すれば、来店せずに査定を受けられます。
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/guide/souba-database/" className="text-xs font-bold bg-[#8B4513] text-white rounded-lg px-3 py-2 hover:bg-[#6B3410] transition">落札相場データベース</Link>
                <Link href="/guide/satei-hiyou/" className="text-xs font-bold bg-white border border-[#D4A574] text-[#8B4513] rounded-lg px-3 py-2 hover:bg-[#F5ECD7] transition">査定費用の目安</Link>
              </div>
            </div>
          </div>
        </section>

        {shops && (
          <section className="pt-10 md:pt-14">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="font-serif-jp text-xl md:text-2xl font-bold text-[#2C1810] mb-3">{area.fullName}で骨董品を持ち込める店舗（{shops.rows.length}か所・{shops.checkedOn}確認）</h2>
              <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base mb-4">{shops.lead}</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse bg-white">
                  <thead>
                    <tr className="bg-[#F5ECD7] text-[#2C1810]">
                      <th className="text-left font-bold p-3 border border-[#E0D5C8]">店舗</th>
                      <th className="text-left font-bold p-3 border border-[#E0D5C8]">所在地・最寄り</th>
                      <th className="text-left font-bold p-3 border border-[#E0D5C8]">営業時間</th>
                      <th className="text-left font-bold p-3 border border-[#E0D5C8]">出典</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shops.rows.map((r) => (
                      <tr key={r.shop} className="text-[#5C4A3A] align-top">
                        <td className="p-3 border border-[#E0D5C8] font-bold text-[#2C1810]">{r.review ? <Link href={r.review} className="text-[#8B4513] hover:underline">{r.shop}</Link> : r.shop}</td>
                        <td className="p-3 border border-[#E0D5C8]">{r.address}<br /><span className="text-xs text-[#8B7D72]">{r.access}</span></td>
                        <td className="p-3 border border-[#E0D5C8]">{r.hours}</td>
                        <td className="p-3 border border-[#E0D5C8]"><a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[#8B4513] underline text-xs">{r.source}</a></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#8B7D72] mt-3 leading-relaxed">{shops.note}</p>
              {shops.more && <p className="text-sm text-[#5C4A3A] mt-3 leading-relaxed">{shops.more.text}<Link href={shops.more.href} className="text-[#8B4513] underline">{shops.more.label}</Link>{shops.more.after}</p>}
            </div>
          </section>
        )}

        {records && (
          <section className="pt-10 md:pt-14">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="font-serif-jp text-xl md:text-2xl font-bold text-[#2C1810] mb-3">{records.h}</h2>
              <p className="text-[#5C4A3A] leading-relaxed text-sm md:text-base mb-4">{records.lead}</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse bg-white">
                  <caption className="text-xs text-[#8B7D72] text-left mb-2">{records.caption}</caption>
                  <thead>
                    <tr className="bg-[#F5ECD7] text-[#2C1810]">
                      {["品物", "買取価格", "地域・方法", "買取日"].map((h) => (
                        <th key={h} className="text-left font-bold p-3 border border-[#E0D5C8]">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {records.rows.map((row) => (
                      <tr key={row[0]} className="text-[#5C4A3A] align-top">
                        {row.map((cell, ci) => (
                          <td key={ci} className={`p-3 border border-[#E0D5C8] ${ci === 0 ? "font-bold text-[#2C1810]" : ci === 1 ? "whitespace-nowrap" : ""}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#8B7D72] mt-3 leading-relaxed">
                {records.note}出典：<a href={records.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[#8B4513] underline">{records.source}</a>
              </p>
            </div>
          </section>
        )}

        {/* Intro */}
        <section className="py-10 md:py-14">
          <div className="max-w-4xl mx-auto px-4">
            <p className="text-[#5C4A3A] leading-relaxed">
              {area.fullName}で骨董品・古美術品の売却を検討している方に向けた情報です。掛軸・茶道具・陶磁器・絵画・刀剣など、
              ご自宅に保管されている品物の価値は、依頼する業者によって査定額が大きく変わります。
              本ページでは、{area.fullName}に対応するおすすめの買取業者の比較、国や県が指定している地域の工芸品、
              出張・宅配・店頭それぞれの買取方法、よくある質問をご説明します。
              複数の業者の無料査定を比較し、適正な価格で売却することをおすすめします。
            </p>
          </div>
        </section>

        {/* Area Features */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">
                {area.fullName}の骨董品買取の特徴
              </h2>
            </div>
            <div className="space-y-4">
              {area.features.map((feature, idx) => (
                <div key={idx} className="flex gap-4 items-start bg-white rounded border border-[#E0D5C8] p-5">
                  <span className="text-[#C9A96E] mt-0.5 shrink-0 text-lg">&#9670;</span>
                  <p className="text-[#2C1810] leading-relaxed">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3-Company Comparison */}
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">
                買取業者の対応エリアと買取方法（{listedCompanies.length}社）
              </h2>
              {coverage ? (
                <p className="text-[#5C4A3A] mt-3 text-sm">{coverage.pref}での買取への対応を、各社の公式サイトで確認できた業者を掲載しています（{coverage.checkedOn}確認）。地域や品物によって対応できない場合があるため、申し込みの前に各社の公式サイトでご確認ください。</p>
              ) : (
                <p className="text-[#5C4A3A] mt-3 text-sm">{area.fullName}が対象かどうかは、各社の「対応エリア」欄と公式サイトでご確認ください。</p>
              )}
            </div>
            <div className="space-y-6">
              {listedCompanies.map((company) => {
                const isBest = bestIds.includes(company.id);
                const coverageNote = coverage?.listed[company.id];
                return (
                  <article key={company.id} className={`bg-white rounded overflow-hidden border ${isBest ? "border-[#C9A96E] border-2" : "border-[#E0D5C8]"}`}>
                    <div className="p-6 md:p-8">
                      {isBest && (
                        <div className="bg-[#F5ECD7] text-[#8B4513] text-xs font-bold px-3 py-1.5 rounded-sm inline-block mb-3">
                          {area.fullName}でのおすすめ
                        </div>
                      )}

                      <div className="flex items-start gap-4 mb-4">
                        <div className={`bg-gradient-to-br ${company.rank === 1 ? "from-yellow-500 to-amber-600" : company.rank === 2 ? "from-gray-400 to-gray-500" : "from-amber-700 to-amber-800"} text-white w-12 h-12 rounded-sm flex items-center justify-center font-bold text-lg shrink-0`}>
                          {company.rank}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-[#C9A96E] font-medium mb-1">{company.type}</p>
                          <h3 className="font-serif-jp text-lg md:text-xl font-bold text-[#2C1810]">{company.name}</h3>
                          <p className="text-sm text-[#8B4513] font-medium mt-1">{company.tagline}</p>
                        </div>
                      </div>
                      <p className="text-sm text-[#5C4A3A] leading-relaxed mb-4">{company.description}</p>
                      <div className="grid md:grid-cols-2 gap-3 mb-4">
                        <div className="bg-[#FAF7F2] rounded p-3">
                          <p className="text-xs text-[#8B7D72] mb-1">対応エリア</p>
                          <p className="text-sm text-[#2C1810] font-medium">{company.areas}</p>
                          {coverageNote && (
                            <p className="text-xs text-[#5C4A3A] mt-2 leading-relaxed">{coverage?.pref}への対応：公式サイトの{coverageNote}（{coverage?.checkedOn}確認）</p>
                          )}
                        </div>
                        <div className="bg-[#FAF7F2] rounded p-3">
                          <p className="text-xs text-[#8B7D72] mb-1">買取方法</p>
                          <p className="text-sm text-[#2C1810] font-medium">{company.buyMethod.join("・")}</p>
                        </div>
                      </div>
                      <a href={company.officialUrl} target="_blank" rel="noopener noreferrer"
                        className="block bg-[#8B4513] hover:bg-[#6B3410] text-white text-center py-3 rounded font-bold transition">
                        {company.name}の公式サイトへ
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Selling Tips */}
        {tips.length > 0 && (
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">
                {area.fullName}で骨董品を売却する際のポイント
              </h2>
            </div>
            <div className="bg-white rounded p-6 md:p-10 border border-[#E0D5C8] space-y-8">
              {tips.map((tip, idx) => (
                <div key={idx} className="flex gap-5">
                  <div className="w-10 h-10 shrink-0 rounded-sm bg-[#8B4513] text-white flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <div className={`flex-1 ${idx < tips.length - 1 ? "pb-8 border-b border-[#E0D5C8]" : ""}`}>
                    <h3 className="font-bold text-[#2C1810] mb-2">{tip.title}</h3>
                    <p className="text-sm text-[#5C4A3A] leading-relaxed">{tip.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* 地域の骨董市・催事 */}
        {markets.length > 0 && (
          <section className="py-12 md:py-16 bg-white">
            <div className="max-w-4xl mx-auto px-4">
              <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
                <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">
                  {area.fullName}の骨董市・催事カレンダー
                </h2>
                <p className="text-[#5C4A3A] mt-3 text-sm">相場を把握する機会となる、主な骨董市・催事です</p>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {markets.map((m, idx) => (
                  <div key={idx} className="bg-[#FAF7F2] rounded border border-[#E0D5C8] p-5">
                    <h3 className="font-bold text-[#8B4513] mb-2 text-lg">{m.name}</h3>
                    <p className="text-xs text-[#8B7D72] mb-1">会場：{m.place}</p>
                    <p className="text-xs text-[#8B7D72] mb-3">開催：{m.schedule}</p>
                    <p className="text-sm text-[#5C4A3A] leading-relaxed">{m.note}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#8B7D72] text-center mt-6">
                ※ 開催日・場所は変更される場合があります。事前に主催者の公式情報をご確認ください。
              </p>
            </div>
          </section>
        )}

        {/* 地域人気品目 */}
        {popularItems.length > 0 && (
          <section className="py-12 md:py-16 bg-[#FAF7F2]">
            <div className="max-w-4xl mx-auto px-4">
              <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
                <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">
                  {/[都府]$/.test(area.fullName) ? `${area.fullName}の指定工芸品` : `${area.fullName}周辺の指定工芸品`}
                </h2>
                <p className="text-[#5C4A3A] mt-3 text-sm">国または県が工芸品として指定している、地域の主な品目です</p>
              </div>
              <div className="space-y-3">
                {popularItems.map((p, idx) => (
                  <div key={idx} className="bg-white rounded border border-[#E0D5C8] p-5 flex gap-4 items-start">
                    <span className="bg-[#8B4513] text-white w-8 h-8 rounded-sm flex items-center justify-center font-bold text-sm shrink-0">{idx + 1}</span>
                    <div className="flex-1">
                      <h3 className="font-bold text-[#2C1810] mb-1">{p.item}</h3>
                      <p className="text-xs text-[#5C4A3A] leading-relaxed">{p.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 買取方法の比較 */}
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">
                {area.name}での骨董品の売り方・買取方法
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse bg-white border border-[#E0D5C8]">
                <thead>
                  <tr className="bg-[#F5ECD7] text-[#2C1810]">
                    <th className="px-3 py-3 text-left border border-[#E0D5C8]">買取方法</th>
                    <th className="px-3 py-3 text-left border border-[#E0D5C8]">メリット</th>
                    <th className="px-3 py-3 text-left border border-[#E0D5C8]">適している方</th>
                  </tr>
                </thead>
                <tbody>
                  {methodRows.map((r, i) => (
                    <tr key={i} className="border-t border-[#E0D5C8]">
                      <td className="px-3 py-3 font-bold text-[#8B4513] border border-[#E0D5C8]">{r.m}</td>
                      <td className="px-3 py-3 text-[#5C4A3A] border border-[#E0D5C8]">{r.merit}</td>
                      <td className="px-3 py-3 text-[#5C4A3A] border border-[#E0D5C8]">{r.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
              <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">
                {area.fullName}の骨董品買取に関するよくある質問
              </h2>
            </div>
            <div className="space-y-4">
              {areaFaqs.map((f, i) => (
                <div key={i} className="bg-white rounded border border-[#E0D5C8] p-5">
                  <p className="font-bold text-[#2C1810] mb-2">Q. {f.q}</p>
                  <p className="text-sm text-[#5C4A3A] leading-relaxed">A. {f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 同じ地方のエリア */}
        {region && nearbyAreas.length > 0 && (
          <section className="py-12 md:py-16 bg-white">
            <div className="max-w-5xl mx-auto px-4">
              <div className="mb-8 pb-3 border-b border-[#2C1810]/70">
                <h2 className="font-serif-jp text-2xl md:text-3xl font-bold text-[#2C1810]">{region.name}の他のエリアの骨董品買取</h2>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {nearbyAreas.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/area/${a.slug}/`}
                    className="bg-[#FAF7F2] border border-[#E0D5C8] rounded py-3 px-5 text-sm text-[#8B4513] font-medium hover:bg-[#F5ECD7] hover:border-[#C9A96E] transition"
                  >
                    {a.name}の骨董品買取
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 bg-[#3B2416] text-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-serif-jp text-2xl md:text-3xl font-bold mb-4">
              {area.fullName}で骨董品の無料査定を依頼する
            </h2>
            <p className="text-amber-200 mb-8">
              {area.fullName}に対応する買取業者に、無料で査定を依頼できます。
            </p>
            <Link href="/#ranking" className="inline-block bg-[#C9A96E] hover:bg-[#B8975C] text-[#2C1810] font-bold px-10 py-4 rounded transition text-lg">
              おすすめの業者を確認する
            </Link>
          </div>
        </section>
        {slug === "tokyo" && (
          <section className="py-8 bg-[#FAF6F0]">
            <div className="max-w-4xl mx-auto px-4">
              <div className="bg-white rounded border border-[#E0D5C8] p-5 text-sm">
                <p className="text-[#5C4A3A]">
                  掛軸の買取先をお探しの方は、品目別に業者を比較した
                  <Link href="/kakejiku-kaitori-tokyo/" className="text-[#8B4513] font-bold hover:underline">掛軸買取 東京のおすすめ業者比較</Link>
                  もご覧ください。
                </p>
              </div>
            </div>
          </section>
        )}
        {(slug === "osaka" || slug === "yokohama") && (
          <section className="py-8 bg-[#FAF6F0]">
            <div className="max-w-4xl mx-auto px-4">
              <div className="bg-white rounded border border-[#E0D5C8] p-5 text-sm">
                <p className="text-[#5C4A3A]">
                  {slug === "osaka" ? "茶道具" : "絵画"}の買取先をお探しの方は、品目別に業者を比較した
                  {slug === "osaka" ? (
                    <Link href="/sadougu-kaitori-osaka/" className="text-[#8B4513] font-bold hover:underline">茶道具買取 大阪の業者比較</Link>
                  ) : (
                    <Link href="/kaiga-kaitori-kanagawa/" className="text-[#8B4513] font-bold hover:underline">絵画買取 神奈川の業者比較</Link>
                  )}
                  もご覧ください。
                </p>
              </div>
            </div>
          </section>
        )}
        {(slug === "nagoya" || slug === "osaka") && (
          <section className="pb-8 bg-[#FAF6F0]">
            <div className="max-w-4xl mx-auto px-4">
              <div className="bg-white rounded border border-[#E0D5C8] p-5 text-sm">
                {slug === "nagoya" ? (
                  <p className="text-[#5C4A3A]">
                    名古屋市に店舗がある美術商は、
                    <Link href="/review/komorebi/" className="text-[#8B4513] font-bold hover:underline">古美術こもれびの買取</Link>
                    （昭和区）、
                    <Link href="/review/kitaoka-gihodo/" className="text-[#8B4513] font-bold hover:underline">北岡技芳堂の口コミ・評判</Link>
                    （中区門前町）と
                    <Link href="/review/eiraku-bijutsu/" className="text-[#8B4513] font-bold hover:underline">永楽美術の口コミと買取</Link>
                    （中区大須）のページで、買取方法と費用を確認できます。
                  </p>
                ) : (
                  <p className="text-[#5C4A3A]">
                    大阪市に2店舗がある総合買取店については、
                    <Link href="/review/urucoco/" className="text-[#8B4513] font-bold hover:underline">うるココの口コミ・評判</Link>
                    のページをご覧ください。
                  </p>
                )}
              </div>
            </div>
          </section>
        )}
        {(slug === "okayama" || slug === "mito") && (
          <section className="pb-8 bg-[#FAF6F0]">
            <div className="max-w-4xl mx-auto px-4">
              <div className="bg-white rounded border border-[#E0D5C8] p-5 text-sm">
                {slug === "okayama" ? (
                  <p className="text-[#5C4A3A]">
                    倉敷市・岡山市・総社市に店舗がある
                    <Link href="/review/kuranobi/" className="text-[#8B4513] font-bold hover:underline">蔵の美の口コミと買取</Link>
                    のページでは、備前焼を中心とした買取事例の内訳と、買い取れなかった事例を確認できます。
                  </p>
                ) : (
                  <p className="text-[#5C4A3A]">
                    茨城県土浦市の古美術店については、
                    <Link href="/review/hanakiriko/" className="text-[#8B4513] font-bold hover:underline">花きりこの買取と店舗案内</Link>
                    のページで、所在地と委託販売・オークションの取り扱いを確認できます。
                  </p>
                )}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
