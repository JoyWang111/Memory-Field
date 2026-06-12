import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export default function FormField({ label, children, className = "" }: FormFieldProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      <label className="block font-inter text-[0.78rem] uppercase tracking-[0.12em] text-brown-light">
        {label}
      </label>
      {children}
    </div>
  );
}
