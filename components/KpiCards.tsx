import type { summarize } from "@/lib/analytics";
import { formatPrice, formatRating } from "@/lib/format";

type Props = {
  summary: ReturnType<typeof summarize>;
  totalCount: number;
  basePrice: number;
};

export function KpiCards({ summary, totalCount, basePrice }: Props) {
  const highRatedShare = Math.round(
    (summary.highRatedCount / summary.count) * 100,
  );
  const cards = [
    {
      label: "가성비 도서",
      value: `${summary.valueCount}권`,
      note: `4점 이상, ${formatPrice(basePrice)} 미만`,
    },
    {
      label: "총 도서 수",
      value: `${summary.count}권`,
      note: `전체 ${totalCount}권 중`,
    },
    {
      label: "평균 가격",
      value: formatPrice(summary.averagePrice),
      note: `중앙값 ${formatPrice(summary.medianPrice)}`,
    },
    {
      label: "평균 평점",
      value: formatRating(summary.averageRating),
      note: "5점 만점",
    },
    {
      label: "고평점 비율",
      value: `${highRatedShare}%`,
      note: `4점 이상 ${summary.highRatedCount}권`,
    },
  ];

  return (
    <dl className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl border border-line bg-surface p-5 first:col-span-2 md:first:col-span-1"
        >
          <dt className="text-sm text-muted">{card.label}</dt>
          <dd className="mt-1 text-3xl font-semibold">{card.value}</dd>
          <dd className="mt-1 text-xs text-muted">{card.note}</dd>
        </div>
      ))}
    </dl>
  );
}
