export type PriceRow = { item: string; shop: string; kind: string; date?: string; price: number; url: string };
export type PriceGroup = { name: string; rows: PriceRow[] };

export function yen(n: number) {
  if (n < 10000) return `${n.toLocaleString("ja-JP")}円`;
  const man = Math.floor(n / 10000);
  const rest = n % 10000;
  return rest ? `${man.toLocaleString("ja-JP")}万${rest.toLocaleString("ja-JP")}円` : `${man.toLocaleString("ja-JP")}万円`;
}

/** 分類ごとに、買取業者が公式サイトで公開している価格を高い順に並べる */
export default function PublishedPriceTable({ groups, caption }: { groups: PriceGroup[]; caption: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse min-w-[640px] bg-white">
        <caption className="text-left text-xs text-[#8B7D72] mb-2">{caption}</caption>
        <thead>
          <tr className="bg-[#F5ECD7] text-[#5C4A3A]">
            <th scope="col" className="text-left font-bold p-3 border border-[#E0D5C8]">分類</th>
            <th scope="col" className="text-left font-bold p-3 border border-[#E0D5C8]">品物</th>
            <th scope="col" className="text-left font-bold p-3 border border-[#E0D5C8] whitespace-nowrap">公開価格</th>
            <th scope="col" className="text-left font-bold p-3 border border-[#E0D5C8]">業者・表記（買取日）</th>
          </tr>
        </thead>
        <tbody>
          {groups.flatMap((g) =>
            [...g.rows].sort((a, b) => b.price - a.price).map((r, i) => (
              <tr key={`${g.name}-${i}`} className="align-top">
                <td className="p-3 border border-[#E0D5C8] text-[#8B4513] whitespace-nowrap">{g.name}</td>
                <td className="p-3 border border-[#E0D5C8] text-[#2C1810]">{r.item}</td>
                <td className="p-3 border border-[#E0D5C8] text-[#8B4513] font-bold whitespace-nowrap">{yen(r.price)}</td>
                <td className="p-3 border border-[#E0D5C8] text-[#5C4A3A]">
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline hover:no-underline">{r.shop}</a>
                  ・{r.kind}{r.date ? `（${r.date}）` : ""}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
