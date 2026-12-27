import type { Database } from "./database.types";

export type Book = Pick<
  Database["public"]["Tables"]["books"]["Row"],
  "id" | "title" | "price" | "rating" | "detail_url"
>;

export type PriceRange = { min: number; max: number };

const HIGH_RATING = 4;
const TOP_COUNT = 10;
const BIN_SIZE = 10;
const RATINGS = [1, 2, 3, 4, 5];

export function mean(values: number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

export function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/** 전체 도서를 담는 £1 단위 가격 범위 */
export function priceBounds(books: Book[]): PriceRange {
  const prices = books.map((b) => b.price);
  return {
    min: Math.floor(Math.min(...prices)),
    max: Math.ceil(Math.max(...prices)),
  };
}

export function filterByPrice(books: Book[], range: PriceRange): Book[] {
  return books.filter((b) => b.price >= range.min && b.price <= range.max);
}

const isHighRated = (book: Book) => book.rating >= HIGH_RATING;

/** 가성비 도서: 평점 4점 이상이면서 기준 가격(전체 평균)보다 저렴한 책 */
export function isValueBook(book: Book, basePrice: number): boolean {
  return isHighRated(book) && book.price < basePrice;
}

export function summarize(books: Book[], basePrice: number) {
  const prices = books.map((b) => b.price);
  return {
    count: books.length,
    averagePrice: mean(prices),
    medianPrice: median(prices),
    averageRating: mean(books.map((b) => b.rating)),
    highRatedCount: books.filter(isHighRated).length,
    valueCount: books.filter((b) => isValueBook(b, basePrice)).length,
  };
}

/** £10 단위 가격대별 도서 수. 필터를 바꿔도 축이 유지되도록 구간은 전체 범위로 고정한다. */
export function countByPriceBin(books: Book[], bounds: PriceRange) {
  const first = Math.floor(bounds.min / BIN_SIZE) * BIN_SIZE;
  const bins: { label: string; value: number }[] = [];
  for (let start = first; start < bounds.max; start += BIN_SIZE) {
    const end = start + BIN_SIZE;
    bins.push({
      label: `£${start}~${end}`,
      value: books.filter((b) => b.price >= start && b.price < end).length,
    });
  }
  return bins;
}

export function countByRating(books: Book[]) {
  return RATINGS.map((rating) => ({
    label: `${rating}점`,
    value: books.filter((b) => b.rating === rating).length,
  }));
}

export function averagePriceByRating(books: Book[]) {
  return RATINGS.map((rating) => ({
    label: `${rating}점`,
    value: mean(books.filter((b) => b.rating === rating).map((b) => b.price)),
  }));
}

function top(books: Book[], compare: (a: Book, b: Book) => number): Book[] {
  return [...books]
    .sort((a, b) => compare(a, b) || a.id - b.id)
    .slice(0, TOP_COUNT);
}

export const topValue = (books: Book[]) =>
  top(books, (a, b) => b.rating - a.rating || a.price - b.price);

export const topExpensive = (books: Book[]) =>
  top(books, (a, b) => b.price - a.price);

export const topCheap = (books: Book[]) =>
  top(books, (a, b) => a.price - b.price);

export const topPremium = (books: Book[]) =>
  top(books.filter(isHighRated), (a, b) => b.price - a.price);
