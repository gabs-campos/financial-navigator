import { Link } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { ArrowRight, ChevronLeft, Check } from "lucide-react";
import { useState } from "react";

const lenders = [
  { id: "lightstream", name: "LightStream", apr: 8.99, payment: 268, duration: 36, amount: 8420, badge: "BEST RATE" },
  { id: "sofi", name: "SoFi", apr: 9.99, payment: 272, duration: 36, amount: 8420, badge: "FAST FUNDING" },
  { id: "marcus", name: "Marcus", apr: 10.49, payment: 275, duration: 36, amount: 8420 },
];

export default function PlanLenders() {
  const [sel, setSel] = useState("lightstream");
  const lender = lenders.find(l => l.id === sel)!;
  return (
    <AppShell greeting="Choose your lender">
      <div className="flex items-center justify-between -mt-1">
        <Link to="/plan/created" className="w-9 h-9 rounded-full bg-card shadow-[var(--shadow-card)] flex items-center justify-center"><ChevronLeft size={18}/></Link>
        <div className="label-eyebrow">STEP 2 OF 4</div>
        <div className="w-9"/>
      </div>
      <h1 className="font-extrabold text-2xl mt-3">Pick your offer</h1>
      <p className="text-sm text-muted-foreground">3 pre-screened lenders, no impact on your score.</p>

      <div className="mt-4 space-y-3">
        {lenders.map(l => {
          const active = l.id === sel;
          return (
            <button key={l.id} onClick={() => setSel(l.id)} className={`w-full text-left card-surface p-4 border-2 transition ${active ? "border-primary" : "border-transparent"}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl gradient-primary text-white flex items-center justify-center font-extrabold">{l.name[0]}</div>
                  <div>
                    <div className="font-bold">{l.name}</div>
                    {l.badge && <div className="label-eyebrow text-primary">{l.badge}</div>}
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${active ? "bg-primary border-primary text-white" : "border-border"}`}>
                  {active && <Check size={14}/>}
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <Mini label="APR" value={`${l.apr}%`}/>
                <Mini label="MONTHLY" value={`$${l.payment}`}/>
                <Mini label="TERM" value={`${l.duration}mo`}/>
              </div>
            </button>
          );
        })}
      </div>

      <Link to="/plan/confirm" className="mt-5 flex items-center justify-between bg-primary text-primary-foreground rounded-full pl-6 pr-2 py-2 font-bold">
        Continue with {lender.name}
        <span className="w-9 h-9 rounded-full bg-white text-primary flex items-center justify-center"><ArrowRight size={16}/></span>
      </Link>
    </AppShell>
  );
}

function Mini({ label, value }: any) {
  return (
    <div className="bg-muted/70 rounded-2xl py-2">
      <div className="label-eyebrow">{label}</div>
      <div className="font-bold text-sm">{value}</div>
    </div>
  );
}