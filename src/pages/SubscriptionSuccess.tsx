import { Link } from "react-router-dom";
import { PhoneFrame, StatusBar } from "@/components/PhoneFrame";
import { Check, ArrowRight } from "lucide-react";

const confetti = Array.from({ length: 18 }).map((_, i) => ({
  left: `${(i * 41) % 100}%`,
  top: `${(i * 29) % 50}%`,
  delay: `${(i % 8) * 0.1}s`,
  color: ["bg-primary","bg-success","bg-warning","bg-fuchsia-400","bg-sky-400"][i % 5],
}));

export default function SubscriptionSuccess() {
  return (
    <PhoneFrame>
      <div className="min-h-full flex flex-col">
        <StatusBar/>
        <div className="relative flex-1 px-6 pt-8">
          {confetti.map((c, i) => (
            <div key={i} className={`absolute w-2 h-3 rounded-sm animate-confetti ${c.color}`} style={{ left: c.left, top: c.top, animationDelay: c.delay }}/>
          ))}
          <div className="mt-12 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full gradient-primary text-white flex items-center justify-center"><Check size={48} strokeWidth={3}/></div>
            <div className="label-eyebrow text-success mt-5">CANCELLED</div>
            <h1 className="text-3xl font-extrabold mt-1">Subscription cancelled</h1>
            <p className="text-sm text-muted-foreground mt-2 max-w-[280px]">Peloton Digital will end June 18. You're saving $13/mo from now on.</p>
          </div>

          <div className="card-surface mt-8 p-5">
            <div className="label-eyebrow text-primary">NEXT MOVE</div>
            <div className="font-extrabold text-lg mt-1">Put $13/mo to work</div>
            <p className="text-xs text-muted-foreground mt-1">Auto-transfer it into Experian Savings (4.35% APY) before you spend it elsewhere.</p>
            <Link to="/savings/auto-transfer/setup" className="mt-4 flex items-center justify-between bg-primary text-primary-foreground rounded-full pl-5 pr-2 py-2 font-bold">
              Make it grow
              <span className="w-9 h-9 rounded-full bg-white text-primary flex items-center justify-center"><ArrowRight size={16}/></span>
            </Link>
          </div>

          <Link to="/today" className="mt-3 block text-center text-sm text-muted-foreground py-3">Back to dashboard</Link>
        </div>
      </div>
    </PhoneFrame>
  );
}