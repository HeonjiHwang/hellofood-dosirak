import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "도시락봄 | 정기배송 · 단체배송 · 케이터링",
  description:
    "신선한 도시락 정기배송, 단체배송, 케이터링 서비스. 기업·학교·행사까지 맞춤 도시락을 합리적인 가격으로 제공합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
