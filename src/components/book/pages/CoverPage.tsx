import { useContent } from "@/i18n/locale-context";
import { PageShell } from "../PageShell";

export function CoverPage() {
  const c = useContent();
  return (
    <PageShell variant="cover">
      <div className="page-chapter page-chapter--cover">
        <span className="page-chapter__label page-chapter__label--cover">
          {c.cover.subtitle}
        </span>

        <div className="page-chapter__body page-chapter__body--cover">
          <div className="cover-ornament" aria-hidden="true">
            <span>🐍</span>
          </div>
          <p className="font-serif text-lg leading-relaxed text-cream/90">
            {c.tagline}
          </p>
          <h1 className="font-display text-4xl tracking-[0.2em] text-cream sm:text-5xl">
            {c.name}
          </h1>
          <span className="rounded-full border border-cream/30 px-4 py-1 text-[11px] tracking-widest text-cream/80">
            {c.status}
          </span>
        </div>

        <div className="page-chapter__footer page-chapter__footer--cover">
          <span className="text-xs tracking-wide">{c.cover.hint}</span>
          <span className="scroll-hint" aria-hidden="true">
            →
          </span>
        </div>
      </div>
    </PageShell>
  );
}
