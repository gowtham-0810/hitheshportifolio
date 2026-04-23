"use client";

import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const highlights = [
  { num: "2+", label: "Years of Professional Experience" },
  { num: "M.Sc.", label: "Computer Science, Uni Stuttgart" },
  { num: "Azure", label: "Microsoft Certified Fundamentals" },
  { num: "3", label: "Languages Spoken" },
];

export default function About() {
  return (
    <section id="about" className="relative z-[1] py-28 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <SectionHeader label="About" title="Crafting web experiences with precision & purpose" />
            <Reveal delay={0.1}>
              <div className="space-y-4">
                <p className="text-[15px] leading-[1.9]" style={{ color: "var(--text-secondary)" }}>
                  I&apos;m a Full Stack Developer with 2 years of professional
                  experience, specializing in building responsive, interactive web
                  applications. My core stack includes React, TypeScript, Node.js,
                  and MongoDB, and I&apos;m proficient in creating reusable
                  component architectures and managing complex state with React
                  Hooks, useReducer, and React Query.
                </p>
                <p className="text-[15px] leading-[1.9]" style={{ color: "var(--text-secondary)" }}>
                  With a strong foundation in Java, Oracle SQL, and CI/CD pipelines
                  via Azure DevOps, I bring a well-rounded approach to software
                  development. I thrive in Agile environments and am committed to
                  writing clean, maintainable code that scales.
                </p>
                <p className="text-[15px] leading-[1.9]" style={{ color: "var(--text-secondary)" }}>
                  Currently advancing my expertise through a Master of Science in
                  Computer Science at the University of Stuttgart, with coursework
                  in Machine Learning, Distributed Systems, and Cloud Computing.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-4 mt-8 md:mt-20">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/20"
                >
                  <div className="text-[28px] font-bold gradient-text">{h.num}</div>
                  <div
                    className="text-xs font-medium mt-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {h.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
