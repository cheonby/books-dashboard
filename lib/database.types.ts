// Supabase MCP의 generate_typescript_types 결과에서 이 앱이 쓰는 부분입니다.
// 테이블 구조가 바뀌면 다시 생성하세요.
export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "17.2";
  };
  public: {
    Tables: {
      books: {
        Row: {
          availability: string;
          created_at: string;
          currency: string;
          detail_url: string;
          id: number;
          price: number;
          rating: number;
          source_page: number | null;
          title: string;
        };
        Insert: {
          availability?: string;
          created_at?: string;
          currency?: string;
          detail_url: string;
          id?: never;
          price: number;
          rating: number;
          source_page?: number | null;
          title: string;
        };
        Update: {
          availability?: string;
          created_at?: string;
          currency?: string;
          detail_url?: string;
          id?: never;
          price?: number;
          rating?: number;
          source_page?: number | null;
          title?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
