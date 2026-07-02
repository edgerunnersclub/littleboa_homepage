import { useContent } from "@/i18n/locale-context";

interface PageIndicatorProps {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onDotClick?: (index: number) => void;
  canPrev: boolean;
  canNext: boolean;
}

export function PageIndicator({
  current,
  total,
  onPrev,
  onNext,
  onDotClick,
  canPrev,
  canNext,
}: PageIndicatorProps) {
  const { nav } = useContent();
  return (
    <nav className="page-indicator" aria-label={nav.navigation}>
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        className="page-indicator__btn page-indicator__btn--prev"
        aria-label={nav.prev}
      >
        ←
      </button>

      <div className="page-indicator__center">
        <div className="page-indicator__dots">
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onDotClick?.(i)}
              className={`page-indicator__dot ${i === current ? "page-indicator__dot--active" : ""}`}
              aria-label={`${nav.page} ${i + 1}`}
              aria-current={i === current ? "page" : undefined}
            />
          ))}
        </div>

        <span className="page-indicator__count">
          {current + 1} / {total}
        </span>
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        className="page-indicator__btn page-indicator__btn--next"
        aria-label={nav.next}
      >
        →
      </button>
    </nav>
  );
}
