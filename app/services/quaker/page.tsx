import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import QuakerDetail from "@/components/services/quaker-detail";

export const metadata: Metadata = {
  title: "Quaker 퀘이커 — AI-Ready 데이터 정제 | 프시타(Psitta)",
  description:
    "PDF·엑셀·PPT·영상 등 흩어진 조직 데이터를 AI가 읽을 수 있는 형태로 정제합니다. 중복 제거, 부족한 데이터 합성, 클리닝, 도메인 전문가 검수를 거쳐 임베딩·데이터베이스화합니다.",
  alternates: { canonical: "/services/quaker" },
};

export default function QuakerPage() {
  return (
    <>
      <Header />
      <main>
        <QuakerDetail />
      </main>
      <Footer />
    </>
  );
}
