"use client";

import type { ReactNode } from "react";

import useEmblaCarousel from "embla-carousel-react";

export default function PartnersRail({
  direction,
  children,
}: {
  direction: "ltr" | "rtl";
  children: ReactNode;
}) {
  const [viewportRef, carousel] = useEmblaCarousel({
    align: "start",
    direction,
    breakpoints: { "(min-width: 768px)": { active: false } },
  });

  return (
    <div
      className="partners-viewport"
      ref={viewportRef}
      aria-describedby="partners-title"
      tabIndex={0}
      onKeyDown={(event) => {
        const nextKey = direction === "rtl" ? "ArrowLeft" : "ArrowRight";
        const prevKey = direction === "rtl" ? "ArrowRight" : "ArrowLeft";

        if (event.key === nextKey && carousel?.canScrollNext()) {
          event.preventDefault();
          carousel.scrollNext();
        } else if (event.key === prevKey && carousel?.canScrollPrev()) {
          event.preventDefault();
          carousel.scrollPrev();
        }
      }}
    >
      <div
        className="partners-list"
        role="group"
        aria-labelledby="partners-title"
      >
        {children}
      </div>
    </div>
  );
}
