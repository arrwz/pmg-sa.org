import { useEffect, useState } from "react";
import { Mail, Trash2, Check } from "lucide-react";

const fmt = (iso) => (iso ? new Date(iso).toLocaleString() : "");

export const MessageDetail = ({ m, a, onUpdate, onDelete }) => {
  const [reply, setReply] = useState("");
  useEffect(() => { setReply(""); }, [m?.id]);
  if (!m) return <div data-testid="admin-detail-empty" className="flex h-full min-h-[300px] items-center justify-center text-[#5E5472]">{a.pick}</div>;

  const sendReply = async () => {
    const subject = encodeURIComponent(`Re: ${m.subject || "PMG"}`);
    const body = encodeURIComponent(`${reply}\n\n---\n${m.message}`);
    window.location.href = `mailto:${m.email}?subject=${subject}&body=${body}`;
    await onUpdate(m.id, { status: "replied", reply }, a.saved);
  };

  return (
    <div data-testid="admin-message-detail" className="p-6 lg:p-10">
      <p className="text-xs tracking-[0.2em] text-[#5E5472]">{fmt(m.created_at)}</p>
      <h2 className="mt-3 font-display text-3xl text-[#3D2178]">{m.subject || "—"}</h2>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#2E2442]">
        <span data-testid="admin-detail-name">{m.name}</span>
        <a href={`mailto:${m.email}`} className="text-[#94650A] underline-offset-4 hover:underline">{m.email}</a>
        {m.phone && <span dir="ltr">{m.phone}</span>}
      </div>
      <p data-testid="admin-detail-message" className="mt-8 whitespace-pre-wrap border-s-2 border-[#E0A526] bg-[#F1EAF9] p-6 leading-loose text-[#2E2442]">{m.message}</p>
      {m.reply && (
        <div className="mt-6 text-sm text-[#5E5472]">
          <p className="text-xs tracking-[0.2em] uppercase text-[#94650A]">{a.yourReply} · {fmt(m.replied_at)}</p>
          <p className="mt-2 whitespace-pre-wrap">{m.reply}</p>
        </div>
      )}
      <textarea data-testid="admin-reply-input" rows={5} value={reply} onChange={(e) => setReply(e.target.value)} placeholder={a.reply} className="mt-8 w-full resize-none border border-[#3D2178]/20 bg-white p-4 text-[#2E2442] outline-none focus:border-[#E0A526]" />
      <div className="mt-4 flex flex-wrap gap-3">
        <button data-testid="admin-send-reply-btn" disabled={!reply.trim()} onClick={sendReply} className="inline-flex items-center gap-2 bg-[#3D2178] px-6 py-3 text-sm text-white transition-colors hover:bg-[#2A1550] disabled:opacity-40"><Mail className="h-4 w-4" />{a.sendReply}</button>
        {m.status === "new" && <button data-testid="admin-mark-read-btn" onClick={() => onUpdate(m.id, { status: "read" })} className="inline-flex items-center gap-2 border border-[#3D2178]/30 px-6 py-3 text-sm text-[#3D2178] hover:bg-[#F1EAF9]"><Check className="h-4 w-4" />{a.markRead}</button>}
        {onDelete && <button data-testid="admin-delete-btn" onClick={() => onDelete(m.id)} className="inline-flex items-center gap-2 px-4 py-3 text-sm text-[#B42318] hover:bg-red-50"><Trash2 className="h-4 w-4" />{a.del}</button>}
      </div>
    </div>
  );
};
