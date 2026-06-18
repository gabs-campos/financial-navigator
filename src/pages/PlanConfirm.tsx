import { Link } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { ChevronLeft, Shield } from "lucide-react";

export default function PlanConfirm() {
  return (
    <AppShell greeting="Review & submit">
      <div className="flex items-center justify-between -mt-1">
        <Link to="/plan/lenders" className="w-9 h-9 rounded-full bg-card shadow-[var(--shadow-card)] flex items-center justify-center"><ChevronLeft size={18}/></Link>
        <div className="label-eyebrow">STEP 3 OF 4</div>
        <div className="w-9"/>
      </div>

      <h1 className="font-extrabold text-2xl mt-3">Review your application</h1>

      <div className="mt-4 rounded-[28px] gradient-deep text-white p-5">
        <div className="label-eyebrow text-white/60">LOAN TERMS</div>
        <div className="mt-1 text-[36px] font-extrabold leading-none">$8,420</div>
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          <Block label="APR" value="8.99%"/>
          <Block label="Monthly" value="$268"/>
          <Block label="Term" value="36 mo"/>
        </div>
        <div className="mt-4 text-xs text-white/70">Lender: LightStream · Pre-screened offer</div>
      </div>

      <div className="card-surface mt-4 p-4 space-y-3 text-sm">
        <div className="label-eyebrow">PERSONAL INFO</div>
        <Row k="Name" v="Alex Mendes"/>
        <Row k="DOB" v="•• / •• / 1992"/>
        <Row k="Address" v="121 Elm St, Austin TX"/>
        <Row k="Income" v="$94,000 / yr"/>
        <Row k="Purpose" v="Switch to Debt Consolidation"/>
        <Row k="Loan amount" v="$8,420"/>
      </div>

      <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
        <Shield size={14} className="text-primary"/>
        Encrypted submission · we'll never sell your data.
      </div>

      <Link to="/plan/approved" className="mt-5 block text-center bg-primary text-primary-foreground rounded-full py-3.5 font-bold">
        Confirm & Submit
      </Link>
    </AppShell>
  );
}

function Block({ label, value }: any) {
  return (
    <div className="bg-white/10 rounded-2xl py-2">
      <div className="text-[10px] mono text-white/60">{label.toUpperCase()}</div>
      <div className="font-bold">{value}</div>
    </div>
  );
}

function Row({ k, v }: any) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{k}</span>
      <span className="font-semibold">{v}</span>
    </div>
  );
}