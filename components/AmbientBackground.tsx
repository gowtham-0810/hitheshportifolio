"use client";

export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div
        className="orb animate-orb-float"
        style={{
          width: 600,
          height: 600,
          top: -200,
          right: -100,
          background: "#3b82f6",
          opacity: 0.12,
        }}
      />
      <div
        className="orb animate-orb-float"
        style={{
          width: 500,
          height: 500,
          bottom: -150,
          left: -100,
          background: "#06b6d4",
          opacity: 0.1,
          animationDelay: "-7s",
        }}
      />
      <div
        className="orb animate-orb-float"
        style={{
          width: 400,
          height: 400,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "#8b5cf6",
          opacity: 0.08,
          animationDelay: "-14s",
        }}
      />
    </div>
  );
}
