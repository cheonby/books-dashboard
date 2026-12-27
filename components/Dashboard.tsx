"use client";

import { useState } from "react";
import {
  averagePriceByRating,
  countByPriceBin,
  countByRating,
  filterByPrice,
  mean,
  priceBounds,
  summarize,
  topCheap,
  topExpensive,
  topPremium,
  topValue,
  type Book,
} from "@/lib/analytics";
import { formatPrice } from "@/lib/format";
import { ColumnChart } from "./charts/ColumnChart";
import { PriceRatingScatter } from "./charts/PriceRatingScatter";
import { KpiCards } from "./KpiCards";
import { PriceFilter } from "./PriceFilter";
import { TopList } from "./TopList";

const formatCount = (value: number | null) => `${value ?? 0}권`;

/** books는 한 권 이상이어야 한다. */
export function Dashboard({ books: allBooks }: { books: Book[] }) {
  const bounds = priceBounds(allBooks);
  const basePrice = mean(allBooks.map((b) => b.price)) ?? 0;
  const [range, setRange] = useState(bounds);
  const books = filterByPrice(allBooks, range);

  return (
    <div className="space-y-4">
      <PriceFilter bounds={bounds} value={range} onChange={setRange} />
      {books.length === 0 ? (
        <p className="rounded-xl border border-line bg-surface px-5 py-20 text-center text-muted">
          이 가격 범위에 해당하는 책이 없습니다. 범위를 넓혀 보세요.
        </p>
      ) : (
        <>
          <KpiCards
            summary={summarize(books, basePrice)}
            totalCount={allBooks.length}
            basePrice={basePrice}
          />
          <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
            <PriceRatingScatter books={books} basePrice={basePrice} bounds={bounds} />
            <TopList
              title="가성비 TOP 10"
              description="평점이 높은 순, 같으면 저렴한 순"
              books={topValue(books)}
            />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <ColumnChart
              title="가격대별 도서 수"
              description="£10 단위"
              categoryName="가격대"
              valueName="도서 수"
              data={countByPriceBin(books, bounds)}
              format={formatCount}
            />
            <ColumnChart
              title="평점별 도서 수"
              description="1~5점"
              categoryName="평점"
              valueName="도서 수"
              data={countByRating(books)}
              format={formatCount}
            />
            <ColumnChart
              title="평점별 평균 가격"
              description="해당 평점의 책이 없으면 비워 둡니다"
              categoryName="평점"
              valueName="평균 가격"
              data={averagePriceByRating(books)}
              format={formatPrice}
            />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <TopList
              title="최고가 TOP 10"
              description="가격이 높은 순"
              books={topExpensive(books)}
            />
            <TopList
              title="최저가 TOP 10"
              description="가격이 낮은 순"
              books={topCheap(books)}
            />
            <TopList
              title="고평점 고가 TOP 10"
              description="평점 4점 이상 중 가격이 높은 순"
              books={topPremium(books)}
            />
          </div>
        </>
      )}
    </div>
  );
}
