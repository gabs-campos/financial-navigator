import { Link } from "react-router-dom";
import { PhoneFrame, StatusBar } from "@/components/PhoneFrame";
import { ChevronLeft, Phone, Send } from "lucide-react";
import { useState } from "react";

type Bubble = { from: "them" | "me"; text: string; chips?: string[]; meta?: string };

const flow: Bubble[][] = [
  [
    { from: "them", text: "Hi Alex — we spotted a new hard inquiry on your Experian credit file just now.", meta: "Experian Alerts · 9:41" },
    { from: "them", text: "It came from **Apex Auto Finance · $24,500 · Austin TX**. Was this you?", chips: ["Yes, that was me","No, that wasn't me","I'm not sure"] },
  ],
  [
    { from: "me", text: "No, that wasn't me." },
    { from: "them", text: "Got it. We're flagging this as an unauthorized inquiry. For safety, we recommend a free security freeze on your Experian file — no impact on your score." },
    { from: "them", text: "Want to enable it now?", chips: ["Freeze my file","Not yet"] },
  ],
  [
    { from: "me", text: "Freeze my file" },
    { from: "them", text: "✅ Security freeze enabled across Experian. Equifax & TransUnion notified." },
    { from: "them", text: "Next: dispute the unauthorized inquiry. You can do it in one tap.", chips: ["Start dispute","Review details first"] },
  ],
  [
    { from: "me", text: "Start dispute" },
    { from: "them", text: "Drafting your dispute… we'll include the freeze timestamp and your statement." },
    { from: "them", text: "**Dispute submitted** · Case #DX-29481\nResponse expected in 5–7 business days." },
  ],
];

export default function MessagesExperian() {
  const [step, setStep] = useState(0);
  const visible = flow.slice(0, step + 1).flat();
  const last = flow[step];
  const lastBubble = last[last.length - 1];
  const canAdvance = step < flow.length - 1;
  return (
    <PhoneFrame>
      <div className="min-h-full flex flex-col bg-card">
        <StatusBar/>
        <div className="flex items-center gap-3 px-3 py-2 border-b border-border">
          <Link to="/messages" className="w-9 h-9 rounded-full flex items-center justify-center"><ChevronLeft size={20}/></Link>
          <div className="flex-1 flex items-center gap-2">
            <div className="w-9 h-9 rounded-full gradient-primary text-white flex items-center justify-center font-extrabold">E</div>
            <div>
              <div className="font-bold text-sm">Experian</div>
              <div className="text-[10px] text-success">● Verified</div>
            </div>
          </div>
          <Phone size={18} className="text-muted-foreground"/>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2 bg-[hsl(250_40%_97%)]">
          {visible.map((b, i) => (
            <div key={i} className={`flex ${b.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] ${b.from === "me" ? "gradient-primary text-white rounded-3xl rounded-br-md" : "bg-card text-foreground rounded-3xl rounded-bl-md shadow-[var(--shadow-card)]"} px-4 py-2.5 text-sm whitespace-pre-line`}>
                {b.meta && <div className="label-eyebrow text-muted-foreground mb-1">{b.meta}</div>}
                {renderText(b.text)}
              </div>
            </div>
          ))}

          {canAdvance && lastBubble.chips && (
            <div className="flex flex-wrap gap-2 pt-2 justify-end">
              {lastBubble.chips.map(c => (
                <button key={c} onClick={() => setStep(s => s + 1)} className="pill-primary border border-primary/30">{c}</button>
              ))}
            </div>
          )}
        </div>

        <div className="px-3 py-2 border-t border-border flex items-center gap-2">
          <div className="flex-1 bg-muted rounded-full px-4 py-2.5 text-sm text-muted-foreground">iMessage</div>
          <button className="w-10 h-10 rounded-full gradient-primary text-white flex items-center justify-center"><Send size={16}/></button>
        </div>
      </div>
    </PhoneFrame>
  );
}

function renderText(t: string) {
  // simple **bold** parser
  const parts = t.split(/\*\*(.+?)\*\*/g);
  return parts.map((p, i) => (i % 2 === 1 ? <b key={i}>{p}</b> : <span key={i}>{p}</span>));
}