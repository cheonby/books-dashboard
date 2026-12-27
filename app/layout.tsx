import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "도서 가격·평점 대시보드",
  description: "도서 가격과 평점을 분석해 가성비 좋은 책을 찾는 대시보드",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
