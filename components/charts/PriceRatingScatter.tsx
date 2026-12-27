"use client";

import {
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { isValueBook, type Book, type PriceRange } from "@/lib/analytics";
import { formatPrice } from "@/lib/format";
import { ChartCard, ChartTooltip } from "./ChartCard";

type Props = { books: Book[]; basePrice: number; bounds: PriceRange };

type DotProps = { cx?: number; cy?: number; color: string };

/** 보이는 점보다 넓은 투명 영역을 두어 마우스로 가리키기 쉽게 한다. */
function Dot({ cx, cy, color }: DotProps) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={12} fill="transparent" />
      <circle cx={cx} cy={cy} r={5} fill={color} stroke="var(--surface)" strokeWidth={2} />
    </g>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="size-2.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

export function PriceRatingScatter({ books, basePrice, bounds }: Props) {
  const valueBooks = books.filter((b) => isValueBook(b, basePrice));
  const otherBooks = books.filter((b) => !isValueBook(b, basePrice));
  const domain = [
    Math.floor(bounds.min / 10) * 10,
    Math.ceil(bounds.max / 10) * 10,
  ];
  const ticks: number[] = [];
  for (let tick = domain[0]; tick <= domain[1]; tick += 10) ticks.push(tick);

  return (
    <ChartCard
      title="가격과 평점"
      description="점 하나가 책 한 권입니다. 왼쪽 위에 있을수록 저렴하고 평점이 높습니다."
      table={{
        headers: ["제목", "평점", "가격", "가성비"],
        rows: books.map((b) => ({
          key: b.id,
          cells: [
            b.title,
            `${b.rating}점`,
            formatPrice(b.price),
            isValueBook(b, basePrice) ? "예" : "–",
          ],
        })),
      }}
    >
      <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
        <LegendItem color="var(--accent)" label="가성비 도서" />
        <LegendItem color="var(--dot)" label="그 외 도서" />
      </div>
      <ResponsiveContainer
        width="100%"
        height={360}
        initialDimension={{ width: 640, height: 360 }}
      >
        <ScatterChart margin={{ top: 24, right: 16, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="var(--grid)" vertical={false} />
          <XAxis
            type="number"
            dataKey="price"
            name="가격"
            domain={domain}
            ticks={ticks}
            tickFormatter={(value) => `£${value}`}
            tickLine={false}
            axisLine={{ stroke: "var(--axis)" }}
            tick={{ fill: "var(--muted)", fontSize: 12 }}
          />
          <YAxis
            type="number"
            dataKey="rating"
            name="평점"
            domain={[0.5, 5.5]}
            ticks={[1, 2, 3, 4, 5]}
            tickFormatter={(value) => `${value}점`}
            width={40}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--muted)", fontSize: 12 }}
          />
          <ReferenceLine
            x={basePrice}
            stroke="var(--muted)"
            strokeWidth={1.5}
            strokeDasharray="6 4"
            label={{
              value: `전체 평균 ${formatPrice(basePrice)}`,
              position: "top",
              fill: "var(--muted)",
              fontSize: 12,
            }}
          />
          <Tooltip
            cursor={false}
            isAnimationActive={false}
            content={({ active, payload }) => {
              const book = payload?.[0]?.payload as Book | undefined;
              return active && book ? (
                <ChartTooltip
                  value={`${formatPrice(book.price)} · ${book.rating}점`}
                  label={book.title}
                />
              ) : null;
            }}
          />
          <Scatter
            name="그 외 도서"
            data={otherBooks}
            shape={({ cx, cy }) => <Dot cx={cx} cy={cy} color="var(--dot)" />}
            isAnimationActive={false}
          />
          <Scatter
            name="가성비 도서"
            data={valueBooks}
            shape={({ cx, cy }) => <Dot cx={cx} cy={cy} color="var(--accent)" />}
            isAnimationActive={false}
          />
        </ScatterChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
