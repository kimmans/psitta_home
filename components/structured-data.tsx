const SITE = "https://www.psitta.co.kr";

const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "프시타",
      alternateName: ["Psitta", "Psittacus Intelligence", "프시타쿠스 인텔리전스"],
      url: SITE,
      logo: `${SITE}/logo.png`,
      email: "psitta.ai@gmail.com",
      foundingDate: "2026-04-30",
      description:
        "프시타(Psitta)는 설명 가능한 AI를 만드는 데이터 AX 기업입니다. 데이터 정제, RAG, 온프레미스 AX 서비스 개발, AI 취약점 진단을 제공하며, 농업 AI · 농업 AX · 농산업 AI 프로젝트를 수행하고 있습니다.",
      knowsAbout: ["농업 AI", "농업 AX", "농산업 AI", "스마트농업", "데이터 AX", "설명 가능한 AI", "RAG", "온프레미스 AI", "AI 취약점 진단"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "영등포로11길 9, 8층 809호",
        addressLocality: "영등포구",
        addressRegion: "서울특별시",
        addressCountry: "KR",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "프시타",
      alternateName: ["Psitta", "프시타(Psitta)"],
      url: SITE,
      inLanguage: "ko-KR",
      publisher: { "@id": `${SITE}/#organization` },
    },
  ],
};

/** Organization + WebSite structured data so Google can show "프시타" as the site name. */
export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}
