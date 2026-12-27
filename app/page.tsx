import { Suspense } from "react";
import { Dashboard } from "@/components/Dashboard";
import { getBooks } from "@/lib/books";

async function BooksDashboard() {
  const books = await getBooks();
  if (books.length === 0) {
    return <Message>등록된 도서가 없습니다.</Message>;
  }
  return <Dashboard books={books} />;
}

function Message({ children }: { children: string }) {
  return (
    <p role="status" className="py-32 text-center text-muted">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">도서 가격·평점 대시보드</h1>
        <p className="mt-1 text-sm text-muted">
          평점은 높고 가격은 낮은 가성비 도서를 찾아보세요.
        </p>
      </header>
      <Suspense fallback={<Message>도서 데이터를 불러오는 중입니다…</Message>}>
        <BooksDashboard />
      </Suspense>
    </main>
  );
}
