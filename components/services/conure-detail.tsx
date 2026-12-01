"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Brain,
  CircleHelp,
  ClipboardCheck,
  FileSearch,
  FileText,
  Filter,
  GitCompareArrows,
  Layers,
  MessageSquareQuote,
  Quote,
  Scale,
  Search,
  ShieldAlert,
  Shuffle,
  SplitSquareHorizontal,
  Target,
  type LucideIcon,
} from "lucide-react";
import { ease, fadeUp, SectionLabel } from "./shared";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const causes = [
  {
    no: "01",
    icon: MessageSquareQuote,
    title: "모델은 언제나 답하도록 학습됩니다",
    body: "LLM은 질문을 받으면 답을 만들어 내도록 훈련되어 있습니다. 근거가 없어도 그럴듯한 문장을 생성합니다.",
  },
  {
    no: "02",
    icon: CircleHelp,
    title: "무엇을 모르는지 스스로 알지 못합니다",
    body: "모델에게는 자기가 아는 것과 모르는 것을 구분하는 감각이 없습니다. 모르는 질문에도 확신에 찬 말투로 답합니다.",
  },
  {
    no: "03",
    icon: GitCompareArrows,
    title: "기억과 문서가 충돌합니다",
    body: "모델이 학습 때 외운 지식과 지금 주어진 문서의 내용이 다르면, 어느 쪽을 따라야 할지 흔들립니다.",
  },
];

const pipeline: { icon: LucideIcon; title: string; en: string; body: string }[] = [
  { icon: Search, title: "질문 이해", en: "Query", body: "질문의 의도와 핵심 조건을 파악합니다." },
  { icon: FileSearch, title: "문서 검색", en: "Retrieve", body: "Quaker로 정제된 지식 DB에서 후보 문서를 찾습니다." },
  { icon: Filter, title: "근거 선별", en: "Filter", body: "여러 후보 중 지금 질문에 해당하는 문서만 남깁니다." },
  { icon: Scale, title: "충돌 판단", en: "Resolve", body: "모델의 기억과 문서가 다르면 정해진 정책대로 처리합니다." },
  { icon: Quote, title: "출처와 함께 답변", en: "Generate", body: "답변의 각 문장에 근거 문서와 위치를 붙입니다." },
  { icon: ClipboardCheck, title: "정확도 평가", en: "Evaluate", body: "분리된 테스트셋으로 답변이 맞는지 자동 채점합니다." },
];

const trainingData = [
  {
    icon: BookOpenCheck,
    tag: "Grounded QA",
    title: "문서 기반 질의응답 데이터",
    body: "행정 · 기술 · 도서 문서처럼 실제 문서와 질문, 정답을 묶어 근거에서 답을 찾는 능력을 학습시킵니다.",
  },
  {
    icon: Layers,
    tag: "Noisy Context",
    title: "노이즈 문서 섞기",
    body: "정답 문서 사이에 관련 없는 문서를 함께 넣어, 필요한 문서만 골라 읽는 능력을 기릅니다.",
  },
  {
    icon: Shuffle,
    tag: "Knowledge Conflict",
    title: "지식 충돌 데이터",
    body: "문서 속 사실을 일부러 바꿔 모델의 기억과 다르게 만든 뒤, 주어진 문서를 기준으로 답하도록 학습시킵니다.",
  },
  {
    icon: Target,
    tag: "Verifiable Answer",
    title: "검증 가능한 정답 형식",
    body: "정답을 정해진 형식으로 내도록 만들어, 맞았는지 틀렸는지 사람 없이도 자동으로 채점할 수 있게 합니다.",
  },
];

const research = [
  { name: "AdaCAD", desc: "문서와 모델 지식이 충돌하는 정도에 따라 디코딩을 조절" },
  { name: "ParamMute", desc: "기억을 담당하는 내부 층을 억제해 문서에 충실한 답변 유도" },
  { name: "KnowPO", desc: "상황에 맞는 지식을 고르도록 선호도 최적화로 학습" },
];

/* ------------------------------------------------------------------ */
/* Hero visual: question → documents → answer with citations          */
/* ------------------------------------------------------------------ */

const heroDocs = [
  { name: "운영규정.pdf", loc: "p.14", hit: true },
  { name: "2025_회의록.pptx", loc: "slide 3", hit: false },
  { name: "점검기록.xlsx", loc: "Sheet1!C22", hit: true },
  { name: "교육영상.mp4", loc: "12:08", hit: false },
];

function HeroChat() {
  const reduce = useReducedMotion();
  return (
    <div className="relative w-full max-w-[540px] mx-auto space-y-3">
      {/* Question */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6, ease }}
        className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-white/[0.08] border border-white/10 px-4 py-3"
      >
        <p className="text-white text-sm">설비 B의 정기 점검 주기는 어떻게 되나요?</p>
      </motion.div>

      {/* Retrieved docs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6, ease }}
        className="rounded-2xl border border-white/10 bg-white/[0.03] p-3"
      >
        <div className="flex items-center gap-2 px-1 mb-2">
          <Search size={13} className="text-[#7FD67F]" />
          <span className="text-[11px] text-white/45">문서 4건 검색 · 근거 2건 선별</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {heroDocs.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: d.hit ? 1 : 0.35 }}
              transition={{ delay: 1 + i * 0.12, duration: 0.5 }}
              className={`rounded-lg px-2.5 py-2 border text-[11px] ${
                d.hit ? "border-[#7FD67F]/40 bg-[#7FD67F]/[0.08]" : "border-white/[0.06] bg-white/[0.02] line-through decoration-white/30"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <FileText size={11} className={d.hit ? "text-[#7FD67F]" : "text-white/40"} />
                <span className={`truncate ${d.hit ? "text-white" : "text-white/50"}`}>{d.name}</span>
              </div>
              <span className="font-mono text-[10px] text-white/35">{d.loc}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Answer */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.6, ease }}
        className="w-fit max-w-[92%] rounded-2xl rounded-bl-md border border-[#7FD67F]/30 bg-[#7FD67F]/[0.06] px-4 py-3.5 shadow-[0_0_60px_rgba(127,214,127,0.10)]"
      >
        <div className="flex items-center gap-1.5 mb-2">
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-[#7FD67F]"
            animate={reduce ? {} : { opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <span className="text-[11px] text-[#7FD67F] font-semibold">Conure</span>
        </div>
        <p className="text-white/85 text-sm leading-relaxed">
          설비 B는 <span className="text-white font-semibold">월 1회</span> 정기 점검합니다.
          <Cite n={1} /> 최근 점검은 3월 2일에 이루어졌습니다.
          <Cite n={2} />
        </p>
        <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-white/45 font-mono">
          <span>[1] 운영규정.pdf · p.14</span>
          <span>[2] 점검기록.xlsx · Sheet1!C22</span>
        </div>
      </motion.div>
    </div>
  );
}

function Cite({ n }: { n: number }) {
  return (
    <sup className="ml-0.5 mr-1 inline-flex items-center justify-center w-4 h-4 rounded bg-[#7FD67F]/20 text-[#7FD67F] text-[9px] font-bold align-super">
      {n}
    </sup>
  );
}

/* ------------------------------------------------------------------ */
/* Ideal vs reality                                                    */
/* ------------------------------------------------------------------ */

function DocStack({ count, hits, label }: { count: number; hits: number[]; label: string }) {
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-6 min-h-[220px]">
      <div className="flex flex-col gap-2">
        {Array.from({ length: count }).map((_, i) => {
          const hit = hits.includes(i);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.45, ease }}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2 w-28 sm:w-56 ${
                hit ? "border-[#7FD67F]/45 bg-[#7FD67F]/[0.10]" : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <FileText size={14} className={hit ? "text-[#7FD67F]" : "text-white/30"} />
              <span className={`h-1.5 flex-1 rounded-full ${hit ? "bg-[#7FD67F]/60" : "bg-white/10"}`} />
            </motion.div>
          );
        })}
      </div>
      <ArrowRight size={20} className="text-[#7FD67F]/60 flex-shrink-0" />
      <div className="rounded-2xl border border-[#7FD67F]/30 bg-[#7FD67F]/[0.06] px-3 sm:px-4 py-4 text-center w-20 sm:w-28">
        <Brain size={22} className="text-[#7FD67F] mx-auto mb-2" />
        <span className="text-xs text-white/70 leading-snug block">{label}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Knowledge conflict                                                  */
/* ------------------------------------------------------------------ */

function ConflictVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <div className="grid sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-4 items-center mb-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-2xl border border-amber-300/25 bg-amber-300/[0.05] p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <Brain size={16} className="text-amber-200" />
            <span className="text-amber-200 text-xs font-semibold tracking-wide">모델의 기억 · Parametric</span>
          </div>
          <p className="text-white/80 text-sm leading-relaxed">
            “점검 주기는 <span className="font-semibold text-amber-200">분기 1회</span>입니다.”
          </p>
          <p className="text-white/35 text-[11px] mt-2">학습 당시의 오래된 일반 지식</p>
        </motion.div>

        <div className="flex sm:flex-col items-center justify-center gap-1" aria-hidden>
          <motion.div
            animate={reduce ? {} : { scale: [1, 1.15, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="w-10 h-10 rounded-full bg-rose-400/15 border border-rose-400/30 flex items-center justify-center"
          >
            <ShieldAlert size={17} className="text-rose-300" />
          </motion.div>
          <span className="text-[10px] text-rose-300/80 font-semibold">충돌</span>
        </div>

        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-2xl border border-[#7FD67F]/30 bg-[#7FD67F]/[0.06] p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <FileText size={16} className="text-[#7FD67F]" />
            <span className="text-[#7FD67F] text-xs font-semibold tracking-wide">조직 문서 · Retrieval</span>
          </div>
          <p className="text-white/80 text-sm leading-relaxed">
            “2026년부터 점검 주기를 <span className="font-semibold text-[#7FD67F]">월 1회</span>로 변경한다.”
          </p>
          <p className="text-white/35 text-[11px] mt-2">운영규정.pdf · p.14 · 최신 개정</p>
        </motion.div>
      </div>

      <p className="text-white/50 text-sm mb-4">
        이런 상황에서 어떻게 답할지 <span className="text-white font-semibold">미리 정책으로 정의</span>해 둡니다.
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        {[
          {
            title: "제공된 문서를 우선",
            en: "Retrieval-over-parametric",
            answer: "규정에 따라 월 1회 점검합니다. [1]",
            note: "사내 규정 · 최신 정책처럼 문서가 정답인 업무",
            primary: true,
          },
          {
            title: "두 내용을 모두 안내",
            en: "Present both",
            answer: "일반적으로는 분기 1회지만, 귀사 규정은 월 1회입니다. [1]",
            note: "기준이 여러 개이거나 판단을 사람이 내려야 하는 업무",
            primary: false,
          },
        ].map((p, i) => (
          <motion.div
            key={p.title}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`rounded-2xl border p-5 ${p.primary ? "border-[#7FD67F]/35 bg-[#7FD67F]/[0.05]" : "border-white/10 bg-white/[0.03]"}`}
          >
            <p className="font-mono text-[10px] text-white/35 mb-1">{p.en}</p>
            <p className={`font-bold text-base mb-3 ${p.primary ? "text-[#7FD67F]" : "text-white"}`}>{p.title}</p>
            <div className="rounded-xl bg-[#0D1B2A]/70 border border-white/[0.06] px-3.5 py-2.5 text-white/80 text-sm mb-3">
              {p.answer}
            </div>
            <p className="text-white/45 text-xs">적합한 경우 · {p.note}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Answer vs refuse demo                                               */
/* ------------------------------------------------------------------ */

function GroundingDemo() {
  return (
    <div className="grid md:grid-cols-2 gap-5">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="rounded-2xl border border-[#7FD67F]/30 bg-[#7FD67F]/[0.04] p-6"
      >
        <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#7FD67F]">근거가 있을 때</span>
        <p className="mt-4 text-white/45 text-xs">Q. 신규 입사자 보안 교육은 언제 받나요?</p>
        <p className="mt-2 text-white/85 text-sm leading-relaxed">
          입사 후 <span className="text-white font-semibold">2주 이내</span>에 온라인 보안 교육을 이수해야 합니다.
          <Cite n={1} />
        </p>
        <div className="mt-4 rounded-lg bg-white/[0.04] border border-white/[0.06] px-3 py-2 font-mono text-[11px] text-white/50">
          [1] 인사규정.pdf · 제12조 · p.6
        </div>
      </motion.div>
      <motion.div
        custom={1}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
      >
        <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/50">근거가 없을 때</span>
        <p className="mt-4 text-white/45 text-xs">Q. 내년 성과급 지급률은 얼마인가요?</p>
        <p className="mt-2 text-white/85 text-sm leading-relaxed">
          제공된 문서에서 내년 성과급 지급률에 대한 내용을 찾을 수 없습니다. 지어내지 않고, 담당 부서 확인을 안내합니다.
        </p>
        <div className="mt-4 rounded-lg bg-white/[0.04] border border-white/[0.06] px-3 py-2 font-mono text-[11px] text-white/40">
          근거 문서 0건 · 답변 보류
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function ConureDetail() {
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
                Service 02 · RAG
              </motion.p>
              <motion.p custom={1} variants={fadeUp} className="text-white/60 text-lg font-semibold mb-3">
                Conure <span className="text-[#7FD67F]/70">코뉴어</span>
              </motion.p>
              <motion.h1 custom={2} variants={fadeUp} className="text-4xl lg:text-6xl font-bold text-white leading-[1.15] mb-6">
                찾아서 읽고,
                <br />
                <span className="text-[#7FD67F]">근거로 답합니다</span>
              </motion.h1>
              <motion.p custom={3} variants={fadeUp} className="text-white/55 text-base lg:text-lg leading-relaxed max-w-xl mb-8">
                Conure는 조직의 문서에서 근거를 찾아 답하는 RAG입니다. 답변마다 출처를 붙이고,
                문서에 없는 내용은 지어내지 않습니다. 그래서 왜 그렇게 답했는지 언제든 확인할 수 있습니다.
              </motion.p>
              <motion.div custom={4} variants={fadeUp} className="flex flex-wrap gap-2">
                {["출처 기반 답변", "노이즈 문서 필터링", "지식 충돌 정책", "환각 억제", "정확도 자동 평가"].map((t) => (
                  <span key={t} className="text-xs text-white/60 bg-white/[0.06] border border-white/10 px-3 py-1.5 rounded-full">
                    {t}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            <HeroChat />
          </div>
        </div>
      </section>

      {/* Hallucination causes */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>Why Conure</SectionLabel>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
              AI는 왜
              <br />
              <span className="text-[#7FD67F]">그럴듯하게 틀릴까요?</span>
            </h2>
            <p className="text-white/50 lg:text-right text-base leading-relaxed">
              환각(Hallucination)에는 세 가지 원인이 있습니다.
              <br />
              Conure는 이 세 가지를 각각 다룹니다.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {causes.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={c.no}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-7 overflow-hidden"
                >
                  <span className="absolute -top-3 right-4 text-[5.5rem] font-extrabold text-white/[0.04] leading-none select-none" aria-hidden>
                    {c.no}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-[#7FD67F]/15 flex items-center justify-center mb-5">
                    <Icon size={20} className="text-[#7FD67F]" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2 leading-snug">{c.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{c.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ideal vs reality */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>Retrieve · Filter</SectionLabel>
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-12">
            현실의 검색 결과는
            <br />
            <span className="text-[#7FD67F]">늘 노이즈가 섞여 있습니다</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <p className="text-white/40 text-xs font-semibold tracking-[0.18em] uppercase mb-2">이상적인 상황</p>
              <p className="text-white font-bold text-lg mb-6">질문에 딱 맞는 문서 한 건</p>
              <DocStack count={1} hits={[0]} label="답변" />
            </div>
            <div className="rounded-2xl border border-[#7FD67F]/25 bg-[#7FD67F]/[0.03] p-6 sm:p-8">
              <p className="text-[#7FD67F] text-xs font-semibold tracking-[0.18em] uppercase mb-2">현실적인 상황</p>
              <p className="text-white font-bold text-lg mb-6">비슷해 보이는 문서 여러 건</p>
              <DocStack count={5} hits={[1, 3]} label="근거만 골라 답변" />
            </div>
          </div>
          <p className="text-white/45 text-sm mt-5">
            Conure는 검색된 여러 문서 중 <span className="text-white">지금 질문에 해당하는 문서만 골라</span> 읽도록 학습됩니다.
          </p>
        </div>
      </section>

      {/* Knowledge conflict */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>Knowledge Conflict</SectionLabel>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
              모델의 기억과 문서가
              <br />
              <span className="text-[#7FD67F]">다르게 말할 때</span>
            </h2>
            <p className="text-white/50 lg:text-right text-base leading-relaxed">
              대부분의 RAG가 놓치는 지점입니다.
              <br />
              어느 쪽을 따를지 정해 두지 않으면 답이 흔들립니다.
            </p>
          </div>
          <ConflictVisual />
        </div>
      </section>

      {/* Pipeline */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>Pipeline</SectionLabel>
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-14">
            질문에서 근거 있는 답변까지
          </h2>
          <div className="relative">
            <motion.div
              className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-px bg-gradient-to-r from-[#7FD67F]/10 via-[#7FD67F]/60 to-[#7FD67F]/10 origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease }}
              aria-hidden
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6">
              {pipeline.map((s, i) => {
                const Icon = s.icon;
                const highlight = s.en === "Filter" || s.en === "Resolve";
                return (
                  <motion.div
                    key={s.title}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                  >
                    <div
                      className={`relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border ${
                        highlight ? "bg-[#7FD67F] border-[#7FD67F]" : "bg-[#0f2318] border-[#7FD67F]/35"
                      }`}
                    >
                      <Icon size={22} className={highlight ? "text-[#0D1B2A]" : "text-[#7FD67F]"} />
                    </div>
                    <p className="font-mono text-[11px] text-white/35 mb-1">
                      0{i + 1} · {s.en}
                    </p>
                    <h3 className={`font-bold text-lg mb-2 ${highlight ? "text-[#7FD67F]" : "text-white"}`}>{s.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{s.body}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Grounding demo */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>Grounded Answer</SectionLabel>
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-12">
            아는 것은 출처와 함께,
            <br />
            <span className="text-[#7FD67F]">모르는 것은 모른다고</span>
          </h2>
          <GroundingDemo />
          <p className="text-white/30 text-xs mt-4">화면 속 질문과 문서는 이해를 돕기 위한 예시입니다.</p>
        </div>
      </section>

      {/* Training data + research */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-10 lg:p-14">
            <SectionLabel>RAG Fine-tuning</SectionLabel>
            <div className="grid lg:grid-cols-2 gap-6 lg:gap-14 mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                검색만 붙이지 않고,
                <br />
                <span className="text-[#7FD67F]">근거로 답하는 모델을 학습시킵니다</span>
              </h2>
              <p className="text-white/55 text-base leading-relaxed lg:pt-2">
                검색 결과를 프롬프트에 넣는 것만으로는 노이즈와 지식 충돌을 이겨내기 어렵습니다.
                프시타는 이 능력을 기르기 위한 학습 데이터를 직접 만들고, 모델을 RAG에 맞게 파인튜닝합니다.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 mb-12">
              {trainingData.map((d, i) => {
                const Icon = d.icon;
                return (
                  <motion.div
                    key={d.title}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#7FD67F]/15 flex items-center justify-center flex-shrink-0">
                      <Icon size={21} className="text-[#7FD67F]" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] text-[#7FD67F]/70 mb-1">{d.tag}</p>
                      <h3 className="text-white font-bold text-lg mb-2">{d.title}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{d.body}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-6 items-start">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <SplitSquareHorizontal size={16} className="text-[#7FD67F]" />
                  <p className="text-white font-bold">유형별로 나눠 평가합니다</p>
                </div>
                <p className="text-white/50 text-sm leading-relaxed">
                  학습에 쓰지 않은 테스트셋을 따로 두고, 일반 문서 질의응답과 지식 충돌 상황을 나눠 정확도를 잽니다.
                  정답은 자동으로 검증해 사람의 감에 기대지 않습니다.
                </p>
              </div>
              <div>
                <p className="text-white/40 text-xs font-semibold tracking-[0.18em] uppercase mb-3">반영한 최신 연구</p>
                <div className="grid sm:grid-cols-3 gap-3">
                  {research.map((r) => (
                    <div key={r.name} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                      <p className="text-[#7FD67F] font-mono text-sm font-semibold mb-1.5">{r.name}</p>
                      <p className="text-white/50 text-xs leading-relaxed">{r.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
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
              <p className="text-white/40 text-xs font-semibold tracking-[0.18em] uppercase mb-3">Prev · Service 01</p>
              <p className="text-white text-2xl font-bold mb-2">
                Quaker <span className="text-[#7FD67F]/70 text-lg">퀘이커</span>
              </p>
              <p className="text-white/50 text-sm mb-6">Conure가 읽는 지식 DB를 만드는 데이터 정제</p>
              <span className="inline-flex items-center gap-2 text-[#7FD67F] text-sm font-semibold">
                <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" /> 서비스 보기
              </span>
            </Link>
            <Link
              href="/services/caique"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 hover:border-[#7FD67F]/30 transition-colors"
            >
              <p className="text-white/40 text-xs font-semibold tracking-[0.18em] uppercase mb-3">Next · Service 03</p>
              <p className="text-white text-2xl font-bold mb-2">
                Caique <span className="text-[#7FD67F]/70 text-lg">카이큐</span>
              </p>
              <p className="text-white/50 text-sm mb-6">회사 안에서 돌아가는 온프레미스 AX 서비스</p>
              <span className="inline-flex items-center gap-2 text-[#7FD67F] text-sm font-semibold">
                서비스 보기 <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link
              href="/#contact"
              className="group rounded-2xl p-8 bg-[#7FD67F] text-[#0D1B2A] hover:bg-[#8fe08f] transition-colors"
            >
              <p className="text-[#0D1B2A]/60 text-xs font-semibold tracking-[0.18em] uppercase mb-3">Contact</p>
              <p className="text-2xl font-bold mb-2">우리 문서로 답하는 AI가 필요하신가요?</p>
              <p className="text-[#0D1B2A]/70 text-sm mb-6">어떤 질문에 답해야 하는지 알려주시면 함께 설계합니다.</p>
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
