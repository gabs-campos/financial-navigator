import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, BarChart3, Tag, User, Bell, Trophy } from "lucide-react";
import { PhoneFrame, StatusBar } from "./PhoneFrame";

export function AppShell({
  children,
  showTopBar = true,
  showNav = true,
  greeting,
}: {
  children: ReactNode;
  showTopBar?: boolean;
  showNav?: boolean;
  greeting?: string;
}) {
  return (
    <PhoneFrame>
      <div className="flex flex-col min-h-full">
        <StatusBar />
        {showTopBar && <TopBar greeting={greeting} />}
        <div className={`flex-1 px-5 ${showNav ? "pb-28" : "pb-6"} ${showTopBar ? "pt-2" : "pt-4"}`}>{children}</div>
        {showNav && <BottomNav />}
      </div>
    </PhoneFrame>
  );
}

function TopBar({ greeting }: { greeting?: string }) {
  return (
    <div className="flex items-center justify-between px-5 pt-2 pb-3">
      <div>
        <div className="label-eyebrow">EXPERIAN</div>
        <div className="text-[15px] font-bold mt-0.5">{greeting ?? "Good morning, Alex"}</div>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 bg-card rounded-full px-3 py-1.5 shadow-[var(--shadow-card)]">
          <Trophy size={14} className="text-warning" />
          <span className="text-xs font-bold">2,480</span>
        </div>
        <button className="w-9 h-9 rounded-full bg-card shadow-[var(--shadow-card)] flex items-center justify-center">
          <Bell size={16} />
          <span className="absolute mt-[-14px] ml-4 w-2 h-2 rounded-full bg-primary" />
        </button>
      </div>
    </div>
  );
}

const navItems = [
  { to: "/today", label: "Today", icon: Home },
  { to: "/plan/created", label: "Plan", icon: BarChart3, match: "/plan" },
  { to: "/eva", label: "EVA", icon: EvaDiamond },
  { to: "/opportunities", label: "Offers", icon: Tag, match: "/opportunities" },
  { to: "/you", label: "You", icon: User },
];

function EvaDiamond({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2z" />
    </svg>
  );
}

function BottomNav() {
  const { pathname } = useLocation();
  return (
    <div className="sticky bottom-0 left-0 right-0 z-40 mt-auto bg-card/95 backdrop-blur border-t border-border/60">
      <div className="px-2 pt-2 pb-1 flex items-stretch justify-between">
        {navItems.map((item) => {
          const active = item.match ? pathname.startsWith(item.match) : pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex-1 flex flex-col items-center gap-1 py-2 ${
                active ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <item.icon size={20} />
              <span className="text-[10px] font-semibold tracking-[0.12em] uppercase">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
      {/* iOS home indicator */}
      <div className="flex justify-center pb-2 pt-1">
        <div className="w-[120px] h-[5px] rounded-full bg-foreground/70" />
      </div>
    </div>
  );
}