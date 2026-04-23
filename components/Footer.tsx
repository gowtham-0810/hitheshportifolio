export default function Footer() {
  return (
    <footer
      className="relative z-[1] text-center py-8 px-6 text-xs border-t border-glass"
      style={{ color: "var(--text-muted)" }}
    >
      © {new Date().getFullYear()} Hithesh C H. Designed with care.
    </footer>
  );
}
