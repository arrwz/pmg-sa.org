import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Trash2, Download } from "lucide-react";
import { http } from "./api";

const STATUSES = ["new", "reviewing", "accepted", "rejected"];
const BADGE = { new: "bg-[#E0A526] text-[#1C0D38]", reviewing: "bg-[#F1EAF9] text-[#3D2178]", accepted: "bg-emerald-100 text-emerald-800", rejected: "bg-red-50 text-[#B42318]" };

const Row = ({ x, a, cats, onStatus, onDelete, isAdmin }) => (
  <li data-testid={`admin-application-${x.id}`} className="grid gap-4 border-b border-[#3D2178]/10 p-6 lg:grid-cols-[1.2fr_1fr_1.4fr_auto] lg:items-start">
    <div>
      <p className="font-bold text-[#2E2442]">{x.name}</p>
      <p className="mt-1 text-sm text-[#5E5472]">{new Date(x.created_at).toLocaleString()}</p>
      <span className={`mt-2 inline-block px-2 py-0.5 text-xs ${BADGE[x.status]}`}>{a[x.status]}</span>
      {x.decision_email_sent && <p data-testid={`admin-application-notified-${x.id}`} className="mt-2 text-xs text-emerald-700">{a.notified}</p>}
      {x.member_no && <a data-testid={`admin-application-card-${x.id}`} href={`/card/${x.card_token}`} target="_blank" rel="noreferrer" dir="ltr" className="mt-1 block text-xs font-bold text-[#94650A] underline-offset-4 hover:underline">{x.member_no}</a>}
    </div>
    <div className="text-sm text-[#2E2442]">
      <p className="font-bold text-[#3D2178]">{cats[x.category]?.name}</p>
      <a href={`mailto:${x.email}`} className="mt-1 block text-[#94650A]">{x.email}</a>
      <p dir="ltr" className="mt-1 text-end">{x.phone}</p>
    </div>
    <div className="text-sm leading-relaxed text-[#5E5472]">
      {x.national_id && <p><span className="text-[#94650A]">{a.idLabel}:</span> <span dir="ltr">{x.national_id}</span> · {x.birth_date} · {a[x.gender] || ""} · {x.nationality}</p>}
      <p>{[x.city, x.organization, x.job_title, x.education, x.experience && `${x.experience} ${a.years}`, x.activity].filter(Boolean).join(" · ") || "—"}</p>
      {x.notes && <p className="mt-2 whitespace-pre-wrap text-[#2E2442]">{x.notes}</p>}
    </div>
    <div className="flex items-center gap-2">
      <select data-testid={`admin-application-status-${x.id}`} value={x.status} onChange={(e) => onStatus(x.id, e.target.value)} className="border border-[#3D2178]/20 bg-white px-3 py-2 text-sm text-[#3D2178]">
        {STATUSES.filter((s) => isAdmin || s === x.status || s === "new" || s === "reviewing").map((s) => <option key={s} value={s}>{a[s]}</option>)}
      </select>
      {isAdmin && <button data-testid={`admin-application-delete-${x.id}`} onClick={() => onDelete(x.id)} className="p-2 text-[#B42318] hover:bg-red-50" aria-label={a.del}><Trash2 className="h-4 w-4" /></button>}
    </div>
  </li>
);

export const Applications = ({ a, cats, onAuthFail, onChange, isAdmin }) => {
  const [items, setItems] = useState(null);
  useEffect(() => {
    http.get("/admin/applications").then(({ data }) => setItems(Array.isArray(data) ? data : [])).catch(onAuthFail);
  }, [onAuthFail]);

  const onStatus = async (id, status) => {
    if ((status === "accepted" || status === "rejected") && !window.confirm(a.confirmDecision[status])) return;
    try {
      const { data } = await http.patch(`/admin/applications/${id}`, { status });
      setItems((xs) => xs.map((x) => (x.id === id ? data : x)));
      onChange();
      if (data.email_sent === true) toast.success(a.decisionSent);
      else if (data.email_sent === false) toast.error(a.decisionFailed);
    } catch {
      toast.error(a.updateFailed);
    }
  };
  const onDelete = async (id) => {
    await http.delete(`/admin/applications/${id}`);
    setItems((xs) => xs.filter((x) => x.id !== id));
    onChange();
    toast.success(a.deleted);
  };

  const exportXlsx = async () => {
    const { data } = await http.get("/admin/applications/export", { responseType: "blob" });
    const url = URL.createObjectURL(data);
    const link = document.createElement("a");
    link.href = url;
    link.download = `membership-applications-${new Date().toISOString().slice(0, 10)}.xlsx`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-[#5E5472]">{(items || []).length} {a.applications}</p>
        <button data-testid="admin-export-xlsx-btn" onClick={exportXlsx} disabled={!items?.length} className="inline-flex items-center gap-2 bg-[#3D2178] px-5 py-2.5 text-sm text-white transition-colors hover:bg-[#2A1550] disabled:opacity-40"><Download className="h-4 w-4" />{a.export}</button>
      </div>
      <ul data-testid="admin-application-list" className="border border-[#3D2178]/15 bg-white">
        {items && !items.length && <li className="p-6 text-[#5E5472]">{a.empty}</li>}
        {(items || []).map((x) => <Row key={x.id} x={x} a={a} cats={cats} onStatus={onStatus} onDelete={onDelete} isAdmin={isAdmin} />)}
      </ul>
    </>
  );
};
