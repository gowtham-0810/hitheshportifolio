"use client";

import { motion } from "framer-motion";
import { Monitor, Download } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative z-[1] min-h-screen flex items-center pt-[72px]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            className="order-2 md:order-1 text-center md:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-medium font-mono text-accent"
              style={{
                background: "rgba(59,130,246,0.08)",
                border: "1px solid rgba(59,130,246,0.15)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse-dot" />
              Open to Opportunities
            </motion.div>

            <h1 className="text-[clamp(36px,6vw,64px)] font-bold tracking-[-2px] leading-[1.1] mb-2">
              Hithesh
              <br />
              <span className="gradient-text">C H</span>
            </h1>

            <p
              className="text-[clamp(18px,2.5vw,24px)] font-normal mb-5"
              style={{ color: "var(--text-secondary)" }}
            >
              Full Stack Developer
            </p>

            <p
              className="text-[15px] leading-[1.8] max-w-[480px] mb-8 mx-auto md:mx-0"
              style={{ color: "var(--text-secondary)" }}
            >
              Building responsive, scalable web applications with React,
              TypeScript, Node.js, and MongoDB. Currently pursuing a
              Master&apos;s in Computer Science at the University of Stuttgart.
            </p>

            <div className="flex gap-3 flex-wrap justify-center md:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                  boxShadow: "0 4px 20px rgba(59,130,246,0.15)",
                }}
              >
                <Monitor size={16} />
                View Projects
              </a>
              <a
                href="mailto:hitheshch2000@gmail.com"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold border border-glass transition-all duration-300 hover:border-accent hover:text-accent"
                style={{
                  background: "var(--bg-glass)",
                  color: "var(--text-primary)",
                }}
              >
                <Download size={16} />
                Get in Touch
              </a>
            </div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="relative w-[240px] h-[280px] md:w-[320px] md:h-[380px]">
              {/* Glow */}
              <div className="absolute -inset-1 rounded-[28px] photo-glow z-[1]" />

              {/* Photo */}
              <Image
                src="/headshot.jpg"
                alt="Hithesh C H"
                width={320}
                height={380}
                priority
                className="w-full h-full object-cover object-top rounded-3xl relative z-[2] border-2 border-glass"
                style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}
              />

              {/* Floating stat - top right */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="absolute -top-2.5 -right-5 md:-right-10 z-[3] glass-card rounded-[14px] px-4 py-2.5 flex items-center gap-3 whitespace-nowrap"
                style={{ boxShadow: "0 4px 32px rgba(0,0,0,0.3)" }}
              >
                <div className="w-9 h-9 rounded-[10px] accent-soft-bg flex items-center justify-center text-base">
                  💼
                </div>
                <div>
                  <div className="font-bold text-base">2+ Years</div>
                  <div
                    className="text-[11px] font-medium"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Experience
                  </div>
                </div>
              </motion.div>

              {/* Floating stat - bottom left */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="absolute bottom-5 -left-5 md:-left-12 z-[3] glass-card rounded-[14px] px-4 py-2.5 flex items-center gap-3 whitespace-nowrap"
                style={{ boxShadow: "0 4px 32px rgba(0,0,0,0.3)" }}
              >
                <div className="w-9 h-9 rounded-[10px] accent-soft-bg flex items-center justify-center text-base">
                  🎓
                </div>
                <div>
                  <div className="font-bold text-base">M.Sc. CS</div>
                  <div
                    className="text-[11px] font-medium"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Uni Stuttgart
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
