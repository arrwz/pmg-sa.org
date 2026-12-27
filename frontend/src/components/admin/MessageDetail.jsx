import { useEffect, useState } from "react";
import { Mail, Trash2, Check } from "lucide-react";

const fmt = (iso) => (iso ? new Date(iso).toLocaleString() : "");

export const MessageDetail = ({ m, a, onUpdate, onDelete }) => {
  const [reply, setReply] = useState("");
  useEffect(() => { setReply(""); }, [m?.id]);
  if (!m) return <div data-testid="admin-detail-empty" className="flex h-full min-h-[300px] items-center justify-center text-[#35204F]">{a.pick}</div>;

  const sendReply = async () => {
    const subject = encodeURIComponent(`Re: ${m.subject || "PMG"}`);
    const body = encodeURIComponent(`${reply}\n\n---\n${m.message}`);
    window.location.href = `mailto:${m.email}?subject=${subject}&body=${body}`;
    await onUpdate(m.id, { status: "replied", reply }, a.saved);
  };

  return (
    <div data-testid="admin-message-detail" className="p-6 lg:p-10">
      <p className="text-xs tracking-[0.2em] text-[#35204F]">{fmt(m.created_at)}</p>
      <h2 className="mt-3 font-display text-3xl text-[#35204F]">{m.subject || "—"}</h2>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#211037]">
        <span data-testid="admin-detail-name">{m.name}</span>
        <a href={`mailto:${m.email}`} className="text-[#35204F] underline-offset-4 hover:underline">{m.email}</a>
        {m.phone && <span dir="ltr">{m.phone}</span>}
      </div>
      <p data-testid="admin-detail-message" className="mt-8 whitespace-pre-wrap border-s-2 border-[#C9A34A] bg-[#F5F0E9] p-6 leading-loose text-[#211037]">{m.message}</p>
      {m.reply && (
        <div className="mt-6 text-sm text-[#35204F]">
          <p className="text-xs tracking-[0.2em] uppercase text-[#35204F]">{a.yourReply} · {fmt(m.replied_at)}</p>
          <p className="mt-2 whitespace-pre-wrap">{m.reply}</p>
        </div>
      )}
      <textarea data-testid="admin-reply-input" rows={5} value={reply} onChange={(e) => setReply(e.target.value)} placeholder={a.reply} className="mt-8 w-full resize-none border border-[#35204F]/20 bg-white p-4 text-[#211037] outline-none focus:border-[#C9A34A]" />
      <div className="mt-4 flex flex-wrap gap-3">
        <button data-testid="admin-send-reply-btn" disabled={!reply.trim()} onClick={sendReply} className="inline-flex items-center gap-2 bg-[#35204F] px-6 py-3 text-sm text-white transition-colors hover:bg-[#211037] disabled:opacity-40"><Mail className="h-4 w-4" />{a.sendReply}</button>
        {m.status === "new" && <button data-testid="admin-mark-read-btn" onClick={() => onUpdate(m.id, { status: "read" })} className="inline-flex items-center gap-2 border border-[#35204F]/30 px-6 py-3 text-sm text-[#35204F] hover:bg-[#F5F0E9]"><Check className="h-4 w-4" />{a.markRead}</button>}
        {onDelete && <button data-testid="admin-delete-btn" onClick={() => onDelete(m.id)} className="inline-flex items-center gap-2 px-4 py-3 text-sm text-[#B42318] hover:bg-red-50"><Trash2 className="h-4 w-4" />{a.del}</button>}
      </div>
    </div>
  );
};
