import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "나의 첫인상 향기 테스트",
  description: "내 첫인상에서는 어떤 향기가 날까?",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        {/* 구글 애드센스 코드 붙여넣기 */}
        <script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5283381318841474" 
          crossOrigin="anonymous"
        ></script>
      </head>
      <body>{children}</body>
    </html>
  );
}