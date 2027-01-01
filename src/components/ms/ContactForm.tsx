"use client";

import { useState } from "react";

type State = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [v, setV] = useState({ name: "", email: "", subject: "", message: "" });
  const [hp, setHp] = useState("");
  const [errs, setErrs] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!v.name.trim()) e.name = "Name is required";
    if (!v.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email";
    if (!v.subject.trim()) e.subject = "Subject is required";
    if (!v.message.trim()) e.message = "Message is required";
    else if (v.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    return e;
  };

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setV((p) => ({ ...p, [name]: value }));
    if (errs[name]) setErrs((p) => ({ ...p, [name]: "" }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length) return setErrs(found);
    if (hp) return setState("success"); // honeypot: bots get a fake success
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      console.error("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is not set");
      return setState("error");
    }
    setState("loading");
    try {
      // Web3Forms free plan only accepts browser submissions; the access key is public by design.
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: "Portfolio Contact Form",
          subject: `[Portfolio] ${v.subject.trim()}`,
          name: v.name.trim(),
          email: v.email.trim(),
          message: v.message.trim(),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) throw new Error("send failed");
      setState("success");
      setV({ name: "", email: "", subject: "", message: "" });
    } catch {
      setState("error");
    }
  };

  const field = (name: "name" | "email" | "subject", label: string, type = "text", auto?: string) => (
    <label>
      <span>{label}</span>
      <input name={name} type={type} value={v[name]} onChange={change} autoComplete={auto} aria-invalid={!!errs[name]} />
      {errs[name] && <i className="err">{errs[name]}</i>}
    </label>
  );

  return (
    <form className="memo" onSubmit={submit} noValidate>
      <h3>Leave a note</h3>
      <p className="sub">Goes straight to my inbox.</p>
      {field("name", "Your name", "text", "name")}
      {field("email", "Your email", "email", "email")}
      {field("subject", "Subject")}
      <label>
        <span>Message</span>
        <textarea name="message" rows={4} value={v.message} onChange={change} aria-invalid={!!errs.message} />
        {errs.message && <i className="err">{errs.message}</i>}
      </label>
      <label className="hp" aria-hidden="true">
        <span>Leave empty</span>
        <input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
      </label>
      <button className="btn solid" type="submit" disabled={state === "loading"}>
        {state === "loading" ? "Sending…" : "Send message →"}
      </button>
      <div role="status" aria-live="polite">
        {state === "success" && <p className="res ok">Received. I will reply within a day or two.</p>}
        {state === "error" && <p className="res bad">Could not send. Please email me directly instead.</p>}
      </div>
    </form>
  );
}
