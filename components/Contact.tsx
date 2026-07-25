"use client";

import { useState, useRef, FormEvent } from "react";
import { motion, useInView, Variants } from "framer-motion";
import {
  Mail,
  Send,
  MessageSquare,
  CheckCircle2,
  Phone,
  MapPin,
} from "lucide-react";

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TwitterIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}
import { personalInfo } from "@/data/portfolio";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.1 } },
};

type FormData = { name: string; email: string; message: string };
type FormErrors = Partial<FormData>;

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState<FormData>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email.";
    }
    if (!form.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // Simulate async submit
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const socialLinks = [
    {
      id: "contact-github",
      label: "GitHub",
      href: personalInfo.github,
      icon: <GithubIcon size={20} />,
      color: "#9999bb",
      hoverColor: "#f0f0ff",
      bg: "rgba(255,255,255,0.04)",
      hoverBg: "rgba(255,255,255,0.1)",
      border: "rgba(255,255,255,0.08)",
    },
    {
      id: "contact-linkedin",
      label: "LinkedIn",
      href: personalInfo.linkedin,
      icon: <LinkedInIcon size={20} />,
      color: "#60a5fa",
      hoverColor: "#93c5fd",
      bg: "rgba(59,130,246,0.08)",
      hoverBg: "rgba(59,130,246,0.18)",
      border: "rgba(59,130,246,0.2)",
    },
    {
      id: "contact-twitter",
      label: "Twitter / X",
      href: personalInfo.twitter,
      icon: <TwitterIcon size={20} />,
      color: "#22d3ee",
      hoverColor: "#67e8f9",
      bg: "rgba(6,182,212,0.08)",
      hoverBg: "rgba(6,182,212,0.18)",
      border: "rgba(6,182,212,0.2)",
    },
    {
      id: "contact-email",
      label: "Email",
      href: `mailto:${personalInfo.email}`,
      icon: <Mail size={20} />,
      color: "#a78bfa",
      hoverColor: "#c4b5fd",
      bg: "rgba(124,58,237,0.08)",
      hoverBg: "rgba(124,58,237,0.18)",
      border: "rgba(124,58,237,0.2)",
    },
  ];

  return (
    <section id="contact" style={{ padding: "6rem 1.5rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }} ref={ref}>
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Heading */}
          <motion.div
            variants={fadeUp}
            style={{ textAlign: "center", marginBottom: "3.5rem" }}
          >
            <span className="section-badge" style={{ marginBottom: "1rem" }}>
              <MessageSquare size={12} />
              Contact
            </span>
            <h2
              style={{
                fontSize: "clamp(1.875rem, 4vw, 2.75rem)",
                fontWeight: 800,
                marginTop: "1rem",
                lineHeight: 1.2,
              }}
            >
              Let&apos;s{" "}
              <span className="gradient-text">Work Together</span>
            </h2>
            <p
              style={{
                color: "rgba(153,153,187,0.7)",
                marginTop: "0.75rem",
                maxWidth: "480px",
                margin: "0.75rem auto 0",
                fontSize: "0.9375rem",
                lineHeight: 1.6,
              }}
            >
              I&apos;m open to internships, collaborations, and exciting AI/data
              science projects. Feel free to reach out!
            </p>
          </motion.div>

          {/* Two-column layout */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2rem",
              alignItems: "start",
            }}
          >
            {/* Left — info + socials */}
            <motion.div variants={fadeUp} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {/* Info items */}
              {[
                {
                  icon: <Mail size={18} color="#a78bfa" />,
                  bg: "rgba(124,58,237,0.15)",
                  border: "rgba(124,58,237,0.3)",
                  label: "Email",
                  value: personalInfo.email,
                  href: `mailto:${personalInfo.email}`,
                },
                {
                  icon: <Phone size={18} color="#22d3ee" />,
                  bg: "rgba(6,182,212,0.12)",
                  border: "rgba(6,182,212,0.3)",
                  label: "Phone",
                  value: personalInfo.phone,
                  href: `tel:${personalInfo.phone}`,
                },
                {
                  icon: <MapPin size={18} color="#34d399" />,
                  bg: "rgba(16,185,129,0.12)",
                  border: "rgba(16,185,129,0.3)",
                  label: "Location",
                  value: "Hyderabad, India",
                  href: undefined,
                },
              ].map(({ icon, bg, border, label, value, href }) => (
                <div
                  key={label}
                  className="glass-card"
                  style={{
                    borderRadius: "0.875rem",
                    padding: "1.125rem 1.25rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "0.5rem",
                      background: bg,
                      border: `1px solid ${border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {icon}
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        color: "rgba(153,153,187,0.6)",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        marginBottom: "0.2rem",
                      }}
                    >
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        style={{
                          color: "#f0f0ff",
                          textDecoration: "none",
                          fontSize: "0.9375rem",
                          fontWeight: 500,
                        }}
                        onMouseEnter={(e) =>
                          ((e.target as HTMLAnchorElement).style.color = "#a78bfa")
                        }
                        onMouseLeave={(e) =>
                          ((e.target as HTMLAnchorElement).style.color = "#f0f0ff")
                        }
                      >
                        {value}
                      </a>
                    ) : (
                      <p style={{ color: "#f0f0ff", fontSize: "0.9375rem", fontWeight: 500 }}>
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {/* Social links */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.75rem",
                  marginTop: "0.25rem",
                }}
              >
                {socialLinks.map(({ id, label, href, icon, color, hoverColor, bg, hoverBg, border }) => (
                  <a
                    key={id}
                    id={id}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.625rem",
                      padding: "0.75rem 1rem",
                      borderRadius: "0.75rem",
                      background: bg,
                      border: `1px solid ${border}`,
                      color,
                      textDecoration: "none",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.background = hoverBg;
                      el.style.color = hoverColor;
                      el.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.background = bg;
                      el.style.color = color;
                      el.style.transform = "translateY(0)";
                    }}
                  >
                    {icon}
                    {label}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Right — Contact form */}
            <motion.div variants={fadeUp}>
              <div
                className="glass-card"
                style={{ borderRadius: "1.25rem", padding: "2rem" }}
              >
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                      textAlign: "center",
                      padding: "2rem 1rem",
                    }}
                  >
                    <div
                      style={{
                        width: "64px",
                        height: "64px",
                        borderRadius: "50%",
                        background: "rgba(16,185,129,0.15)",
                        border: "1px solid rgba(16,185,129,0.3)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 1.25rem",
                      }}
                    >
                      <CheckCircle2 size={30} color="#34d399" />
                    </div>
                    <h3
                      style={{
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        marginBottom: "0.5rem",
                      }}
                    >
                      Message Sent!
                    </h3>
                    <p style={{ color: "rgba(153,153,187,0.8)", fontSize: "0.9375rem" }}>
                      Thank you for reaching out. I&apos;ll get back to you as soon as possible.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                      className="btn-secondary"
                      style={{ marginTop: "1.5rem" }}
                      id="contact-send-another"
                    >
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
                    <h3 style={{ fontSize: "1.125rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                      Send a Message
                    </h3>

                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        style={{
                          display: "block",
                          fontSize: "0.8125rem",
                          fontWeight: 600,
                          color: "rgba(153,153,187,0.8)",
                          marginBottom: "0.375rem",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, name: e.target.value }));
                          if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                        }}
                        className={`form-input${errors.name ? " error" : ""}`}
                      />
                      {errors.name && (
                        <p style={{ color: "#f87171", fontSize: "0.8rem", marginTop: "0.35rem" }}>
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        style={{
                          display: "block",
                          fontSize: "0.8125rem",
                          fontWeight: 600,
                          color: "rgba(153,153,187,0.8)",
                          marginBottom: "0.375rem",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, email: e.target.value }));
                          if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                        }}
                        className={`form-input${errors.email ? " error" : ""}`}
                      />
                      {errors.email && (
                        <p style={{ color: "#f87171", fontSize: "0.8rem", marginTop: "0.35rem" }}>
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        style={{
                          display: "block",
                          fontSize: "0.8125rem",
                          fontWeight: 600,
                          color: "rgba(153,153,187,0.8)",
                          marginBottom: "0.375rem",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        placeholder="Tell me about your project or opportunity..."
                        value={form.message}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, message: e.target.value }));
                          if (errors.message) setErrors((er) => ({ ...er, message: undefined }));
                        }}
                        className={`form-input${errors.message ? " error" : ""}`}
                        style={{ resize: "vertical", minHeight: "120px" }}
                      />
                      {errors.message && (
                        <p style={{ color: "#f87171", fontSize: "0.8rem", marginTop: "0.35rem" }}>
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      id="contact-submit"
                      disabled={loading}
                      className="btn-primary"
                      style={{
                        justifyContent: "center",
                        opacity: loading ? 0.7 : 1,
                        cursor: loading ? "not-allowed" : "pointer",
                      }}
                    >
                      {loading ? (
                        <>
                          <svg
                            style={{ animation: "spin 1s linear infinite" }}
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}
