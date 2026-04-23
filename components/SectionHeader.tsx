import Reveal from "./Reveal";

interface Props {
  label: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ label, title, subtitle }: Props) {
  return (
    <Reveal>
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-accent uppercase tracking-[2px] mb-4">
          <span className="w-5 h-px bg-accent" />
          {label}
        </div>
        <h2 className="text-[clamp(28px,4vw,40px)] font-bold tracking-[-1px] leading-[1.2] mb-4">
          {title}
        </h2>
        {subtitle && (
          <p
            className="text-base max-w-[560px]"
            style={{ color: "var(--text-secondary)" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
}
