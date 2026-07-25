"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { ExternalLink, Layers, ArrowUpRight } from "lucide-react";

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}
import { projects } from "@/data/portfolio";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" style={{ padding: "6rem 1.5rem" }}>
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
              <Layers size={12} />
              Projects
            </span>
            <h2
              style={{
                fontSize: "clamp(1.875rem, 4vw, 2.75rem)",
                fontWeight: 800,
                marginTop: "1rem",
                lineHeight: 1.2,
              }}
            >
              Featured{" "}
              <span className="gradient-text">Work</span>
            </h2>
            <p
              style={{
                color: "rgba(153,153,187,0.7)",
                marginTop: "0.75rem",
                maxWidth: "520px",
                margin: "0.75rem auto 0",
                fontSize: "0.9375rem",
                lineHeight: 1.6,
              }}
            >
              A selection of projects showcasing my skills in AI, deep learning,
              and data science.
            </p>
          </motion.div>

          {/* Cards grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      id={`project-card-${index}`}
      className="glass-card"
      style={{
        borderRadius: "1.25rem",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Gradient banner */}
      <div
        style={{
          height: "8px",
          background: `linear-gradient(90deg, var(--grad-from, #7c3aed), var(--grad-to, #06b6d4))`,
          backgroundImage: project.gradient.includes("violet")
            ? "linear-gradient(90deg, #7c3aed, #06b6d4)"
            : project.gradient.includes("cyan")
            ? "linear-gradient(90deg, #06b6d4, #10b981)"
            : "linear-gradient(90deg, #f59e0b, #ef4444)",
          flexShrink: 0,
        }}
      />

      {/* Card body */}
      <div
        style={{
          padding: "1.75rem",
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Title */}
        <h3
          style={{
            fontSize: "1.0625rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
            lineHeight: 1.4,
          }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          style={{
            color: "rgba(153,153,187,0.8)",
            fontSize: "0.875rem",
            lineHeight: 1.65,
            marginBottom: "1.25rem",
            flex: 1,
          }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.4rem",
            marginBottom: "1.5rem",
          }}
        >
          {project.techStack.map((tech) => (
            <span
              key={tech}
              style={{
                padding: "0.2rem 0.6rem",
                borderRadius: "9999px",
                fontSize: "0.75rem",
                fontWeight: 600,
                background: "rgba(124,58,237,0.1)",
                border: "1px solid rgba(124,58,237,0.2)",
                color: "#c4b5fd",
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            id={`project-${index}-github`}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.4rem",
              padding: "0.55rem",
              borderRadius: "0.625rem",
              fontSize: "0.875rem",
              fontWeight: 600,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(153,153,187,0.85)",
              textDecoration: "none",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.background = "rgba(255,255,255,0.08)";
              el.style.color = "#f0f0ff";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.background = "rgba(255,255,255,0.04)";
              el.style.color = "rgba(153,153,187,0.85)";
            }}
          >
            <GithubIcon size={15} />
            GitHub
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            id={`project-${index}-live`}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.4rem",
              padding: "0.55rem",
              borderRadius: "0.625rem",
              fontSize: "0.875rem",
              fontWeight: 600,
              background: "rgba(124,58,237,0.12)",
              border: "1px solid rgba(124,58,237,0.25)",
              color: "#a78bfa",
              textDecoration: "none",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.background = "rgba(124,58,237,0.22)";
              el.style.color = "#c4b5fd";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.background = "rgba(124,58,237,0.12)";
              el.style.color = "#a78bfa";
            }}
          >
            <ExternalLink size={15} />
            Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
}
