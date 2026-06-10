"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getBrowserClient, isSupabaseConfigured } from "@/lib/supabase";

export default function InstallPage() {
  const router = useRouter();
  const [state, setState] = useState("checking"); // checking | open | closed | error
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const sb = getBrowserClient();
    if (!sb) { setState("noconfig"); return; }
    sb.rpc("installation_open").then(({ data, error }) => {
      if (error) { setError(error.message); setState("error"); return; }
      setState(data ? "open" : "closed");
    });
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setError(""); setInfo(""); setLoading(true);
    const sb = getBrowserClient();
    const fd = new FormData(e.currentTarget);
    const { data, error } = await sb.auth.signUp({
      email: fd.get("email"),
      password: fd.get("password"),
      options: { data: { full_name: fd.get("full_name") } },
    });
    if (error) { setError(error.message); setLoading(false); return; }

    if (data?.session) {
      const { data: res } = await sb.rpc("claim_first_admin");
      if (res === "ok") { router.replace("/admin"); return; }
      setError("Account created but admin setup did not complete (" + res + "). Try signing in.");
      setLoading(false);
      return;
    }
    // Email confirmation required → admin is granted automatically on first sign-in
    setInfo("Admin account created. Email confirmation is enabled, so confirm your email (or confirm the user in Supabase → Authentication → Users), then sign in — you will be set up as administrator automatically.");
    setState("done");
    setLoading(false);
  }

  return (
    <div style={{ minHeight: "78vh", display: "grid", placeItems: "center", padding: "3rem 0", background: "var(--bg-soft)" }}>
      <div className="form-card" style={{ width: "min(480px, 92%)" }}>
        <div style={{ textAlign: "center", marginBottom: "1.4rem" }}>
          <span className="brand-mark" style={{ margin: "0 auto 1rem" }}>AK</span>
          <h2 style={{ margin: 0 }}>First-Time Setup</h2>
          <p className="form-note">Create the firm administrator account.</p>
        </div>

        {state === "noconfig" && <div className="alert alert--error">Supabase is not configured. Add your credentials to <code>.env.local</code> and restart the server.</div>}
        {state === "checking" && <p className="form-note">Checking setup status…</p>}
        {state === "error" && <div className="alert alert--error">{error}<br /><span className="form-note">Have you run <code>supabase/schema.sql</code>? The <code>installation_open()</code> function must exist.</span></div>}

        {state === "closed" && (
          <div>
            <div className="alert alert--success">Setup is already complete — an administrator exists. This page is now disabled.</div>
            <Link href="/login" className="btn btn--navy btn--block">Go to Login</Link>
            <p className="form-note" style={{ textAlign: "center", marginTop: "1rem" }}>You can safely delete <code>app/install/</code> from the project.</p>
          </div>
        )}

        {state === "done" && (
          <div>
            <div className="alert alert--success">{info}</div>
            <Link href="/login" className="btn btn--navy btn--block">Go to Login</Link>
          </div>
        )}

        {state === "open" && (
          <>
            {error && <div className="alert alert--error">{error}</div>}
            <form onSubmit={onSubmit}>
              <div className="field"><label>Full Name</label><input name="full_name" required /></div>
              <div className="field"><label>Email</label><input type="email" name="email" required autoComplete="email" /></div>
              <div className="field"><label>Password (min 6 characters)</label><input type="password" name="password" required minLength={6} autoComplete="new-password" /></div>
              <button className="btn btn--gold btn--block" type="submit" disabled={loading}>{loading ? "Creating…" : "Create Administrator"}</button>
            </form>
            <p className="form-note" style={{ textAlign: "center", marginTop: "1.2rem" }}>
              This page only works once. After the first admin is created it disables itself.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
