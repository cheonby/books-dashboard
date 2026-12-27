import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

/** 로그인 없이 공개 데이터만 읽는 서버 전용 클라이언트. 접근 범위는 RLS가 제한한다. */
export function createSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Supabase 환경변수가 없습니다. .env.example을 참고해 .env.local을 만들어 주세요.",
    );
  }
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
