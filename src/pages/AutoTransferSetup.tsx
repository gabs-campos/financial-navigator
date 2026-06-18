import { Link } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { ChevronLeft, ArrowDown } from "lucide-react";

export default function AutoTransferSetup() {
  return (
    <AppShell greeting="Make it grow">
      <div className="flex items-center justify-between -mt-1">
        <Link to="/subscription/success" className="w-9 h-9 rounded-full bg-card shadow-[var(--shadow-card)] flex items-center justify-center"><ChevronLeft size={18}/></Link>
        <div className="label-eyebrow">AUTO-TRANSFER</div>
        <div className="w-9"/>
      </div>

      <div className="mt-4 rounded-[28px] gradient-deep text-white p-5">
        <div className="label-eyebrow text-white/60">EXPERIAN SAVINGS</div>
        <div className="mt-1 text-[36px] font-extrabold leading-none mono">$2,500.00</div>
        <div className="text-white/70 text-xs mt-1">4.35% APY · No minimum</div>
      </div>

      <div className="card-surface mt-4 p-5">
        <div className="label-eyebrow">AMOUNT</div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl font-extrabold">$13</span>
          <span className="text-muted-foreground text-sm">/mo</span>
        </div>
        <div className="mt-3 flex gap-2">
          {[13, 25, 50, 100].map(v => (
            <button key={v} className={`pill ${v===13?"bg-primary text-white":"bg-muted text-foreground"}`}>${v}</button>
          ))}
        </div>
      </div>

      <div className="card-surface mt-3 p-4 relative">
        <Row k="From" v="Chase Checking •••• 4821"/>
        <div className="my-2 flex justify-center"><div className="w-8 h-8 rounded-full bg-primary-soft text-primary flex items-center justify-center"><ArrowDown size={16}/></div></div>
        <Row k="To" v="Experian Savings •••• 9120"/>
      </div>

      <div className="card-surface mt-3 p-4 flex items-center justify-between">
        <div>
          <div className="label-eyebrow">FREQUENCY</div>
          <div className="font-bold">Monthly · 1st of month</div>
        </div>
        <div className="pill-primary">Change</div>
      </div>

      <Link to="/savings/auto-transfer/success" className="mt-5 block text-center bg-primary text-primary-foreground rounded-full py-3.5 font-bold">
        Set Up Auto-Transfer
      </Link>
    </AppShell>
  );
}

function Row({ k, v }: any) {
  return (
    <div className="flex items-center justify-between">
      <div className="label-eyebrow">{k.toUpperCase()}</div>
      <div className="font-semibold text-sm">{v}</div>
    </div>
  );
}