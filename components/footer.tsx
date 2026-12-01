"use client";

import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useRouter } from "next/navigation";

const navSections = [
  {
    title: "사이트맵",
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "History", href: "#history" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "서비스",
    links: [
      { label: "Quaker 퀘이커 · 데이터 정제", href: "/services/quaker" },
      { label: "Conure 코뉴어 · RAG", href: "/services/conure" },
      { label: "Caique 카이큐 · 온프레미스 AX 서비스", href: "/services/caique" },
      { label: "Cockatoo 코카투 · AI 취약점 진단", href: "/services/cockatoo" },
    ],
  },
];

export default function Footer() {
  const router = useRouter();
  const handleNavClick = (href: string) => {
    if (href.startsWith("/")) {
      router.push(href);
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else router.push(`/${href}`);
  };

  return (
    <footer
      className="pt-16 pb-8"
      style={{ background: "#0A1520" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main footer grid */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16 mb-12">
          {/* Col 1: Logo + Slogan */}
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0 overflow-hidden shadow-sm">
                <Image src="/logo.png" alt="Psitta" width={28} height={28} className="object-contain" />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">Psitta</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              현장의 말을 데이터로,<br />
              데이터를 판단으로.
            </p>
            <p className="text-white/25 text-xs">
              Psittacus Intelligence
            </p>

            {/* Social / contact link */}
            <a
              href="mailto:psitta.ai@gmail.com"
              className="inline-flex items-center gap-2 text-[#7FD67F]/70 hover:text-[#7FD67F] text-sm transition-colors"
            >
              <span className="w-1 h-1 rounded-full bg-[#7FD67F]" />
              psitta.ai@gmail.com
            </a>
          </div>

          {/* Col 2 & 3: Nav sections */}
          {navSections.map((section) => (
            <div key={section.title}>
              <p className="text-white/30 text-xs font-semibold tracking-[0.15em] uppercase mb-5">
                {section.title}
              </p>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="text-white/55 hover:text-white text-sm transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-white/8 mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © 2026 Psitta (프시타). All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <span className="text-white/20 text-xs">대표 김진만</span>
            <span className="text-white/20 text-xs">사업자등록번호: 338-41-00999</span>
            <span className="text-white/20 text-xs">서울특별시 영등포구 영등포로11길 9, 8층 809호</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
