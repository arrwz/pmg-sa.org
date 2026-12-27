import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { LogOut } from "lucide-react";
import { useLang } from "../site/lang";
import { http } from "./api";
import { MessageDetail } from "./MessageDetail";
import { Applications } from "./Applications";
import { Stats } from "./Stats";
import { Users } from "./Users";

const BADGE = { new: "bg-[#C9A34A] text-[#211037]", read: "bg-[#F5F0E9] text-[#35204F]", replied: "bg-[#35204F] text-white" };

export default function AdminInbox() {
  const { t } = useLang();
  const a = t.admin;
  const navigate = useNavigate();
  const [items, setItems] = useState(null);
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState(null);
  const [tab, setTab] = useState("messages");
  const [statsKey, setStatsKey] = useState(0);
  const bump = useCallback(() => setStatsKey((k) => k + 1), []);
  const [me, setMe] = useState(null);
  useEffect(() => { http.get("/auth/me").then(({ data }) => setMe(data)).catch(() => {}); }, []);
  const isAdmin = me?.role === "admin";
  const toLogin = useCallback(() => navigate("/admin/login"), [navigate]);

  const load = useCallback(async () => {
    try {
      const { data } = await http.get("/admin/messages");
      setItems(Array.isArray(data) ? data : []);
    } catch {
      navigate("/admin/login");
    }
  }, [navigate]);

  useEffect(() => { load(); }, [load]);

  const update = async (id, body, msg) => {
    const { data } = await http.patch(`/admin/messages/${id}`, body);
    setItems((xs) => xs.map((x) => (x.id === id ? data : x)));
    if (msg) toast.success(msg);
  };
  const remove = async (id) => {
    await http.delete(`/admin/messages/${id}`);
    setItems((xs) => xs.filter((x) => x.id !== id));
    setSel(null);
    toast.success(a.deleted);
  };
  const open = (m) => { setSel(m.id); if (m.status === "new") update(m.id, { status: "read" }); };
  const logout = async () => { await http.post("/auth/logout").catch(() => {}); navigate("/admin/login"); };

  const list = (items || []).filter((m) => filter === "all" || m.status === filter);
  const current = (items || []).find((m) => m.id === sel);

  return (
    <section data-testid="admin-inbox-page" className="min-h-screen bg-[#F5F0E9]">
      <div className="bg-[#211037] px-6 pb-10 pt-28 text-[#F5F0E9] lg:px-12">
        <div className="mx-auto flex max-w-[1440px] items-end justify-between">
          <h1 className="font-display text-4xl lg:text-6xl">{a.title}</h1>
          <button data-testid="admin-logout-btn" onClick={logout} className="inline-flex items-center gap-2 text-sm text-[#C9A34A]"><LogOut className="h-4 w-4" />{a.logout}</button>
        </div>
        <Stats a={a} refreshKey={`${statsKey}-${items?.length}-${(items || []).filter((m) => m.status === "new").length}`} />
        <div className="mx-auto mt-8 flex max-w-[1440px] gap-6">
          {["messages", "applications", ...(isAdmin ? ["users"] : [])].map((k) => (
            <button key={k} data-testid={`admin-tab-${k}`} onClick={() => setTab(k)} className={`border-b-2 pb-2 text-sm transition-colors ${tab === k ? "border-[#C9A34A] text-[#F5F0E9]" : "border-transparent text-[#F5F0E9]/70"}`}>{a[k]}</button>
          ))}
        </div>
        {me && !isAdmin && <p data-testid="admin-staff-note" className="mx-auto mt-4 max-w-[1440px] text-xs text-[#C9A34A]">{a.staffNote}</p>}
      </div>
      {tab === "users" && isAdmin ? (
        <div className="mx-auto max-w-[1440px] px-6 py-8 lg:px-12"><Users a={a} me={me} /></div>
      ) : tab === "applications" ? (
        <div className="mx-auto max-w-[1440px] px-6 py-8 lg:px-12"><Applications a={a} cats={t.mem.cats} onAuthFail={toLogin} onChange={bump} isAdmin={isAdmin} /></div>
      ) : (
      <div className="mx-auto max-w-[1440px] px-6 py-8 lg:px-12">
        <div className="mb-6 flex flex-wrap gap-2">
          {["all", "new", "read", "replied"].map((f) => (
            <button key={f} data-testid={`admin-filter-${f}`} onClick={() => setFilter(f)} className={`px-4 py-2 text-sm transition-colors ${filter === f ? "bg-[#35204F] text-white" : "border border-[#35204F]/20 text-[#35204F]"}`}>
              {a[f]} ({(items || []).filter((m) => f === "all" || m.status === f).length})
            </button>
          ))}
        </div>
        <div className="grid border border-[#35204F]/15 bg-white lg:grid-cols-[380px_1fr]">
          <ul data-testid="admin-message-list" className="max-h-[70vh] overflow-y-auto border-b border-[#35204F]/15 lg:border-b-0 lg:border-e" data-lenis-prevent>
            {items && !list.length && <li className="p-6 text-[#35204F]">{a.empty}</li>}
            {list.map((m) => (
              <li key={m.id}>
                <button data-testid={`admin-message-${m.id}`} onClick={() => open(m)} className={`block w-full border-b border-[#35204F]/10 p-5 text-start transition-colors ${sel === m.id ? "bg-[#F5F0E9]" : "hover:bg-[#F5F0E9]"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className={`truncate text-[#211037] ${m.status === "new" ? "font-bold" : ""}`}>{m.name}</span>
                    <span className={`shrink-0 px-2 py-0.5 text-xs ${BADGE[m.status]}`}>{a[m.status]}</span>
                  </div>
                  <p className="mt-1 truncate text-sm text-[#35204F]">{m.subject || m.message}</p>
                </button>
              </li>
            ))}
          </ul>
          <MessageDetail m={current} a={a} onUpdate={update} onDelete={isAdmin ? remove : null} />
        </div>
      </div>
      )}
    </section>
  );
}
