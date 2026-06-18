import { Link } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { ChevronLeft, Check } from "lucide-react";

const steps = [
  { t: "Today", s: "Experian contacts Peloton on your behalf" },
  { t: "In 2 days", s: "Cancellation confirmation received" },
  { t: "Jun 18", s: "Last billing cycle ends — no new charge" },
  { t: "Ongoing", s: "Saved $13/mo redirected to your goals" },
];

export default function SubscriptionCancel() {
  return (
    <AppShell greeting="Here's what happens">
      <div className="flex items-center justify-between -mt-1">
        <Link to="/subscription" className="w-9 h-9 rounded-full bg-card shadow-[var(--shadow-card)] flex items-center justify-center"><ChevronLeft size={18}/></Link>
        <div className="label-eyebrow">CANCEL REVIEW</div>
        <div className="w-9"/>
      </div>

      <h1 className="text-2xl font-extrabold mt-3">Here's what happens</h1>
      <p className="text-sm text-muted-foreground">We handle every step — you stay informed.</p>

      <div className="card-surface mt-4 p-5">
        <ol className="space-y-4">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? "gradient-primary text-white" : "bg-muted text-muted-foreground"}`}>{i === 0 ? <Check size={14}/> : i + 1}</div>
                {i < steps.length - 1 && <div className="w-0.5 flex-1 bg-border mt-1"/>}
              </div>
              <div className="pb-2">
                <div className="label-eyebrow">{s.t.toUpperCase()}</div>
                <div className="font-semibold text-sm">{s.s}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <Link to="/subscription/success" className="mt-5 block text-center bg-primary text-primary-foreground rounded-full py-3.5 font-bold">
        Confirm cancellation
      </Link>
    </AppShell>
  );
}