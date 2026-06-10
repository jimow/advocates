"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getBrowserClient, isSupabaseConfigured } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState("signin"); // "signin" | "register"
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const sb = getBrowserClient();
    if (sb) sb.auth.getUser().then(({ data }) => { if (data.user) router.replace("/admin"); });
  }, [router]);

  async function signIn(e) {
    e.preventDefault();
    setError(""); setInfo(""); setLoading(true);
    const sb = getBrowserClient();
    if (!sb) { setError("Supabase is not configured. Add your credentials to .env.local and restart the server."); setLoading(false); return; }
    const fd = new FormData(e.currentTarget);
    const { error } = await sb.auth.signInWithPassword({ email: fd.get("email"), password: fd.get("password") });
    if (error) {
      if (/confirm/i.test(error.message)) {
        setError("This account's email is not confirmed yet. Confirm it in your Supabase Dashboard → Authentication → Users (open the user → Confirm email), then sign in.");
      } else {
        setError(error.message);
      }
      setLoading(false);
      return;
    }
    router.replace("/admin");
  }

  async function register(e) {
    e.preventDefault();
    setError(""); setInfo(""); setLoading(true);
    const sb = getBrowserClient();
    if (!sb) { setError("Supabase is not configured. Add your credentials to .env.local and restart the server."); setLoading(false); return; }
    const fd = new FormData(e.currentTarget);
    const { data, error } = await sb.auth.signUp({
      email: fd.get("email"),
      password: fd.get("password"),
      options: { data: { full_name: fd.get("full_name") } },
    });
    if (error) { setError(error.message); setLoading(false); return; }

    // Already-registered users come back with an empty identities array
    if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      setError("An account with this email already exists. Switch to Sign In.");
      setLoading(false); return;
    }
    // New accounts are always created pending an administrator's approval.
    setInfo("Account created. Your access is now pending approval by a firm administrator. You will be able to sign in to the dashboard once an admin approves your account. (If email confirmation is enabled on the project, confirm your email first.)");
    setMode("signin");
    setLoading(false);
  }

  return (
    <div style={{ minHeight: "78vh", display: "grid", placeItems: "center", padding: "3rem 0", background: "var(--bg-soft)" }}>
      <div className="form-card" style={{ width: "min(460px, 92%)" }}>
        <div style={{ textAlign: "center", marginBottom: "1.4rem" }}>
          <span className="brand-mark" style={{ margin: "0 auto 1rem" }}>AK</span>
          <h2 style={{ margin: 0 }}>Staff &amp; Admin</h2>
          <p className="form-note">Authorised personnel only.</p>
        </div>

        <div className="tag-row" style={{ justifyContent: "center", marginBottom: "1.4rem" }}>
          <button className={`chip-toggle${mode === "signin" ? " active" : ""}`} onClick={() => { setMode("signin"); setError(""); setInfo(""); }}>Sign In</button>
          <button className={`chip-toggle${mode === "register" ? " active" : ""}`} onClick={() => { setMode("register"); setError(""); setInfo(""); }}>Register</button>
        </div>

        {error && <div className="alert alert--error">{error}</div>}
        {info && <div className="alert alert--success">{info}</div>}
        {!isSupabaseConfigured && <div className="alert alert--success">Demo mode: add Supabase credentials to <code>.env.local</code> and restart the dev server to enable login.</div>}

        {mode === "signin" ? (
          <form onSubmit={signIn}>
            <div className="field"><label>Email</label><input type="email" name="email" required autoComplete="username" /></div>
            <div className="field"><label>Password</label><input type="password" name="password" required autoComplete="current-password" /></div>
            <button className="btn btn--navy btn--block" type="submit" disabled={loading}>{loading ? "Signing in…" : "Sign In"}</button>
          </form>
        ) : (
          <form onSubmit={register}>
            <div className="field"><label>Full Name</label><input name="full_name" required autoComplete="name" /></div>
            <div className="field"><label>Email</label><input type="email" name="email" required autoComplete="email" /></div>
            <div className="field"><label>Password (min 6 characters)</label><input type="password" name="password" required minLength={6} autoComplete="new-password" /></div>
            <button className="btn btn--gold btn--block" type="submit" disabled={loading}>{loading ? "Creating account…" : "Request Staff Access"}</button>
            <p className="form-note" style={{ marginTop: ".8rem" }}>New accounts require administrator approval before they can access the dashboard.</p>
          </form>
        )}

        <p className="form-note" style={{ textAlign: "center", marginTop: "1.2rem" }}>
          <Link href="/">← Back to website</Link>
        </p>
      </div>
    </div>
  );
}
