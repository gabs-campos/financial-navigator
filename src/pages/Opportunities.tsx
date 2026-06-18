import { Link, useLocation } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { Car, CreditCard, Shield, Sparkles, ChevronLeft, Tv, Dumbbell } from "lucide-react";

type Opp = {
  id: string;
  title: string;
  save: number;
  tags: string[];
  icon: any;
  desc: string;
  cta: string;
  category: string;
  to?: string;
  waste?: boolean;
};

const base: Opp[] = [
  { id: "auto-refi", title: "Refinance Your Auto Loan", save: 58, tags: ["PRE-SCREENED", "LIKELY CONFIDENCE"], icon: Car, desc: "Meridian CU is offering 5.49% vs your current rate. At your score of 748, approval is likely — saving ~$58/mo.", cta: "Check Rate", category: "Loans & Debt" },
  { id: "consolidate", title: "Consolidate Card Balances", save: 47, tags: ["EST. SAVINGS", "GOOD CONFIDENCE"], icon: CreditCard, desc: "Rolling $4,396 across 3 cards into a single personal loan at ~6.99% saves interest and simplifies payments.", cta: "View Plan", category: "Loans & Debt" },
  { id: "insurance", title: "Switch Auto Insurance", save: 26, tags: ["LOWER RATE", "EST. CONFIDENCE"], icon: Shield, desc: "Root estimates $84/mo vs your current plan — a potential $312/yr saving based on your driving profile.", cta: "Get Quote", category: "Insurance" },
];

const extra: Opp[] = [
  { id: "home-ins", title: "Bundle Home Insurance", save: 18, tags: ["PRE-SCREENED", "EST. CONFIDENCE"], icon: Shield, desc: "Bundling home with your current auto policy could shave ~$18/mo off your monthly premium.", cta: "Get Quote", category: "Insurance" },
  { id: "peloton", title: "Cancel Peloton App", save: 13, tags: ["WASTE DETECTED"], icon: Dumbbell, desc: "You have not opened the Peloton app in 47 days — canceling now stops the next renewal.", cta: "Cancel Now", category: "Subscriptions", to: "/subscription", waste: true },
  { id: "streaming", title: "Drop One Streaming Service", save: 16, tags: ["WASTE DETECTED"], icon: Tv, desc: "You pay for 4 streaming services but only watched 2 in the last 30 days.", cta: "Review", category: "Subscriptions", waste: true },
  { id: "phone", title: "Switch Phone Plan", save: 10, tags: ["PRE-SCREENED", "LIKELY CONFIDENCE"], icon: Shield, desc: "Mint Mobile 5G unlimited covers your current usage at roughly $10/mo less than your current carrier.", cta: "See offer", category: "Telecom" },
];

export default function Opportunities() {
  const connected = useLocation().pathname === "/opportunities-connected";
  const items = connected ? [...base, ...extra] : base;
  const totalMo = items.reduce((s, i) => s + i.save, 0);
  return (
    <AppShell greeting="Saving Opportunities">
      <div className="flex items-center justify-between -mt-1">
        <Link to="/today" className="w-9 h-9 rounded-full bg-card shadow-[var(--shadow-card)] flex items-center justify-center"><ChevronLeft size={18}/></Link>
        <h1 className="text-base font-bold">Saving Opportunities</h1>
        <div className="w-9"/>
      </div>

      {/* Summary card */}
      <div className="mt-4 rounded-[28px] gradient-deep text-white p-5 shadow-[var(--shadow-elevated)] relative overflow-hidden">
        <div className="absolute -right-10 -top-12 w-44 h-44 rounded-full bg-white/10 blur-2xl"/>
        <div className="label-eyebrow text-white/60">{connected ? "ACCOUNTS CONNECTED" : "FROM YOUR CREDIT REPORT"}</div>
        <div className="mt-1 text-[40px] font-extrabold leading-none">${totalMo}<span className="text-base text-white/70 font-bold">/month</span></div>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="bg-white/10 rounded-2xl p-3">
            <div className="text-white/60 text-[10px] mono">OPPORTUNITIES</div>
            <div className="font-bold text-lg">{items.length}</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-3">
            <div className="text-white/60 text-[10px] mono">PER YEAR</div>
            <div className="font-bold text-lg">${(totalMo*12).toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Grouped sections */}
      <div className="mt-5 space-y-5">
        {groupByCategory(items).map(([category, list]) => (
          <section key={category}>
            <div className="flex items-center justify-between px-1 mb-2">
              <h3 className="text-[13px] text-muted-foreground mono tracking-wide">{category}</h3>
              <span className="text-[13px] text-muted-foreground mono">{list.length}</span>
            </div>
            <div className="space-y-3">
              {list.map((o) => <OpportunityCard key={o.id} o={o}/>)}
            </div>
          </section>
        ))}
      </div>

      {/* EVA module */}
      <div className="mt-5 card-surface p-4 border border-primary/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl gradient-primary text-white flex items-center justify-center"><Sparkles size={18}/></div>
          <div className="flex-1">
            <div className="label-eyebrow text-primary">ASK EXPERIAN</div>
            <div className="text-sm font-bold">EVA can compare these for you</div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="pill-primary">Best monthly savings?</span>
          <span className="pill-primary">Will it hurt my score?</span>
        </div>
      </div>
    </AppShell>
  );
}

function groupByCategory(items: Opp[]): [string, Opp[]][] {
  const map = new Map<string, Opp[]>();
  for (const o of items) {
    const list = map.get(o.category) ?? [];
    list.push(o);
    map.set(o.category, list);
  }
  return Array.from(map.entries());
}

function OpportunityCard({ o }: { o: Opp }) {
  const Icon = o.icon;
  const to = o.to ?? (o.id === "consolidate" ? "/opportunities/consolidate/ask-eva" : `/opportunities/${o.id}/ask-eva`);
  const primaryTo = o.id === "consolidate" ? "/plan/created" : to;
  const waste = !!o.waste;
  return (
    <div className="card-surface p-4">
      <div className="flex items-start gap-3">
        <div className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center ${waste ? "bg-warning/15 text-warning" : "bg-primary-soft text-primary"}`}>
          <Icon size={22}/>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="font-bold text-[15px] leading-tight pr-1">{o.title}</div>
            <div className="text-right shrink-0">
              <div className="text-success font-extrabold leading-none">+${o.save}<span className="text-[11px] mono text-success/80">/mo</span></div>
            </div>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {o.tags.map((t, i) => (
              <span
                key={t}
                className={`text-[10px] font-bold tracking-wider mono px-2 py-0.5 rounded-md ${
                  waste
                    ? "bg-warning/15 text-warning"
                    : i === 0
                      ? "bg-success-soft text-success"
                      : "bg-warning/15 text-warning"
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground leading-snug">{o.desc}</p>
      <div className="mt-3 flex items-center gap-2">
        <Link
          to={primaryTo}
          className="flex-1 text-center bg-primary text-primary-foreground rounded-2xl py-3 text-sm font-bold"
        >
          {o.cta}
        </Link>
        <Link to={to} className="shrink-0 w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center" aria-label="Ask EVA">
          <Sparkles size={18}/>
        </Link>
      </div>
    </div>
  );
}