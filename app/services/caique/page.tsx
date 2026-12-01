import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CaiqueDetail from "@/components/services/caique-detail";

export const metadata: Metadata = {
  title: "Caique 카이큐 | 프시타(Psitta)",
  description:
    "조직 내부 서버에 AI 모델을 탑재하고 실제 업무에 쓰는 AX 서비스를 개발·운영합니다. 사내 AI 어시스턴트, 문서 자동화, 업무 시스템 연동 에이전트, 현장 음성 기록까지.",
  alternates: { canonical: "/services/caique" },
};

export default function CaiquePage() {
  return (
    <>
      <Header />
      <main>
        <CaiqueDetail />
      </main>
      <Footer />
    </>
  );
}
