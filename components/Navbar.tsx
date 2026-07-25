"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2, Zap } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.4 }
    );

    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "all 0.3s ease",
          background: scrolled
            ? "rgba(7, 7, 15, 0.85)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.06)"
            : "none",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "64px",
          }}
        >
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "inherit",
            }}
            id="nav-logo"
            aria-label="Go to top"
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Zap size={16} color="white" fill="white" />
            </div>
            <span
              style={{
                fontSize: "1.125rem",
                fontWeight: 700,
                background: "linear-gradient(135deg, #a78bfa, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Vamshika
            </span>
          </button>

          {/* Desktop links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.25rem",
            }}
            className="hidden md:flex"
          >
            {navLinks.map(({ label, href }) => (
              <button
                key={href}
                id={`nav-${label.toLowerCase()}`}
                onClick={() => handleNavClick(href)}
                style={{
                  padding: "0.4rem 0.875rem",
                  borderRadius: "0.5rem",
                  fontSize: "0.9375rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  border: "none",
                  background:
                    activeSection === href
                      ? "rgba(124, 58, 237, 0.15)"
                      : "transparent",
                  color:
                    activeSection === href ? "#a78bfa" : "rgba(240,240,255,0.7)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  if (activeSection !== href) {
                    (e.target as HTMLButtonElement).style.color = "#f0f0ff";
                    (e.target as HTMLButtonElement).style.background =
                      "rgba(255,255,255,0.05)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeSection !== href) {
                    (e.target as HTMLButtonElement).style.color =
                      "rgba(240,240,255,0.7)";
                    (e.target as HTMLButtonElement).style.background =
                      "transparent";
                  }
                }}
              >
                {label}
              </button>
            ))}
            <a
              href="#contact"
              id="nav-cta"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact");
              }}
              className="btn-primary"
              style={{ marginLeft: "0.5rem", padding: "0.5rem 1.25rem" }}
            >
              <Code2 size={15} />
              Hire Me
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            id="nav-hamburger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "0.5rem",
              padding: "0.4rem",
              color: "#f0f0ff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "fixed",
              top: "64px",
              left: 0,
              right: 0,
              zIndex: 49,
              background: "rgba(7, 7, 15, 0.97)",
              backdropFilter: "blur(20px)",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              padding: "1.25rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.25rem",
            }}
          >
            {navLinks.map(({ label, href }) => (
              <button
                key={href}
                id={`mobile-nav-${label.toLowerCase()}`}
                onClick={() => handleNavClick(href)}
                style={{
                  textAlign: "left",
                  padding: "0.875rem 1rem",
                  borderRadius: "0.5rem",
                  fontSize: "1rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  border: "none",
                  background:
                    activeSection === href
                      ? "rgba(124, 58, 237, 0.15)"
                      : "transparent",
                  color:
                    activeSection === href
                      ? "#a78bfa"
                      : "rgba(240,240,255,0.85)",
                  transition: "all 0.2s ease",
                }}
              >
                {label}
              </button>
            ))}
            <a
              href="mailto:vamshikabairi1220@gmail.com"
              className="btn-primary"
              style={{ marginTop: "0.5rem", justifyContent: "center" }}
              id="mobile-nav-contact"
            >
              Hire Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
