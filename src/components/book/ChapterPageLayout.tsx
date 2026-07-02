import { type ReactNode } from "react";

interface ChapterPageLayoutProps {
  label: string;
  children: ReactNode;
  className?: string;
}

/** Shared chapter page frame — matches Chapter I text block height on every page. */
export function ChapterPageLayout({
  label,
  children,
  className = "",
}: ChapterPageLayoutProps) {
  return (
    <div className={`page-chapter ${className}`}>
      <span className="page-chapter__label">{label}</span>
      <div className="page-chapter__body">{children}</div>
    </div>
  );
}

interface ChapterLineProps {
  children: ReactNode;
  italic?: boolean;
}

export function ChapterLine({ children, italic = false }: ChapterLineProps) {
  return (
    <p className={`page-chapter__line${italic ? " page-chapter__line--italic" : ""}`}>
      {children}
    </p>
  );
}
