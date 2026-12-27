import type { Book } from "@/lib/analytics";
import { formatPrice } from "@/lib/format";

type Props = {
  title: string;
  description: string;
  books: Book[];
};

export function TopList({ title, description, books }: Props) {
  return (
    <section className="min-w-0 rounded-xl border border-line bg-surface p-5">
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-0.5 text-sm text-muted">{description}</p>
      {books.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted">
          조건에 맞는 책이 없습니다.
        </p>
      ) : (
        <ol className="mt-3 divide-y divide-line">
          {books.map((book, index) => (
            <li key={book.id} className="flex items-center gap-3 py-2 text-sm">
              <span className="w-5 shrink-0 text-right tabular-nums text-muted">
                {index + 1}
              </span>
              <a
                href={book.detail_url}
                target="_blank"
                rel="noopener noreferrer"
                title={book.title}
                className="min-w-0 flex-1 truncate hover:underline"
              >
                {book.title}
              </a>
              <span className="shrink-0 tabular-nums text-muted">
                <span aria-hidden="true">★ </span>
                {book.rating}점
              </span>
              <span className="w-14 shrink-0 text-right font-medium tabular-nums">
                {formatPrice(book.price)}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
