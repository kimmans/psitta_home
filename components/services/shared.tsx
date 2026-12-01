export const ACCENT = "#7FD67F";
export const ease = [0.25, 0.46, 0.45, 0.94] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease },
  }),
};

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="w-8 h-0.5 bg-[#7FD67F]" />
      <span className="text-[#7FD67F] text-sm font-semibold tracking-[0.2em] uppercase">
        {children}
      </span>
    </div>
  );
}
