import { Link } from "react-router-dom";
import { PhoneFrame, StatusBar } from "@/components/PhoneFrame";

// Stylized experian dot-mark (leaf-like cluster of dots)
function ExperianMark({ className = "" }: { className?: string }) {
  // pattern grid: 1 = dot, 0 = empty (4 cols x 5 rows)
  const grid = [
    [0, 1, 1, 0],
    [1, 1, 1, 1],
    [1, 1, 1, 1],
    [0, 1, 1, 1],
    [0, 0, 1, 1],
  ];
  return (
    <div className={`grid grid-cols-4 gap-[2px] ${className}`}>
      {grid.flat().map((d, i) => (
        <div
          key={i}
          className={`w-[4px] h-[4px] rounded-full ${d ? "bg-white" : "bg-transparent"}`}
        />
      ))}
    </div>
  );
}

const floatScores = [
  { v: "560", label: "POOR",        x: "6%",  y: "8%",  size: "text-[26px]", opacity: "text-white/15", delay: "0s" },
  { v: "780", label: "VERY GOOD",   x: "44%", y: "4%",  size: "text-[24px]", opacity: "text-white/20", delay: "1.2s" },
  { v: "826", label: "EXCEPTIONAL", x: "70%", y: "6%",  size: "text-[24px]", opacity: "text-white/20", delay: "0.6s" },
  { v: "758", label: "VERY GOOD",   x: "12%", y: "32%", size: "text-[30px]", opacity: "text-white/30", delay: "1.8s" },
  { v: "712", label: "GOOD",        x: "40%", y: "30%", size: "text-[52px]", opacity: "text-white",    delay: "0.4s", glow: true },
  { v: "695", label: "GOOD",        x: "68%", y: "36%", size: "text-[28px]", opacity: "text-white/25", delay: "2s" },
  { v: "815", label: "EXCEPTION.",  x: "80%", y: "22%", size: "text-[22px]", opacity: "text-white/15", delay: "1s" },
  { v: "648", label: "FAIR",        x: "22%", y: "62%", size: "text-[22px]", opacity: "text-white/15", delay: "1.4s" },
  { v: "734", label: "GOOD",        x: "70%", y: "64%", size: "text-[24px]", opacity: "text-white/20", delay: "0.8s" },
];

export default function Onboarding() {
  return (
    <PhoneFrame dark>
      <div className="relative flex flex-col h-full text-white gradient-deep overflow-hidden">
        <StatusBar dark />
        {/* ambient glows */}
        <div className="absolute top-10 right-0 w-[420px] h-[420px] rounded-full bg-primary/25 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-[360px] h-[200px] rounded-full bg-primary/30 blur-[100px] pointer-events-none" />

        <div className="relative z-10 flex flex-col flex-1 min-h-0 px-7 pt-4 pb-6">
          {/* logo */}
          <div className="flex items-center gap-2">
            <ExperianMark />
            <span className="font-bold text-[18px] tracking-tight">experian<span className="text-white/70">.</span></span>
          </div>

          {/* floating score cloud (flex region) */}
          <div className="relative flex-1 min-h-0 my-2">
            {floatScores.map((s, i) => (
              <div
                key={i}
                className={`absolute font-extrabold tracking-tight ${s.size} ${s.opacity} animate-float-slow leading-none ${s.glow ? "drop-shadow-[0_0_28px_rgba(168,120,255,0.85)]" : ""}`}
                style={{ left: s.x, top: s.y, animationDelay: s.delay }}
              >
                {s.v}
                <div className={`mt-1 text-[8px] font-semibold tracking-[0.18em] ${s.glow ? "text-white/80" : "opacity-70"}`}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* headline */}
          <h1 className="text-[32px] leading-[1.05] font-extrabold tracking-tight">
            Your financial life,<br />
            <span className="italic">in </span>
            <span className="bg-gradient-to-r from-[#b794ff] to-[#8b5cf6] bg-clip-text text-transparent italic">focus.</span>
          </h1>

          <p className="mt-2.5 text-white/65 text-[13px] leading-snug">
            Free FICO® Score, personalized tools, and real-time alerts — all in one place.
          </p>

          {/* trust chips */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["50M+ members", "Free forever", "No credit pull"].map((t) => (
              <span key={t} className="px-3 py-1 rounded-full border border-white/15 text-white/75 text-[11px] font-medium">
                {t}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-4 space-y-2.5">
            <button
              type="button"
              disabled
              className="w-full h-12 rounded-full gradient-primary text-white font-semibold text-[15px] shadow-[0_20px_50px_-10px_rgba(139,92,246,0.7)] cursor-default"
            >
              Get Started — it's free
            </button>
            <Link
              to="/today"
              className="w-full h-12 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur flex items-center justify-center text-white font-semibold text-[15px]"
            >
              Log in
            </Link>
            <p className="text-center text-white/40 text-[10px]">
              By continuing you agree to our Terms &amp; Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}