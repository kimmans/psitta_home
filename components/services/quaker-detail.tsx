"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  Check,
  Copy,
  Database,
  Eraser,
  FileSpreadsheet,
  FileStack,
  FileText,
  FileVideo,
  History,
  Network,
  PenLine,
  Presentation,
  RotateCcw,
  ScanText,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Split,
  UserCheck,
  X,
  type LucideIcon,
} from "lucide-react";

const ACCENT = "#7FD67F";
const ease = [0.25, 0.46, 0.45, 0.94] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease },
  }),
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="w-8 h-0.5 bg-[#7FD67F]" />
      <span className="text-[#7FD67F] text-sm font-semibold tracking-[0.2em] uppercase">
        {children}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type Source = {
  icon: LucideIcon;
  ext: string;
  name: string;
  extracts: string[];
  locator: string;
};

const sources: Source[] = [
  {
    icon: FileText,
    ext: "PDF",
    name: "보고서 · 매뉴얼",
    extracts: ["본문 텍스트", "표 구조", "각주 · 도식 캡션"],
    locator: "p.12",
  },
  {
    icon: FileSpreadsheet,
    ext: "XLSX",
    name: "엑셀 · 운영 기록",
    extracts: ["시트 · 셀 관계", "수식 결과값", "단위 · 날짜 표준화"],
    locator: "Sheet2!B14",
  },
  {
    icon: Presentation,
    ext: "PPTX",
    name: "발표 · 교육 자료",
    extracts: ["슬라이드 텍스트", "도식 설명", "발표자 노트"],
    locator: "slide 7",
  },
  {
    icon: FileVideo,
    ext: "MP4",
    name: "강의 · 현장 영상",
    extracts: ["음성 STT 전사", "장면 프레임", "타임스탬프"],
    locator: "03:42",
  },
];

const problems = [
  {
    icon: FileStack,
    title: "흩어진 데이터",
    body: "문서, 엑셀, 슬라이드, 영상이 부서와 개인 폴더에 따로 있습니다. AI는 이 데이터를 한 번에 읽지 못합니다.",
  },
  {
    icon: Copy,
    title: "중복된 데이터",
    body: "같은 내용의 최종본, 수정본, 복사본이 여러 개라서 AI가 어느 것이 맞는지 판단하지 못합니다.",
  },
  {
    icon: CircleGap,
    title: "부족한 데이터",
    body: "중요한 상황일수록 기록이 적습니다. 데이터가 모자라면 모델은 그 상황을 배우지 못합니다.",
  },
  {
    icon: Eraser,
    title: "오염된 데이터",
    body: "오탈자, 단위 불일치, 깨진 표, 잡음 섞인 음성이 그대로 들어가면 AI의 답도 그만큼 틀립니다.",
  },
];

const steps = [
  {
    icon: Boxes,
    title: "수집",
    en: "Collect",
    items: ["PDF · 엑셀 · PPT · 영상", "부서별 저장소 연결", "원본 보존"],
  },
  {
    icon: ScanText,
    title: "파싱 · 추출",
    en: "Parse",
    items: ["표 · 도식 구조 인식", "영상 음성 STT 전사", "슬라이드 노트 추출"],
  },
  {
    icon: Eraser,
    title: "클리닝",
    en: "Clean",
    items: ["중복 데이터 제거", "단위 · 날짜 표준화", "노이즈 · 오류 정정"],
  },
  {
    icon: Sparkles,
    title: "합성",
    en: "Synthesize",
    items: ["부족한 사례 보강", "질의응답 쌍 생성", "합성 표시 · 분리 관리"],
  },
  {
    icon: UserCheck,
    title: "전문가 검수",
    en: "Review",
    items: ["도메인 전문가 확인", "승인 · 수정 · 반려", "검수 이력 기록"],
  },
  {
    icon: Database,
    title: "임베딩 · DB화",
    en: "Embed",
    items: ["청킹 · 임베딩", "벡터 DB 적재", "출처 메타데이터 연결"],
  },
];

const deliverables = [
  {
    icon: Database,
    title: "벡터 데이터베이스",
    body: "임베딩된 지식이 출처와 함께 저장되어 RAG와 검색에 바로 연결됩니다.",
  },
  {
    icon: FileStack,
    title: "정제 데이터셋",
    body: "중복과 오류를 걷어낸 원천 데이터와 합성 데이터를 구분해 제공합니다.",
  },
  {
    icon: Network,
    title: "메타데이터 스키마",
    body: "문서 유형, 출처 위치, 작성 시점, 검수 상태를 담는 데이터 사전을 함께 설계합니다.",
  },
  {
    icon: History,
    title: "품질 · 검수 리포트",
    body: "어떤 데이터가 누구의 검수를 거쳐 들어갔는지 추적할 수 있는 이력을 남깁니다.",
  },
];

/* lucide has no "gap" glyph that reads well here, so draw a small one. */
function CircleGap({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" strokeDasharray="2.5 2.5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Hero visual: four source files flow into one database              */
/* ------------------------------------------------------------------ */

function HeroFlow() {
  const reduce = useReducedMotion();
  const ys = [40, 120, 200, 280];

  return (
    <div className="relative w-full max-w-[560px] mx-auto aspect-[56/32]">
      <svg viewBox="0 0 560 320" className="absolute inset-0 w-full h-full" aria-hidden>
        <defs>
          <linearGradient id="q-line" x1="0" x2="1">
            <stop offset="0%" stopColor={ACCENT} stopOpacity="0.05" />
            <stop offset="100%" stopColor={ACCENT} stopOpacity="0.55" />
          </linearGradient>
        </defs>
        {ys.map((y, i) => (
          <g key={y}>
            <path
              d={`M150 ${y} C 260 ${y}, 290 160, 390 160`}
              stroke="url(#q-line)"
              strokeWidth="1.5"
              fill="none"
            />
            {!reduce && (
              <circle r="3.5" fill={ACCENT} opacity="0">
                <animateMotion
                  dur="2.4s"
                  begin={`${i * 0.55}s`}
                  repeatCount="indefinite"
                  path={`M150 ${y} C 260 ${y}, 290 160, 390 160`}
                />
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  dur="2.4s"
                  begin={`${i * 0.55}s`}
                  repeatCount="indefinite"
                />
              </circle>
            )}
          </g>
        ))}
      </svg>

      {/* Source chips */}
      {sources.map((s, i) => {
        const Icon = s.icon;
        return (
          <div
            key={s.ext}
            className="absolute left-0 -translate-y-1/2"
            style={{ top: `${(ys[i] / 320) * 100}%`, width: "27%" }}
          >
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease }}
              className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] backdrop-blur px-3 py-2"
            >
              <Icon size={16} className="text-[#7FD67F] flex-shrink-0" />
              <span className="text-white text-xs font-semibold tracking-wide">{s.ext}</span>
            </motion.div>
          </div>
        );
      })}

      {/* Database */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.7, ease }}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[30%] rounded-2xl border border-[#7FD67F]/30 bg-[#7FD67F]/[0.07] p-3 shadow-[0_0_60px_rgba(127,214,127,0.15)]"
      >
        <div className="flex items-center gap-1.5 mb-2.5">
          <Database size={14} className="text-[#7FD67F]" />
          <span className="text-white text-[11px] font-semibold">Knowledge DB</span>
        </div>
        <div className="space-y-1.5">
          {[0, 1, 2, 3, 4].map((r) => (
            <motion.div
              key={r}
              className="flex items-center gap-1"
              animate={reduce ? {} : { opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: r * 0.3 }}
            >
              {[0, 1, 2, 3, 4, 5].map((c) => (
                <span
                  key={c}
                  className="h-1.5 flex-1 rounded-full"
                  style={{ background: `rgba(127,214,127,${0.18 + ((r * 7 + c * 3) % 10) / 16})` }}
                />
              ))}
            </motion.div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center gap-1 text-[10px] text-[#7FD67F]">
          <ShieldCheck size={11} /> 전문가 검수 완료
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Before / After table                                                */
/* ------------------------------------------------------------------ */

type Row = { date: string; item: string; value: string; note?: "dup" | "missing" | "typo" | "synth" | "ok" };

const beforeRows: Row[] = [
  { date: "2026.3.1", item: "설비 A 점검", value: "정상", note: "ok" },
  { date: "26-03-01", item: "설비A 점검", value: "정상", note: "dup" },
  { date: "2026/03/02", item: "설비 B 점검", value: "", note: "missing" },
  { date: "2026.3.3", item: "설비 C 점겁", value: "이상(소음)", note: "typo" },
];

const afterRows: Row[] = [
  { date: "2026-03-01", item: "설비 A 점검", value: "정상", note: "ok" },
  { date: "2026-03-02", item: "설비 B 점검", value: "정상", note: "synth" },
  { date: "2026-03-03", item: "설비 C 점검", value: "이상 · 소음", note: "ok" },
];

function NoteBadge({ note }: { note?: Row["note"] }) {
  if (note === "dup") return <span className="text-[10px] text-rose-300 bg-rose-400/10 px-1.5 py-0.5 rounded">중복</span>;
  if (note === "missing") return <span className="text-[10px] text-amber-300 bg-amber-400/10 px-1.5 py-0.5 rounded">결측</span>;
  if (note === "typo") return <span className="text-[10px] text-amber-300 bg-amber-400/10 px-1.5 py-0.5 rounded">오탈자</span>;
  if (note === "synth") return <span className="text-[10px] text-sky-300 bg-sky-400/10 px-1.5 py-0.5 rounded">합성 · 검수</span>;
  return <Check size={13} className="text-[#7FD67F]" />;
}

function DataTable({ title, rows, tone }: { title: string; rows: Row[]; tone: "before" | "after" }) {
  return (
    <div
      className={`rounded-2xl border p-5 h-full ${
        tone === "after" ? "border-[#7FD67F]/30 bg-[#7FD67F]/[0.04]" : "border-white/10 bg-white/[0.03]"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <span className={`text-xs font-semibold tracking-[0.18em] uppercase ${tone === "after" ? "text-[#7FD67F]" : "text-white/40"}`}>
          {title}
        </span>
        <span className="text-[11px] text-white/30">{rows.length} rows</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px] min-w-[300px]">
          <thead>
            <tr className="text-white/35 text-[11px]">
              <th className="font-medium pb-2 pr-3">날짜</th>
              <th className="font-medium pb-2 pr-3">항목</th>
              <th className="font-medium pb-2 pr-3">결과</th>
              <th className="font-medium pb-2 w-16" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr
                key={i}
                className={`border-t border-white/[0.06] ${r.note === "dup" ? "line-through decoration-rose-300/60 text-white/35" : "text-white/75"}`}
              >
                <td className="py-2.5 pr-3 font-mono text-[12px]">{r.date}</td>
                <td className="py-2.5 pr-3">{r.item}</td>
                <td className="py-2.5 pr-3">
                  {r.value || <span className="inline-block w-10 h-3 rounded bg-white/10 align-middle" />}
                </td>
                <td className="py-2.5">
                  <NoteBadge note={r.note} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Case study: four formats into one DB                                */
/* ------------------------------------------------------------------ */

function CaseFlow() {
  const reduce = useReducedMotion();
  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_80px_minmax(0,1fr)] gap-6 lg:gap-0 items-center">
      {/* Sources */}
      <div className="grid sm:grid-cols-2 gap-4">
        {sources.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.ext}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#7FD67F]/15 flex items-center justify-center">
                  <Icon size={18} className="text-[#7FD67F]" />
                </div>
                <span className="font-mono text-[11px] text-white/40 border border-white/10 rounded-full px-2 py-0.5">
                  .{s.ext.toLowerCase()}
                </span>
              </div>
              <p className="text-white font-semibold text-sm mb-2">{s.name}</p>
              <ul className="space-y-1">
                {s.extracts.map((e) => (
                  <li key={e} className="text-white/50 text-xs flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-[#7FD67F]/70" />
                    {e}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      {/* Connector */}
      <div className="flex lg:flex-col items-center justify-center gap-2 py-2" aria-hidden>
        {[0, 1, 2].map((d) => (
          <motion.span
            key={d}
            className="w-2 h-2 rounded-full bg-[#7FD67F]"
            animate={reduce ? {} : { opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: d * 0.25 }}
          />
        ))}
        <ArrowRight size={18} className="text-[#7FD67F] rotate-90 lg:rotate-0" />
      </div>

      {/* DB records */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="rounded-2xl border border-[#7FD67F]/30 bg-[#0a1622] p-5 shadow-[0_0_80px_rgba(127,214,127,0.08)]"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Database size={16} className="text-[#7FD67F]" />
            <span className="text-white text-sm font-semibold">Knowledge DB</span>
          </div>
          <span className="text-[10px] text-white/35 font-mono">vector · metadata</span>
        </div>
        <div className="space-y-2.5">
          {sources.map((s, i) => (
            <motion.div
              key={s.ext}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.5, ease }}
              className="rounded-xl bg-white/[0.04] border border-white/[0.06] px-3.5 py-2.5"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[11px] text-white/60 truncate">
                  source: {s.ext.toLowerCase()} · {s.locator}
                </span>
                <span className="flex items-center gap-1 text-[10px] text-[#7FD67F] flex-shrink-0">
                  <ShieldCheck size={11} /> 검수 승인
                </span>
              </div>
              <div className="flex gap-[3px]">
                {Array.from({ length: 16 }).map((_, k) => (
                  <span
                    key={k}
                    className="h-1.5 flex-1 rounded-sm"
                    style={{ background: `rgba(127,214,127,${0.12 + ((i * 5 + k * 7) % 11) / 14})` }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        <p className="mt-4 text-[11px] text-white/35 leading-relaxed">
          모든 조각(chunk)은 원본 파일의 위치와 검수 상태를 함께 가지고 저장됩니다.
        </p>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Expert review loop                                                  */
/* ------------------------------------------------------------------ */

function ReviewLoop() {
  const outcomes = [
    { icon: Check, label: "승인", desc: "품질 기준을 통과한 데이터만 DB에 적재", color: "text-[#7FD67F]", bg: "bg-[#7FD67F]/12 border-[#7FD67F]/30" },
    { icon: PenLine, label: "수정", desc: "전문가가 용어 · 수치 · 맥락을 바로잡아 재적재", color: "text-sky-300", bg: "bg-sky-400/10 border-sky-400/25" },
    { icon: X, label: "반려", desc: "원본을 다시 확인하고 추출 단계부터 재처리", color: "text-rose-300", bg: "bg-rose-400/10 border-rose-400/25" },
  ];

  return (
    <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-6 items-stretch">
      {/* Flow column */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-center gap-3">
        {[
          { icon: Sparkles, t: "AI 자동 변환", d: "추출 · 클리닝 · 합성 결과" },
          { icon: UserCheck, t: "도메인 전문가 검수", d: "현장의 기준으로 한 건씩 확인" },
          { icon: Database, t: "검증된 데이터만 적재", d: "검수자 · 시점 · 판단 이력 기록" },
        ].map((n, i, arr) => {
          const Icon = n.icon;
          return (
            <div key={n.t}>
              <motion.div
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`flex items-center gap-4 rounded-xl px-4 py-3.5 border ${
                  i === 1 ? "border-[#7FD67F]/40 bg-[#7FD67F]/[0.08]" : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#7FD67F]/15 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-[#7FD67F]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{n.t}</p>
                  <p className="text-white/45 text-xs">{n.d}</p>
                </div>
              </motion.div>
              {i < arr.length - 1 && (
                <div className="flex justify-center py-1" aria-hidden>
                  <ArrowRight size={16} className="text-white/25 rotate-90" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Outcomes */}
      <div className="flex flex-col gap-4">
        {outcomes.map((o, i) => {
          const Icon = o.icon;
          return (
            <motion.div
              key={o.label}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`flex-1 flex items-center gap-4 rounded-2xl border px-5 py-4 ${o.bg}`}
            >
              <div className="w-11 h-11 rounded-full bg-[#0D1B2A]/60 flex items-center justify-center flex-shrink-0">
                <Icon size={20} className={o.color} />
              </div>
              <div className="flex-1">
                <p className={`font-bold text-base ${o.color}`}>{o.label}</p>
                <p className="text-white/55 text-sm">{o.desc}</p>
              </div>
              {o.label === "반려" && <RotateCcw size={16} className="text-rose-300/60 flex-shrink-0" />}
            </motion.div>
          );
        })}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: ShieldCheck, t: "출처 추적" },
            { icon: History, t: "검수 이력" },
            { icon: Split, t: "학습 · 평가 분리" },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.t} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 flex flex-col items-center gap-1.5 text-center">
                <Icon size={16} className="text-[#7FD67F]" />
                <span className="text-white/70 text-xs font-medium">{p.t}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function QuakerDetail() {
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
              <motion.div custom={0} variants={fadeUp} className="flex items-center gap-3 mb-6">
                <span className="text-[#7FD67F] text-sm font-semibold tracking-[0.2em] uppercase">Service 01 · Data</span>
              </motion.div>
              <motion.p custom={1} variants={fadeUp} className="text-white/60 text-lg font-semibold mb-3">
                Quaker <span className="text-[#7FD67F]/70">퀘이커</span>
              </motion.p>
              <motion.h1 custom={2} variants={fadeUp} className="text-4xl lg:text-6xl font-bold text-white leading-[1.15] mb-6">
                데이터를 옮기지 않고,
                <br />
                <span className="text-[#7FD67F]">AI가 읽게 다시 짓습니다</span>
              </motion.h1>
              <motion.p custom={3} variants={fadeUp} className="text-white/55 text-base lg:text-lg leading-relaxed max-w-xl mb-8">
                PDF, 엑셀, PPT, 영상처럼 형식이 제각각인 조직 데이터를 하나의 지식 데이터베이스로
                정제합니다. 단순 변환에서 멈추지 않고, 도메인 전문가가 검수한 데이터만 남깁니다.
              </motion.p>
              <motion.div custom={4} variants={fadeUp} className="flex flex-wrap gap-2">
                {["AI 리더블 변환", "중복 데이터 제거", "부족한 데이터 합성", "데이터 클리닝", "전문가 검수"].map((t) => (
                  <span key={t} className="text-xs text-white/60 bg-white/[0.06] border border-white/10 px-3 py-1.5 rounded-full">
                    {t}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            <HeroFlow />
          </div>
        </div>
      </section>

      {/* Problems + before/after */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>Why Quaker</SectionLabel>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
              AI가 실패하는 이유는
              <br />
              <span className="text-[#7FD67F]">대부분 데이터에 있습니다</span>
            </h2>
            <p className="text-white/50 lg:text-right text-base leading-relaxed break-keep">
              좋은 모델도 정리되지 않은 데이터 위에서는
              <br />
              제대로 답하지 못합니다.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {problems.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#7FD67F]/15 flex items-center justify-center mb-5 text-[#7FD67F]">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{p.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{p.body}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] gap-4 lg:gap-0 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <DataTable title="Before · 원본" rows={beforeRows} tone="before" />
            </motion.div>
            <div className="flex flex-col items-center justify-center gap-1 py-2" aria-hidden>
              <Shuffle size={18} className="text-[#7FD67F]" />
              <span className="text-[10px] text-[#7FD67F]/70 font-semibold tracking-wider">QUAKER</span>
            </div>
            <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <DataTable title="After · 정제" rows={afterRows} tone="after" />
            </motion.div>
          </div>
          <p className="text-white/30 text-xs mt-4">
            예시 데이터입니다. 중복 행은 제거하고, 날짜 형식과 오탈자는 표준화하며, 빈 값은 근거 데이터로 합성한 뒤 전문가 검수를 거칩니다.
          </p>
        </div>
      </section>

      {/* Pipeline */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>Pipeline</SectionLabel>
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-14">
            원본에서 지식 DB까지,
            <br />
            <span className="text-[#7FD67F]">6단계 정제 파이프라인</span>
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
            <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-5">
              {steps.map((s, i) => {
                const Icon = s.icon;
                const highlight = s.title === "전문가 검수";
                return (
                  <motion.div
                    key={s.title}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    className="relative"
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
                    <h3 className={`font-bold text-lg mb-3 ${highlight ? "text-[#7FD67F]" : "text-white"}`}>{s.title}</h3>
                    <ul className="space-y-1.5">
                      {s.items.map((it) => (
                        <li key={it} className="text-white/50 text-sm flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#7FD67F]/70 mt-2 flex-shrink-0" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Case study */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-10 lg:p-14">
            <SectionLabel>Case Study</SectionLabel>
            <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 lg:gap-14 mb-12">
              <div>
                <p className="text-white/45 text-sm font-medium mb-3">국가 AI 프로젝트 · GPU 지원 사업</p>
                <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                  PDF · 엑셀 · PPT · 영상,
                  <br />
                  <span className="text-[#7FD67F]">네 가지 형식을 하나의 지식 DB로</span>
                </h2>
              </div>
              <div className="space-y-4 text-white/55 text-base leading-relaxed lg:pt-8">
                <p>
                  GPU 인프라를 지원받는 국가 AI 프로젝트에서 모델 학습에 쓸 데이터를 직접 정제했습니다.
                  형식이 다른 원천 자료를 모두 추출하고 임베딩해 하나의 데이터베이스로 만들었습니다.
                </p>
                <p>
                  핵심은 <span className="text-white font-semibold">자동 변환으로 끝내지 않은 것</span>입니다.
                  변환된 데이터는 도메인 전문가가 검수했고, 기준을 통과한 데이터만 학습과 검색에 쓰였습니다.
                </p>
              </div>
            </div>

            <CaseFlow />

            <div className="mt-16">
              <h3 className="text-white text-2xl font-bold mb-2">
                단순 변환이 아니라, <span className="text-[#7FD67F]">전문가가 검수한 데이터</span>
              </h3>
              <p className="text-white/50 text-sm mb-8">
                AI가 만든 결과를 현장의 기준으로 한 번 더 확인합니다. 그래서 왜 이 데이터가 들어갔는지 설명할 수 있습니다.
              </p>
              <ReviewLoop />
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionLabel>Deliverables</SectionLabel>
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-12">
            Quaker가 끝나면
            <br />
            <span className="text-[#7FD67F]">손에 남는 것</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {deliverables.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 hover:border-[#7FD67F]/30 transition-colors"
                >
                  <Icon size={22} className="text-[#7FD67F] mb-5" />
                  <h3 className="text-white font-bold text-lg mb-2">{d.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{d.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-5">
            <Link
              href="/#services"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 hover:border-[#7FD67F]/30 transition-colors"
            >
              <p className="text-white/40 text-xs font-semibold tracking-[0.18em] uppercase mb-3">Next · Service 02</p>
              <p className="text-white text-2xl font-bold mb-2">
                Conure <span className="text-[#7FD67F]/70 text-lg">코뉴어</span>
              </p>
              <p className="text-white/50 text-sm mb-6">정제된 데이터 위에서, 출처와 함께 답하는 RAG</p>
              <span className="inline-flex items-center gap-2 text-[#7FD67F] text-sm font-semibold">
                서비스 보기 <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link
              href="/#contact"
              className="group rounded-2xl p-8 bg-[#7FD67F] text-[#0D1B2A] hover:bg-[#8fe08f] transition-colors"
            >
              <p className="text-[#0D1B2A]/60 text-xs font-semibold tracking-[0.18em] uppercase mb-3">Contact</p>
              <p className="text-2xl font-bold mb-2">우리 조직 데이터도 정제할 수 있을까요?</p>
              <p className="text-[#0D1B2A]/70 text-sm mb-6">보유한 데이터 형식과 양을 알려주시면 정제 범위를 함께 설계합니다.</p>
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
