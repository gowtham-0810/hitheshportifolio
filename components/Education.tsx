"use client";

import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const degrees = [
  {
    degree: "M.Sc. Computer Science",
    school: "University of Stuttgart",
    date: "April 2024 — Present",
    courses: "Machine Learning, Distributed Systems, Cloud Computing, Data Warehouse",
  },
  {
    degree: "B.E. Computer Science & Engineering",
    school: "Visvesvaraya Technological University",
    date: "August 2018 — July 2022",
    courses: "Object Oriented Programming, Computer Networks, Operating Systems, Big Data",
  },
];

export default function Education() {
  return (
    <section id="education" className="relative z-[1] py-28 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          label="Education"
          title="Academic foundation"
          subtitle="A solid CS education spanning two countries, with focus on modern computing paradigms."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {degrees.map((d, i) => (
            <Reveal key={d.degree} delay={i * 0.1}>
              <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:border-accent/15 h-full">
                <h3 className="text-lg font-bold mb-1">{d.degree}</h3>
                <p className="text-sm font-semibold text-accent mb-2">
                  {d.school}
                </p>
                <p
                  className="text-xs font-mono mb-3"
                  style={{ color: "var(--text-muted)" }}
                >
                  {d.date}
                </p>
                <p className="text-[13px] leading-[1.7]" style={{ color: "var(--text-secondary)" }}>
                  <strong style={{ color: "var(--text-primary)" }}>
                    Key Coursework:
                  </strong>{" "}
                  {d.courses}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
