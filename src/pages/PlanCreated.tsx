import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { ArrowRight, ChevronLeft, CreditCard, Sparkles } from "lucide-react";

const balances = [
  { name: "Sapphire", last4: "7721", balance: 1284.22, apr: 24.24 },
  { name: "Everyday", last4: "2290", balance: 318.55, apr: 21.99 },
  { name: "Travel", last4: "5543", balance: 2794.10, apr: 26.49 },
];

const fmt = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function PlanCreated() {
  const total = balances.reduce((s, b) => s + b.balance, 0);
  const fullText = "I've pre-filled your application using your Experian profile. Everything looks good — just confirm and I'll submit.";
  const [typed, setTyped] = useState("");
  useEffect(() => {
    setTyped("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(id);
    }, 25);
    return () => clearInterval(id);
  }, []);
  return (
    <AppShell greeting="Your plan">
      <div className="flex items-center justify-between -mt-1">
        <Link to="/opportunities" className="w-9 h-9 rounded-full bg-card shadow-[var(--shadow-card)] flex items-center justify-center"><ChevronLeft size={18}/></Link>
        <div className="label-eyebrow">STEP 1 OF 4</div>
        <div className="w-9"/>
      </div>

      <div className="mt-5">
        <div className="label-eyebrow text-primary">EXPERIAN TAKE · READY</div>
        <h1 className="font-extrabold text-[28px] leading-[1.1] mt-2">I've created a plan for you</h1>
        <div className="mt-4 rounded-2xl bg-primary/10 p-4">
          <div className="flex items-center gap-2 text-primary">
            <Sparkles size={14} />
            <span className="label-eyebrow text-primary">EXPERIAN TAKE</span>
          </div>
          <p className="mt-2 text-[15px] leading-snug text-foreground min-h-[4.5em]">
            {typed}
            {typed.length < fullText.length && (
              <span className="inline-block w-[2px] h-4 align-[-2px] bg-primary ml-0.5 animate-pulse" />
            )}
          </p>
        </div>
      </div>

      <div className="mt-4 label-eyebrow">BALANCES I'LL CONSOLIDATE</div>
      <div className="card-surface mt-2 p-0 overflow-hidden">
        <div className="divide-y divide-border">
          {balances.map(b => (
            <div key={b.last4} className="flex items-center gap-3 px-4 py-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <CreditCard size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-[15px] leading-tight">
                  {b.name} <span className="text-muted-foreground">···{b.last4}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">{b.apr}% APR</div>
              </div>
              <div className="font-extrabold text-destructive mono">${fmt(b.balance)}</div>
            </div>
          ))}
        </div>
        <div className="bg-muted/50 px-4 py-3 flex items-center justify-between">
          <div className="text-sm font-medium">Total</div>
          <div className="font-extrabold mono">${fmt(total)}</div>
        </div>
      </div>

      <div className="mt-5 label-eyebrow">WHAT CHANGES</div>
      <div className="card-surface mt-2 p-0 overflow-hidden">
        <ChangeRow label="Average APR" sub="across 3 cards" value="25.5%" />
        <div className="border-t border-border" />
        <ChangeRow label="New Loan APR" sub="personal loan estimate" value="~6.99%" tone="success" />
        <div className="border-t border-border" />
        <ChangeRow label="Monthly Savings" sub="vs. minimum payments" value="~$47" tone="success" />
        <div className="border-t border-border" />
        <ChangeRow label="Payoff Timeline" sub="vs. ~58 mo currently" value="36 mo" tone="success" />
      </div>

      <Link to="/plan/lenders" className="mt-5 flex items-center justify-between bg-primary text-primary-foreground rounded-full pl-6 pr-2 py-2 font-bold">
        See Experian's Recommendations
        <span className="w-9 h-9 rounded-full bg-white text-primary flex items-center justify-center"><ArrowRight size={16}/></span>
      </Link>
    </AppShell>
  );
}

function ChangeRow({ label, sub, value, tone }: { label: string; sub: string; value: string; tone?: "success" }) {
  const c = tone === "success" ? "text-success" : "text-foreground";
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <div>
        <div className="font-bold text-[15px] leading-tight">{label}</div>
        <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>
      </div>
      <div className={`font-extrabold mono ${c}`}>{value}</div>
    </div>
  );
}