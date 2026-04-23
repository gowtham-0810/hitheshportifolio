"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 nav-glass border-b border-glass h-[72px] flex items-center justify-center px-6">
        <div className="w-full max-w-[1200px] flex items-center justify-between">
          <a href="#hero" className="text-lg font-bold gradient-text tracking-tight">
            H.
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[13px] font-medium px-3.5 py-1.5 rounded-lg transition-colors duration-200"
                style={{ color: "var(--text-secondary)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--text-primary)";
                  e.currentTarget.style.background = "var(--bg-glass)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--text-secondary)";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="ml-2 w-9 h-9 rounded-[10px] border border-glass flex items-center justify-center transition-colors duration-200 hover:text-accent hover:border-accent"
              style={{ background: "var(--bg-glass)", color: "var(--text-secondary)" }}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden"
            style={{ color: "var(--text-primary)" }}
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[72px] z-40 flex flex-col items-center justify-center gap-6"
            style={{
              background: "rgba(6, 8, 13, 0.95)",
              backdropFilter: "blur(24px)",
            }}
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-lg font-medium transition-colors"
                style={{ color: "var(--text-primary)" }}
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="w-10 h-10 rounded-xl border border-glass flex items-center justify-center mt-4"
              style={{ background: "var(--bg-glass)", color: "var(--text-secondary)" }}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
