import Link from "next/link";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center py-24 text-center">
      {icon && (
        <div className="mb-6 text-sage [&_svg]:mx-auto [&_svg]:h-8 [&_svg]:w-8">
          {icon}
        </div>
      )}
      <h3 className="font-eb-garamond text-xl italic text-brown-light md:text-2xl">
        {title}
      </h3>
      {description && (
        <p className="mt-4 max-w-md font-eb-garamond text-base italic text-brown-light">
          {description}
        </p>
      )}
      {action && (
        <div className="mt-8">
          {action.href ? (
            <Link href={action.href} className="cta-button">
              {action.label}
            </Link>
          ) : (
            <button
              type="button"
              onClick={action.onClick}
              className="cta-button"
            >
              {action.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
