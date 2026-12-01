import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ConureDetail from "@/components/services/conure-detail";

export const metadata: Metadata = {
  title: "Conure 코뉴어 — 정확도 높은 답변, RAG | 프시타(Psitta)",
  description:
    "조직 문서에서 근거를 찾아 출처와 함께 답하는 RAG. 노이즈 문서 필터링, 지식 충돌 정책, RAG 파인튜닝과 자동 정확도 평가로 환각을 줄입니다.",
  alternates: { canonical: "/services/conure" },
};

export default function ConurePage() {
  return (
    <>
      <Header />
      <main>
        <ConureDetail />
      </main>
      <Footer />
    </>
  );
}
