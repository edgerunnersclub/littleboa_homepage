import { type ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
  variant?: "paper" | "cover" | "back";
  className?: string;
}

export function PageShell({
  children,
  variant = "paper",
  className = "",
}: PageShellProps) {
  const variantClass = {
    paper: "page--paper",
    cover: "page--cover",
    back: "page--back",
  }[variant];

  const isHard = variant === "cover" || variant === "back";

  return (
    <div
      className={`page ${variantClass} ${className}`}
      {...(isHard ? { "data-density": "hard" } : {})}
    >
      <div className="page__texture" aria-hidden="true" />
      <div className="page__content">
        <div className="page__body">{children}</div>
      </div>
    </div>
  );
}
