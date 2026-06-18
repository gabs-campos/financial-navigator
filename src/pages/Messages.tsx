import { Link } from "react-router-dom";
import { PhoneFrame, StatusBar } from "@/components/PhoneFrame";
import { Search, Pencil } from "lucide-react";

const chats = [
  { id: "experian", name: "Experian", last: "We spotted a new credit inquiry…", time: "now", unread: 1, avatar: "E", primary: true },
  { id: "mom", name: "Mom 💜", last: "Don't forget Sunday brunch!", time: "9:12", unread: 0 },
  { id: "jake", name: "Jake R.", last: "Sent the photos 📸", time: "8:45", unread: 0 },
  { id: "work", name: "Design team", last: "Sara: ship it 🚀", time: "Yesterday", unread: 0 },
  { id: "bank", name: "Chase Alerts", last: "Card ending 4821 was used at…", time: "Yesterday", unread: 0 },
  { id: "uber", name: "Uber", last: "Rate your trip", time: "Mon", unread: 0 },
];

export default function Messages() {
  return (
    <PhoneFrame>
      <div className="min-h-full bg-card">
        <StatusBar/>
        <div className="px-5 pt-3 flex items-center justify-between">
          <h1 className="text-[28px] font-extrabold">Messages</h1>
          <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"><Pencil size={16}/></button>
        </div>
        <div className="px-5 mt-3">
          <div className="bg-muted/70 rounded-2xl px-3 py-2.5 flex items-center gap-2">
            <Search size={16} className="text-muted-foreground"/>
            <input className="flex-1 bg-transparent outline-none text-sm" placeholder="Search"/>
          </div>
        </div>
        <div className="mt-3">
          {chats.map(c => (
            <Link key={c.id} to={c.id === "experian" ? "/messages/experian" : "#"} className="flex items-center gap-3 px-5 py-3 active:bg-muted/60">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-extrabold ${c.primary ? "gradient-primary" : "bg-gradient-to-br from-fuchsia-400 to-sky-500"}`}>{c.avatar ?? c.name[0]}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className={`font-bold ${c.unread ? "" : ""}`}>{c.name}</span>
                  <span className={`text-[11px] ${c.unread ? "text-primary font-bold" : "text-muted-foreground"}`}>{c.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-sm truncate ${c.unread ? "text-foreground" : "text-muted-foreground"}`}>{c.last}</span>
                  {!!c.unread && <span className="ml-2 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">{c.unread}</span>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}