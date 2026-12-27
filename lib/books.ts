import "server-only";
import { connection } from "next/server";
import type { Book } from "./analytics";
import { createSupabaseClient } from "./supabase";

/**
 * 요청마다 최신 도서 목록을 읽는다.
 * Supabase는 한 번에 최대 1,000행만 반환하므로, 그보다 커지면 DB 집계로 바꿔야 한다.
 */
export async function getBooks(): Promise<Book[]> {
  await connection();
  const { data, error } = await createSupabaseClient()
    .from("books")
    .select("id, title, price, rating, detail_url")
    .order("id");
  if (error) {
    throw new Error(`도서 목록을 불러오지 못했습니다: ${error.message}`);
  }
  return data;
}
