"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const jobs = [
  {
    role: "Work Student — Britestage",
    company: "21Minds GmbH, Stuttgart",
    date: "Nov 2024 — Aug 2025",
    bullets: [
      "Developed core features for a web-based event management platform using React, TypeScript, Node.js, and NestJS, enhancing user engagement and usability.",
      "Integrated frontend and backend APIs to enable seamless event creation, registration, and user participation workflows.",
      "Designed and implemented MongoDB data models and RESTful endpoints, ensuring robust data handling and scalability.",
      "Utilized Docker to containerize services for consistent development and deployment environments.",
      "Collaborated in a Git-based workflow, contributing to clean, modular, and maintainable code through pull requests and peer reviews.",
      "Wrote unit tests using Jest and React Testing Library to ensure code quality and reduce regressions in production.",
    ],
  },
  {
    role: "Software Developer — WBS",
    company: "Tecnotree, Bengaluru",
    date: "Jan 2022 — Mar 2024",
    bullets: [
      "Led the development and maintenance of a web application using React, JavaScript, REST APIs, and SQL, resulting in a measurable increase in user engagement and revenue within the first six months.",
      "Engineered reusable frameworks with React and Java to enhance the Rating Process, significantly improving response times and reducing backend server load.",
      "Delivered full lifecycle development of web applications, including planning, coding, debugging, and deployment, ensuring high standards of quality and performance.",
      "Designed and implemented the Swap Module within the WBS product, handling complete backend architecture using Java and integrating with APIs for seamless data exchange.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative z-[1] py-28 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          label="Experience"
          title="Professional journey"
          subtitle="From engineering telecom solutions to building event platforms — a track record of shipping impactful software."
        />
        <div className="relative pl-10">
          {/* Timeline line */}
          <div className="timeline-line" />

          {jobs.map((job, i) => (
            <Reveal key={job.role} delay={i * 0.15}>
              <div className="relative mb-12 last:mb-0">
                <div className="timeline-dot" />
                <motion.div
                  className="glass-card rounded-2xl p-8 transition-all duration-300"
                  whileHover={{ x: 4, borderColor: "rgba(59,130,246,0.15)" }}
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{job.role}</h3>
                      <p className="text-sm font-semibold text-accent mt-0.5">
                        {job.company}
                      </p>
                    </div>
                    <span
                      className="text-xs font-mono shrink-0"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {job.date}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {job.bullets.map((b, j) => (
                      <li
                        key={j}
                        className="pl-5 relative text-sm leading-[1.7]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <span className="absolute left-0 text-accent font-bold">
                          ▸
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
