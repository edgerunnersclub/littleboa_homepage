"use client";

import { useEffect, useRef } from "react";
import { PageFlip } from "page-flip";
import { CoverPage } from "./pages/CoverPage";
import { StoryPage } from "./pages/StoryPage";
import { ProductPage } from "./pages/ProductPage";
import { LocationPage } from "./pages/LocationPage";
import { BackCoverPage } from "./pages/BackCoverPage";

const PAGE_RATIO = 600 / 360;
const MAX_BOOK_WIDTH = 420;

interface BookFlipProps {
  onPageChange: (page: number) => void;
  flipRef: React.MutableRefObject<PageFlip | null>;
}

function measureBook(el: HTMLElement) {
  const verticalBudget = window.innerHeight - 128;
  let width = Math.min(el.clientWidth || MAX_BOOK_WIDTH, MAX_BOOK_WIDTH);
  if (width <= 0) width = Math.min(window.innerWidth - 32, MAX_BOOK_WIDTH);

  let height = Math.round(width * PAGE_RATIO);
  if (height > verticalBudget) {
    height = Math.round(verticalBudget);
    width = Math.round(height / PAGE_RATIO);
  }

  return { width, height };
}

export function BookFlip({ onPageChange, flipRef }: BookFlipProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let pf: PageFlip | null = null;
    let cancelled = false;

    const init = () => {
      if (cancelled || !containerRef.current) return;

      const pages = el.querySelectorAll<HTMLElement>(".page");
      if (pages.length === 0) return;

      const { width, height } = measureBook(el);
      el.style.width = `${width}px`;
      el.style.height = `${height}px`;

      pf = new PageFlip(el, {
        width,
        height,
        size: "fixed",
        minWidth: width,
        maxWidth: width,
        minHeight: height,
        maxHeight: height,
        usePortrait: true,
        showCover: true,
        mobileScrollSupport: true,
        drawShadow: true,
        flippingTime: 750,
        maxShadowOpacity: 0.32,
        showPageCorners: false,
        swipeDistance: 30,
        clickEventForward: true,
      });

      pf.loadFromHTML(pages);
      pf.on("flip", (e) => {
        onPageChange(e.object.getCurrentPageIndex());
      });

      flipRef.current = pf;
      onPageChange(0);
    };

    const frame = requestAnimationFrame(init);

    const onResize = () => {
      pf?.update();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      pf?.destroy();
      flipRef.current = null;
      el.style.width = "";
      el.style.height = "";
    };
  }, [flipRef, onPageChange]);

  return (
    <div ref={containerRef} className="book-flip">
      <CoverPage />
      <StoryPage />
      <ProductPage />
      <LocationPage />
      <BackCoverPage />
    </div>
  );
}
