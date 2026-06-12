interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <p
      className={`mb-8 font-inter text-[0.78rem] uppercase tracking-[0.12em] text-sage ${className}`}
    >
      {children}
    </p>
  );
}
