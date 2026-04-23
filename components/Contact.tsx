"use client";

import { Mail, Linkedin, Phone } from "lucide-react";
import Reveal from "./Reveal";

const links = [
  {
    icon: <Mail size={18} />,
    label: "hitheshch2000@gmail.com",
    href: "mailto:hitheshch2000@gmail.com",
  },
  {
    icon: <Linkedin size={18} />,
    label: "LinkedIn",
    href: "https://linkedin.com/in/hitheshch1",
  },
  {
    icon: <Phone size={18} />,
    label: "+49 15222315613",
    href: "tel:+4915222315613",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative z-[1] py-28 md:py-32 pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal>
          <div className="glass-card rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            {/* Decorative glow */}
            <div
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-[0.03]"
              style={{ background: "#3b82f6", filter: "blur(60px)" }}
            />

            <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-accent uppercase tracking-[2px] mb-4">
              <span className="w-5 h-px bg-accent" />
              Contact
            </div>

            <h2 className="text-[clamp(28px,4vw,40px)] font-bold tracking-[-1px] mb-3">
              Let&apos;s build something together
            </h2>

            <p
              className="text-[15px] max-w-[480px] mx-auto mb-10"
              style={{ color: "var(--text-secondary)" }}
            >
              I&apos;m currently open to full-stack developer opportunities.
              Let&apos;s connect and discuss how I can contribute to your team.
            </p>

            <div className="flex justify-center gap-4 flex-wrap">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[14px] border border-glass text-sm font-medium transition-all duration-300 hover:border-accent hover:text-accent hover:-translate-y-0.5"
                  style={{
                    background: "var(--bg-glass)",
                    color: "var(--text-primary)",
                  }}
                >
                  {l.icon}
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
