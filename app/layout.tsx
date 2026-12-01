import type { Metadata } from "next";
import "./globals.css";
import ScrollToTopOnLoad from "@/components/scroll-to-top-on-load";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.psitta.co.kr"),
  alternates: {
    canonical: "/",
  },
  title: "프시타(Psitta)",
  description:
    "Activate your data. 데이터 정제 Quaker, 정확도 높은 RAG Conure, 자사 온프레미스 AX 서비스 개발 Caique. 프시타(Psittacus Intelligence).",
  keywords: ["데이터 AX", "AX", "설명 가능한 AI", "XAI", "데이터 정제", "합성 데이터", "RAG", "폐쇄형 LLM", "온프레미스 AI", "파인튜닝", "FDE", "Quaker", "Conure", "Caique"],
  openGraph: {
    title: "프시타(Psitta) — 설명 가능한 AI를 만드는 데이터 AX 기업",
    description:
      "Activate your data. 데이터 정제 Quaker, 정확도 높은 RAG Conure, 자사 온프레미스 AX 서비스 개발 Caique. 프시타(Psittacus Intelligence).",
    type: "website",
    locale: "ko_KR",
    url: "https://www.psitta.co.kr",
    siteName: "프시타(Psitta)",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "프시타(Psitta) — 현장의 말을 데이터로, 데이터를 판단으로",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "프시타(Psitta) — 설명 가능한 AI를 만드는 데이터 AX 기업",
    description:
      "Activate your data. 데이터 정제 Quaker, 정확도 높은 RAG Conure, 자사 온프레미스 AX 서비스 개발 Caique. 프시타(Psittacus Intelligence).",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <ScrollToTopOnLoad />
        {children}
      </body>
    </html>
  );
}
