"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Blocks,
  MessageSquare,
  Mic,
  Search,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Braces,
  Brain,
  Building2,
  CircleCheck,
  CircleX,
  Cloud,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Languages,
  Lock,
  Plug,
  RefreshCw,
  Rocket,
  Route,
  Scale,
  Server,
  ShieldCheck,
  Sparkles,
  Timer,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { ease, fadeUp, SectionLabel } from "./shared";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const limits = [
  {
    icon: MessageSquare,
    title: "챗봇에서 멈춥니다",
    body: "AI를 도입해도 결국 채팅창 하나로 끝나는 경우가 많습니다. 실제 업무 흐름과 시스템에 연결되지 않으면 일이 바뀌지 않습니다.",
  },
  {
    icon: Lock,
    title: "데이터가 밖으로 나갑니다",
    body: "외부 AI 서비스를 쓰면 질문과 문서가 회사 밖 서버를 거칩니다. 보안 규정 때문에 아예 쓰지 못하는 조직도 많습니다.",
  },
  {
    icon: Languages,
    title: "우리 일의 말을 모릅니다",
    body: "범용 AI는 조직의 용어, 문서 양식, 판단 기준을 배운 적이 없습니다. 그럴듯하지만 우리 방식과 다른 결과를 냅니다.",
  },
];

type Deploy = {
  icon: LucideIcon;
  name: string;
  en: string;
  where: string;
  custom: string;
  fit: string;
  level: number;
};

const deploys: Deploy[] = [
  {
    icon: Cloud,
    name: "상용 모델 연동",
    en: "Commercial API",
    where: "모델 제공사 클라우드",
    custom: "프롬프트 · RAG 중심",
    fit: "빠르게 시작해 효과를 먼저 확인하고 싶을 때",
    level: 1,
  },
  {
    icon: Building2,
    name: "프라이빗 클라우드",
    en: "Private VPC",
    where: "조직 전용 클라우드 영역",
    custom: "파인튜닝 모델 운영",
    fit: "보안은 지키되 인프라 운영 부담은 줄이고 싶을 때",
    level: 2,
  },
  {
    icon: Server,
    name: "온프레미스 · 망분리",
    en: "On-premise · Air-gapped",
    where: "조직 내부 서버",
    custom: "오픈 웨이트 모델 학습 · 탑재",
    fit: "데이터가 절대 밖으로 나가면 안 되는 공공 · 금융 · 연구 조직",
    level: 3,
  },
];

const stages = [
  {
    no: "01",
    name: "Pre-training",
    ko: "사전학습",
    body: "방대한 텍스트로 모델 지식의 토대를 만드는 단계입니다. 검증된 베이스 모델을 고르는 것으로 대신합니다.",
    ours: false,
  },
  {
    no: "02",
    name: "Mid-training",
    ko: "도메인 지식 주입",
    body: "Quaker로 정제한 조직 데이터로 특정 분야의 지식을 더 깊게 넣습니다.",
    ours: true,
  },
  {
    no: "03",
    name: "SFT",
    ko: "지도 미세조정",
    body: "질문과 모범 답안 쌍으로 우리 업무 방식대로 답하는 법을 가르칩니다.",
    ours: true,
  },
  {
    no: "04",
    name: "DPO · ORPO · RL",
    ko: "선호 최적화 · 강화학습",
    body: "더 나은 답과 나쁜 답을 비교하거나 자동 검증 보상을 주어 답변 품질을 끌어올립니다.",
    ours: true,
  },
];

const process: { icon: LucideIcon; t: string; d: string }[] = [
  { icon: Search, t: "업무 진단", d: "FDE가 현장에 들어가 반복 업무와 데이터를 파악" },
  { icon: Database, t: "데이터 정제", d: "Quaker로 사내 데이터를 AI가 읽게 정리" },
  { icon: Cpu, t: "모델 탑재", d: "내부 서버에 모델을 올리고 업무에 맞게 조정" },
  { icon: Blocks, t: "서비스 개발", d: "화면 · API · 권한까지 실제 쓰는 서비스로" },
  { icon: GitBranch, t: "검증 · A/B", d: "실제 질문과 업무로 품질을 확인" },
  { icon: Rocket, t: "배포 · 운영", d: "모니터링하며 계속 개선" },
];

const axServices: { icon: LucideIcon; tag: string; t: string; d: string; demoQ: string; demoA: string }[] = [
  {
    icon: MessageSquare,
    tag: "Assistant",
    t: "사내 AI 어시스턴트",
    d: "규정 · 매뉴얼 · 회의록을 근거로 답하는 사내 질의응답입니다. Conure 위에서 동작합니다.",
    demoQ: "출장비 정산 기한이 언제야?",
    demoA: "출장 종료 후 7일 이내입니다. [여비규정 제9조]",
  },
  {
    icon: FileText,
    tag: "Document",
    t: "문서 · 보고서 자동화",
    d: "흩어진 기록을 모아 회의록, 주간 보고서, 정해진 서식의 문서 초안을 만듭니다.",
    demoQ: "이번 주 점검 결과로 주간 보고서 써줘",
    demoA: "주간 보고서 초안 · 3개 항목 · 이상 1건 강조",
  },
  {
    icon: Plug,
    tag: "Agent",
    t: "업무 시스템 연동 에이전트",
    d: "말로 한 요청을 구조화된 데이터로 바꿔 ERP · 그룹웨어 같은 기존 시스템에 바로 입력합니다.",
    demoQ: "설비 B 내일 오전 점검 등록해줘",
    demoA: '{ "설비": "B", "일정": "내일 09:00" } → 등록 완료',
  },
  {
    icon: Mic,
    tag: "Voice",
    t: "현장 음성 기록",
    d: "현장에서 모국어로 말하면 표준 서식으로 기록됩니다. 입력 누락과 형식 차이를 줄입니다.",
    demoQ: "“2번 라인 소음 있음, 오후에 재확인”",
    demoA: "점검 기록 1건 생성 · 후속 조치 알림 예약",
  },
];

/* ------------------------------------------------------------------ */
/* Hero visual: base model + org data → tuned model inside the fence  */
/* ------------------------------------------------------------------ */

function HeroModel() {
  const reduce = useReducedMotion();
  return (
    <div className="relative w-full max-w-[540px] mx-auto">
      <div className="grid grid-cols-2 gap-3 mb-3">
        {[
          { icon: Brain, t: "AI 모델", s: "상용 · 오픈 웨이트" },
          { icon: Database, t: "조직 데이터", s: "Quaker · Conure" },
        ].map((b, i) => {
          const Icon = b.icon;
          return (
            <motion.div
              key={b.t}
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.6, ease }}
              className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-[#7FD67F]/15 flex items-center justify-center flex-shrink-0">
                <Icon size={17} className="text-[#7FD67F]" />
              </div>
              <div className="min-w-0">
                <p className="text-white text-sm font-semibold">{b.t}</p>
                <p className="text-white/40 text-[11px] leading-snug">{b.s}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex justify-center py-1" aria-hidden>
        <motion.div
          animate={reduce ? {} : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="flex items-center gap-2 text-[11px] text-[#7FD67F]/80 font-mono"
        >
          <ArrowDown size={14} /> build <ArrowDown size={14} />
        </motion.div>
      </div>

      {/* Fence: organisation boundary */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.7, ease }}
        className="relative mt-3 rounded-3xl border-2 border-dashed border-[#7FD67F]/35 p-5 pt-7"
      >
        <span className="absolute -top-3 left-5 bg-[#0e1f22] px-2 flex items-center gap-1.5 text-[11px] text-[#7FD67F] font-semibold">
          <Lock size={12} /> 조직 내부 서버 · On-premise
        </span>

        <div className="rounded-2xl border border-[#7FD67F]/40 bg-[#7FD67F]/[0.08] p-4 shadow-[0_0_70px_rgba(127,214,127,0.14)]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Blocks size={16} className="text-[#7FD67F]" />
              <span className="text-white font-semibold text-sm">사내 AX 서비스</span>
            </div>
            <span className="text-[10px] text-white/40 font-mono">powered by Caique</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {axServices.map((x, k) => {
              const Icon = x.icon;
              return (
                <motion.div
                  key={x.t}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 + k * 0.12, duration: 0.5, ease }}
                  className="rounded-xl bg-[#0D1B2A]/70 border border-white/10 px-3 py-2.5 flex items-center gap-2"
                >
                  <Icon size={14} className="text-[#7FD67F] flex-shrink-0" />
                  <span className="text-white/85 text-[11px] font-medium leading-snug">{x.t}</span>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-3 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 flex items-center gap-2">
            <Cpu size={12} className="text-[#7FD67F]/80 flex-shrink-0" />
            <span className="text-[10px] text-white/45 flex-shrink-0">모델 · 지식 DB 레이어</span>
            <div className="flex-1 flex gap-[3px] ml-1">
              {Array.from({ length: 18 }).map((_, k) => (
                <motion.span
                  key={k}
                  className="h-1.5 flex-1 rounded-sm bg-[#7FD67F]"
                  initial={{ opacity: 0.15 }}
                  animate={reduce ? { opacity: 0.45 } : { opacity: [0.15, 0.3 + ((k * 7) % 10) / 16, 0.15] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: k * 0.1 }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-3">
          {[
            { icon: Plug, t: "업무 시스템 API" },
            { icon: Route, t: "모델 라우팅" },
            { icon: Activity, t: "모니터링" },
          ].map((x) => {
            const Icon = x.icon;
            return (
              <div key={x.t} className="rounded-xl border border-white/10 bg-white/[0.03] py-2.5 flex flex-col items-center gap-1">
                <Icon size={14} className="text-[#7FD67F]" />
                <span className="text-[10px] text-white/60">{x.t}</span>
              </div>
            );
          })}
        </div>
      </motion.div>
      <p className="mt-3 text-center text-[11px] text-white/40">
        <ShieldCheck size={12} className="inline -mt-0.5 mr-1 text-[#7FD67F]" />
        질문과 문서가 조직 밖으로 나가지 않습니다
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Training method decision                                            */
/* ------------------------------------------------------------------ */

function MethodDecision() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mx-auto max-w-md rounded-2xl border border-[#7FD67F]/40 bg-[#7FD67F]/[0.07] px-5 py-4 text-center"
      >
        <p className="text-[11px] text-[#7FD67F] font-semibold tracking-wider mb-1">START</p>
        <p className="text-white font-bold">풀고자 하는 문제를 이미 잘하는 모델이 있는가?</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-5 mt-6">
        {[
          {
            ans: "예",
            tone: "border-[#7FD67F]/35",
            steps: ["검증 가능한 보상 설계", "강화학습(RLVR)으로 다듬기"],
            note: "이미 갖춘 능력을 우리 기준에 맞게 날카롭게",
          },
          {
            ans: "아니오",
            tone: "border-sky-400/30",
            steps: ["SFT로 먼저 가르치기", "DPO · ORPO · RL로 품질 끌어올리기"],
            note: "강화학습 전에 SFT로 기본기를 먼저 다집니다",
          },
        ].map((b, i) => (
          <motion.div
            key={b.ans}
            custom={i + 1}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`rounded-2xl border ${b.tone} bg-white/[0.03] p-5`}
          >
            <div className="flex items-center gap-2 mb-4">
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  i === 0 ? "bg-[#7FD67F]/15 text-[#7FD67F]" : "bg-sky-400/15 text-sky-300"
                }`}
              >
                {b.ans}
              </span>
              <ArrowDown size={14} className="text-white/30" />
            </div>
            <ol className="space-y-2 mb-4">
              {b.steps.map((s, k) => (
                <li key={s} className="flex items-center gap-3 rounded-xl bg-[#0D1B2A]/60 border border-white/[0.06] px-3.5 py-2.5">
                  <span className="font-mono text-[11px] text-white/35">{k + 1}</span>
                  <span className="text-white/85 text-sm">{s}</span>
                </li>
              ))}
            </ol>
            <p className="text-white/45 text-xs">{b.note}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Verifiable reward example                                           */
/* ------------------------------------------------------------------ */

function RewardExample() {
  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,0.8fr)_auto_minmax(0,0.7fr)] gap-4 items-stretch">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="rounded-2xl border border-white/10 bg-[#0a1622] p-5"
      >
        <div className="flex items-center gap-2 mb-3">
          <Braces size={14} className="text-[#7FD67F]" />
          <span className="text-white/60 text-xs font-semibold">모델 출력</span>
        </div>
        <pre className="font-mono text-[12px] leading-relaxed text-white/75 whitespace-pre-wrap">
{`{
  "설비": "B",
  "점검주기": "월 1회",
  "최근점검일": "2026-03-02"
}`}
        </pre>
      </motion.div>

      <div className="flex items-center justify-center" aria-hidden>
        <ArrowRight size={18} className="text-[#7FD67F] rotate-90 lg:rotate-0" />
      </div>

      <motion.div
        custom={1}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex flex-col justify-center"
      >
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck size={14} className="text-[#7FD67F]" />
          <span className="text-white/60 text-xs font-semibold">자동 검증기</span>
        </div>
        <ul className="space-y-2 text-sm">
          {[
            { ok: true, t: "JSON 형식" },
            { ok: true, t: "필수 항목 · 스키마" },
            { ok: true, t: "날짜 형식" },
          ].map((c) => (
            <li key={c.t} className="flex items-center gap-2 text-white/75">
              {c.ok ? <CircleCheck size={15} className="text-[#7FD67F]" /> : <CircleX size={15} className="text-rose-300" />}
              {c.t}
            </li>
          ))}
        </ul>
      </motion.div>

      <div className="flex items-center justify-center" aria-hidden>
        <ArrowRight size={18} className="text-[#7FD67F] rotate-90 lg:rotate-0" />
      </div>

      <motion.div
        custom={2}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="rounded-2xl border border-[#7FD67F]/35 bg-[#7FD67F]/[0.07] p-5 flex flex-col items-center justify-center text-center"
      >
        <span className="text-white/55 text-xs font-semibold mb-1">보상 Reward</span>
        <span className="text-[#7FD67F] text-5xl font-extrabold leading-none">+1</span>
        <span className="text-white/40 text-[11px] mt-2">통과하면 강화, 실패하면 0</span>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Router                                                              */
/* ------------------------------------------------------------------ */

function RouterVisual() {
  const reduce = useReducedMotion();
  const lanes = [
    { q: "“이번 주 점검 일정 알려줘”", model: "경량 모델", meta: "빠름 · 저비용", icon: Zap },
    { q: "“규정 개정안이 기존 계약에 미치는 영향은?”", model: "추론 모델", meta: "깊은 추론 · 고비용", icon: Brain },
  ];
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4">
      {lanes.map((l, i) => {
        const Icon = l.icon;
        return (
          <motion.div
            key={l.model}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-[minmax(0,1.2fr)_auto_auto_auto_minmax(0,0.8fr)] gap-3 items-center"
          >
            <div className="rounded-xl bg-white/[0.05] border border-white/10 px-4 py-3 text-white/80 text-sm">{l.q}</div>
            <ArrowRight size={16} className="text-white/30 hidden sm:block" />
            <motion.div
              animate={reduce ? {} : { boxShadow: ["0 0 0 rgba(127,214,127,0)", "0 0 24px rgba(127,214,127,0.35)", "0 0 0 rgba(127,214,127,0)"] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 1.2 }}
              className="rounded-xl bg-[#7FD67F] text-[#0D1B2A] px-3 py-2 flex items-center gap-1.5 text-xs font-bold w-fit"
            >
              <Route size={14} /> Router
            </motion.div>
            <ArrowRight size={16} className="text-white/30 hidden sm:block" />
            <div className="rounded-xl border border-[#7FD67F]/30 bg-[#7FD67F]/[0.06] px-4 py-3 flex items-center gap-3">
              <Icon size={18} className="text-[#7FD67F] flex-shrink-0" />
              <div>
                <p className="text-white text-sm font-semibold">{l.model}</p>
                <p className="text-white/45 text-[11px]">{l.meta}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
      <p className="text-white/45 text-sm pt-2">
        질문의 종류 · 길이 · 언어를 보고 알맞은 모델로 보냅니다. 쉬운 질문까지 가장 큰 모델에 보내지 않아 비용과 응답 시간을 줄입니다.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function CaiqueDetail() {
  return (
    <div
      className="break-keep"
      style={{ background: "linear-gradient(180deg, #0D1B2A 0%, #0f2318 45%, #0D1B2A 100%)" }}
    >
      {/* Hero */}
      <section className="pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-white/45 hover:text-[#7FD67F] text-sm mb-10 transition-colors"
          >
            <ArrowLeft size={15} /> 서비스 전체 보기
          </Link>

          <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">
            <motion.div initial="hidden" animate="visible">
              <motion.p custom={0} variants={fadeUp} className="text-[#7FD67F] text-sm font-semibold tracking-[0.2em] uppercase mb-6">
                Service 03 · On-prem AX
              </motion.p>
              <motion.p custom={1} variants={fadeUp} className="text-white/60 text-lg font-semibold mb-3">
                Caique <span className="text-[#7FD67F]/70">카이큐</span>
              </motion.p>
              <motion.h1 custom={2} variants={fadeUp} className="text-4xl lg:text-6xl font-bold text-white leading-[1.15] mb-6">
                회사 안에서 돌아가는
                <br />
                <span className="text-[#7FD67F]">AX 서비스를 만듭니다</span>
              </motion.h1>
              <motion.p custom={3} variants={fadeUp} className="text-white/55 text-base lg:text-lg leading-relaxed max-w-xl mb-8">
                조직 내부 서버에 AI 모델을 탑재하고, 그 위에서 실제 업무에 쓰는 AX 서비스를 개발합니다.
                업무 진단부터 데이터 정제, 모델 맞춤화, 서비스 개발과 운영까지 프시타가 함께 맡습니다.
              </motion.p>
              <motion.div custom={4} variants={fadeUp} className="flex flex-wrap gap-2">
                {["온프레미스 모델 탑재", "업무 맞춤 AX 서비스", "기존 시스템 연동", "도메인 파인튜닝", "운영 · 모니터링"].map((t) => (
                  <span key={t} className="text-xs text-white/60 bg-white/[0.06] border border-white/10 px-3 py-1.5 rounded-full">
                    {t}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            <HeroModel />
          </div>
        </div>
      </section>

      {/* Limits of generic models */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>Why Caique</SectionLabel>
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-12">
            AI를 도입해도
            <br />
            <span className="text-[#7FD67F]">일이 바뀌지 않는 이유</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {limits.map((l, i) => {
              const Icon = l.icon;
              return (
                <motion.div
                  key={l.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-7"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#7FD67F]/15 flex items-center justify-center mb-5">
                    <Icon size={20} className="text-[#7FD67F]" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{l.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{l.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What we build */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>What we build</SectionLabel>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
              채팅창이 아니라
              <br />
              <span className="text-[#7FD67F]">업무에 붙는 서비스</span>
            </h2>
            <p className="text-white/50 lg:text-right text-base leading-relaxed">
              조직의 업무 흐름에 맞춰 직접 설계하고 개발합니다.
              <br />
              아래는 자주 만드는 서비스 유형입니다.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {axServices.map((x, i) => {
              const Icon = x.icon;
              return (
                <motion.div
                  key={x.t}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7 flex flex-col"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#7FD67F]/15 flex items-center justify-center">
                      <Icon size={20} className="text-[#7FD67F]" />
                    </div>
                    <span className="font-mono text-[11px] text-[#7FD67F]/70 border border-[#7FD67F]/20 px-2.5 py-1 rounded-full">
                      {x.tag}
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">{x.t}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-5">{x.d}</p>
                  <div className="mt-auto rounded-xl bg-[#0a1622] border border-white/[0.06] p-4 space-y-2">
                    <p className="ml-auto w-fit max-w-[90%] rounded-lg rounded-br-sm bg-white/[0.07] px-3 py-1.5 text-white/80 text-xs">
                      {x.demoQ}
                    </p>
                    <p className="w-fit max-w-[95%] rounded-lg rounded-bl-sm bg-[#7FD67F]/[0.10] border border-[#7FD67F]/20 px-3 py-1.5 text-[#cdf3cd] text-xs font-mono">
                      {x.demoA}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <p className="text-white/30 text-xs mt-4">화면 속 대화는 서비스 유형을 보여 주기 위한 예시입니다.</p>
        </div>
      </section>

      {/* Lifecycle + router */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>How we build</SectionLabel>
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-14">
            FDE가 현장에 들어가
            <br />
            <span className="text-[#7FD67F]">끝까지 만들고 운영합니다</span>
          </h2>

          <div className="relative mb-16">
            <motion.div
              className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-px bg-gradient-to-r from-[#7FD67F]/10 via-[#7FD67F]/60 to-[#7FD67F]/10 origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease }}
              aria-hidden
            />
            <div className="grid sm:grid-cols-3 lg:grid-cols-6 gap-6">
              {process.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.t}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                  >
                    <div className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border bg-[#0f2318] border-[#7FD67F]/35">
                      <Icon size={22} className="text-[#7FD67F]" />
                    </div>
                    <p className="font-mono text-[11px] text-white/35 mb-1">0{i + 1}</p>
                    <h3 className="font-bold text-lg text-white mb-1.5">{s.t}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{s.d}</p>
                  </motion.div>
                );
              })}
            </div>
            <div className="mt-6 flex items-center gap-2 text-[#7FD67F]/80 text-sm">
              <RefreshCw size={15} /> 운영하며 쌓인 질문과 피드백은 다음 개선의 데이터가 됩니다
            </div>
          </div>

          <h3 className="text-white text-2xl font-bold mb-2">
            질문마다 <span className="text-[#7FD67F]">알맞은 모델로</span>
          </h3>
          <p className="text-white/50 text-sm mb-6">모델 라우터가 비용과 품질의 균형을 잡습니다.</p>
          <RouterVisual />
        </div>
      </section>

      {/* Deployment options */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>Deployment</SectionLabel>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
              보안 수준에 맞춰
              <br />
              <span className="text-[#7FD67F]">세 가지 방식으로 탑재합니다</span>
            </h2>
            <p className="text-white/50 lg:text-right text-base leading-relaxed">
              온프레미스를 기본으로 하되,
              <br />
              보안 요건에 따라 단계적으로 시작할 수 있습니다.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {deploys.map((d, i) => {
              const Icon = d.icon;
              const strong = d.level === 3;
              return (
                <motion.div
                  key={d.name}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className={`rounded-2xl border p-7 flex flex-col ${
                    strong ? "border-[#7FD67F]/40 bg-[#7FD67F]/[0.06]" : "border-white/10 bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#7FD67F]/15 flex items-center justify-center">
                      <Icon size={20} className="text-[#7FD67F]" />
                    </div>
                    <div className="flex items-center gap-1" aria-label={`보안 수준 ${d.level} / 3`}>
                      {[1, 2, 3].map((n) => (
                        <Lock
                          key={n}
                          size={13}
                          className={n <= d.level ? "text-[#7FD67F]" : "text-white/15"}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="font-mono text-[11px] text-white/35 mb-1">{d.en}</p>
                  <h3 className={`font-bold text-xl mb-5 ${strong ? "text-[#7FD67F]" : "text-white"}`}>{d.name}</h3>
                  <dl className="space-y-3 text-sm flex-1">
                    <div>
                      <dt className="text-white/35 text-xs mb-0.5">데이터 위치</dt>
                      <dd className="text-white/80">{d.where}</dd>
                    </div>
                    <div>
                      <dt className="text-white/35 text-xs mb-0.5">맞춤화 방식</dt>
                      <dd className="text-white/80">{d.custom}</dd>
                    </div>
                  </dl>
                  <p className="mt-5 pt-4 border-t border-white/10 text-white/50 text-xs leading-relaxed">{d.fit}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Training stages */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>Model Fit</SectionLabel>
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-14">
            서비스의 품질은
            <br />
            <span className="text-[#7FD67F]">모델을 우리 일에 맞추는 데서</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end mb-14">
            {stages.map((s, i) => (
              <motion.div
                key={s.name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className={`rounded-2xl border p-6 flex flex-col lg:min-h-[var(--stage-h)] ${
                  s.ours ? "border-[#7FD67F]/30 bg-[#7FD67F]/[0.05]" : "border-white/10 bg-white/[0.03]"
                }`}
                style={{ "--stage-h": `${200 + i * 36}px` } as React.CSSProperties}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] text-white/35">{s.no}</span>
                  {s.ours ? (
                    <span className="text-[10px] font-semibold text-[#0D1B2A] bg-[#7FD67F] px-2 py-0.5 rounded-full">프시타 수행</span>
                  ) : (
                    <span className="text-[10px] text-white/40 border border-white/15 px-2 py-0.5 rounded-full">베이스 모델 활용</span>
                  )}
                </div>
                <p className={`font-bold text-lg ${s.ours ? "text-[#7FD67F]" : "text-white"}`}>{s.name}</p>
                <p className="text-white/70 text-sm font-semibold mb-3">{s.ko}</p>
                <p className="text-white/50 text-sm leading-relaxed mt-auto">{s.body}</p>
              </motion.div>
            ))}
          </div>

          <h3 className="text-white text-2xl font-bold mb-2">
            학습 방법은 <span className="text-[#7FD67F]">문제에 따라 고릅니다</span>
          </h3>
          <p className="text-white/50 text-sm mb-6">무조건 큰 학습을 하지 않습니다. 지금 모델이 어디까지 하는지부터 확인합니다.</p>
          <MethodDecision />
        </div>
      </section>

      {/* Verifiable reward */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>Verifiable Reward</SectionLabel>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
              기존 시스템이
              <br />
              <span className="text-[#7FD67F]">바로 읽을 수 있는 출력</span>
            </h2>
            <p className="text-white/50 lg:text-right text-base leading-relaxed">
              업무 시스템이 바로 읽을 수 있는 형식인지
              <br />
              자동 검증기가 확인하고, 그 결과가 학습 보상이 됩니다.
            </p>
          </div>
          <RewardExample />
          <p className="text-white/30 text-xs mt-4">예시 데이터입니다. 실제 과제에 맞는 검증 규칙을 함께 설계합니다.</p>
        </div>
      </section>

      {/* Infra & evaluation */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-10 lg:p-14 grid lg:grid-cols-2 gap-10">
            <div>
              <SectionLabel>Infrastructure</SectionLabel>
              <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-5">
                모델 학습부터
                <br />
                <span className="text-[#7FD67F]">서비스 운영까지 한 팀</span>
              </h2>
              <p className="text-white/55 text-base leading-relaxed mb-6">
                프시타는 NVIDIA B200 GPU를 지원받는 국가 AI 프로젝트에서 도메인 특화 언어 모델을 직접 학습하고 있습니다.
                데이터 정제부터 합성 데이터 생성, 학습과 평가까지 같은 팀이 맡습니다.
              </p>
              <div className="flex flex-wrap gap-2">
                {["NVIDIA B200 × 2", "도메인 특화 sLLM", "합성 데이터 파이프라인"].map((t) => (
                  <span key={t} className="font-mono text-xs text-[#7FD67F] bg-[#7FD67F]/10 border border-[#7FD67F]/25 px-3 py-1.5 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 content-start">
              {[
                { icon: Scale, t: "학습 · 평가 데이터 분리", d: "학습에 쓰지 않은 평가셋으로만 성능을 판단합니다." },
                { icon: BookOpen, t: "유형별 벤치마크", d: "객관식 · 단답형 · 장문형과 업무 시나리오를 나눠 잽니다." },
                { icon: Sparkles, t: "LLM 판정 평가", d: "정답이 하나가 아닌 답변은 평가 기준을 정해 모델이 채점합니다." },
                { icon: Timer, t: "비용 · 지연 측정", d: "정확도와 함께 응답 시간과 운영 비용을 같이 봅니다." },
              ].map((x, i) => {
                const Icon = x.icon;
                return (
                  <motion.div
                    key={x.t}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                  >
                    <Icon size={18} className="text-[#7FD67F] mb-3" />
                    <p className="text-white font-semibold text-sm mb-1">{x.t}</p>
                    <p className="text-white/50 text-xs leading-relaxed">{x.d}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-5">
            <Link
              href="/services/quaker"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 hover:border-[#7FD67F]/30 transition-colors"
            >
              <p className="text-white/40 text-xs font-semibold tracking-[0.18em] uppercase mb-3">Service 01</p>
              <p className="text-white text-2xl font-bold mb-2">
                Quaker <span className="text-[#7FD67F]/70 text-lg">퀘이커</span>
              </p>
              <p className="text-white/50 text-sm mb-6">AX 서비스의 재료가 되는 데이터 정제</p>
              <span className="inline-flex items-center gap-2 text-[#7FD67F] text-sm font-semibold">
                <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" /> 서비스 보기
              </span>
            </Link>
            <Link
              href="/services/conure"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 hover:border-[#7FD67F]/30 transition-colors"
            >
              <p className="text-white/40 text-xs font-semibold tracking-[0.18em] uppercase mb-3">Service 02</p>
              <p className="text-white text-2xl font-bold mb-2">
                Conure <span className="text-[#7FD67F]/70 text-lg">코뉴어</span>
              </p>
              <p className="text-white/50 text-sm mb-6">사내 어시스턴트의 근거 답변 엔진, RAG</p>
              <span className="inline-flex items-center gap-2 text-[#7FD67F] text-sm font-semibold">
                <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" /> 서비스 보기
              </span>
            </Link>
            <Link
              href="/#contact"
              className="group rounded-2xl p-8 bg-[#7FD67F] text-[#0D1B2A] hover:bg-[#8fe08f] transition-colors"
            >
              <p className="text-[#0D1B2A]/60 text-xs font-semibold tracking-[0.18em] uppercase mb-3">Contact</p>
              <p className="text-2xl font-bold mb-2">우리 회사 안에서 쓸 AX 서비스가 필요하신가요?</p>
              <p className="text-[#0D1B2A]/70 text-sm mb-6">바꾸고 싶은 업무와 보안 요건을 알려주시면 FDE가 현장에서 함께 설계합니다.</p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                문의하기 <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
