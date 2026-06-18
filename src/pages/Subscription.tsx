import { Link } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { ChevronLeft, Dumbbell, AlertTriangle } from "lucide-react";

export default function Subscription() {
  return (
    <AppShell greeting="I found a waste">
      <div className="flex items-center justify-between -mt-1">
        <Link to="/opportunities-connected" className="w-9 h-9 rounded-full bg-card shadow-[var(--shadow-card)] flex items-center justify-center"><ChevronLeft size={18}/></Link>
        <div className="label-eyebrow text-warning">WASTE DETECTED</div>
        <div className="w-9"/>
      </div>

      <div className="card-surface mt-4 p-5">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-warning/15 text-warning flex items-center justify-center"><Dumbbell size={26}/></div>
          <div>
            <div className="label-eyebrow">SUBSCRIPTION</div>
            <div className="font-extrabold text-lg">Peloton Digital</div>
            <div className="text-xs text-muted-foreground">Subscribed since Mar 2023</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <Box label="Last used" value="47 days ago" tone="warning"/>
          <Box label="Monthly" value="$12.99"/>
          <Box label="Yearly saving" value="$155.88" tone="success"/>
          <Box label="Impact" value="Low" tone="success"/>
        </div>

        <div className="mt-4 rounded-2xl bg-warning/10 p-3 flex gap-2 text-xs">
          <AlertTriangle size={16} className="text-warning shrink-0 mt-0.5"/>
          You've used Peloton 3 times in the last 6 months. Most of your workouts happen on Strava.
        </div>
      </div>

      <div className="card-surface mt-3 p-4">
        <div className="label-eyebrow">PROJECTED CANCELLATION</div>
        <div className="mt-2 flex items-center justify-between">
          <div>
            <div className="font-bold">June 18, 2026</div>
            <div className="text-xs text-muted-foreground">Before next billing cycle</div>
          </div>
          <div className="text-success font-extrabold">+$13/mo</div>
        </div>
      </div>

      <Link to="/subscription/cancel" className="mt-5 block text-center bg-primary text-primary-foreground rounded-full py-3.5 font-bold">
        Let Experian Cancel This
      </Link>
      <button className="mt-2 w-full text-sm text-muted-foreground py-2">Keep it for now</button>
    </AppShell>
  );
}

function Box({ label, value, tone }: any) {
  const c = tone === "success" ? "text-success" : tone === "warning" ? "text-warning" : "";
  return (
    <div className="bg-muted/70 rounded-2xl p-3">
      <div className="label-eyebrow">{label.toUpperCase()}</div>
      <div className={`font-bold ${c}`}>{value}</div>
    </div>
  );
}