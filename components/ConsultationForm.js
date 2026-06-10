"use client";
import { useState } from "react";
import { getBrowserClient, isSupabaseConfigured } from "@/lib/supabase";
import { PRACTICE_AREAS } from "@/lib/practice";

export default function ConsultationForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError(""); setStatus("loading");
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      practice_area: fd.get("practice_area"),
      subject: "Consultation request",
      message: `[${fd.get("format")} | Preferred: ${fd.get("preferred_date") || "any"}] ${fd.get("message")}`,
      source: "consultation",
    };
    try {
      const sb = getBrowserClient();
      if (sb) {
        const { error } = await sb.from("consultations").insert(payload);
        if (error) throw error;
      } else {
        await new Promise((r) => setTimeout(r, 600)); // demo
      }
      e.target.reset();
      setStatus("success");
    } catch (err) {
      setError("Sorry, we couldn't submit your request. Please call us or try again.");
      setStatus("error");
    }
  }

  return (
    <div className="form-card">
      <h3>Consultation Request</h3>
      {status === "success" && <div className="alert alert--success">Thank you — your consultation request has been received. We will contact you shortly to confirm.</div>}
      {status === "error" && <div className="alert alert--error">{error}</div>}
      {!isSupabaseConfigured && <p className="form-note" style={{ marginTop: "-.4rem", marginBottom: "1rem" }}>Demo mode — connect Supabase to store requests.</p>}
      <form onSubmit={onSubmit}>
        <div className="field-row">
          <div className="field"><label>Full Name *</label><input name="name" required /></div>
          <div className="field"><label>Phone *</label><input name="phone" required /></div>
        </div>
        <div className="field"><label>Email *</label><input type="email" name="email" required /></div>
        <div className="field">
          <label>Practice Area *</label>
          <select name="practice_area" required defaultValue="">
            <option value="" disabled>Select an area…</option>
            {PRACTICE_AREAS.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
          </select>
        </div>
        <div className="field-row">
          <div className="field"><label>Preferred Date</label><input type="date" name="preferred_date" /></div>
          <div className="field"><label>Preferred Format</label>
            <select name="format" defaultValue="In person"><option>In person</option><option>Phone call</option><option>Video call</option></select>
          </div>
        </div>
        <div className="field"><label>Briefly describe your matter *</label><textarea name="message" required placeholder="Please do not include highly sensitive details here." /></div>
        <button className="btn btn--gold btn--block" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Submitting…" : "Request Consultation"}
        </button>
        <p className="form-note" style={{ marginTop: ".9rem" }}>Your request is confidential. Submitting it does not create an advocate–client relationship.</p>
      </form>
    </div>
  );
}
