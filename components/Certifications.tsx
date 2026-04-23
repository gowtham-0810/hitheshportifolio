"use client";

import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const items = [
  { icon: "🏆", type: "award" as const, name: "Star of the Month", issuer: "Tecnotree — 2023" },
  { icon: "☁️", type: "cert" as const, name: "Microsoft Certified Azure Fundamentals", issuer: "Microsoft" },
  { icon: "🌐", type: "cert" as const, name: "Web Developer Bootcamp", issuer: "Udemy" },
  { icon: "☁️", type: "cert" as const, name: "Introduction to Cloud Computing", issuer: "Udemy" },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative z-[1] py-28 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader label="Certifications & Awards" title="Recognition & credentials" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08}>
              <div className="glass-card rounded-2xl p-6 flex items-center gap-4 transition-all duration-300 hover:border-accent/15 h-full">
                <div
                  className={`w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center text-xl ${
                    c.type === "award"
                      ? "bg-gradient-to-br from-yellow-400/15 to-orange-400/15"
                      : "bg-gradient-to-br from-blue-500/15 to-cyan-500/15"
                  }`}
                >
                  {c.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold leading-tight">{c.name}</div>
                  <div
                    className="text-xs mt-0.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {c.issuer}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
