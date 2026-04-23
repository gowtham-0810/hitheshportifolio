"use client";

import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const groups = [
  { icon: "◈", title: "Languages", skills: ["Java", "JavaScript", "TypeScript", "SQL"] },
  { icon: "◇", title: "Frontend", skills: ["React", "React Hooks", "React Query", "HTML5", "CSS3", "REST APIs"] },
  { icon: "⬡", title: "Backend", skills: ["Node.js", "Express.js", "NestJS", "REST APIs"] },
  { icon: "◉", title: "Databases", skills: ["MongoDB", "Oracle SQL"] },
  { icon: "⚙", title: "DevOps & Cloud", skills: ["Docker", "Azure DevOps", "CI/CD Pipelines", "Linux Server"] },
  { icon: "⟐", title: "Tools", skills: ["Git", "Jest", "React Testing Library", "Postman", "Jira"] },
];

export default function Skills() {
  return (
    <section id="skills" className="relative z-[1] py-28 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          label="Skills"
          title="Technical toolkit"
          subtitle="A comprehensive set of technologies and tools I work with to deliver end-to-end solutions."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08}>
              <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:border-accent/15 h-full">
                <div
                  className="text-[13px] font-semibold uppercase tracking-[1.5px] mb-5 flex items-center gap-2"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span>{g.icon}</span>
                  {g.title}
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="px-3.5 py-1.5 rounded-lg text-[13px] font-medium accent-soft-bg accent-soft-border transition-all duration-200 hover:border-accent hover:text-accent cursor-default"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
