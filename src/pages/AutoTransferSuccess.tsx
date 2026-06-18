import { Link } from "react-router-dom";
import { PhoneFrame, StatusBar } from "@/components/PhoneFrame";
import { Check, Flag } from "lucide-react";

const milestones = [
  { v: "$500", t: "Emergency starter", done: true },
  { v: "$1,000", t: "1-month buffer", done: true },
  { v: "$2,500", t: "Current balance", done: true, current: true },
  { v: "$5,000", t: "Next milestone", done: false },
  { v: "$10,000", t: "Safety net", done: false },
];

export default function AutoTransferSuccess() {
  return (
    <PhoneFrame>
      <div className="min-h-full flex flex-col">
        <StatusBar/>
        <div className="flex-1 px-6 pt-8">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full gradient-primary text-white flex items-center justify-center"><Check size={40} strokeWidth={3}/></div>
            <div className="label-eyebrow text-success mt-4">ACTIVE</div>
            <h1 className="text-2xl font-extrabold mt-1">Auto-transfer active</h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-[280px]">$13 will move on the 1st of each month, automatically.</p>
          </div>

          <div className="card-surface mt-6 p-5">
            <div className="label-eyebrow">MILESTONES</div>
            <ol className="mt-3 space-y-3">
              {milestones.map((m, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${m.current ? "gradient-primary text-white" : m.done ? "bg-success-soft text-success" : "bg-muted text-muted-foreground"}`}>
                    {m.done ? <Check size={14}/> : <Flag size={14}/>}
                  </div>
                  <div className="flex-1 flex items-baseline justify-between">
                    <span className={`font-bold ${m.current ? "text-primary" : ""}`}>{m.v}</span>
                    <span className="text-xs text-muted-foreground">{m.t}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <Link to="/today?approved=1" className="mt-6 block text-center bg-primary text-primary-foreground rounded-full py-3.5 font-bold">
            Back to dashboard
          </Link>
        </div>
      </div>
    </PhoneFrame>
  );
}