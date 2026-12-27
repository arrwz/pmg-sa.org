import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Trash2, UserPlus } from "lucide-react";
import { http } from "./api";

const EMPTY = { name: "", email: "", password: "", role: "staff" };
const INPUT = "w-full border border-[#35204F]/20 bg-white px-4 py-3 text-sm text-[#211037] outline-none focus:border-[#C9A34A]";

export const Users = ({ a, me }) => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(EMPTY);
  useEffect(() => { http.get("/admin/users").then(({ data }) => setUsers(Array.isArray(data) ? data : [])).catch(() => setUsers([])); }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      const { data } = await http.post("/admin/users", form);
      setUsers((u) => [...u, data]);
      setForm(EMPTY);
      toast.success(a.userAdded);
    } catch {
      toast.error(a.userFailed);
    }
  };
  const remove = async (id) => {
    await http.delete(`/admin/users/${id}`);
    setUsers((u) => u.filter((x) => x.id !== id));
    toast.success(a.deleted);
  };

  return (
    <div data-testid="admin-users" className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <ul className="border border-[#35204F]/15 bg-white">
        {users.map((u) => (
          <li key={u.id} data-testid={`admin-user-${u.id}`} className="flex items-center justify-between gap-4 border-b border-[#35204F]/10 p-5">
            <div>
              <p className="font-bold text-[#211037]">{u.name} {u.id === me?.id && <span className="text-xs text-[#35204F]">({a.you})</span>}</p>
              <p dir="ltr" className="text-end text-sm text-[#35204F]">{u.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-2 py-1 text-xs ${u.role === "admin" ? "bg-[#35204F] text-white" : "bg-[#F5F0E9] text-[#35204F]"}`}>{u.role === "admin" ? a.roleAdmin : a.roleStaff}</span>
              {u.id !== me?.id && <button data-testid={`admin-user-delete-${u.id}`} onClick={() => remove(u.id)} className="p-2 text-[#B42318] hover:bg-red-50" aria-label={a.del}><Trash2 className="h-4 w-4" /></button>}
            </div>
          </li>
        ))}
      </ul>
      <form data-testid="admin-add-user-form" onSubmit={add} className="space-y-4 border border-[#C9A34A]/40 bg-white p-6">
        <p className="flex items-center gap-2 font-display text-xl text-[#35204F]"><UserPlus className="h-5 w-5" />{a.addUser}</p>
        <input data-testid="admin-user-name" required placeholder={a.userName} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={INPUT} />
        <input data-testid="admin-user-email" required type="email" dir="ltr" placeholder={a.email} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={INPUT} />
        <input data-testid="admin-user-password" required minLength={8} type="password" dir="ltr" placeholder={a.userPass} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className={INPUT} />
        <select data-testid="admin-user-role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className={INPUT}>
          <option value="staff">{a.roleStaff}</option>
          <option value="admin">{a.roleAdmin}</option>
        </select>
        <button data-testid="admin-user-submit" className="w-full bg-[#35204F] py-3 text-sm text-white transition-colors hover:bg-[#211037]">{a.addUser}</button>
      </form>
    </div>
  );
};
