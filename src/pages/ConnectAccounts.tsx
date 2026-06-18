import { Link, useNavigate } from "react-router-dom";
import { PhoneFrame, StatusBar } from "@/components/PhoneFrame";
import { ChevronDown, Wallet, TrendingUp, Sparkles, ShieldCheck } from "lucide-react";
import { useState } from "react";

const benefits = [
  { icon: Wallet, t: "Net worth at a glance", s: "All balances, in one place" },
  { icon: TrendingUp, t: "Spending insights", s: "See exactly where it goes" },
  { icon: Sparkles, t: "Experian Take recommendations", s: "Personal moves, every week" },
  { icon: ShieldCheck, t: "Safe to Spend — daily", s: "Know what's truly yours today" },
];

export default function ConnectAccounts() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const handle = () => {
    setLoading(true);
    setTimeout(() => nav("/opportunities-connected"), 1400);
  };
  return (
    <PhoneFrame>
      <div className="relative min-h-full">
        <StatusBar/>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"/>
        <div className="absolute inset-x-0 bottom-0">
          <div className="bg-card rounded-t-[36px] p-6 pb-10 shadow-[var(--shadow-elevated)]">
            <div className="mx-auto w-10 h-1.5 bg-border rounded-full mb-5"/>
            <button onClick={() => nav(-1)} className="absolute right-5 top-5 w-9 h-9 rounded-full bg-muted flex items-center justify-center"><ChevronDown size={18}/></button>
            <div className="label-eyebrow text-primary">CONNECT</div>
            <h1 className="text-2xl font-extrabold mt-1">Connect your accounts</h1>
            <p className="text-sm text-muted-foreground mt-1">Bank-grade encryption. Read-only. Disconnect anytime.</p>

            <div className="mt-5 space-y-3">
              {benefits.map(b => (
                <div key={b.t} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-primary-soft text-primary flex items-center justify-center"><b.icon size={18}/></div>
                  <div>
                    <div className="font-bold text-sm">{b.t}</div>
                    <div className="text-xs text-muted-foreground">{b.s}</div>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={handle} className="mt-6 w-full bg-primary text-primary-foreground rounded-full py-3.5 font-bold disabled:opacity-60" disabled={loading}>
              {loading ? "Securely connecting…" : "Get started"}
            </button>
            <Link to="/opportunities" className="mt-2 block text-center text-sm text-muted-foreground py-2">Maybe later</Link>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}