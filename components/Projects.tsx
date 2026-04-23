"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const projects = [
  {
    icon: "🎪",
    iconClass: "bg-gradient-to-br from-blue-500/15 to-cyan-500/15",
    title: "Britestage — Event Management Platform",
    desc: "A comprehensive web-based event management platform enabling event creation, registration, and user participation. Built with a modern stack featuring containerized microservices and robust API integration.",
    tech: ["React", "TypeScript", "Node.js", "NestJS", "MongoDB", "Docker", "Jest"],
    impact: "Enhanced user engagement and usability through streamlined workflows",
  },
  {
    icon: "📡",
    iconClass: "bg-gradient-to-br from-violet-500/15 to-pink-500/15",
    title: "WBS — Telecom Billing System",
    desc: "Enterprise-grade web application for telecom billing and rating processes. Led full lifecycle development from planning through deployment, including the design of a standalone Swap Module with complete backend architecture.",
    tech: ["React", "JavaScript", "Java", "REST APIs", "SQL", "Azure DevOps"],
    impact: "Measurable increase in user engagement and revenue within 6 months",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative z-[1] py-28 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          label="Projects"
          title="Featured work"
          subtitle="Key projects that showcase full-stack capabilities and real-world impact."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <motion.div
                className="glass-card rounded-2xl p-8 flex flex-col h-full transition-all duration-300"
                whileHover={{
                  y: -4,
                  boxShadow: "0 12px 40px rgba(0,0,0,0.2)",
                  borderColor: "rgba(59,130,246,0.2)",
                }}
              >
                <div
                  className={`w-12 h-12 rounded-[14px] mb-5 flex items-center justify-center text-[22px] ${p.iconClass}`}
                >
                  {p.icon}
                </div>

                <h3 className="text-xl font-bold mb-2.5">{p.title}</h3>

                <p
                  className="text-sm leading-[1.8] mb-5 flex-1"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {p.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-[11px] font-medium font-mono accent-soft-bg text-accent"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="impact-card rounded-[10px] px-4 py-3 text-[13px] font-medium">
                  ✦ {p.impact}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
