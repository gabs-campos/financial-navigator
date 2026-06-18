import { AppShell } from "@/components/AppShell";
import { Sparkles, Send } from "lucide-react";

const suggestions = [
  "How can I boost my score 20 points?",
  "Should I pay off Chase or Amex first?",
  "Find me a better savings APY",
  "Review my last 30 days of spending",
];

export default function Eva() {
  return (
    <AppShell greeting="EVA">
      <div className="flex flex-col items-center text-center pt-4">
        <div className="w-16 h-16 rounded-3xl gradient-primary text-white flex items-center justify-center shadow-[var(--shadow-elevated)]"><Sparkles size={28}/></div>
        <div className="label-eyebrow text-primary mt-3">EVA · ASK EXPERIAN</div>
        <h1 className="text-2xl font-extrabold mt-1">How can I help, Alex?</h1>
        <p className="text-sm text-muted-foreground mt-1 max-w-[300px]">Your personal money assistant. I see your full picture — no judgement.</p>
      </div>

      <div className="mt-6 space-y-2">
        {suggestions.map(s => (
          <button key={s} className="w-full card-surface text-left p-4 text-sm font-semibold flex items-center justify-between">
            <span>{s}</span>
            <Sparkles size={14} className="text-primary"/>
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-full bg-card shadow-[var(--shadow-card)] px-4 py-3 flex items-center gap-2">
        <input className="flex-1 bg-transparent outline-none text-sm" placeholder="Ask EVA anything…"/>
        <button className="w-10 h-10 rounded-full gradient-primary text-white flex items-center justify-center"><Send size={16}/></button>
      </div>
    </AppShell>
  );
}