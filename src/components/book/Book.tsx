"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PageFlip } from "page-flip";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLocale } from "@/i18n/locale-context";
import { BookshelfFrame } from "./BookshelfFrame";
import { BookFlip } from "./BookFlip";
import { PageIndicator } from "./PageIndicator";
import { CoverPage } from "./pages/CoverPage";
import { StoryPage } from "./pages/StoryPage";
import { ProductPage } from "./pages/ProductPage";
import { LocationPage } from "./pages/LocationPage";
import { BackCoverPage } from "./pages/BackCoverPage";

const TOTAL_PAGES = 5;

export function Book() {
  const { locale, isReady: localeReady } = useLocale();
  const bookRef = useRef<PageFlip | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setCurrentPage(0);
  }, [locale]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (reducedMotion) {
        setCurrentPage(index);
      } else {
        bookRef.current?.turnToPage(index);
      }
    },
    [reducedMotion],
  );

  const goPrev = useCallback(() => {
    if (reducedMotion) {
      setCurrentPage((p) => Math.max(0, p - 1));
    } else {
      const prev = Math.max(0, currentPage - 1);
      bookRef.current?.flip(prev, "top");
    }
  }, [reducedMotion, currentPage]);

  const goNext = useCallback(() => {
    if (reducedMotion) {
      setCurrentPage((p) => Math.min(TOTAL_PAGES - 1, p + 1));
    } else {
      const next = Math.min(TOTAL_PAGES - 1, currentPage + 1);
      bookRef.current?.flip(next, "top");
    }
  }, [reducedMotion, currentPage]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") goNext();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  const indicator = (
    <PageIndicator
      current={currentPage}
      total={TOTAL_PAGES}
      onPrev={goPrev}
      onNext={goNext}
      onDotClick={goTo}
      canPrev={currentPage > 0}
      canNext={currentPage < TOTAL_PAGES - 1}
    />
  );

  if (reducedMotion) {
    const pages = [
      <CoverPage key="cover" />,
      <StoryPage key="story" />,
      <ProductPage key="product" />,
      <LocationPage key="location" />,
      <BackCoverPage key="back" />,
    ];

    return (
      <BookshelfFrame>
        <div className="book-stage">
          <LanguageSwitcher />
          <div className="book-stack">
            <div className="reduced-motion-book">
              {localeReady ? pages[currentPage] : null}
            </div>
            {indicator}
          </div>
        </div>
      </BookshelfFrame>
    );
  }

  return (
    <BookshelfFrame>
      <div className="book-stage">
        <LanguageSwitcher />
        <div className="book-stack">
          <div className="book-container">
            {localeReady ? (
              <BookFlip
                key={locale}
                flipRef={bookRef}
                onPageChange={handlePageChange}
              />
            ) : (
              <div className="book-flip book-flip--loading" aria-hidden="true" />
            )}
          </div>
          {indicator}
        </div>
      </div>
    </BookshelfFrame>
  );
}
