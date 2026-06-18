import { Link, useNavigate, useParams } from "react-router-dom";
import { PhoneFrame, StatusBar } from "@/components/PhoneFrame";
import { Sparkles, X, Send } from "lucide-react";

export default function OpportunityEva() {
  const { id } = useParams();
  const navigate = useNavigate();
  return (
    <PhoneFrame>
      {/* dimmed background */}
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm z-40" onClick={() => navigate(-1)}>
        <div className="opacity-70 pointer-events-none">
          <StatusBar />
          <div className="px-5 pt-2">
            <div className="label-eyebrow">EXPERIAN</div>
            <div className="text-[15px] font-bold mt-0.5">Saving Opportunities</div>
          </div>
        </div>
      </div>
      {/* bottom sheet — absolute inside the phone */}
      <div className="absolute left-0 right-0 bottom-0 z-50">
        <div className="bg-card rounded-t-[28px] p-5 pb-6 shadow-[var(--shadow-elevated)] max-h-[72%] overflow-y-auto">
          <div className="mx-auto w-10 h-1.5 bg-border rounded-full mb-4"/>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl gradient-primary text-white flex items-center justify-center"><Sparkles size={18}/></div>
              <div>
                <div className="label-eyebrow text-primary">EVA · ASK EXPERIAN</div>
                <div className="font-bold">Consolidate Card Balances</div>
              </div>
            </div>
            <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center"><X size={16}/></button>
          </div>

          <div className="mt-4 rounded-2xl bg-primary-soft/60 p-4 text-sm leading-relaxed">
            You carry <b>$8,420</b> across 3 cards at an average APR of <b>22.4%</b>. A single consolidation loan could drop that to <b>~9.9% APR</b> and save you <b>$47/mo</b>.
          </div>

          <div className="mt-4 label-eyebrow">QUICK REPLIES</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {["Which cards are included?","What rate will I qualify for?","Will it hurt my score?","Show me lenders"].map(q => (
              <button key={q} className="pill-primary">{q}</button>
            ))}
          </div>

          <div className="mt-5 rounded-full bg-muted/70 px-4 py-3 flex items-center gap-2">
            <input className="flex-1 bg-transparent outline-none text-sm" placeholder="Ask EVA about this opportunity..."/>
            <button className="w-9 h-9 rounded-full gradient-primary text-white flex items-center justify-center"><Send size={14}/></button>
          </div>

          <Link to={id === "consolidate" ? "/plan/created" : "/plan/created"} className="mt-4 block text-center bg-primary text-primary-foreground rounded-full py-3 font-bold">
            See the plan EVA built
          </Link>
        </div>
      </div>
    </PhoneFrame>
  );
}