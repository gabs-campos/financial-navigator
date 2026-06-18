import { ReactNode } from "react";

export function PhoneFrame({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[hsl(250_30%_94%)] md:py-8">
      <div
        className={`relative w-full md:w-[430px] md:h-[900px] md:rounded-[52px] md:border-[10px] md:border-black md:shadow-[0_40px_80px_-30px_rgba(40,20,80,0.55)] overflow-hidden ${
          dark ? "bg-[hsl(var(--primary-deep))]" : "bg-background"
        }`}
      >
        {/* notch (desktop only) */}
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-black rounded-b-2xl z-50" />
        <div className="relative h-full w-full overflow-y-auto scroll-area-shell">
          {children}
        </div>
      </div>
    </div>
  );
}

export function StatusBar({ dark = false }: { dark?: boolean }) {
  const c = dark ? "text-white" : "text-foreground";
  return (
    <div className={`flex items-center justify-between px-6 pt-3 pb-1 text-[13px] font-semibold ${c}`}>
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 9h1M4 7h1M7 5h1M10 3h1M13 1h1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5a8 8 0 0112 0M3 7a5 5 0 018 0M6 9a1.5 1.5 0 012 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none"/></svg>
        <div className="flex items-center gap-0.5">
          <div className="w-6 h-2.5 border border-current rounded-sm relative">
            <div className="absolute inset-0.5 bg-current rounded-[1px]" />
          </div>
          <div className="w-0.5 h-1 bg-current rounded-r" />
        </div>
      </div>
    </div>
  );
}