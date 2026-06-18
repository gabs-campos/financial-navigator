import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { PhoneFrame, StatusBar } from "@/components/PhoneFrame";
import { Check, Banknote } from "lucide-react";

export default function PlanApproved() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const myConfetti = confetti.create(canvas, { resize: true, useWorker: true });
    const colors = ["#7c3aed", "#22c55e", "#f59e0b", "#ec4899", "#38bdf8", "#a855f7"];

    const burst = (originX: number) => {
      myConfetti({
        particleCount: 80,
        spread: 70,
        startVelocity: 45,
        gravity: 0.9,
        ticks: 220,
        scalar: 0.9,
        origin: { x: originX, y: 0.35 },
        colors,
      });
    };

    burst(0.3);
    burst(0.7);
    const t1 = setTimeout(() => burst(0.5), 350);
    const t2 = setTimeout(() => {
      myConfetti({
        particleCount: 60,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      myConfetti({
        particleCount: 60,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors,
      });
    }, 700);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      myConfetti.reset();
    };
  }, []);

  return (
    <PhoneFrame>
      <div className="min-h-full flex flex-col">
        <StatusBar/>
        <div className="relative flex-1 px-6 pt-6">
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 w-full h-full z-10"
          />
          <div className="mt-12 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full gradient-primary text-white flex items-center justify-center shadow-[var(--shadow-elevated)]">
              <Check size={48} strokeWidth={3}/>
            </div>
            <div className="label-eyebrow text-success mt-5">APPROVED</div>
            <h1 className="text-3xl font-extrabold mt-1">Application Approved!</h1>
            <p className="text-sm text-muted-foreground mt-2 max-w-[280px]">LightStream funded your $8,420 consolidation loan at 8.99% APR.</p>
          </div>

          <div className="card-surface mt-8 p-5">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Banknote size={20} />
              </div>
              <div className="min-w-0">
                <div className="font-bold leading-tight">Deposit Funds to Your Account?</div>
                <div className="text-xs text-muted-foreground mt-1">Checking ···4821 · within 24 hours</div>
              </div>
            </div>
            <p className="text-sm text-foreground/80 mt-4 leading-relaxed">
              Would you like the approved funds deposited to your account on file? The money will arrive within 24 hours and your card balances will be paid off automatically.
            </p>
            <Link to="/today?approved=1" className="mt-5 block text-center bg-primary text-primary-foreground rounded-2xl py-4 font-bold">
              Yes, Deposit in 24 hours
            </Link>
            <Link to="/today?approved=1" className="mt-2 block text-center bg-muted text-foreground rounded-2xl py-4 font-bold">
              I'll arrange this myself
            </Link>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}