"use client";
import { useState } from "react";
import { getBrowserClient, isSupabaseConfigured } from "@/lib/supabase";

export default function ContactForm() {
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
      subject: fd.get("subject") || "General enquiry",
      message: fd.get("message"),
      practice_area: null,
      source: "contact",
    };
    try {
      const sb = getBrowserClient();
      if (sb) {
        const { error } = await sb.from("consultations").insert(payload);
        if (error) throw error;
      } else {
        await new Promise((r) => setTimeout(r, 600));
      }
      e.target.reset();
      setStatus("success");
    } catch (err) {
      setError("Sorry, we couldn't send your message. Please call us or try again.");
      setStatus("error");
    }
  }

  return (
    <div className="form-card">
      <h3>Send Us a Message</h3>
      {status === "success" && <div className="alert alert--success">Thank you — your message has been received. We will be in touch shortly.</div>}
      {status === "error" && <div className="alert alert--error">{error}</div>}
      {!isSupabaseConfigured && <p className="form-note" style={{ marginTop: "-.4rem", marginBottom: "1rem" }}>Demo mode — connect Supabase to store messages.</p>}
      <form onSubmit={onSubmit}>
        <div className="field-row">
          <div className="field"><label>Full Name *</label><input name="name" required /></div>
          <div className="field"><label>Phone</label><input name="phone" /></div>
        </div>
        <div className="field"><label>Email *</label><input type="email" name="email" required /></div>
        <div className="field"><label>Subject</label><input name="subject" /></div>
        <div className="field"><label>Message *</label><textarea name="message" required /></div>
        <button className="btn btn--gold btn--block" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Sending…" : "Send Message"}
        </button>
        <p className="form-note" style={{ marginTop: ".9rem" }}>Submitting this form does not create an advocate–client relationship.</p>
      </form>
    </div>
  );
}
