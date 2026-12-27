"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-md px-4 py-32 text-center">
      <h1 className="text-xl font-semibold">도서 데이터를 불러오지 못했습니다</h1>
      <p className="mt-2 text-sm text-muted">
        네트워크와 Supabase 환경변수를 확인한 뒤 다시 시도해 주세요.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-6 cursor-pointer rounded-lg border border-line bg-surface px-4 py-2 text-sm hover:bg-page"
      >
        다시 시도
      </button>
    </main>
  );
}
