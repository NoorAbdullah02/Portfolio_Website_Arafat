import { useState } from "react";
import useFadeIn from "./useFadeIn";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const MailIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
const ScholarIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);
const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
);
const OrcidIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ color: "#A6CE39" }}>
    <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.745 3.024h1.49v11.854h-1.49V7.402zm6.758 5.927c0 1.93-.83 3.018-2.316 3.018h-1.637V7.402h1.666c1.436 0 2.287.973 2.287 2.923 0 1.583-.687 2.454-2.008 2.684 1.341.258 2.008 1.139 2.008 2.32zm-2.463-3.766h-.697v2.302h.697c.727 0 1.077-.393 1.077-1.15 0-.756-.35-1.152-1.077-1.152zm.072 4.148h-.769v2.399h.769c.794 0 1.18-.411 1.18-1.205 0-.783-.386-1.194-1.18-1.194z" />
  </svg>
);
const PinIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const SendIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
);

const CHANNELS = [
  {
    icon: <MailIcon />,
    label: "Email",
    value: "arafat.hossain@bauet.ac.bd",
    href: "mailto:arafat.hossain@bauet.ac.bd",
  },
  {
    icon: <ScholarIcon />,
    label: "Google Scholar",
    value: "Citations & publication profile",
    href: "https://scholar.google.com/citations?hl=en&user=vQ1koHAAAAAJ",
    external: true,
  },
  {
    icon: <LinkedInIcon />,
    label: "LinkedIn",
    value: "md-arafat-hossain",
    href: "https://www.linkedin.com/in/md-arafat-hossain-9730a1349",
    external: true,
  },
  {
    icon: <OrcidIcon />,
    label: "ORCID iD",
    value: "0009-0007-1879-7678",
    href: "https://orcid.org/0009-0007-1879-7678",
    external: true,
  },
  {
    icon: <PinIcon />,
    label: "Office",
    value: "Dept. of ICE, BAUET, Qadirabad Cantonment, Natore, Bangladesh",
  },
];

export default function Contact() {
  const fadeRef = useFadeIn();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus({ ok: true, text: "Message sent. Thanks for reaching out — I'll reply soon." });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({ ok: false, text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact">
      <div className="wrap">
        <div className="eyebrow">Contact</div>
        <h2 className="sec-title">Let's Talk Research</h2>
        <div className="contact-grid fade" ref={fadeRef}>
          <div className="contact-side">
            <p className="contact-lead">
              Open to research collaboration, graduate supervision queries, and speaking
              invitations. The fastest way to reach me is email — I usually reply within
              a couple of days.
            </p>
            <div className="contact-cards">
              {CHANNELS.map((c) => {
                const inner = (
                  <>
                    <span className="cc-ic">{c.icon}</span>
                    <span className="cc-text">
                      <span className="cc-label">{c.label}</span>
                      <span className="cc-value">{c.value}</span>
                    </span>
                    {c.href && <span className="cc-arrow" aria-hidden="true">→</span>}
                  </>
                );
                return c.href ? (
                  <a
                    className="contact-card spot"
                    key={c.label}
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="contact-card spot" key={c.label}>{inner}</div>
                );
              })}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="cf-head">
              <span className="cf-title">Send a message</span>
              <span className="cf-sub">No account needed — it lands straight in my inbox.</span>
            </div>
            {status && (
              <div className={`form-status ${status.ok ? "ok" : "err"}`} role="status">
                {status.ok ? "✓ " : "✕ "}{status.text}
              </div>
            )}
            <div className="cf-row">
              <div className="cf-field">
                <label htmlFor="cf-name">Name</label>
                <input id="cf-name" name="name" type="text" placeholder="Md.Arafat Hossain" value={form.name} onChange={handleChange} required />
              </div>
              <div className="cf-field">
                <label htmlFor="cf-email">Email</label>
                <input id="cf-email" name="email" type="email" placeholder="arafat@.edu.com" value={form.email} onChange={handleChange} required />
              </div>
            </div>
            <div className="cf-field">
              <label htmlFor="cf-message">Message</label>
              <textarea id="cf-message" name="message" placeholder="Tell me about your project, collaboration idea, or question…" value={form.message} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary cf-send" disabled={loading}>
              {loading ? "Sending…" : <>Send message <SendIcon /></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
