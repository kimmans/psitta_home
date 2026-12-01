import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CockatooDetail from "@/components/services/cockatoo-detail";

export const metadata: Metadata = {
  title: "Cockatoo 코카투 | 프시타(Psitta)",
  description:
    "AI 서비스 취약점 진단. OWASP LLM Top 10 기준으로 프롬프트 인젝션, 민감정보 유출, 과도한 권한, 환각 등 AI 고유의 위험을 자동 공격과 전문가 레드티밍으로 점검하고 개선까지 확인합니다.",
  alternates: { canonical: "/services/cockatoo" },
};

export default function CockatooPage() {
  return (
    <>
      <Header />
      <main>
        <CockatooDetail />
      </main>
      <Footer />
    </>
  );
}
