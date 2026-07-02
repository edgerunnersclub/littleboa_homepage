import { type ReactNode } from "react";

interface BookshelfFrameProps {
  children: ReactNode;
}

export function BookshelfFrame({ children }: BookshelfFrameProps) {
  return (
    <div className="bookshelf-scene">
      <div className="bookshelf-scene__wall" aria-hidden="true" />
      <div className="bookshelf">
        <div className="bookshelf__side bookshelf__side--left" aria-hidden="true" />
        <div className="bookshelf__cavity">
          <div className="bookshelf__shelf-top" aria-hidden="true" />
          {children}
          <div className="bookshelf__shelf-bottom" aria-hidden="true" />
        </div>
        <div className="bookshelf__side bookshelf__side--right" aria-hidden="true" />
      </div>
    </div>
  );
}
