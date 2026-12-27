import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../site/lang";
import { http, errText } from "./api";

export default function AdminLogin() {
  const { t } = useLang();
  const a = t.admin;
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await http.post("/auth/login", form);
      navigate("/admin");
    } catch (err) {
      setError(errText(err.response?.data?.detail, a.bad));
    } finally {
      setBusy(false);
    }
  };

  const input = "mt-3 w-full border-0 border-b border-[#C9A34A]/40 bg-transparent pb-3 text-lg text-[#F5F0E9] outline-none focus:border-[#C9A34A]";
  return (
    <section data-testid="admin-login-page" className="flex min-h-screen items-center justify-center bg-[#211037] px-6 pt-20">
      <form onSubmit={submit} className="w-full max-w-md border border-[#C9A34A]/40 p-10">
        <img src="/media/pmg-emblem.png" alt="" className="h-16 w-16" />
        <h1 className="mt-6 font-display text-4xl text-[#F5F0E9]">{a.login}</h1>
        <label className="mt-10 block text-xs tracking-[0.2em] uppercase text-[#F5F0E9]/80">{a.email}
          <input data-testid="admin-login-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={input} />
        </label>
        <label className="mt-8 block text-xs tracking-[0.2em] uppercase text-[#F5F0E9]/80">{a.password}
          <input data-testid="admin-login-password" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className={input} />
        </label>
        {error && <p data-testid="admin-login-error" className="mt-6 text-sm text-[#F8A5A5]">{error}</p>}
        <button data-testid="admin-login-submit" disabled={busy} className="btn-gold mt-10 w-full justify-center disabled:opacity-60">{a.signIn}</button>
      </form>
    </section>
  );
}
