import { useEffect, useState } from "react";
import { FileText, Clock, Mail, MailOpen } from "lucide-react";
import { http } from "./api";

const CARDS = [
  ["applications_week", FileText],
  ["applications_pending", Clock],
  ["messages_week", Mail],
  ["messages_unread", MailOpen],
];

export const Stats = ({ a, refreshKey }) => {
  const [s, setS] = useState(null);
  useEffect(() => {
    http.get("/admin/stats").then(({ data }) => setS(data)).catch(() => setS(null));
  }, [refreshKey]);

  return (
    <div data-testid="admin-stats" className="mx-auto mt-10 grid max-w-[1440px] grid-cols-2 gap-px bg-[#C9A34A]/25 lg:grid-cols-4">
      {CARDS.map(([k, Icon]) => (
        <div key={k} data-testid={`admin-stat-${k}`} className="bg-[#211037] p-5 lg:p-7">
          <Icon className="h-5 w-5 text-[#C9A34A]" />
          <p className="mt-4 font-display text-4xl text-[#F5F0E9] lg:text-5xl">{s?.[k] ?? "—"}</p>
          <p className="mt-2 text-xs text-[#F5F0E9]/80 lg:text-sm">{a.stats[k]}</p>
        </div>
      ))}
    </div>
  );
};
