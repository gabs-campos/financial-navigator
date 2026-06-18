import { Link, useSearchParams } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { ArrowRight, Shield, Lock, TrendingUp, Sparkles, CheckCircle2, Gauge, PiggyBank } from "lucide-react";

export default function Today() {
  const [params] = useSearchParams();
  const approved = params.get("approved") === "1";
  return (
    <AppShell>
      {/* metric chips */}
      <div className="flex gap-2 overflow-x-auto -mx-5 px-5 pb-1 scroll-area-shell">
        <Chip label="Utilization" value="18%" sub="healthy" tone="success"/>
        <Chip label="ID" value="Safe" sub="2 warn" tone="primary"/>
        <Chip label="Safe to spend" value="Connect" sub="to unlock" disabled/>
        <Chip label="Spend" value="Connect" sub="to unlock" disabled/>
        <Chip label="Money" value="Connect" sub="to unlock" disabled/>
        <Chip label="Bills due" value="Connect" sub="to unlock" disabled/>
      </div>

      {/* FICO card */}
      <div className="card-surface mt-4 p-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="label-eyebrow">FICO® SCORE 8</div>
            <div className="flex items-baseline gap-2 mt-1">
              <div className="text-[44px] leading-none font-extrabold tracking-tight">748</div>
              <span className="pill-success">▲ 12 pts</span>
            </div>
            <div className="mt-1 text-xs text-muted-foreground">Updated today · Very Good</div>
          </div>
          <span className="pill-success">Very Good</span>
        </div>
        <FicoChart />
        <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground mono">
          <span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span><span>NOW</span>
        </div>
      </div>

      {/* Today's Focus */}
      <div className="mt-6">
        <div className="flex items-center gap-2 text-primary">
          <Sparkles size={14} className="fill-primary"/>
          <span className="label-eyebrow text-primary">TODAY'S FOCUS</span>
        </div>
        <h2 className="mt-2 text-[26px] leading-[1.15] font-extrabold tracking-tight">Reduce Payment Stress, Grow Faster</h2>
        <p className="mt-2 text-sm text-muted-foreground leading-snug">Experian reviewed your profile and queued up personalized moves for you.</p>
      </div>

      {approved && (
        <div className="card-surface mt-3 p-4 border border-success/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-success-soft text-success flex items-center justify-center"><CheckCircle2 size={20}/></div>
            <div className="flex-1">
              <div className="label-eyebrow text-success">IN PROGRESS</div>
              <div className="font-bold text-sm">Debt consolidation approved</div>
              <div className="text-xs text-muted-foreground">Funds arrive in 24h · saving $47/mo</div>
            </div>
          </div>
          <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full w-1/3 gradient-primary rounded-full"/>
          </div>
        </div>
      )}

      {/* Focus carousel */}
      <div className="mt-4 -mx-5 px-5 overflow-x-auto scroll-area-shell">
        <div className="flex gap-3 snap-x snap-mandatory pb-2">
          <FocusCard
            to="/opportunities"
            icon={<div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center"><PiggyBank size={26}/></div>}
            pill="EXPERIAN TAKE SPOTTED"
            title="Save Up to $131/mo"
            description="Based on your score and current loan balances"
            cta="See Opportunities"
          />
          <FocusCard
            to="/opportunities"
            icon={<div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center"><Gauge size={26}/></div>}
            pill="SCORE BOOST READY"
            title="Lift your FICO by ~18 pts"
            description="Lower utilization on 2 cards before your next statement"
            cta="See How"
          />
        </div>
        <div className="flex justify-center gap-1.5 mt-1">
          <span className="w-5 h-1.5 rounded-full bg-primary"/>
          <span className="w-1.5 h-1.5 rounded-full bg-muted"/>
          <span className="w-1.5 h-1.5 rounded-full bg-muted"/>
        </div>
      </div>

      {/* Savings card */}
      <div className="mt-4 rounded-[24px] p-5 text-white gradient-deep shadow-[var(--shadow-elevated)] relative overflow-hidden">
        <div className="absolute -right-10 -top-12 w-44 h-44 rounded-full bg-primary/30 blur-3xl"/>
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary">
            <Sparkles size={14} className="fill-primary"/>
            <span className="text-[11px] font-bold tracking-[0.18em] mono">EXPERIAN SAVINGS</span>
          </div>
          <span className="text-[11px] font-bold mono text-primary bg-white/10 border border-white/15 rounded-full px-3 py-1">4.00% APY</span>
        </div>
        <div className="relative mt-3 text-[42px] leading-none font-extrabold tracking-tight">$2,500.00</div>
        <div className="relative mt-2 text-xs text-white/60 mono">···3847 · High-Yield Savings</div>
        <div className="relative mt-4 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full w-1/2 gradient-primary rounded-full"/>
        </div>
      </div>

      <Link to="/connect-accounts" className="card-surface mt-3 p-4 flex items-center gap-3 border border-dashed border-primary/40">
        <div className="w-10 h-10 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">+</div>
        <div className="flex-1">
          <div className="text-sm font-bold">Connect an account</div>
          <div className="text-xs text-muted-foreground">Unlock 4 more opportunities</div>
        </div>
        <ArrowRight size={16} className="text-primary"/>
      </Link>
    </AppShell>
  );
}

function Chip({ label, value, sub, tone, disabled }: any) {
  const toneCls = disabled
    ? "bg-card text-muted-foreground/60"
    : tone === "success"
      ? "bg-success-soft text-success"
      : tone === "primary"
        ? "bg-primary-soft text-primary"
        : "bg-card text-foreground";
  return (
    <div className={`shrink-0 w-[112px] rounded-2xl px-3 py-2.5 shadow-[var(--shadow-card)] flex flex-col gap-0.5 ${toneCls}`}>
      <div className="text-[9px] mono opacity-70 tracking-wider">{label.toUpperCase()}</div>
      <div className="text-lg font-extrabold leading-tight">{value}</div>
      <div className="text-[11px] mono opacity-70">{sub}</div>
    </div>
  );
}

function FocusCard({ to, icon, pill, title, description, cta, tone = "primary" }: any) {
  const btn = tone === "success" ? "bg-success text-white" : "bg-primary text-white";
  const pillCls = tone === "success" ? "bg-success-soft text-success" : "bg-primary-soft text-primary";
  return (
    <Link to={to} className="snap-start shrink-0 w-[88%] rounded-[24px] bg-card p-5 shadow-[var(--shadow-card)] flex flex-col">
      <div className="flex items-start gap-3">
        {icon}
        <div className="flex-1 min-w-0">
          <span className={`inline-block text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full ${pillCls}`}>{pill}</span>
          <div className="mt-2 text-[20px] font-extrabold leading-tight text-foreground">{title}</div>
          <p className="mt-1.5 text-sm text-muted-foreground leading-snug">{description}</p>
        </div>
      </div>
      <button className={`mt-4 w-full h-12 rounded-2xl font-semibold text-[15px] ${btn}`}>{cta}</button>
    </Link>
  );
}

function FicoChart() {
  // simple svg sparkline
  const pts = [30, 40, 36, 50, 46, 60, 58, 70, 75, 78, 84];
  const w = 320, h = 90;
  const max = 100;
  const step = w / (pts.length - 1);
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${i * step},${h - (p / max) * h}`).join(" ");
  const area = d + ` L${w},${h} L0,${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-24 mt-4">
      <defs>
        <linearGradient id="gA" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.35"/>
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={area} fill="url(#gA)"/>
      <path d={d} stroke="hsl(var(--primary))" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={w} cy={h - (pts[pts.length-1]/max)*h} r="5" fill="hsl(var(--primary))" stroke="white" strokeWidth="3"/>
    </svg>
  );
}