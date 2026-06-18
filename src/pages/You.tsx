import { AppShell } from "@/components/AppShell";
import { Link } from "react-router-dom";
import { ChevronRight, MessageCircle, Shield, Settings, HelpCircle, LogOut } from "lucide-react";

export default function You() {
  return (
    <AppShell greeting="Your profile">
      <div className="card-surface p-5 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full gradient-primary text-white flex items-center justify-center text-2xl font-extrabold">A</div>
        <div>
          <div className="font-extrabold text-lg">Alex Mendes</div>
          <div className="text-xs text-muted-foreground">Premium member · Since 2023</div>
          <div className="mt-1 pill-primary">2,480 Experian Points</div>
        </div>
      </div>

      <div className="card-surface mt-3 divide-y divide-border">
        <Row to="/messages" icon={MessageCircle} label="Messages" hint="1 new"/>
        <Row to="#" icon={Shield} label="Security & freeze"/>
        <Row to="#" icon={Settings} label="Settings"/>
        <Row to="#" icon={HelpCircle} label="Help center"/>
        <Row to="/" icon={LogOut} label="Sign out"/>
      </div>
    </AppShell>
  );
}

function Row({ to, icon: Icon, label, hint }: any) {
  return (
    <Link to={to} className="flex items-center gap-3 px-4 py-4">
      <div className="w-9 h-9 rounded-2xl bg-primary-soft text-primary flex items-center justify-center"><Icon size={16}/></div>
      <span className="flex-1 font-semibold text-sm">{label}</span>
      {hint && <span className="text-xs text-primary font-bold mr-1">{hint}</span>}
      <ChevronRight size={16} className="text-muted-foreground"/>
    </Link>
  );
}