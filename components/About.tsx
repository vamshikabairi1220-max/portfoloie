"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import {
  User,
  GraduationCap,
  Award,
  Briefcase,
} from "lucide-react";
import { personalInfo, skills, certifications } from "@/data/portfolio";

const categoryColors: Record<string, string> = {
  Language: "rgba(124,58,237,0.15)",
  Database: "rgba(6,182,212,0.12)",
  Analytics: "rgba(245,158,11,0.12)",
  "Core CS": "rgba(16,185,129,0.12)",
  "AI/ML": "rgba(239,68,68,0.12)",
  Tools: "rgba(99,102,241,0.12)",
};

const categoryBorder: Record<string, string> = {
  Language: "rgba(124,58,237,0.35)",
  Database: "rgba(6,182,212,0.3)",
  Analytics: "rgba(245,158,11,0.3)",
  "Core CS": "rgba(16,185,129,0.3)",
  "AI/ML": "rgba(239,68,68,0.3)",
  Tools: "rgba(99,102,241,0.3)",
};

const categoryText: Record<string, string> = {
  Language: "#a78bfa",
  Database: "#22d3ee",
  Analytics: "#fbbf24",
  "Core CS": "#34d399",
  "AI/ML": "#f87171",
  Tools: "#818cf8",
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      {/* About Section */}
      <section id="about" style={{ padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }} ref={ref}>
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {/* Heading */}
            <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <span className="section-badge" style={{ marginBottom: "1rem" }}>
                <User size={12} />
                About Me
              </span>
              <h2
                style={{
                  fontSize: "clamp(1.875rem, 4vw, 2.75rem)",
                  fontWeight: 800,
                  marginTop: "1rem",
                  lineHeight: 1.2,
                }}
              >
                Passionate about{" "}
                <span className="gradient-text">Intelligent Systems</span>
              </h2>
            </motion.div>

            {/* Bio + Education grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "1.5rem",
                marginBottom: "3rem",
              }}
            >
              {/* Bio card */}
              <motion.div
                variants={fadeUp}
                className="glass-card"
                style={{ borderRadius: "1rem", padding: "2rem" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "0.5rem",
                      background: "rgba(124,58,237,0.2)",
                      border: "1px solid rgba(124,58,237,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Briefcase size={18} color="#a78bfa" />
                  </div>
                  <h3 style={{ fontSize: "1.125rem", fontWeight: 700 }}>
                    Background
                  </h3>
                </div>
                <p
                  style={{
                    color: "rgba(153,153,187,0.85)",
                    lineHeight: 1.75,
                    fontSize: "0.9375rem",
                  }}
                >
                  {personalInfo.bio}
                </p>
              </motion.div>

              {/* Education card */}
              <motion.div
                variants={fadeUp}
                className="glass-card"
                style={{ borderRadius: "1rem", padding: "2rem" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "0.5rem",
                      background: "rgba(6,182,212,0.15)",
                      border: "1px solid rgba(6,182,212,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <GraduationCap size={18} color="#22d3ee" />
                  </div>
                  <h3 style={{ fontSize: "1.125rem", fontWeight: 700 }}>
                    Education
                  </h3>
                </div>
                <div style={{ marginBottom: "1rem" }}>
                  <p style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "0.25rem" }}>
                    {personalInfo.education.institution}
                  </p>
                  <p
                    style={{
                      color: "rgba(153,153,187,0.85)",
                      fontSize: "0.9rem",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {personalInfo.education.degree}
                  </p>
                  <div
                    style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
                  >
                    <span
                      style={{
                        padding: "0.25rem 0.75rem",
                        borderRadius: "9999px",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        background: "rgba(6,182,212,0.1)",
                        border: "1px solid rgba(6,182,212,0.25)",
                        color: "#22d3ee",
                      }}
                    >
                      {personalInfo.education.period}
                    </span>
                    <span
                      style={{
                        padding: "0.25rem 0.75rem",
                        borderRadius: "9999px",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        background: "rgba(124,58,237,0.1)",
                        border: "1px solid rgba(124,58,237,0.25)",
                        color: "#a78bfa",
                      }}
                    >
                      CGPA: {personalInfo.education.cgpa}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Certifications card */}
              <motion.div
                variants={fadeUp}
                className="glass-card"
                style={{ borderRadius: "1rem", padding: "2rem" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "0.5rem",
                      background: "rgba(245,158,11,0.15)",
                      border: "1px solid rgba(245,158,11,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Award size={18} color="#fbbf24" />
                  </div>
                  <h3 style={{ fontSize: "1.125rem", fontWeight: 700 }}>
                    Certifications
                  </h3>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {certifications.map((cert, i) => (
                    <li
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.625rem",
                        padding: "0.5rem 0",
                        borderBottom:
                          i < certifications.length - 1
                            ? "1px solid rgba(255,255,255,0.05)"
                            : "none",
                        color: "rgba(153,153,187,0.85)",
                        fontSize: "0.9rem",
                        lineHeight: 1.5,
                      }}
                    >
                      <span style={{ color: "#fbbf24", marginTop: "3px", flexShrink: 0 }}>
                        ✦
                      </span>
                      {cert}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <SkillsSection />
    </>
  );
}

function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" style={{ padding: "2rem 1.5rem 6rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }} ref={ref}>
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={stagger}
        >
          <motion.div
            variants={fadeUp}
            style={{ textAlign: "center", marginBottom: "3rem" }}
          >
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                fontWeight: 800,
                lineHeight: 1.2,
              }}
            >
              Technical{" "}
              <span className="gradient-text">Skills</span>
            </h2>
            <p
              style={{
                color: "rgba(153,153,187,0.7)",
                marginTop: "0.75rem",
                fontSize: "0.9375rem",
              }}
            >
              Technologies and tools I work with
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              justifyContent: "center",
            }}
          >
            {skills.map((skill) => (
              <motion.span
                key={skill.name}
                whileHover={{ scale: 1.06, y: -2 }}
                style={{
                  padding: "0.5rem 1.125rem",
                  borderRadius: "9999px",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  background: categoryColors[skill.category] ?? "rgba(255,255,255,0.05)",
                  border: `1px solid ${categoryBorder[skill.category] ?? "rgba(255,255,255,0.1)"}`,
                  color: categoryText[skill.category] ?? "#9999bb",
                  cursor: "default",
                  transition: "all 0.2s ease",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.375rem",
                }}
              >
                {skill.name}
                <span
                  style={{
                    fontSize: "0.6875rem",
                    opacity: 0.7,
                    fontWeight: 400,
                  }}
                >
                  {skill.category}
                </span>
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
